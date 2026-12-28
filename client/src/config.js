// Both values below are public: every visitor's browser can see them.
// Secret keys (database, Gemini, Cloudinary...) stay only on the server.

const address = import.meta.env.VITE_BASE_URL
    || (import.meta.env.DEV ? 'http://localhost:3000' : 'https://neuroverse-ai-server.vercel.app')

export const API_URL = address.replace(/\/$/, '') // without "/" at the end

export const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
    || 'pk_test_anVzdC1yaW5ndGFpbC0yMi5jbGVyay5hY2NvdW50cy5kZXYk'
