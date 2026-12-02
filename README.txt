HERBALTEA AI WEBSITE - OPENROUTER LIVE CHAT VERSION

WHAT'S INCLUDED
- Responsive herbal tea website (HTML/CSS/JavaScript)
- JavaScript preference-based tea recommendation engine
- Six sample herbal tea blends and product catalogue
- Browser-local shopping bag (LocalStorage)
- Live AI tea assistant powered by OpenRouter
- Netlify serverless function written in JavaScript (NOT Python)

IMPORTANT: THE LIVE CHAT NEEDS A PRIVATE API KEY
The OpenRouter API key is deliberately NOT included in this ZIP. Never place it in index.html or script.js, and never commit it to a public repository.

DEPLOY TO NETLIFY
1. Create an account at https://www.netlify.com/ if you do not already have one.
2. Put this project folder in a GitHub repository.
3. In Netlify, choose Add new project > Import an existing project and connect the repository.
4. Build settings: publish directory = . ; functions directory = netlify/functions. The included netlify.toml already defines these settings.
5. In Netlify: Site configuration > Environment variables, add:
      OPENROUTER_API_KEY = your OpenRouter API key
   Optional:
      OPENROUTER_MODEL = openrouter/auto
      SITE_URL = https://your-live-site-name.netlify.app
6. Save the variables and trigger a fresh deploy. Environment variables are available to functions after redeploy.
7. Open your deployed website and test the Tea Guide chat panel.

GET AN OPENROUTER API KEY
1. Visit https://openrouter.ai/ and sign in.
2. Create an API key in your OpenRouter dashboard.
3. Add credits or select a model/provider according to your usage and budget.
4. Copy the key into Netlify's environment variable settings. Do not send the key in chat or put it in this ZIP.

LOCAL PREVIEW
Opening index.html directly is enough to test the website, product catalogue, recommendation quiz and cart. The live chat function will NOT work from a file:// preview. To test the function locally, install Node.js and Netlify CLI, then run:
    npm install -g netlify-cli
    netlify dev
Set OPENROUTER_API_KEY in your local shell environment before starting Netlify Dev.

MODEL
The default model setting is openrouter/auto. You can override it with OPENROUTER_MODEL in Netlify environment variables using a model ID available in your OpenRouter account.

SAFETY / PRODUCTION NOTES
- The key stays server-side in the Netlify function.
- Set an appropriate spending limit on your OpenRouter key and monitor usage.
- For a public commercial launch, add abuse protection/rate limiting and review privacy disclosures.
- The assistant is informational only and must not be treated as medical advice.
- The shopping cart is a front-end demo; checkout/payment and order management are not connected.
