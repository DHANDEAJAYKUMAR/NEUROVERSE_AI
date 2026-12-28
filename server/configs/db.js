import { neon } from '@neondatabase/serverless'

let connection

// Used like this: await sql`SELECT * FROM creations WHERE id = ${id}`
// The values inside ${} are sent separately from the query, so SQL injection is not possible.
const sql = (query, ...values) => {
    connection = connection || neon(process.env.DATABASE_URL)
    return connection(query, ...values)
}

export default sql
