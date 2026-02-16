# Private Knowledge Q&A

This is a simple mini-workspace I built for chatting with your own text files. It uses RAG (Retrieval-Augmented Generation) so the answers it gives are based only on the stuff you upload.

## What it does
- **Upload stuff**: You can drop in `.txt` files and see them in a list.
- **Ask questions**: Type in a question and get an answer derived from your documents.
- **See sources**: It shows you exactly which part of the file it used to answer you.
- **History**: Keeps track of the last 5 runs so you don't lose your spot.
- **Status page**: A quick way to see if the backend, DB, and Gemini are all connected and healthy.

## The tech inside
- **Frontend**: Next.js 16 (App Router) with Tailwind CSS 4 for the styles.
- **Backend**: Next.js API routes and `better-sqlite3` to handle the metadata and vectors locally.
- **LLM**: Using Google Gemini (Free Tier).

## How to run it

### Running it locally
1. **Clone the repo.**
2. **Install things**:
   ```bash
   npm install
   ```
3. **Setup environment**:
   Make a `.env` file and add your key:
   ```env
   GEMINI_API_KEY=your_key_here
   ```
   *You can get a free key at [Google AI Studio](https://aistudio.google.com/).*
4. **Fire it up**:
   ```bash
   npm run dev
   ```

### Using Docker
If you just want to run it via Docker:
1. `docker build -t private-knowledge-qa .`
2. `docker run -p 3000:3000 -e GEMINI_API_KEY=your_api_key private-knowledge-qa`

## Current state
- [x] Basic RAG functionality is working.
- [x] UI is responsive and has a dark mode.
- [x] Health checks are implemented.
- [ ] Only supports `.txt` files for now.
- [ ] No user login – keep it simple for local use.
- [ ] Vectors are stored in a simple local SQLite DB.
