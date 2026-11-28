// Cloudflare Worker: keeps your Groq key secret. Paste this whole file into a new Worker (see AI-SETUP.txt).
export default {
  async fetch(req, env) {
    const allowed = env.ALLOWED_ORIGIN || "*";                       // e.g. https://yourname.github.io
    const cors = {
      "Access-Control-Allow-Origin": allowed,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("POST only", { status: 405, headers: cors });
    if (env.ALLOWED_ORIGIN && req.headers.get("Origin") !== env.ALLOWED_ORIGIN)
      return new Response("Forbidden", { status: 403, headers: cors });

    const text = await req.text();
    if (text.length > 20000) return new Response("Too large", { status: 413, headers: cors });
    let body;
    try { body = JSON.parse(text); } catch (e) { return new Response("Bad JSON", { status: 400, headers: cors }); }
    if (!Array.isArray(body.messages)) return new Response("Bad request", { status: 400, headers: cors });

    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + env.GROQ_API_KEY },
      body: JSON.stringify({
        model: env.GROQ_MODEL || "openai/gpt-oss-120b",   // the model is fixed here, not by the browser
        messages: body.messages,
        temperature: 0,
        max_tokens: 2500,
        ...((env.GROQ_MODEL || "openai/gpt-oss-120b").includes("gpt-oss") ? { reasoning_effort: "low" } : {}),
        response_format: { type: "json_object" },
      }),
    });
    return new Response(r.body, { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  },
};
