export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  promise: string;
  directAnswer: string;
  intro: string[];
  pairLabel: string;
  pairSeparator: string;
  pairSuffix: string;
  edits?: string[][];
  teams?: string;
  bookingText: string;
  bookingPrompt: string;
  button: string;
  quickFacts: Array<{ label: string; value: string }>;
  whoItsFor: string[];
  sessionSteps: Array<{ title: string; description: string }>;
  deliverablesIntro: string;
  deliverables: Array<{ title: string; description: string }>;
  results: Array<{ title: string; description: string }>;
  faqs: ServicePageFaq[];
  bookingLine: string;
}

// Source: The Image Project Service Page Content SEO and AEO v3.docx, sections 1–10.
export const servicePageContent: Record<string, ServicePageContent> = {
  "korean-colour-analysis": {
    "promise": "Discover the colours that were made for you.",
    "directAnswer": "Korean colour analysis is a personal colour consultation that finds the shades that bring your skin, eyes and hair to life. Using coloured fabric drapes, we identify your colour season and your most flattering palette.",
    "intro": [
      "You leave with a personalised palette for clothing, makeup, jewellery and hair colour."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Anyone who wants to wear colour with confidence"
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad or online."
      },
      {
        "label": "Duration",
        "value": "45–120 minutes."
      },
      {
        "label": "You receive",
        "value": "Your colour season, personal palette, metal and makeup guidance, and a digital colour guide."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "Some colours make you glow; others make you look tired.",
      "You own clothes you love but rarely wear.",
      "You’re unsure whether gold, silver or rose gold suits you.",
      "Makeup and grooming choices feel like trial and error.",
      "You’re planning a wedding, photoshoot or wardrobe refresh.",
      "You default to black, white and grey."
    ],
    "sessionSteps": [
      {
        "title": "Preparation",
        "description": "Arrive without makeup, hair tied back, in a plain white top."
      },
      {
        "title": "Undertone",
        "description": "We test warm and cool drapes under daylight-balanced light."
      },
      {
        "title": "Depth, clarity and contrast",
        "description": "We compare light and deep, clear and muted, high and low contrast."
      },
      {
        "title": "Your colour season",
        "description": "We identify your Korean colour season and subtype."
      }
    ],
    "deliverablesIntro": "A season is only the start. You receive a palette you can use every day.",
    "deliverables": [
      {
        "title": "Colour season and subtype",
        "description": "Your result, and why it suits you."
      },
      {
        "title": "Personal palette",
        "description": "Your best neutrals, accents and festive shades."
      },
      {
        "title": "Colours to wear with care",
        "description": "How to wear them away from your face."
      },
      {
        "title": "Metals and jewellery",
        "description": "Gold, silver or rose gold, plus polki, kundan and pearls."
      },
      {
        "title": "Makeup and grooming",
        "description": "Lip, blush, kajal, brow and beard tones."
      },
      {
        "title": "Hair colour direction",
        "description": "Shades that suit your natural colouring."
      },
      {
        "title": "Digital colour guide",
        "description": "Swatches to use while you shop."
      }
    ],
    "results": [
      {
        "title": "You look fresher and brighter.",
        "description": "The right shades lift your complexion."
      },
      {
        "title": "You know what to avoid.",
        "description": "No more colours that make you look washed out."
      },
      {
        "title": "You shop with confidence.",
        "description": "Your palette replaces guesswork."
      },
      {
        "title": "Everything works together.",
        "description": "Clothes, makeup and jewellery in one harmony."
      }
    ],
    "faqs": [
      {
        "question": "What is Korean colour analysis?",
        "answer": "Korean colour analysis is a personal colour analysis method popularised in South Korea. Fabric drapes are held near your face to assess undertone, depth and clarity, and to identify your colour season and most flattering palette."
      },
      {
        "question": "Does colour analysis work for Indian skin tones?",
        "answer": "Yes. It measures how colours interact with your features, not how fair or dark your skin is. Indian skin spans many undertones, so two people with similar skin can belong to different seasons."
      },
      {
        "question": "Is a 10-minute colour test the same as a full analysis?",
        "answer": "No. A quick test shows whether warm or cool shades suit you. A full Korean colour analysis also assesses depth, clarity and contrast to place you in a season and build your palette."
      },
      {
        "question": "Can I do colour analysis online?",
        "answer": "Yes. We offer online colour analysis with our own digital drapes. In-person sessions with fabric drapes in Hyderabad are more hands-on."
      },
      {
        "question": "Can I share my colour guide with my designer or jeweller?",
        "answer": "Yes. Many clients share their digital colour guide with their designer, tailor, jeweller or makeup artist, so every piece is made in their best shades."
      }
    ],
    "bookingLine": "Find your colours.",
    "bookingText": "Book your Korean colour analysis in Hyderabad or online.",
    "bookingPrompt": "Book your Korean Colour Analysis.",
    "button": "Book a session"
  },
  "body-shape-analysis": {
    "promise": "Clothes that fit the way they should.",
    "directAnswer": "A body shape assessment studies your proportions, bone structure and scale to find the cuts, lengths and silhouettes that balance your frame. It is about proportion and fit, never weight or size.",
    "intro": [
      "You leave with a personal fit guide for shopping, tailoring and designer pieces."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Anyone whose clothes look better on the hanger than on them."
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad, or online."
      },
      {
        "label": "Duration",
        "value": "60–120 minutes."
      },
      {
        "label": "You receive",
        "value": "Your proportion profile and a personal fit and silhouette guide."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "Clothes that suit others never sit right on you.",
      "You’re unsure which lengths, necklines or collars suit you.",
      "New pieces often need alterations or returns.",
      "Your body has changed and your old rules no longer work.",
      "You want to look taller, leaner or more balanced."
    ],
    "sessionSteps": [
      {
        "title": "Measurements",
        "description": "Shoulders, bust or chest, waist, hips and torso-to-leg ratio."
      },
      {
        "title": "Your frame",
        "description": "Straight or soft lines, waist placement and overall scale."
      },
      {
        "title": "Balance points",
        "description": "What to highlight and what to keep understated."
      },
      {
        "title": "The try-on",
        "description": "We test silhouettes on real garments so you see the difference."
      }
    ],
    "deliverablesIntro": "More than a body-shape label: a guide you can use for every purchase.",
    "deliverables": [
      {
        "title": "Proportion profile",
        "description": "Your frame, explained simply."
      },
      {
        "title": "Best silhouettes",
        "description": "Shirts, trousers, dresses, jackets and outerwear."
      },
      {
        "title": "Indian wear",
        "description": "Kurtas, sherwanis, bandhgalas, sarees, blouses and lehengas."
      },
      {
        "title": "Details that flatter",
        "description": "Necklines, waistlines and hem lengths."
      },
      {
        "title": "Fabric guidance",
        "description": "What drapes well and what adds volume."
      },
      {
        "title": "What to avoid",
        "description": "With the reason, so you can judge new pieces yourself."
      }
    ],
    "results": [
      {
        "title": "Every outfit looks intentional.",
        "description": "Fit and proportion, not almost right."
      },
      {
        "title": "Fewer alterations and returns.",
        "description": "You know what works before you buy."
      },
      {
        "title": "Clear briefs for your tailor.",
        "description": "Your guide turns preference into precision."
      },
      {
        "title": "Confidence in Indian and western wear.",
        "description": "One set of principles for both."
      }
    ],
    "faqs": [
      {
        "question": "How do I find my body shape?",
        "answer": "A body shape analysis measures shoulders, waist and hips, then adds torso-to-leg ratio, bone structure and scale. Together these decide which cuts and lengths flatter you, which simple labels like pear or apple miss."
      },
      {
        "question": "Is body shape analysis about losing weight?",
        "answer": "No. It shows you how to dress the body you have today. Your proportions stay broadly the same as weight changes, so the guidance lasts."
      },
      {
        "question": "Does it cover Indian wear?",
        "answer": "Yes. Kurta lengths, sherwani cuts, saree drapes and lehenga silhouettes affect your proportions as much as western wear. Your guide covers both."
      },
      {
        "question": "Can I share my fit guide with my tailor or designer?",
        "answer": "Yes. Your guide gives your tailor or designer clear direction on cuts, lengths and proportions for every bespoke piece."
      }
    ],
    "bookingLine": "Find your silhouettes.",
    "bookingText": "Book your body shape analysis in Hyderabad or online.",
    "bookingPrompt": "Book your Body Shape Assessment.",
    "button": "Book a session"
  },
  "face-shape-analysis": {
    "promise": "Frame your face with intention.",
    "directAnswer": "A face shape evaluation maps the shape, proportions and features of your face to find the haircuts, eyewear, jewellery and necklines that suit you best.",
    "intro": [
      "You leave with a clear brief for your hairstylist, barber, optician and jeweller."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "A new haircut, new eyewear or jewellery for an occasion."
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad, or online."
      },
      {
        "label": "Duration",
        "value": "60 minutes."
      },
      {
        "label": "You receive",
        "value": "Your face shape profile, with a hair, eyewear, jewellery and neckline guide."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "Haircuts look great in photos but not on you.",
      "Choosing frames feels overwhelming.",
      "Some earrings make your face look wider or busier.",
      "You’re planning a wedding look or professional portrait."
    ],
    "sessionSteps": [
      {
        "title": "Mapping",
        "description": "Forehead, cheekbone and jaw widths, face length and jawline."
      },
      {
        "title": "Features",
        "description": "The scale of your features, and whether they read sharp or soft."
      },
      {
        "title": "Testing",
        "description": "Frames, earrings, collars and necklines, tried on you."
      }
    ],
    "deliverablesIntro": "Every detail around your face, chosen to work together.",
    "deliverables": [
      {
        "title": "Face shape profile",
        "description": "Your result and the reasoning behind it."
      },
      {
        "title": "Hair",
        "description": "Lengths, layers, partings and beard shape."
      },
      {
        "title": "Eyewear",
        "description": "Frame shapes, widths and bridges."
      },
      {
        "title": "Jewellery and accessories",
        "description": "Earrings, necklaces, watches and caps."
      },
      {
        "title": "Necklines and collars",
        "description": "The shapes that frame your face."
      },
      {
        "title": "What to avoid",
        "description": "And why."
      }
    ],
    "results": [
      {
        "title": "Better haircuts.",
        "description": "Your stylist works from a clear brief."
      },
      {
        "title": "Eyewear you love.",
        "description": "Frames that become part of your look."
      },
      {
        "title": "Jewellery that frames you.",
        "description": "Not competing with your features."
      },
      {
        "title": "Better photographs.",
        "description": "Portraits that show you at your best."
      }
    ],
    "faqs": [
      {
        "question": "How do I know my face shape?",
        "answer": "A face shape analysis compares the widths of your forehead, cheekbones and jaw with the length of your face. Many faces combine two shapes, so an in-person evaluation is more reliable than an online quiz."
      },
      {
        "question": "Which glasses suit my face shape?",
        "answer": "Frames should contrast with your face outline and match the scale of your features. Angular frames suit softer faces; rounder frames soften a strong jaw."
      },
      {
        "question": "Does it help with wedding hair and jewellery?",
        "answer": "Yes. Wedding hairstyles, beard shape, safas, maang tikkas, chokers and jhumkas all change the balance of your face. Your guide gives your team a clear brief."
      },
      {
        "question": "Can you advise on fine jewellery and eyewear?",
        "answer": "Yes. Clients often use their evaluation to choose fine jewellery and eyewear with confidence before making a significant purchase."
      }
    ],
    "bookingLine": "Choose every detail with confidence.",
    "bookingText": "Book your face shape analysis in Hyderabad or online.",
    "bookingPrompt": "Book your Face Shape Evaluation.",
    "button": "Book a session"
  },
  "power-dressing-professional-image": {
    "promise": "Presence that speaks before you do.",
    "directAnswer": "Power dressing is professional image consulting that aligns your wardrobe with your role, industry and ambition. It covers meetings, presentations, video calls and portraits, in western and Indian formal wear.",
    "intro": [
      "You leave with a workwear strategy that makes every important day effortless."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Leaders, founders, senior professionals and anyone stepping up."
      },
      {
        "label": "Format",
        "value": "One-to-one, in person or online; also as a team workshop."
      },
      {
        "label": "Duration",
        "value": "60–120 minutes."
      },
      {
        "label": "You receive",
        "value": "A workwear strategy, outfit formulas and an investment list."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "You’ve stepped into a bigger role and your wardrobe hasn’t.",
      "You present to boards, clients or investors.",
      "You’re unsure how formal to be in different settings.",
      "You look polished in person but flat on video.",
      "You’re returning to work after a break."
    ],
    "sessionSteps": [
      {
        "title": "Your brief",
        "description": "Role, industry, workplace and the impression you want to make."
      },
      {
        "title": "Wardrobe review",
        "description": "What already works, in person or from photographs."
      },
      {
        "title": "Dress-code levels",
        "description": "From everyday to boardroom, with colours and fabrics for each."
      },
      {
        "title": "Outfit formulas",
        "description": "Repeatable looks, including sarees, structured kurtas and bandhgalas."
      }
    ],
    "deliverablesIntro": "A professional wardrobe strategy you can rely on.",
    "deliverables": [
      {
        "title": "Workwear levels",
        "description": "Everyday, client-facing, presentation and boardroom."
      },
      {
        "title": "Outfit formulas",
        "description": "Looks you can repeat without thinking."
      },
      {
        "title": "Authority cues",
        "description": "How fit, structure, colour and fabric read in a room."
      },
      {
        "title": "Camera guide",
        "description": "What works on video calls and in portraits."
      },
      {
        "title": "Grooming and accessories",
        "description": "The finishing details."
      },
      {
        "title": "Investment list",
        "description": "The few pieces worth paying more for."
      }
    ],
    "results": [
      {
        "title": "No more morning decisions.",
        "description": "Your strategy decides for you."
      },
      {
        "title": "You look the part.",
        "description": "Your image matches your position."
      },
      {
        "title": "You invest wisely.",
        "description": "Fewer, better pieces."
      },
      {
        "title": "You show up strongly on camera.",
        "description": "Video calls and portraits that reflect your presence."
      }
    ],
    "teams": "Power Dressing is also available as a 90–120 minute workshop for leadership and client-facing teams, with optional one-to-one sessions.",
    "faqs": [
      {
        "question": "What is power dressing?",
        "answer": "Power dressing means choosing clothes that signal competence and authority at work. It isn’t only suits. It’s fit, structure, colour and consistency suited to your role and industry."
      },
      {
        "question": "How should I dress for a leadership role in India?",
        "answer": "Match the most senior people you work with, then add structure: a tailored jacket, crisp fabrics and clear colour contrast. A well-draped saree, structured kurta or bandhgala carries equal authority."
      },
      {
        "question": "What should I wear on video calls?",
        "answer": "Solid, mid-to-deep colours near your face, a structured neckline and no busy prints. Your best colours from a colour analysis make the biggest difference."
      },
      {
        "question": "Can you style me before key events?",
        "answer": "Yes. Clients often return before board meetings, award ceremonies, conferences or media appearances for a focused styling session."
      }
    ],
    "bookingLine": "Dress for where you are headed.",
    "bookingText": "Book your power dressing consultation in Hyderabad or online.",
    "bookingPrompt": "Book your Power Dressing session.",
    "button": "Book a session"
  },
  "image-consultant": {
    "promise": "One image. Every setting.",
    "directAnswer": "Presence & Image Edit is our complete image consultation. It combines colour, body shape and face analysis with style direction, wardrobe and grooming, so you present one consistent image at work, socially and online.",
    "intro": [
      "Everything, considered together, by one image consultant.",
      "How it differs from Signature Style Discovery: Signature Style Discovery defines how you like to dress. Presence & Image Edit also shapes how others see you, across colour, shape, style, wardrobe and grooming."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Leaders, founders, public figures and creators."
      },
      {
        "label": "Format",
        "value": "In person and online."
      },
      {
        "label": "Duration",
        "value": "Two sessions of around 60 minutes each."
      },
      {
        "label": "You receive",
        "value": "A complete personal image plan."
      }
    ],
    "pairLabel": "Includes",
    "pairSeparator": " and ",
    "pairSuffix": ".",
    "whoItsFor": [
      "You’re building a personal brand or public profile.",
      "You’re stepping into leadership or public speaking.",
      "Your work, social and online image feel inconsistent.",
      "You want one expert to look at everything."
    ],
    "sessionSteps": [
      {
        "title": "Image goals",
        "description": "How you want to be seen, by whom and where."
      },
      {
        "title": "Analysis",
        "description": "Your colour, body shape and face shape."
      },
      {
        "title": "Image review",
        "description": "Wardrobe, grooming, photographs and on-camera presence."
      },
      {
        "title": "Image plan",
        "description": "Style direction, wardrobe priorities and grooming."
      }
    ],
    "deliverablesIntro": "Every part of your image, in one clear plan.",
    "deliverables": [
      {
        "title": "Image brief",
        "description": "Three to five words for the impression you create."
      },
      {
        "title": "Colour, body and face guides",
        "description": "Your styling foundation."
      },
      {
        "title": "Style direction",
        "description": "For work, social and occasion wear."
      },
      {
        "title": "Wardrobe priorities",
        "description": "What to keep, add and when."
      },
      {
        "title": "Grooming direction",
        "description": "Hair, brows, facial hair and makeup."
      },
      {
        "title": "Photo and camera guide",
        "description": "For portraits, LinkedIn and social media."
      }
    ],
    "results": [
      {
        "title": "A recognisable image.",
        "description": "The same strong impression everywhere."
      },
      {
        "title": "Every choice has a reference.",
        "description": "Dressing, grooming and shopping follow one plan."
      },
      {
        "title": "Your image matches your ambition.",
        "description": "Online and in person."
      }
    ],
    "faqs": [
      {
        "question": "What does an image consultant do?",
        "answer": "An image consultant studies your colouring, proportions, features, lifestyle and goals, then builds a plan for wardrobe, grooming and presentation, so how you look matches how you want to be seen."
      },
      {
        "question": "How is an image consultant different from a stylist?",
        "answer": "A stylist puts outfits together. An image consultant explains why colours, cuts and details work for you, so you choose well long after the session."
      },
      {
        "question": "Who is the Presence & Image Edit for?",
        "answer": "Leaders, founders, public figures, creators and anyone in a major transition who wants their image to reflect where they are going."
      },
      {
        "question": "Is there an image consultant in Hyderabad who works online too?",
        "answer": "Yes. The Image Project is based in Hyderabad and offers the Presence & Image Edit both in person and online."
      }
    ],
    "bookingLine": "Shape how you are seen.",
    "bookingText": "Book your image consultation with The Image Project, Hyderabad.",
    "bookingPrompt": "Book your Presence & Image Edit.",
    "button": "Book a consultation"
  },
  "find-your-personal-style": {
    "promise": "A style that is unmistakably yours.",
    "directAnswer": "Signature Style Discovery is a personal style consultation that defines how you like to dress, based on your personality, lifestyle and the looks you are drawn to.",
    "intro": [
      "You leave with your style words and a blueprint that turns them into outfits."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "A full wardrobe and nothing to wear."
      },
      {
        "label": "Format",
        "value": "In person and online."
      },
      {
        "label": "Duration",
        "value": "60–90 minutes."
      },
      {
        "label": "You receive",
        "value": "Your style words, a mood board and a style blueprint."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "You like many styles and can’t settle on one.",
      "Your best pieces rarely work together.",
      "Looks you admire never feel like you.",
      "Your style doesn’t say what you want it to."
    ],
    "sessionSteps": [
      {
        "title": "Questionnaire",
        "description": "Your week, your favourite outfits and the styles you admire."
      },
      {
        "title": "The pattern",
        "description": "What the pieces you actually wear have in common."
      },
      {
        "title": "Your style words",
        "description": "Three words that define you, such as relaxed, refined, earthy."
      },
      {
        "title": "Into outfits",
        "description": "Silhouettes, colours, prints, textures and accessories."
      }
    ],
    "deliverablesIntro": "A lasting framework for how you dress and shop.",
    "deliverables": [
      {
        "title": "Three style words",
        "description": "Defined and easy to apply."
      },
      {
        "title": "Mood board",
        "description": "Your aesthetic, at a glance."
      },
      {
        "title": "Style blueprint",
        "description": "Signature silhouettes, prints, fabrics and accessories."
      },
      {
        "title": "Outfit formulas",
        "description": "For work, weekends and evenings."
      },
      {
        "title": "Style filter",
        "description": "A quick test before every purchase."
      }
    ],
    "results": [
      {
        "title": "Your wardrobe becomes a collection.",
        "description": "Every piece belongs."
      },
      {
        "title": "Dressing is effortless.",
        "description": "Faster decisions, more enjoyment."
      },
      {
        "title": "You shop with discernment.",
        "description": "You know instantly what isn’t you."
      },
      {
        "title": "Your style is recognisable.",
        "description": "People associate a look with you."
      }
    ],
    "faqs": [
      {
        "question": "How do I find my personal style?",
        "answer": "Start with the pieces you wear most and feel best in. Find what they share in shape, fabric, colour and mood, and sum it up in three words. A personal style consultation makes this quick and precise."
      },
      {
        "question": "Will I need a new wardrobe?",
        "answer": "No. Most people already own the core of their style. Your blueprint shows what expresses it and the few additions that would complete it."
      },
      {
        "question": "Can my style blueprint guide designer and bespoke pieces?",
        "answer": "Yes. It is a clear brief for designers, tailors and boutiques, so every investment piece reflects your style."
      },
      {
        "question": "Can I do a personal style consultation online?",
        "answer": "Yes. Signature Style Discovery is available in person in Hyderabad and online."
      }
    ],
    "bookingLine": "Define your signature.",
    "bookingText": "Book your personal style consultation in Hyderabad or online.",
    "bookingPrompt": "Book your Signature Style Discovery.",
    "button": "Book a session"
  },
  "wardrobe-audit-style-reset": {
    "promise": "Your life has moved on. Your wardrobe should too.",
    "directAnswer": "Style Reset is a wardrobe audit and style refresh for when your clothes no longer fit your life, body or role. We decide what to keep, alter or let go, and build new outfits from what stays.",
    "intro": [
      "You leave with fresh looks from your own wardrobe and a short list for the gaps."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "New parents, career changers, returns to work and life changes."
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad, or online by video."
      },
      {
        "label": "Duration",
        "value": "60–120 minutes."
      },
      {
        "label": "You receive",
        "value": "A keep, alter and let-go list, new outfits and a priority shopping list."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "Your life has changed but your wardrobe hasn’t.",
      "Your wardrobe is full of someday pieces.",
      "You wear the same few outfits on repeat.",
      "You want a refresh without starting over."
    ],
    "sessionSteps": [
      {
        "title": "Direction",
        "description": "Your life today and how you want to feel in your clothes."
      },
      {
        "title": "Wardrobe audit",
        "description": "Keep, alter or let go, piece by piece."
      },
      {
        "title": "New outfits",
        "description": "Fresh combinations from what you keep, photographed."
      },
      {
        "title": "The gaps",
        "description": "The few additions that create the most new looks."
      }
    ],
    "deliverablesIntro": "A wardrobe you wear, and a clear plan for what comes next.",
    "deliverables": [
      {
        "title": "Keep, alter and let-go list",
        "description": "With notes for your tailor."
      },
      {
        "title": "Outfit photographs",
        "description": "New looks from your own wardrobe."
      },
      {
        "title": "Priority shopping list",
        "description": "Starting with the first three pieces."
      },
      {
        "title": "Organisation tips",
        "description": "See everything you own at a glance."
      }
    ],
    "results": [
      {
        "title": "A smaller, smarter wardrobe.",
        "description": "Every piece earns its place."
      },
      {
        "title": "New looks, no new spending.",
        "description": "Familiar pieces, new combinations."
      },
      {
        "title": "Focused shopping.",
        "description": "A short list replaces impulse buys."
      },
      {
        "title": "Clothes for your life today.",
        "description": "Dressed for who you are now."
      }
    ],
    "faqs": [
      {
        "question": "What is a wardrobe audit?",
        "answer": "A wardrobe audit is a piece-by-piece review of your clothes with an image consultant. You decide what to keep, alter or let go, and build new outfits from what stays."
      },
      {
        "question": "Do I need to replace my whole wardrobe?",
        "answer": "Rarely. Most people keep more than they expect. A Style Reset shows what still works, what a tailor can fix, and the few additions that matter."
      },
      {
        "question": "What happens to the clothes I let go?",
        "answer": "You decide. We help you sort them to donate, resell or pass on."
      },
      {
        "question": "Can a Style Reset be done online?",
        "answer": "Yes. You show us your wardrobe on a video call and we audit and style it with you in real time."
      }
    ],
    "bookingLine": "Refresh your wardrobe.",
    "bookingText": "Book your wardrobe audit and Style Reset in Hyderabad or online.",
    "bookingPrompt": "Book your Style Reset.",
    "button": "Book a session"
  },
  "event-styling": {
    "promise": "One occasion. One complete look.",
    "directAnswer": "Event styling plans your complete look for a specific occasion: outfit, colours, jewellery, footwear and finishing details. For weddings, sangeets, receptions, festivals, galas, awards and photoshoots.",
    "intro": [
      "You arrive with every detail decided, free to enjoy the occasion."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "One important occasion with a date."
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad or online; from your wardrobe or with Personal Shopping."
      },
      {
        "label": "Duration",
        "value": "120 minutes."
      },
      {
        "label": "Book",
        "value": "At least two weeks before the event."
      },
      {
        "label": "You receive",
        "value": "One complete look and a lookbook for the day."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "A big occasion is coming and you haven’t decided what to wear.",
      "You want to honour the dress code and still stand out.",
      "You have options and need an expert to decide.",
      "You’re a sibling of the couple, the host or a speaker."
    ],
    "sessionSteps": [
      {
        "title": "Event brief",
        "description": "Occasion, dress code, venue, time of day and your role."
      },
      {
        "title": "Direction",
        "description": "Colours and silhouettes for you and the setting."
      },
      {
        "title": "The look",
        "description": "Outfit, accessories, footwear, hair and grooming."
      },
      {
        "title": "Final check",
        "description": "The full look, with alteration notes."
      }
    ],
    "deliverablesIntro": "A finished look, and everything your team needs on the day.",
    "deliverables": [
      {
        "title": "One complete look",
        "description": "Head to toe."
      },
      {
        "title": "Lookbook",
        "description": "Photos and notes to recreate it."
      },
      {
        "title": "Hair and grooming brief",
        "description": "For your stylist, barber or makeup artist."
      },
      {
        "title": "Alteration notes",
        "description": "For your tailor."
      },
      {
        "title": "A second look",
        "description": "When the event runs day to evening."
      }
    ],
    "results": [
      {
        "title": "You enjoy the occasion.",
        "description": "The outfit is already decided."
      },
      {
        "title": "You look right in every photo.",
        "description": "Suited to the setting and the camera."
      },
      {
        "title": "You keep the know-how.",
        "description": "For every occasion that follows."
      }
    ],
    "faqs": [
      {
        "question": "Can a stylist help me dress for a wedding I’m attending?",
        "answer": "Yes. Wedding guest styling is one of our most requested services. We plan around the function, venue and colour themes, in shades that suit you."
      },
      {
        "question": "Do I have to buy new clothes?",
        "answer": "No. We can style you from your own wardrobe, or add a Personal Shopping session for anything missing."
      },
      {
        "question": "How early should I book an event stylist?",
        "answer": "At least two weeks before the event, so there is time for alterations."
      },
      {
        "question": "Can you style me for a whole wedding season?",
        "answer": "Yes. Clients often book a series of looks for a wedding season or a calendar of events, each one distinct."
      }
    ],
    "bookingLine": "Arrive at your best.",
    "bookingText": "Book your event stylist in Hyderabad or online.",
    "bookingPrompt": "Book your Event Styling.",
    "button": "Book a session"
  },
  "personal-shopper": {
    "promise": "Every piece, chosen with purpose.",
    "directAnswer": "Personal shopping is a guided shopping experience with an image consultant, in Hyderabad stores and boutiques or online. We choose pieces that suit your colours, proportions and style, and work with what you already own.",
    "intro": [
      "Fewer pieces. Every one worn."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Wardrobe gaps, new seasons, occasions and investment pieces."
      },
      {
        "label": "Format",
        "value": "In-store in Hyderabad, or an online wishlist review."
      },
      {
        "label": "Duration",
        "value": "2, 4 or 6 hours."
      },
      {
        "label": "Budget",
        "value": "Set by you; the consultation fee is separate."
      },
      {
        "label": "You receive",
        "value": "Chosen pieces, outfit combinations and a shopping record."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": ".",
    "whoItsFor": [
      "Shopping leaves you tired or unsure.",
      "You have a Style Reset list to complete.",
      "You’re building a wardrobe for a new role, season or trip.",
      "You’re considering a significant designer purchase."
    ],
    "sessionSteps": [
      {
        "title": "Plan",
        "description": "Your list, budget and priorities."
      },
      {
        "title": "Pre-select",
        "description": "Stores and pieces shortlisted in advance."
      },
      {
        "title": "Shop",
        "description": "You try on; we check fit, colour and how it works with your wardrobe."
      },
      {
        "title": "Wrap up",
        "description": "Outfit combinations and alteration notes."
      }
    ],
    "deliverablesIntro": "Every purchase considered, and connected to your wardrobe.",
    "deliverables": [
      {
        "title": "Chosen pieces",
        "description": "Suited to your colours, shape and style."
      },
      {
        "title": "Outfit combinations",
        "description": "New pieces with what you own."
      },
      {
        "title": "Alteration notes",
        "description": "For a perfect fit."
      },
      {
        "title": "Shopping record",
        "description": "What you bought, and why it works."
      }
    ],
    "results": [
      {
        "title": "Every piece earns its place.",
        "description": "Purchases that work together."
      },
      {
        "title": "Confident investments.",
        "description": "Expertise, not impulse."
      },
      {
        "title": "A trained eye.",
        "description": "You start to spot what suits you."
      }
    ],
    "faqs": [
      {
        "question": "What does a personal shopper do?",
        "answer": "A personal shopper guides your shopping so you buy pieces that suit you and work together. As image consultants, we also choose by your colour season and proportions."
      },
      {
        "question": "Do I have to spend a lot?",
        "answer": "No. You set the budget. Fewer, better choices often cost less than unplanned shopping."
      },
      {
        "question": "Is there a personal shopper in Hyderabad who also shops online?",
        "answer": "Yes. We shop with you in Hyderabad stores and boutiques, or review your online basket for colour, cut and fit."
      },
      {
        "question": "Can you advise on designer and luxury purchases?",
        "answer": "Yes. We help you judge whether a significant piece suits you, fits your wardrobe and will be worn often."
      }
    ],
    "bookingLine": "Shop with clarity.",
    "bookingText": "Book your personal shopper in Hyderabad or online.",
    "bookingPrompt": "Book your Personal Shopping session.",
    "button": "Book a session"
  },
  "bridal-styling": {
    "promise": "Every function, every photograph, in your colours.",
    "directAnswer": "The Wedding Edit is wedding styling for couples and their families. Using colour, body shape and face analysis, we plan the outfit, jewellery and styling for every function, from haldi and mehendi to the muhurtham and reception.",
    "intro": [
      "Plan before you shop: the right lehenga, pattu saree or sherwani starts here."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Couples and families planning wedding wardrobes."
      },
      {
        "label": "Format",
        "value": "In person in Hyderabad; group sessions available."
      },
      {
        "label": "Book",
        "value": "Three months before the wedding, or before shopping begins."
      },
      {
        "label": "You receive",
        "value": "A Wedding Colour & Wardrobe Map for every function."
      }
    ],
    "pairLabel": "Pairs with",
    "pairSeparator": ", ",
    "pairSuffix": " for guests.",
    "edits": [
      [
        "The Bride's Edit",
        "The bride",
        "Colour, body and face analysis; a look plan for each function; jewellery, hair and makeup brief"
      ],
      [
        "The Groom's Edit",
        "The groom",
        "Colours, sherwani, bandhgala or traditional wear fit, accessories"
      ],
      [
        "The Family Edit",
        "Parents, siblings, close family",
        "Coordinated colours for photos, with shades that suit each person"
      ],
      [
        "The Wedding Party Colour Collective",
        "The couple, bridesmaids and groomsmen",
        "One shared palette, with each person in the shade that suits them"
      ]
    ],
    "whoItsFor": [
      "Many functions, many opinions, no plan.",
      "You’re unsure which red, pink or gold suits you.",
      "You want family photos to look coordinated, not matching.",
      "You’re choosing between gold, temple, kundan and polki."
    ],
    "sessionSteps": [
      {
        "title": "Wedding brief",
        "description": "Functions, venues, timings, traditions and colour themes."
      },
      {
        "title": "Analysis",
        "description": "Colour, body shape and face shape for each person."
      },
      {
        "title": "Function plan",
        "description": "Colours, silhouettes and fabrics for every event."
      },
      {
        "title": "Finishing details",
        "description": "Jewellery, necklines, drapes, safas, hair and grooming."
      },
      {
        "title": "Shopping support",
        "description": "Optional sessions with your designers."
      }
    ],
    "deliverablesIntro": "One clear plan for you, your family and your designers.",
    "deliverables": [
      {
        "title": "Wedding Colour & Wardrobe Map",
        "description": "Function by function."
      },
      {
        "title": "Your wedding shades",
        "description": "Reds, golds, pastels and zari tones that suit you."
      },
      {
        "title": "Silhouettes and drapes",
        "description": "Lehengas, sarees, sherwanis and kurta sets."
      },
      {
        "title": "Jewellery direction",
        "description": "Metal, scale and style for every look."
      },
      {
        "title": "Team briefs",
        "description": "For your designer, hairstylist, barber and makeup artist."
      },
      {
        "title": "Colour guide",
        "description": "To use long after the wedding."
      }
    ],
    "results": [
      {
        "title": "Faster, clearer decisions.",
        "description": "Every designer visit starts with a plan."
      },
      {
        "title": "Photographs you will treasure.",
        "description": "Flattering in daylight and stage light."
      },
      {
        "title": "A harmonious family.",
        "description": "Coordinated, each in their own best shade."
      },
      {
        "title": "A wardrobe that lives on.",
        "description": "Pieces you will wear again."
      }
    ],
    "faqs": [
      {
        "question": "What does a wedding stylist do?",
        "answer": "A wedding stylist plans the colours, outfits, jewellery and finishing details for each function, so the couple and family look their best in person and in photographs."
      },
      {
        "question": "Does wedding styling include the groom?",
        "answer": "Yes. The Groom’s Edit covers colour, fit and outfit choices for sherwanis, bandhgalas, suits and traditional wear, so the couple’s looks work together."
      },
      {
        "question": "How do I choose my wedding colours?",
        "answer": "Start with your colour season. It shows which red, pink, gold or green suits your skin, such as warm tomato red or cool ruby. Then match each function’s lighting and mood."
      },
      {
        "question": "Can you work with our couture designer?",
        "answer": "Yes. Your Wedding Colour & Wardrobe Map gives your designer a clear brief, so every commissioned piece is made in shades and silhouettes that suit you."
      },
      {
        "question": "Do you work with destination weddings and families abroad?",
        "answer": "Yes. Online consultations let us work with families across cities and countries, with in-person sessions in Hyderabad around your travel dates."
      }
    ],
    "bookingLine": "Plan looks you will treasure.",
    "bookingText": "Book The Wedding Edit with a wedding stylist in Hyderabad.",
    "bookingPrompt": "Book The Wedding Edit.",
    "button": "Plan my wedding looks"
  }
};
