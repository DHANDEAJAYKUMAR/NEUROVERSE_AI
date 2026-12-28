import 'dotenv/config'

// Names of all the settings. On your computer they are in the file .env.
// On Vercel they are in Settings > Environment Variables.
export const SETTINGS = [
    'DATABASE_URL',
    'CLERK_PUBLISHABLE_KEY',
    'CLERK_SECRET_KEY',
    'GEMINI_API_KEY',
    'CLIPDROP_API_KEY',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
]

// A value copied by hand can have a space or quotes around it. Remove them.
for (const name of SETTINGS) {
    const value = process.env[name]
    if (value) process.env[name] = value.trim().replace(/^(["'])(.*)\1$/, '$2')
}
