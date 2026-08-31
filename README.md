# AI Learning Roadmap Generator

Netlify-compatible AI Learning Roadmap Generator.

## Deploy

1. Upload this folder to GitHub.
2. Import the repository into Netlify.
3. In Netlify, open:
   Site configuration -> Environment variables
4. Add:
   - Key: GROQ_API_KEY
   - Value: your NEW Groq API key
5. Redeploy the site.

The Groq key is used only by the Netlify Function and is not exposed in the browser.
