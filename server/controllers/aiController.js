import pdf from 'pdf-parse/lib/pdf-parse.js'
import sql from '../configs/db.js'
import { askAI } from '../configs/ai.js'
import { createImage } from '../configs/imageAI.js'
import { editImage, uploadImage } from '../configs/cloudinary.js'
import { countUsage } from '../middlewares/auth.js'
import { AppError } from '../middlewares/error.js'

// ---------- Small helpers used by all six tools ----------

// Checks a text box value. It must not be empty and must not be too long.
const readText = (value, name, maxLength) => {
    const text = typeof value === 'string' ? value.trim() : ''
    if (!text) throw new AppError(400, `Please enter ${name}.`)
    if (text.length > maxLength) throw new AppError(400, `Please keep ${name} below ${maxLength} letters.`)
    return text
}

// Saves the result in PostgreSQL, counts one free use, and sends the result to the browser.
const saveAndSend = async (req, res, { prompt, content, type, publish = false }) => {
    await sql`INSERT INTO creations (user_id, prompt, content, type, publish)
              VALUES (${req.userId}, ${prompt}, ${content}, ${type}, ${publish})`
    const freeUsesLeft = await countUsage(req)

    res.json({ success: true, content, freeUsesLeft })
}

// ---------- 1. Article ----------

const ARTICLE_LENGTHS = {
    short: '500 to 800 words',
    medium: '800 to 1200 words',
    long: '1200 to 1600 words',
}

export const generateArticle = async (req, res) => {
    const topic = readText(req.body?.topic, 'a topic', 200)
    const length = ARTICLE_LENGTHS[req.body.length] || ARTICLE_LENGTHS.short

    const content = await askAI(
        `Write a complete article about "${topic}" in ${length}. ` +
        'Use clear and simple English. Start with a title, use short sections with headings, and finish with a short conclusion. ' +
        'Reply only with the article in Markdown.'
    )

    await saveAndSend(req, res, { prompt: `Article: ${topic}`, content, type: 'article' })
}

// ---------- 2. Blog titles ----------

const cleanTitle = (line) => line
    .replace(/^\s*(\d+[.)]|[-*•])\s+/, '')     // list numbers and bullets at the start
    .replace(/^["*#\s]+|["*\s]+$/g, '')       // quotes and Markdown signs at both ends

export const generateBlogTitle = async (req, res) => {
    const keyword = readText(req.body?.keyword, 'a keyword', 100)
    const category = readText(req.body.category || 'General', 'a category', 40)

    const answer = await askAI(
        `Give 6 catchy blog titles for the keyword "${keyword}" in the category "${category}". ` +
        'Write one title per line. No numbers, no quotes, no other text.'
    )

    // The AI sometimes adds "1." or "-" or quotes, so clean every line and then number the titles ourselves.
    const titles = answer.split('\n').map(cleanTitle).filter(Boolean).slice(0, 6)
    const content = titles.map((title, index) => `${index + 1}. ${title}`).join('\n')

    await saveAndSend(req, res, { prompt: `Blog titles: ${keyword} (${category})`, content, type: 'blog-title' })
}

// ---------- 3. Image from text ----------

export const generateImage = async (req, res) => {
    const description = readText(req.body?.prompt, 'a description', 400)
    const style = readText(req.body.style || 'Realistic', 'a style', 40)

    const image = await createImage(`${description}, ${style} style`)
    const { secure_url } = await uploadImage(image.buffer, image.mimetype)

    await saveAndSend(req, res, {
        prompt: `Image: ${description} (${style})`,
        content: secure_url,
        type: 'image',
        publish: req.body.publish === true,
    })
}

// ---------- 4. Remove background ----------

export const removeImageBackground = async (req, res) => {
    if (!req.file) throw new AppError(400, 'Please choose a photo.')

    // PNG, because JPG cannot keep a transparent background.
    const content = await editImage(req.file, 'background_removal', 'png')

    await saveAndSend(req, res, { prompt: 'Background removed from a photo', content, type: 'image' })
}

// ---------- 5. Remove object ----------

export const removeImageObject = async (req, res) => {
    if (!req.file) throw new AppError(400, 'Please choose a photo.')

    const object = readText(req.body?.object, 'the object name', 40)
    if (!/^[a-z0-9 ]+$/i.test(object)) throw new AppError(400, 'Use only letters in the object name, like "red car".')

    const content = await editImage(req.file, `gen_remove:prompt_${encodeURIComponent(object)}`, 'jpg')

    await saveAndSend(req, res, { prompt: `Removed "${object}" from a photo`, content, type: 'image' })
}

// ---------- 6. Resume review ----------

export const resumeReview = async (req, res) => {
    if (!req.file) throw new AppError(400, 'Please choose your resume PDF.')

    const { text } = await pdf(req.file.buffer).catch(() => {
        throw new AppError(400, 'This PDF could not be opened. Please save it again and retry.')
    })
    if (text.trim().length < 50) {
        throw new AppError(400, 'No text found in this PDF. It may be a scanned photo. Please use a normal PDF.')
    }

    const content = await askAI(
        'You are a helpful recruiter. Review the resume below. Use simple English and these Markdown headings: ' +
        '"## Score" (out of 10 with one line reason), "## Strengths", "## Problems", "## How to improve". ' +
        'Give 3 to 5 short points under each heading, and use only what is written in the resume.\n\n' +
        `Resume:\n${text.slice(0, 15000)}`
    )

    await saveAndSend(req, res, { prompt: `Resume review: ${req.file.originalname}`, content, type: 'resume-review' })
}
