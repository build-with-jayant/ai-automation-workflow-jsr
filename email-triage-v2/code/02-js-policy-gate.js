// JS Policy Gate (v2) - Layer 3: Deterministic Execution Control
// n8n Code node | Mode: Run Once for All Items | Language: JavaScript
// Place directly after the Basic LLM Chain, before the Validation Router (IF on is_valid).
// The LLM only PROPOSES. This code decides what is allowed to happen.
const ALLOWED_CATEGORIES = ['sales', 'support', 'billing', 'other'];
const ALLOWED_URGENCY = ['high', 'medium', 'low'];
const ALLOWED_DOMAINS = ['yourcompany.com']; // TODO: replace with your own website domain(s)
const MIN_CONFIDENCE = 0.80;
const MAX_DRAFT = 2000;

const parse = (j) => {
  let o = (j && j.output !== undefined) ? j.output : j;
  if (typeof o === 'string') {
    try { o = JSON.parse(o.replace(/```(json)*/g, '').trim()); } catch (err) { return null; }
  }
  return (o && typeof o === 'object' && !Array.isArray(o)) ? o : null;
};

return $input.all().map((item, i) => {
  const src = $('JS Sanitiser & XML Tagger').itemMatching(i).json; // trusted values from the trigger
  const data = parse(item.json);
  const errors = [];

  if (!data) {
    errors.push('Missing or invalid AI JSON object');
  } else {
    if (!ALLOWED_CATEGORIES.includes(data.category)) errors.push('Invalid category: ' + data.category);
    if (!ALLOWED_URGENCY.includes(data.urgency)) errors.push('Invalid urgency: ' + data.urgency);
    if (typeof data.confidence !== 'number' || !Number.isFinite(data.confidence) || data.confidence < MIN_CONFIDENCE || data.confidence > 1) {
      errors.push('Low or invalid confidence: ' + data.confidence);
    }
    if (typeof data.summary !== 'string' || !data.summary.trim()) errors.push('Summary is missing or empty');
    if (data.injection_suspected === true) errors.push('Model flagged suspected prompt injection');
  }

  const draft = String((data && data.draft_reply) || '');
  if (draft.trim().length < 20) errors.push('Draft reply too short or empty');
  if (draft.length > MAX_DRAFT) errors.push('Draft reply too long');
  if (/!\[[^\]]*\]\([^)]*\)|<img\b/i.test(draft)) errors.push('Image embed blocked (exfiltration risk)');

  const urls = draft.match(/https?:\/\/[^\s)>"']+/gi) || [];
  for (const raw of urls) {
    let host = '';
    try { host = new URL(raw).hostname.replace(/^www\./, ''); }
    catch (err) { errors.push('Malformed URL: ' + raw); continue; }
    if (!ALLOWED_DOMAINS.some(d => host === d || host.endsWith('.' + d))) errors.push('Unapproved outbound URL: ' + host);
  }

  if (!src.trustedSender) errors.push('No verified sender address');

  return {
    json: {
      email: src.email,
      recipient: src.trustedSender, // locked from the trigger, never from the LLM
      threadId: src.threadId,
      ai_output: data,
      category: data ? data.category : null,
      urgency: data ? data.urgency : null,
      confidence: data ? data.confidence : null,
      summary: data ? data.summary : null,
      injection_suspected: data ? data.injection_suspected === true : null,
      draft_reply: draft || null,
      is_valid: errors.length === 0,
      validation_errors: errors
    },
    pairedItem: { item: i }
  };
});
