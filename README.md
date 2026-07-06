# AI Chat Project

A web-based chat application that integrates with GitHub's AI models API through a Netlify serverless backend.

## Project Overview

This project provides a user-friendly interface for interacting with AI models hosted on GitHub. It features a frontend built with HTML, CSS, and JavaScript, with a Netlify serverless function that securely proxies requests to the GitHub Models API.

## Project Structure

```
Aichat-project/
├── index.html              # Main HTML file
├── css/                    # Stylesheets
│   ├── normalize.css      # CSS normalization
│   ├── reset.css          # CSS reset
│   └── style.css          # Main styles
├── js/                     # JavaScript files
│   ├── main.js            # Main application logic
│   └── ai_practice.js     # AI interaction utilities
├── img/                    # Image assets
├── netlify/                # Netlify configuration
│   ├── toml               # Netlify configuration file
│   └── functions/         # Serverless functions
│       └── github-model.js # GitHub Models API proxy
└── README.md              # This file
```

## Prerequisites

Before running this project, you'll need:

- A GitHub API token with access to the GitHub Models API
- Node.js (for local development)
- Netlify CLI (for testing serverless functions locally)

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the project root or set up environment variables in Netlify:

```
GITHUB_API_TOKEN=your_github_api_token_here
```

**Important:** Never commit your API token to version control. Add `.env` to your `.gitignore` file.

### 2. Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your environment variables (see above)

3. Deploy or test locally with Netlify CLI:
   ```bash
   netlify dev
   ```

### 3. Netlify Deployment

1. Connect your repository to Netlify
2. Set the `GITHUB_API_TOKEN` environment variable in Netlify's dashboard (Settings → Build & Deploy → Environment)
3. Deploy your project

## API Endpoint

The serverless function at `netlify/functions/github-model.js` provides the following:

- **Endpoint:** `/.netlify/functions/github-model`
- **Method:** POST
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer {GITHUB_API_TOKEN}` (handled by the server)

### Request Body

```json
{
  "model": "openai/GPT-4o-mini",
  "messages": [
    {"role": "user", "content": "Your message here"}
  ],
  "temperature": 0.9,
  "top_p": 0.1,
  "max_tokens": 256
}
```

### Response

The API returns the GitHub Models API response directly as JSON.

## Usage

1. Open `index.html` in your browser (or navigate to your deployed Netlify URL)
2. Enter your chat message
3. The frontend will send the request to the Netlify serverless function
4. The function proxies the request to GitHub's Models API
5. The response is returned and displayed in the chat interface

## Features

- Clean, responsive UI for AI chat interactions
- Secure API token handling via serverless function
- Error handling for missing environment variables and invalid requests
- CORS support for cross-origin requests

## Error Handling

The API handles the following scenarios:

- **405 Method Not Allowed:** Only POST requests are accepted
- **500 Missing Token:** `GITHUB_API_TOKEN` environment variable is not set
- **400 Invalid JSON:** Request body contains invalid JSON

## Troubleshooting

### "Missing GITHUB_API_TOKEN environment variable"
- Ensure you've set the `GITHUB_API_TOKEN` environment variable
- Check that the token is valid and has the necessary permissions
- In Netlify, verify the variable is set in Settings → Build & Deploy → Environment

### CORS Errors
- The API includes `'Access-Control-Allow-Origin': '*'` headers to allow requests from any origin
- Check your browser's console for specific error messages

### Chat Not Responding
- Verify that the Netlify function is deployed and accessible
- Check the browser's Network tab to see the actual API response
- Ensure your GitHub API token is valid

## Development Notes

- The project uses vanilla JavaScript (no frameworks)
- The serverless function is built with Node.js
- CSS uses a mobile-first responsive design approach

## License

[Add your license information here]

## Support

For issues or questions, please open an issue in the repository.
