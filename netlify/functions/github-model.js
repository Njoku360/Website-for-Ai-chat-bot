export async function handler(event, context) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Allow': 'POST',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error: 'Method not allowed' })
    }
  }

  const token = process.env.GITHUB_API_TOKEN
  if (!token) {
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error: 'Missing GITHUB_API_TOKEN environment variable' })
    }
  }

  let payload
  try {
    payload = JSON.parse(event.body || '{}')
  } catch (err) {
    return {
      statusCode: 400,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ error: 'Invalid JSON body' })
    }
  }

  const response = await fetch('https://models.github.ai/inference/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: payload.model || 'openai/GPT-4o-mini',
      messages: payload.messages || [],
      temperature: payload.temperature ?? 0.9,
      top_p: payload.top_p ?? 0.1,
      max_tokens: payload.max_tokens ?? 256
    })
  })

  const data = await response.json()
  return {
    statusCode: response.ok ? 200 : response.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify(data)
  }
}
