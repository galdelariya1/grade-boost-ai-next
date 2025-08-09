export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { text, voiceId } = await request.json();
    if (!text || typeof text !== "string") {
      return Response.json({ error: "Missing 'text'" }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Server is missing ELEVENLABS_API_KEY" },
        { status: 500 }
      );
    }

    // Use voiceId from request or from env; avoid hardcoded fallback
    const resolvedVoiceId =
      (voiceId as string) || process.env.ELEVENLABS_VOICE_ID;
    if (!resolvedVoiceId) {
      return Response.json(
        {
          error:
            "Missing voice id. Set ELEVENLABS_VOICE_ID in env or pass voiceId in the request body.",
        },
        { status: 400 }
      );
    }
    const elevenUrl = `https://api.elevenlabs.io/v1/text-to-speech/${resolvedVoiceId}`;

    const elevenRes = await fetch(elevenUrl, {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text,
        // Use multilingual model for better Hebrew support
        model_id: "eleven_multilingual_v2",
        optimize_streaming_latency: 2,
        voice_settings: {
          stability: 0.4,
          similarity_boost: 0.5,
        },
      }),
    });

    if (!elevenRes.ok) {
      const msg = await elevenRes.text().catch(() => "");
      return new Response(msg || "TTS provider error", { status: 502 });
    }

    const audioBuffer = await elevenRes.arrayBuffer();
    return new Response(Buffer.from(audioBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (err: any) {
    const message = err?.message || "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}
