import express from 'express'
import { auth } from '../middlewares/auth.js'
import { deleteCreation, getPublishedCreations, getUserCreations, toggleLikeCreation } from '../controllers/userController.js'

const userRouter = express.Router()

userRouter.use(auth)

userRouter.get('/get-user-creations', getUserCreations)
userRouter.get('/get-published-creations', getPublishedCreations)
userRouter.post('/toggle-like-creation', toggleLikeCreation)
userRouter.delete('/delete-creation/:id', deleteCreation)

export default userRouter
