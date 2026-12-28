-- One table keeps everything that users create.
-- Run this once in the Neon SQL editor when you set up a new database.
CREATE TABLE IF NOT EXISTS creations (
    id         SERIAL PRIMARY KEY,
    user_id    TEXT NOT NULL,                  -- Clerk user id
    prompt     TEXT NOT NULL,                  -- short title shown in the dashboard
    content    TEXT NOT NULL,                  -- text result, or the link of the image
    type       TEXT NOT NULL,                  -- article, blog-title, image, resume-review
    publish    BOOLEAN DEFAULT FALSE,          -- true = shown in the Community page
    likes      TEXT[] DEFAULT '{}',            -- ids of the users who liked it
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS creations_user_idx ON creations (user_id, created_at DESC);
