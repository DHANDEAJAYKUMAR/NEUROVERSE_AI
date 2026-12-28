import { clerkClient } from '@clerk/express'
import sql from '../configs/db.js'
import { AI, MODELS } from '../configs/ai.js'
import { cloudinary } from '../configs/cloudinary.js'
import { SETTINGS } from '../configs/settings.js'

// Runs one small check and returns "ok" or "not working".
const test = async (check) => {
    try {
        await check()
        return 'ok'
    } catch (error) {
        const code = error.status || error.error?.http_code   // Cloudinary keeps the details inside "error"
        console.error('Health check failed:', code || '', error.message || error.error?.message || '')
        return code ? `not working (error ${code})` : 'not working'
    }
}

// Open /api/health in the browser to see what is working. It never shows any key or password.
export const checkHealth = async (req, res) => {
    const [database, login, ai, photos] = await Promise.all([
        test(() => sql`SELECT 1 FROM creations LIMIT 1`),
        test(() => clerkClient.users.getCount()),
        test(() => AI.models.retrieve(MODELS[0])),
        test(() => cloudinary.api.ping()),
    ])

    res.json({ server: 'ok', database, login, ai, photos, missingSettings: SETTINGS.filter((name) => !process.env[name]) })
}
