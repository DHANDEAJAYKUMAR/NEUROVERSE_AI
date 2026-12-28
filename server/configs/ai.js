import OpenAI from 'openai'
import { AppError } from '../middlewares/error.js'

// Google Gemini, called through its OpenAI style URL.
export const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY || 'not-set',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    timeout: 28 * 1000,
    maxRetries: 0,
})

// The models are tried in this order. If Google closes one model or it is busy, the next one is used.
export const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash']

// Sends one question to the AI and returns the answer as text.
export const askAI = async (prompt) => {
    const start = Date.now()
    let lastError

    for (const model of MODELS) {
        if (Date.now() - start > 30 * 1000) break   // Vercel stops a request after 60 seconds

        const question = {
            model,
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 8192,   // enough space, so long articles are not cut in the middle
        }
        // Short thinking gives a faster answer. The last model gets the plain question, in case a model does not know this setting.
        if (model !== MODELS.at(-1)) question.reasoning_effort = 'low'

        try {
            const response = await AI.chat.completions.create(question)

            const answer = response.choices?.[0]?.message?.content?.trim()
            if (answer) return answer

            lastError = new Error(`${model} gave an empty answer`)
        } catch (error) {
            lastError = error
        }
        console.error(`AI model ${model} failed:`, lastError.status || '', lastError.message)

        // 401 and 403 mean the key itself is wrong, so other models will fail too.
        if ([401, 403].includes(lastError.status)) break
    }

    throw new AppError(502, aiMessage(lastError))
}

const aiMessage = (error) => {
    if ([400, 401, 403].includes(error.status)) return 'The AI key of this site is not working. Please tell the site owner.'
    if (error.status === 429) return 'The free AI limit is over for now. Please try again after one minute.'
    return 'The AI is busy right now. Please try again.'
}
