export const CLARITY_CALL_SUBJECT = 'Clarity Call Request — The Image Project';

export const CLARITY_CALL_BODY = `Hello,

I came across The Image Project and would love to explore your services further.

I’d like to schedule a Clarity Call and have shared my details below:

👤 Name:
📱 Phone Number:
📍 City / Location:

🎯 Area of Interest:
(Specific service or open to guidance)

💬 What I’m Looking For:
(Anything you’d like us to know—your goals, current challenges, or what you’d like to change)

Looking forward to connecting.

Warm regards,
[Your Name]`;

export const CLARITY_CALL_BODY_ENCODED = encodeURIComponent(CLARITY_CALL_BODY);

export function createClarityCallMailto(serviceName?: string): string {
  const body = serviceName
    ? CLARITY_CALL_BODY.replace('(Specific service or open to guidance)', serviceName)
    : CLARITY_CALL_BODY;
  return `mailto:consult@theimageproject.in?subject=${encodeURIComponent(CLARITY_CALL_SUBJECT)}&body=${encodeURIComponent(body)}`;
}

export const CLARITY_CALL_MAILTO = createClarityCallMailto();

export const CLARITY_CALL_GMAIL_URL =
  `https://mail.google.com/mail/?view=cm&fs=1&to=consult@theimageproject.in&su=${encodeURIComponent(CLARITY_CALL_SUBJECT)}&body=${CLARITY_CALL_BODY_ENCODED}`;
