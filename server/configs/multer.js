import multer from 'multer'
import { AppError } from '../middlewares/error.js'

// Vercel does not accept requests above 4.5 MB, so the limit here is 4 MB.
const receiveFile = (allowed, message) => multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 4 * 1024 * 1024 },
    fileFilter: (req, file, done) => {
        if (allowed.includes(file.mimetype)) done(null, true)
        else done(new AppError(400, message))
    },
})

export const uploadPhoto = receiveFile(['image/jpeg', 'image/png', 'image/webp'], 'Please choose a JPG, PNG or WEBP image.')
export const uploadPdf = receiveFile(['application/pdf'], 'Please choose a PDF file.')
