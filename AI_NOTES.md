# My AI Notes

I built this app manually, but I used **ChatGPT (GPT-4o)** for a few specific snippets and to help me troubleshoot some environment-level errors that were slowing me down.

## How I used AI
- **UI & CSS**: I used it to generate the specific radial gradient and glassmorphism styles for the landing page – it's faster than writing complex CSS by hand.
- **Math Snippets**: Asked for a clean implementation of cosine similarity in JS to use for the local vector search.
- **Debugging**: It was helpful for figuring out the exact model IDs for Gemini's free tier when I kept getting 404s.
- **Boilerplate**: I had it generate a basic Dockerfile to save some time on the configuration.

## What I did myself
I handled the entire project architecture, the Next.js App Router logic, the SQLite database integration, and the RAG logic. I also did all the testing and made sure the health checks were accurately reflecting the system state.

## LLM Choice
I went with **Google Gemini (Free Tier)** via Google AI Studio. 

