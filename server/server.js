import './configs/settings.js'   // first, so that all other files get their settings
import { createServer } from 'node:http'
import express from 'express'
import cors from 'cors'
import { clerkMiddleware } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js'
import userRouter from './routes/userRoutes.js'
import { checkHealth } from './controllers/healthController.js'
import { errorHandler, notFound } from './middlewares/error.js'

// Vercel setting: one request can take up to 60 seconds, because AI answers can be slow.
export const config = { maxDuration: 60 }

const app = express()
const server = createServer(app)

app.use(cors())
app.use(express.json())

// Open routes. GitHub shows the address of this server, so a visitor who opens it goes to the website.
app.get('/', (req, res) => res.redirect('https://neuroverse-ai-blond.vercel.app'))
app.get('/api/health', checkHealth)

// Clerk reads the login token of every request that comes after this line.
app.use(clerkMiddleware())

app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

// Every error in the project comes here and goes to the browser as a clear message.
app.use(notFound)
app.use(errorHandler)

// Vercel starts the server by itself. On your computer we start it here.
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 3000
    server.listen(PORT, () => console.log('Server is running on port', PORT))
}

export default server
