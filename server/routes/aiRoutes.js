import express from 'express'
import { auth, checkLimit } from '../middlewares/auth.js'
import { uploadPdf, uploadPhoto } from '../configs/multer.js'
import {
    generateArticle, generateBlogTitle, generateImage,
    removeImageBackground, removeImageObject, resumeReview,
} from '../controllers/aiController.js'

const aiRouter = express.Router()

// Every tool first checks the login (auth) and the free limit (checkLimit).
aiRouter.use(auth, checkLimit)

aiRouter.post('/generate-article', generateArticle)
aiRouter.post('/generate-blog-title', generateBlogTitle)
aiRouter.post('/generate-image', generateImage)
aiRouter.post('/remove-image-background', uploadPhoto.single('image'), removeImageBackground)
aiRouter.post('/remove-image-object', uploadPhoto.single('image'), removeImageObject)
aiRouter.post('/resume-review', uploadPdf.single('resume'), resumeReview)

export default aiRouter
