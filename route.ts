import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI generation is not connected yet. Add an API key to the server environment to enable real generations." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const prompt = String(body.prompt || "").trim().slice(0, 1800);
    const garment = String(body.garment || "apparel").slice(0, 80);
    const style = String(body.style || "editorial").slice(0, 80);
    const color = String(body.color || "neutral").slice(0, 80);

    if (prompt.length < 8) {
      return NextResponse.json({ error: "Please enter a more detailed design idea." }, { status: 400 });
    }

    const finalPrompt = [
      "Create an original fashion design concept image for a clothing design studio.",
      `Garment: ${garment}. Creative direction: ${style}. Colour direction: ${color}.`,
      `User concept: ${prompt}.`,
      "Show one complete garment clearly, centered, with realistic fabric texture and considered construction details.",
      "Premium fashion editorial product photography, clean warm-ivory studio background, soft natural shadows.",
      "No brand logos, no copyrighted characters, no watermarks, no text, no extra garments, no people."
    ].join(" ");

    const upstream = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt: finalPrompt,
        size: "1024x1024",
        quality: "low",
        n: 1
      })
    });

    const result = await upstream.json();
    if (!upstream.ok) {
      const detail = result?.error?.message || "The image provider could not complete the request.";
      return NextResponse.json({ error: detail }, { status: upstream.status });
    }

    const b64 = result?.data?.[0]?.b64_json;
    if (!b64) {
      return NextResponse.json({ error: "The provider returned no image. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ image: `data:image/png;base64,${b64}` });
  } catch {
    return NextResponse.json({ error: "Unable to generate right now. Please try again." }, { status: 500 });
  }
}
