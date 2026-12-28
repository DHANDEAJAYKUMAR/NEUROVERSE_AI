import { v2 as cloudinary } from 'cloudinary'
import { AppError } from '../middlewares/error.js'

export { cloudinary }

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,          // https links
    urlAnalytics: false,   // clean links without extra letters at the end
})

const wait = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000))

// Saves an image in Cloudinary. "buffer" is the image data, "mimetype" is like image/png.
export const uploadImage = async (buffer, mimetype) => {
    try {
        const file = `data:${mimetype};base64,${buffer.toString('base64')}`
        return await cloudinary.uploader.upload(file, { folder: 'neuroverse' })
    } catch (error) {
        console.error('Cloudinary upload failed:', error.http_code || '', error.message)
        if (error.http_code === 400) throw new AppError(400, 'This image could not be read. Please try another JPG or PNG image.')
        throw new AppError(502, 'The image service is not working right now. Please try again.')
    }
}

// Uploads the photo, asks Cloudinary AI to edit it, and returns the link of the edited photo.
// Example link: https://res.cloudinary.com/<cloud>/image/upload/e_background_removal/v1/neuroverse/<id>.png
export const editImage = async (file, effect, format) => {
    const { public_id } = await uploadImage(file.buffer, file.mimetype)
    const link = cloudinary.url(public_id, { transformation: [{ effect }], format })

    await waitUntilReady(link)
    return link
}

// Cloudinary answers 423 while the AI is still editing, so we ask again every 2 seconds.
const waitUntilReady = async (link) => {
    const lastTry = Date.now() + 45 * 1000

    while (Date.now() < lastTry) {
        const response = await fetch(link)
        await response.body?.cancel()

        if (response.ok) return
        if (response.status !== 423) {
            console.error('Cloudinary edit failed:', response.status, response.headers.get('x-cld-error'))
            throw new AppError(502, 'The AI could not edit this photo. Please try another photo.')
        }
        await wait(2)
    }
    throw new AppError(504, 'This photo is taking too long. Please try a smaller photo.')
}
