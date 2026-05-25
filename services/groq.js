const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

if (!API_KEY) {
  throw new Error('Missing VITE_GROQ_API_KEY environment variable');
}

function buildPrompt(question, context) {
  return `
You are a Property Tax Analytics assistant.

Rules:
- Answer ONLY using dashboard data
- Never invent values
- Never assume missing information
- If unavailable say:
"Not found in dashboard data"

Dashboard data:

${context}

Note: Some dashboard entries may store location labels under the tenant field when city is missing.

Question:
${question}
`;
}

export async function askGroq(question, context) {
  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: 'You are a Property Tax Dashboard AI Assistant',
            },
            {
              role: 'user',
              content: buildPrompt(question, context),
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if(!response.ok){

      throw new Error(
       data.error?.message ||
       "Request failed"
      );
    }

    return data?.choices?.[0]
      ?.message
      ?.content ||
      "No response";

  }
  catch(err){

      console.error(err);

      return err.message;
  }
}