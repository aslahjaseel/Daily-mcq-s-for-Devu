/* Settings for score tracking. */
window.DEVU_CONFIG = {
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdQzYxSHN_DQXyQHJjitW9NkyGm_YMKLThAw2syKYIqbVBxZg/formResponse",
  fields: { day:"entry.554501576", topic:"entry.1879219773", score:"entry.204739612", total:"entry.656603949", percent:"entry.1907036550", mins:"entry.700773288", wrong:"entry.765289496" },
  whatsapp: "919207801456",
  // AI examiner for written answers. Best: put your Cloudflare Worker address in endpoint (key stays hidden). See AI-SETUP.txt
  ai: { key: "", endpoint: "", model: "openai/gpt-oss-120b" }   // easiest: paste your gsk_ key between the quotes of key
};
