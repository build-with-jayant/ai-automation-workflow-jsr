// JS Sanitiser & XML Tagger (v2) - Layer 1: Input Boundary
// n8n Code node | Mode: Run Once for All Items | Language: JavaScript
// Place directly after the Gmail Trigger (Simplify = OFF).
// Cleans every incoming email BEFORE the LLM sees it.
const MAX_CHARS = 4000;

const stripHtml = (h = '') => String(h)
  .replace(/<(style|script)[\s\S]*?<\/\1>/gi, '')
  .replace(/<[^>]+>/g, ' ');

const clean = (s = '') => String(s)
  .replace(/[­​-‏⁠-⁤⁦-⁩‪-‮﻿]/g, '') // invisible + bidi Unicode
  .replace(/<\s*\/?\s*untrusted_email[^>]*>/gi, '[STRIPPED_TAG]') // block delimiter breakout
  .replace(/[ \t]+/g, ' ')
  .trim()
  .slice(0, MAX_CHARS);

// Recipient is locked HERE from the trigger - the LLM never chooses it
const senderAddress = (e) => {
  const v = (e.from && e.from.value && e.from.value[0] && e.from.value[0].address) || (e.from && e.from.text) || e.From || '';
  const m = String(v).match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/);
  return m ? m[0].toLowerCase() : '';
};

return $input.all().map(({ json: e }, i) => {
  const subject = clean(e.subject || e.Subject || '');
  const body = clean(e.text || e.textPlain || stripHtml(e.html || e.textHtml) || e.snippet || '');
  const sender = senderAddress(e);

  return {
    json: {
      threadId: e.threadId,
      trustedSender: sender,
      email: { id: e.id, threadId: e.threadId, from: sender, subject, text: body },
      wrappedPayload: '<untrusted_email>\nSubject: ' + subject + '\nBody: ' + body + '\n</untrusted_email>'
    },
    pairedItem: { item: i }
  };
});
