const CLARITY_CALL_SUBJECT = 'Clarity Call Request — The Image Project';

const CLARITY_CALL_BODY = `Hello,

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

const clarityCallDraft = { subject: CLARITY_CALL_SUBJECT, body: CLARITY_CALL_BODY };
export const CLARITY_CALL_MAILTO = createEnquiryMailto(clarityCallDraft);

function createGmailComposeUrl(draft: EmailDraft): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=consult@theimageproject.in&su=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
}

export const CLARITY_CALL_GMAIL_URL = createGmailComposeUrl(clarityCallDraft);

interface EmailDraft {
  subject: string;
  body: string;
}

const PERSONAL_STYLING_EVENT_SHOPPING_DRAFT: EmailDraft = {
  subject: 'Personal Styling and Event Shopping enquiry: [Your Name]',
  body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Personal Styling / Event Shopping service.
I have an occasion coming up and I’d rather not spend three weekends and a small fortune getting it wrong.

Occasion: [What it’s for]
Event date: [Date]
Budget range: [Optional]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
};

const SERVICE_ENQUIRY_EMAIL_DRAFTS = {
  'korean-colour-analysis': {
    subject: 'Korean Colour Analysis enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Korean Colour Analysis service.
I own a lot of clothes and somehow still wear the same three colours. I’d like to find out which ones actually love me back.

Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'body-shape-analysis': {
    subject: 'Body Shape Assessment enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Body Shape Assessment service.
I’d like to understand my proportions instead of arguing with them.

Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'face-shape-analysis': {
    subject: 'Face Shape Evaluation enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Face Shape Evaluation service.
Glasses, hairstyle and necklines - Small details, big difference. I’d like to get them right.

Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'power-dressing-professional-image': {
    subject: 'Power Dressing enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Power Dressing service.
My work speaks for itself. I’d like my wardrobe to say the same thing before I do.

Role / industry: [What you do]
Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'image-consultant': {
    subject: 'Presence and Image Edit enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Presence & Image Edit service.
I want my image, presence and the way I show up to finally tell the story I want the world to see.

What you’d like to work on: [Work, social, a new chapter, anything]
Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'find-your-personal-style': {
    subject: 'Signature Style Discovery enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Signature Style Discovery service.
My wardrobe has a lot of personality. Unfortunately, about six different ones. I’d like to find mine.

Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'wardrobe-audit-style-reset': {
    subject: 'Style Reset enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in your Style Reset service.
I’m ready to hit reset on my style, rediscover what feels like me, and step into a new version of myself without losing my authenticity.

What’s prompting the reset: [New job, new city, life change, just time]
Preferred dates: [A few dates or days that work]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
  'event-styling': PERSONAL_STYLING_EVENT_SHOPPING_DRAFT,
  'personal-shopper': PERSONAL_STYLING_EVENT_SHOPPING_DRAFT,
  'bridal-styling': {
    subject: 'The Wedding Edit enquiry: [Your Name]',
    body: `Hi The Image Project team,

I’m [Your Name] and I’m interested in The Wedding Edit.
There’s a wedding coming up and every photo will last a lifetime. I’d like to look like myself, only at my very best.

Wedding date: [Date]
I am: [The couple / Family / Wedding party / Guest]
Number of people: [How many need styling]
Additional comments: [Anything you’d like us to know]

Best regards,
[Your Name]
[Phone]`,
  },
} satisfies Record<string, EmailDraft>;

const B2B_ENQUIRY_EMAIL_DRAFTS = {
  'brand-partnership': {
    subject: 'Partnership Enquiry | [Brand Name] × The Image Project',
    body: `Hi The Image Project team,

I'm [Your Name], [Designation] at [Brand Name].
We make what people buy. You make sure it actually suits them. That sounds like a partnership waiting to happen.
We'd like to explore working together.

A little about what we have in mind: [Additional comments – Tell us about your brand, the kind of collaboration you have in mind, campaign objectives, timelines or anything else you would like us to know.]`,
  },
  'corporate-enquiry': {
    subject: 'Corporate training enquiry| [Company Name] x The Image Project',
    body: `Hi The Image Project team,
I'm [Your Name], [Designation] at [Company Name].
We've invested in our team's skills. Now we'd like to invest in how they show up. We'd like to explore working together.

A little about what we have in mind: [Additional comments – Tell us about your company, the gap you have identified and looking forward to solve, objectives, timelines or anything else you would like us to know.]`,
  },
} satisfies Record<string, EmailDraft>;

function createEnquiryMailto(draft: EmailDraft): string {
  return `mailto:consult@theimageproject.in?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
}

export type ServiceEnquiryDraftKey = keyof typeof SERVICE_ENQUIRY_EMAIL_DRAFTS;
type B2BEnquiryDraftKey = keyof typeof B2B_ENQUIRY_EMAIL_DRAFTS;

export function createServiceEnquiryMailto(key: ServiceEnquiryDraftKey): string {
  return createEnquiryMailto(SERVICE_ENQUIRY_EMAIL_DRAFTS[key]);
}

export function createB2BEnquiryMailto(key: B2BEnquiryDraftKey): string {
  return createEnquiryMailto(B2B_ENQUIRY_EMAIL_DRAFTS[key]);
}

export function createB2BEnquiryGmailUrl(key: B2BEnquiryDraftKey): string {
  return createGmailComposeUrl(B2B_ENQUIRY_EMAIL_DRAFTS[key]);
}
