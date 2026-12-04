// ElevenLabs text-to-speech proxy for the Quintero demo pages.
// The ELEVENLABS_API_KEY secret stays server-side; browsers only send text.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const DEFAULT_VOICE_ES = "pFczPTnnMqLjRXTBERTS";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  try {
    const key = Deno.env.get("ELEVENLABS_API_KEY");
    if (!key) {
      return new Response(JSON.stringify({ error: "TTS no disponible" }), { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const { text, voice_id } = await req.json();
    const clean = typeof text === "string" ? text.replace(/\s+/g, " ").trim().slice(0, 600) : "";
    if (!clean) {
      return new Response(JSON.stringify({ error: "Falta el texto" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(String(voice_id || DEFAULT_VOICE_ES))}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: { "xi-api-key": key, "Content-Type": "application/json" },
        body: JSON.stringify({
          text: clean,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true },
        }),
      },
    );
    if (!upstream.ok) {
      return new Response(JSON.stringify({ error: "TTS no disponible" }), { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    return new Response(upstream.body, {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  } catch (_err) {
    return new Response(JSON.stringify({ error: "TTS no disponible" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
