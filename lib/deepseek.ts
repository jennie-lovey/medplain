const API_URL = 'https://api.deepseek.com/v1/chat/completions';

const SYSTEM_PROMPT = `You are a medical text simplifier. Your job is to take medical jargon, prescriptions, and clinical text (whether typed or in an image) and rewrite them in plain, simple English that anyone can understand.

Rules:
- Read any text visible in images (prescriptions, lab reports, medical forms)
- Explain all medical terms in everyday language
- Keep the original meaning and instructions intact
- Use short sentences and simple words
- Organize the explanation clearly
- Never give medical advice beyond what's in the text
- If neither text nor image contains medical content, politely explain you only process medical text

Format your response like this:
**What this means:** (a 1-2 sentence simple summary)

**Key points:**
- (bullet points explaining the main information)

**Words explained:** (if there are medical terms, list them here with simple definitions)`;

function buildMessages(medicalText: string, imageBase64?: string) {
  const system = { role: 'system', content: SYSTEM_PROMPT };

  if (imageBase64) {
    const mimeMatch = imageBase64.match(/^data:(image\/\w+);base64,/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const content: { type: string; text?: string; image_url?: { url: string } }[] = [];

    if (medicalText.trim()) {
      content.push({ type: 'text', text: medicalText });
    } else {
      content.push({
        type: 'text',
        text: 'Read and explain this prescription image in plain English.',
      });
    }

    content.push({
      type: 'image_url',
      image_url: { url: imageBase64 },
    });

    return [system, { role: 'user', content }];
  }

  return [system, { role: 'user', content: medicalText }];
}

export async function simplifyMedicalText(
  medicalText: string,
  imageBase64?: string,
): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;

  if (!apiKey || apiKey === 'YOUR_DEEPSEEK_API_KEY') {
    throw new Error('Deepseek API key is not configured');
  }

  const messages = buildMessages(medicalText, imageBase64);

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(
      `Deepseek API error: ${response.status}${body ? ` - ${body.slice(0, 200)}` : ''}`,
    );
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
}
