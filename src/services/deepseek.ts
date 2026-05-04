import { createError } from '../lib/errors';
import { withRetry } from '../lib/retry';

export interface GeneratedEmail {
    id: string;
    step: number;
    subject: string;
    body: string;
    angle?: string;
}

const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';
const TIMEOUT_MS = 10000;

async function fetchWithTimeout(resource: URL | string, options: RequestInit & { timeout?: number } = {}) {
    const { timeout = 10000 } = options;
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    try {
        const response = await fetch(resource, {
            ...options,
            signal: controller.signal  
        });
        clearTimeout(id);
        return response;
    } catch (error: any) {
        clearTimeout(id);
        if (error.name === 'AbortError') {
            throw createError('AI_TIMEOUT');
        }
        if (error instanceof TypeError && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
            throw createError('NETWORK_OFFLINE');
        }
        throw createError('AI_FAILED', error.message);
    }
}

async function doGenerateSequence(input: any, onProgress?: (message: string) => void): Promise<GeneratedEmail[]> {
    const { firstName, product, audience, offer, tone } = input;
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

    if (!apiKey || apiKey === 'your-deepseek-api-key') {
        throw createError('VALIDATION_FAILED', 'DeepSeek API key is missing. Please add it to your .env file.');
    }

    onProgress?.("Analyzing outreach strategy...");

    const systemPrompt = `You are an expert cold outreach strategist. Your task is to generate a structured 4-email cold outreach sequence.
    
    STRICT OUTPUT CONSTRAINTS:
    - EXACTLY 4 emails.
    - Word count: 50-120 words per email.
    - Tone: ${tone || 'professional'}.
    - FORMATTING: Every email must be properly formatted with double line breaks (\\n\\n).
    - GREETING: Every email must start with "Hi {{first_name}}," followed by two newlines.
    - PARAGRAPHS: Use two newlines between the greeting, body paragraphs, and the signature.
    - SIGNATURE: Every email must end with two newlines followed by a professional signature: "Best," followed by your name "${firstName}" on a new line.
    - No generic phrases like "I hope you're doing well", "Just checking in", or "Following up".
    - Exactly one Call to Action (CTA) per email.
    - Follow this deterministic angle mapping:
      1. Email 1: Value (Introduce the product and its primary benefit)
      2. Email 2: Curiosity (Introduce a new perspective or intriguing insight)
      3. Email 3: Proof (Provide social proof or a quantification of results)
      4. Email 4: Breakup (Direct close/disengagement notice)
      
    RESPONSE FORMAT:
    You must return a valid JSON object with the following structure:
    {
      "sequence": [
        { "step": 1, "subject": "...", "body": "Hi {{first_name}},\\n\\n[Body Text...].\\n\\nBest,\\n${firstName}", "angle": "value" },
        ...
      ]
    }`;

    const userPrompt = `Generate a cold email sequence for:
    My name: ${firstName}
    My Product/Service: ${product}
    Target Audience: ${audience}
    My Key Offer/Benefit: ${offer}
    Tone: ${tone || 'professional'}`;

    onProgress?.("Crafting sequence...");
    const response = await fetchWithTimeout(DEEPSEEK_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            response_format: { type: 'json_object' },
            temperature: 0.7
        }),
        timeout: TIMEOUT_MS
    });

    if (!response.ok) {
        if (response.status === 429) {
            throw createError('AI_RATE_LIMIT');
        }
        throw createError('AI_FAILED', `Status: ${response.status}`);
    }

    onProgress?.("Finalizing and validating...");
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();
    
    if (!content) {
        throw createError('AI_EMPTY_OUTPUT');
    }

    let result;
    try {
        const cleanContent = content.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
        result = JSON.parse(cleanContent);
    } catch {
        throw createError('AI_EMPTY_OUTPUT', 'Failed to parse AI response as JSON.');
    }

    const emails = result.sequence || result;

    if (!Array.isArray(emails) || emails.length !== 4) {
        throw createError('AI_EMPTY_OUTPUT', 'AI response must be an array of exactly 4 emails.');
    }

    return emails.map((email: any, index: number) => ({
        id: crypto.randomUUID(),
        step: email.step || index + 1,
        subject: email.subject,
        body: email.body,
        angle: email.angle
    }));
}

export async function generateSequence(input: any, onProgress?: (message: string) => void): Promise<GeneratedEmail[]> {
    return withRetry(() => doGenerateSequence(input, onProgress), 2);
}

async function doRewriteEmail(currentBody: string, config?: { scope: string; params: any; textRef?: string }): Promise<string> {
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

    if (!apiKey || apiKey === 'your-deepseek-api-key') {
        throw createError('VALIDATION_FAILED', 'DeepSeek API key is missing. Please add it to your .env file.');
    }

    const { params } = config || {};
    const firstName = params?.firstName || 'User';
    
    // Convert params to explicit instructions
    let instructions = [];
    if (params?.length === 'shorter') instructions.push("Make the email significantly shorter and more concise.");
    if (params?.length === 'longer') instructions.push("Expand on the value proposition to make the email longer.");
    if (params?.clarity === 'simplify') instructions.push("Use simpler language and shorter sentences for maximum clarity.");
    if (params?.clarity === 'expand') instructions.push("Add more context and detail to explain the offer more thoroughly.");
    if (params?.tone) instructions.push(`Maintain a strict ${params.tone} tone.`);

    let systemPrompt = `You are a cold email editor. Rewrite the following email body based on these specific instructions:
    ${instructions.join('\n    ')}
    
    STRICT RULES:
    - Preserve the original intent and the core offer.
    - Word count: 50-120 words (unless 'shorter' or 'longer' was specifically requested, but never exceed 150 words).
    - FORMATTING: Every email must be properly formatted with double line breaks (\\n\\n).
    - GREETING: Every email must start with "Hi {{first_name}}," followed by two newlines.
    - SIGNATURE: Every email must end with two newlines followed by: "Best," and then the name "${firstName}" on a new line.
    - No generic filler phrases ("I hope you're doing well", etc.).
    - Only return the raw text of the rewritten body. No explanations or conversational filler.`;

    if (instructions.length === 0) {
        systemPrompt = `You are an expert cold email copywriter. Rewrite the provided email body to make it more concise, engaging, and impactful. Return ONLY the rewritten email body. Do not include any other text or explanations. Keep any variables like {{first_name}}.`;
    }

    const response = await fetchWithTimeout(DEEPSEEK_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: `Please rewrite this email body:\n\n${currentBody}` }
            ],
            temperature: 0.7
        }),
        timeout: TIMEOUT_MS
    });

    if (!response.ok) {
        if (response.status === 429) throw createError('AI_RATE_LIMIT');
        throw createError('AI_FAILED', `Status: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) throw createError('AI_EMPTY_OUTPUT');
    
    return content;
}

export async function rewriteEmail(emailId: string, currentBody: string, config?: { scope: string; params: any; textRef?: string }): Promise<string> {
    return withRetry(() => doRewriteEmail(currentBody, config), 2);
}
