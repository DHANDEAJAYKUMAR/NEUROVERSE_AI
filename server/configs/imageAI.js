import { AppError } from '../middlewares/error.js'

// Makes a picture from text. Clipdrop is tried first.
// Clipdrop gives only 100 free images, so a second free service (Pollinations) is the backup.
export const createImage = async (prompt) => {
    for (const service of [clipdrop, pollinations]) {
        try {
            const response = await service(prompt)
            const mimetype = response.headers.get('content-type') || ''

            if (response.ok && mimetype.startsWith('image/')) {
                return { buffer: Buffer.from(await response.arrayBuffer()), mimetype }
            }
            console.error(`${service.name} failed:`, response.status)
        } catch (error) {
            console.error(`${service.name} failed:`, error.message)
        }
    }
    throw new AppError(502, 'The image service is busy right now. Please try again after one minute.')
}

const clipdrop = (prompt) => {
    const form = new FormData()
    form.append('prompt', prompt)

    return fetch('https://clipdrop-api.co/text-to-image/v1', {
        method: 'POST',
        headers: { 'x-api-key': process.env.CLIPDROP_API_KEY || '' },
        body: form,
        signal: AbortSignal.timeout(25 * 1000),
    })
}

const pollinations = (prompt) => {
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true`
    return fetch(url, { signal: AbortSignal.timeout(28 * 1000) })
}
