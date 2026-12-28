# NeuroVerse AI

Six AI tools in one website. Write articles and blog titles, make images, remove a background or an object from a photo, and get your resume reviewed.

**Live site:** https://neuroverse-ai-blond.vercel.app/

**Video of the first version:** https://drive.google.com/file/d/1XCuUwn24CenQydvDWCmekKhsERpMIKEd/view

![Home page](client/public/preview.png)

## What it does

| Tool | You give | You get | Service used |
| --- | --- | --- | --- |
| Write article | A topic and a length | A full article with headings | Google Gemini |
| Blog titles | A keyword and a category | Six titles | Google Gemini |
| Make image | A description and a style | A picture | Clipdrop (Pollinations as backup) |
| Remove background | A photo | The same photo with a transparent background | Cloudinary AI |
| Remove object | A photo and the name of the object | The photo without that object | Cloudinary AI |
| Review resume | A PDF | A score, strengths, problems and tips | Google Gemini |

Every result is saved in the user's **Dashboard**. Images can also be shared in **Community**, where other users can like them.

A free account can use the tools 10 times a day. The Premium plan has no limit. Plans run in Clerk test mode, so no real money is charged.

## How one request works

```
Browser (React)
   |  sends the text or photo with the Clerk login token
   v
Server (Node.js, Express)
   |  1. auth        checks the login token
   |  2. checkLimit  checks the free uses
   v
AI service (Gemini, Clipdrop or Cloudinary)
   |
   v
PostgreSQL (Neon)   saves the result in the "creations" table
   |
   v
Browser shows the result
```

## Built with

- **Frontend:** React, React Router, Tailwind CSS, Vite
- **Backend:** Node.js, Express
- **Database:** PostgreSQL on Neon
- **Login and plans:** Clerk
- **Images:** Cloudinary
- **Hosting:** Vercel

## Folders

```
client/src
  tools.js        list of the six tools, used by every page
  pages/          one file for each page
  components/     parts used by many pages (ToolLayout, Sidebar, FilePicker...)
  lib/            useApi (calls the server), useTool (loading, error, result), files (photo and PDF helpers)

server
  server.js       starts Express and joins everything
  routes/         addresses of the API
  middlewares/    auth.js (login and free limit), error.js (all errors come here)
  controllers/    the work of each tool, dashboard, community and health check
  configs/        settings (names of the keys), connections to Gemini, Clipdrop, Cloudinary and PostgreSQL
```

## Run it on your computer

You need Node.js 22 and free accounts on Neon, Clerk, Google AI Studio, Clipdrop and Cloudinary.

1. Get the code.

   ```bash
   git clone https://github.com/DHANDEAJAYKUMAR/NEUROVERSE_AI.git
   cd NEUROVERSE_AI
   ```

2. Create the table: run `server/configs/schema.sql` in the Neon SQL editor.

3. Start the server.

   ```bash
   cd server
   npm install
   cp .env.example .env     # then fill your own keys in .env
   npm run dev
   ```

4. Start the website in a second terminal.

   ```bash
   cd client
   npm install
   npm run dev
   ```

Open http://localhost:5173. To check that the database, login, AI and photo keys are working, open http://localhost:3000/api/health.

## API

All addresses except the health check need a Clerk login token.

| Method | Address | Work |
| --- | --- | --- |
| POST | `/api/ai/generate-article` | Write an article |
| POST | `/api/ai/generate-blog-title` | Six blog titles |
| POST | `/api/ai/generate-image` | Make an image |
| POST | `/api/ai/remove-image-background` | Remove the background |
| POST | `/api/ai/remove-image-object` | Remove one object |
| POST | `/api/ai/resume-review` | Review a resume PDF |
| GET | `/api/user/get-user-creations` | My saved results and today's free uses left |
| DELETE | `/api/user/delete-creation/:id` | Delete my result |
| GET | `/api/user/get-published-creations` | Images in Community |
| POST | `/api/user/toggle-like-creation` | Like or unlike an image |
| GET | `/api/health` | Shows what is working |

## Author

Ajay Kumar Dhande, https://github.com/DHANDEAJAYKUMAR
