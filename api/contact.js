const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sends a single email via EmailJS Server-side REST API.
 */
async function sendEmailJs({ serviceId, templateId, publicKey, privateKey, templateParams }) {
  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: privateKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(errorText || `EmailJS request failed with status ${response.status}`);
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
    }
  }

  const { name = '', email = '', subject = '', message = '', botcheck = '' } = body || {};

  // Silently accept honeypot submissions without consuming EmailJS quota.
  if (botcheck) {
    return res.status(200).json({ success: true });
  }

  const trimmedName = String(name).trim();
  const trimmedEmail = String(email).trim();
  const trimmedSubject = String(subject).trim();
  const trimmedMessage = String(message).trim();

  if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in all required fields.',
    });
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const autoReplyTemplateId = process.env.EMAILJS_AUTOREPLY_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;

  if (!serviceId || !templateId || !publicKey || !privateKey) {
    return res.status(500).json({
      success: false,
      message: 'Contact form server is not configured yet.',
    });
  }

  const templateParams = {
    name: trimmedName,
    email: trimmedEmail,
    subject: trimmedSubject,
    message: trimmedMessage,
    reply_to: trimmedEmail,
  };

  try {
    await sendEmailJs({
      serviceId,
      templateId,
      publicKey,
      privateKey,
      templateParams,
    });

    let autoReplySent = false;
    if (autoReplyTemplateId) {
      try {
        await sendEmailJs({
          serviceId,
          templateId: autoReplyTemplateId,
          publicKey,
          privateKey,
          templateParams,
        });
        autoReplySent = true;
      } catch (autoReplyErr) {
        console.error('EmailJS auto-reply failed:', autoReplyErr);
      }
    }

    return res.status(200).json({ success: true, autoReplySent });
  } catch (err) {
    console.error('EmailJS submission failed:', err);
    return res.status(502).json({
      success: false,
      message: 'Unable to send your message right now. Please try again.',
    });
  }
}
