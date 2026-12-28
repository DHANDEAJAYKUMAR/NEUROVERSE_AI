import { clerkClient, getAuth } from '@clerk/express'
import { AppError } from './error.js'

// Free users can use the six AI tools 10 times a day. Premium users have no limit.
export const FREE_LIMIT = 10

// Today's date in India, like "2026-12-28"
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })

// Runs before every private route. It allows only signed in users.
export const auth = (req, res, next) => {
    const { userId, has } = getAuth(req)
    if (!userId) throw new AppError(401, 'Please sign in to continue.')

    req.userId = userId
    req.plan = has({ plan: 'premium' }) ? 'premium' : 'free'
    next()
}

// How many free uses this user has already finished today. The number and its date are saved in the user's Clerk account.
export const getFreeUsage = async (userId) => {
    const { privateMetadata } = await clerkClient.users.getUser(userId)
    return privateMetadata.free_day === today() ? privateMetadata.free_usage : 0
}

// Runs before each AI tool.
export const checkLimit = async (req, res, next) => {
    if (req.plan === 'premium') return next()

    req.free_usage = await getFreeUsage(req.userId)
    if (req.free_usage >= FREE_LIMIT) {
        throw new AppError(403, `Your ${FREE_LIMIT} free uses for today are over. Come back tomorrow, or take Premium.`)
    }
    next()
}

// Runs only after a tool gives its result, so a failed request does not take a free use.
// Returns how many free uses are left today. For Premium it returns null, which means no limit.
export const countUsage = async (req) => {
    if (req.plan === 'premium') return null

    const used = req.free_usage + 1
    try {
        await clerkClient.users.updateUserMetadata(req.userId, { privateMetadata: { free_usage: used, free_day: today() } })
    } catch (error) {
        // The user already has his result, so only write this in the logs.
        console.error('Free usage was not counted:', error.message)
    }
    return FREE_LIMIT - used
}
