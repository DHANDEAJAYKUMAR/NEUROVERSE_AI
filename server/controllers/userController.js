import sql from '../configs/db.js'
import { FREE_LIMIT, getFreeUsage } from '../middlewares/auth.js'
import { AppError } from '../middlewares/error.js'

const readId = (value) => {
    const id = Number(value)
    if (!Number.isInteger(id) || id < 1) throw new AppError(400, 'This item is not correct.')
    return id
}

// Dashboard: everything this user created, newest first, and how many free uses are left today.
export const getUserCreations = async (req, res) => {
    const creations = await sql`SELECT id, prompt, content, type, publish, created_at
                                FROM creations
                                WHERE user_id = ${req.userId}
                                ORDER BY created_at DESC`

    const freeUsesLeft = req.plan === 'premium' ? null : Math.max(0, FREE_LIMIT - await getFreeUsage(req.userId))

    res.json({ success: true, creations, plan: req.plan, freeUsesLeft, freeLimit: FREE_LIMIT })
}

// Community page: only the images that users made public.
export const getPublishedCreations = async (req, res) => {
    const creations = await sql`SELECT id, prompt, content,
                                       COALESCE(cardinality(likes), 0) AS likes,
                                       COALESCE(${req.userId} = ANY(likes), false) AS liked
                                FROM creations
                                WHERE publish = true AND type = 'image'
                                ORDER BY created_at DESC
                                LIMIT 60`

    res.json({ success: true, creations })
}

// If the user already liked the image, remove the like. If not, add it. Done in one query.
export const toggleLikeCreation = async (req, res) => {
    const id = readId(req.body?.id)

    const [creation] = await sql`UPDATE creations
                                 SET likes = CASE
                                     WHEN ${req.userId} = ANY(likes) THEN array_remove(likes, ${req.userId})
                                     ELSE array_append(likes, ${req.userId})
                                 END
                                 WHERE id = ${id} AND publish = true
                                 RETURNING cardinality(likes) AS likes, ${req.userId} = ANY(likes) AS liked`

    if (!creation) throw new AppError(404, 'This image is not available now.')
    res.json({ success: true, likes: creation.likes, liked: creation.liked })
}

// A user can delete only his own creations, so the query checks user_id also.
export const deleteCreation = async (req, res) => {
    const id = readId(req.params.id)

    const deleted = await sql`DELETE FROM creations WHERE id = ${id} AND user_id = ${req.userId} RETURNING id`

    if (!deleted.length) throw new AppError(404, 'This creation is not found.')
    res.json({ success: true, message: 'Deleted' })
}
