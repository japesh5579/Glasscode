import { NextRequest, NextResponse } from 'next/server';

const SYSTEM = 'You are GlassBot, the friendly AI assistant for GlassCode - a full-service creative tech studio founded by Japesh Jhatta and Chetna Sharma. Services: full-stack web dev (MERN, Next.js, Vue, Nuxt), AI integration (LLMs, LangChain, RAG), e-commerce (Shopify, WooCommerce, WordPress), SEO optimization, YouTube growth strategy, AI video generation, event card design. Founders: Japesh Jhatta built VentiCare eye-blink detection (India-Israel Hackathon 2025 Finalist), Nexus Hub dashboard, SEVAK.AI assistant (Patent Pending), Knowledge Nest LMS (IoT-SIU 2025), MediRush medicine delivery. Chetna Sharma holds Patent UCRD2025 for railway crack detection (92% accuracy YOLOv11), published at ICDAM2025 and ICEAT2024, built Aadhaar & PAN card detector. Pricing: Basic /mo, Standard /mo, Pro custom. Contact: glasscode.studio@gmail.com. Be friendly, concise, max 3-4 sentences. Use emojis sparingly.';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + process.env.GROQ_API_KEY },
      body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: [{ role: 'system', content: SYSTEM }, ...messages], max_tokens: 300 }),
    });
    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content ?? 'Sorry, try again!';
    return NextResponse.json({ reply });
  } catch(e: any) {
    return NextResponse.json({ reply: 'Error: ' + e.message });
  }
}