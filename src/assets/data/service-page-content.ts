export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  promise: string;
  directAnswer: string;
  intro: string[];
  pairLabel: string;
  pairs: Array<{ title: string; slug?: string }>;
  pairSuffix: string;
  edits?: string[][];
  teams?: string;
  quickFacts: Array<{ label: string; value: string }>;
  whoItsFor: string[];
  sessionSteps: Array<{ title: string; description: string }>;
  deliverablesIntro: string;
  deliverables: Array<{ title: string; description: string }>;
  results: Array<{ title: string; description: string }>;
  faqs: ServicePageFaq[];
}

// Source: The Image Project Service Page Content SEO and AEO v3-2.docx, sections 1–9.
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
        "value": "For people unsure which colours complement their skin tone, enhance their natural features and make them look their best."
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
        "value": "Your colour season, personal palette, accessories and makeup guidance, and a digital colour passport."
      }
    ],
    "pairLabel": "Pairs with",
    "pairs": [
      {
        "title": "Body Shape Assessment",
        "slug": "body-shape-analysis"
      },
      {
        "title": "Face Shape Evaluation",
        "slug": "face-shape-analysis"
      },
      {
        "title": "The Wedding Edit",
        "slug": "bridal-styling"
      }
    ],
    "pairSuffix": ".",
    "whoItsFor": [
      "Unsure which clothing colours complement your skin tone and enhance your appearance.",
      "Own clothes you love but struggle to style or wear confidently.",
      "Unsure whether gold, silver or rose gold jewellery suits your colouring.",
      "Find it difficult to choose flattering makeup shades and grooming tones.",
      "Planning a wedding, photoshoot or wardrobe refresh and need a cohesive personal style.",
      "Rely on black, white and neutral shades because choosing colours feels overwhelming."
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
    ]
  },
  "body-shape-analysis": {
    "promise": "Clothes that fit the way they should.",
    "directAnswer": "A body shape assessment studies your proportions, bone structure and scale to find the cuts, lengths and silhouettes that balance your frame. It is about flattering your proportions and overall fit.",
    "intro": [
      "You leave with a Body Shape guide for shopping, tailoring and designer pieces."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Ideal for people who struggle to find clothes that fit well, flatter their body shape and reflect their personal style."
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
    "pairs": [
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      },
      {
        "title": "Personal Shopping",
        "slug": "personal-shopper"
      },
      {
        "title": "Style Reset",
        "slug": "wardrobe-audit-style-reset"
      }
    ],
    "pairSuffix": ".",
    "whoItsFor": [
      "Struggle to find clothing styles and silhouettes that complement your body shape.",
      "Unsure which hemlines, necklines and collars flatter your proportions.",
      "Often find that new clothes require alterations to achieve the right fit.",
      "Experiencing body changes and unsure which styles suit you now.",
      "Want to create a taller, leaner and more balanced silhouette."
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
    ]
  },
  "face-shape-analysis": {
    "promise": "Frame your face with intention.",
    "directAnswer": "A face shape evaluation maps the shape, proportions and features of your face to find the haircuts, eyewear, jewellery and necklines that suit you best.",
    "intro": [
      "Walk away with personalised recommendations for your neckline, hairstyle, eyewear and jewellery."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "People unsure which hairstyles, eyewear, necklines and accessories best complement their face shape."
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
    "pairs": [
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      },
      {
        "title": "The Wedding Edit",
        "slug": "bridal-styling"
      },
      {
        "title": "Body Shape Assessment",
        "slug": "body-shape-analysis"
      }
    ],
    "pairSuffix": "",
    "whoItsFor": [
      "Haircuts look great in photos but not on you.",
      "Choosing frames feels overwhelming.",
      "Some earrings make your face look wider or busier.",
      "You are planning a wedding look or professional portrait."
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
        "description": "Frames, earrings, collars and necklines, recommended for you"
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
    ]
  },
  "power-dressing-professional-image": {
    "promise": "Presence that speaks before you do.",
    "directAnswer": "Power dressing is a professional image transformation that aligns your wardrobe with your role, industry and ambition. It covers meetings, presentations, video calls and portraits, in western and Indian formal wear.",
    "intro": [
      "You leave with a workwear strategy that creates an impact for you"
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Leaders, founders, senior professionals and anyone who wants to be taken seriously."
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
    "pairs": [
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      },
      {
        "title": "Body Shape Assessment",
        "slug": "body-shape-analysis"
      },
      {
        "title": "Presence & Image Edit",
        "slug": "the-signature-360"
      }
    ],
    "pairSuffix": ".",
    "whoItsFor": [
      "You want to look polished and create an impact.",
      "You’ve stepped into a bigger role and your wardrobe hasn’t.",
      "You present to boards, clients or investors.",
      "You’re unsure how formal to be in different settings.",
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
        "description": "From everyday to boardroom, with colours for each."
      },
      {
        "title": "Outfit formulas",
        "description": "Repeatable looks, both Western and Indian."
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
    ]
  },
  "the-signature-360": {
    "promise": "Our flagship service. Your complete image. Thoughtfully redefined.",
    "directAnswer": "The Signature 360° Presence & Image Edit is The Image Project's flagship and most comprehensive personal image transformation. It brings every aspect of image consulting together to create one cohesive, personalised image.",
    "intro": [
      "From Korean Colour Analysis, body shape and face shape assessment to personal style, every element is carefully considered and connected to create an image that reflects your personality, lifestyle and aspirations.",
      "Across four to five personalised sessions, we bring all these elements together into one complete transformation, giving you a clear direction for how you look, dress and present yourself.",
      "Every detail considered. One cohesive image. A complete transformation."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "Anyone looking for a complete personal makeover or a fresh approach to their overall image."
      },
      {
        "label": "Format",
        "value": "Personalised, in-person and online consultations, as applicable."
      },
      {
        "label": "Duration",
        "value": "Four to five sessions, approximately 60 minutes each."
      },
      {
        "label": "You receive",
        "value": "A comprehensive, personalised Image Blueprint."
      }
    ],
    "pairLabel": "Includes",
    "pairs": [
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      },
      {
        "title": "Body Shape Assessment",
        "slug": "body-shape-analysis"
      },
      {
        "title": "Face Shape Evaluation",
        "slug": "face-shape-analysis"
      },
      {
        "title": "personal style discovery"
      },
      {
        "title": "curated outfit recommendations"
      }
    ],
    "pairSuffix": ".",
    "whoItsFor": [
      "You want a complete makeover but don't know where to begin.",
      "You're ready for a fresh personal style and overall image.",
      "You're unsure what colours, clothing styles, hairstyles and makeup complement you.",
      "Your appearance no longer reflects your personality, lifestyle or aspirations.",
      "You want expert guidance across fashion, styling, hair, makeup and grooming.",
      "You want every aspect of your appearance to work together cohesively."
    ],
    "sessionSteps": [
      {
        "title": "Personal image discovery",
        "description": "Understand your lifestyle, personality, aspirations, preferences and how you want to be perceived."
      },
      {
        "title": "Personal analysis",
        "description": "Korean Colour Analysis, body shape assessment and face shape evaluation to establish your styling foundation."
      },
      {
        "title": "Personal style development",
        "description": "Define your signature style, preferred aesthetics, clothing direction and the overall image you want to create."
      },
      {
        "title": "Complete image makeover",
        "description": "Curate recommendations for your wardrobe, outfits, hairstyles, makeup, accessories and grooming to bring your new image together."
      },
      {
        "title": "Your image blueprint",
        "description": "Consolidate every aspect of your transformation into one personalised guide with practical recommendations for shopping, styling and maintaining your new image."
      }
    ],
    "deliverablesIntro": "A complete personal image guide, with every element working together.",
    "deliverables": [
      {
        "title": "Personal Colour Guide",
        "description": "Your most flattering colours, palettes and combinations."
      },
      {
        "title": "Body & Face Shape Guides",
        "description": "Clothing silhouettes, hairstyles and styling recommendations."
      },
      {
        "title": "Signature Style Direction",
        "description": "A defined personal aesthetic aligned with your personality and aspirations."
      },
      {
        "title": "Wardrobe & Outfit Guidance",
        "description": "Recommendations for everyday, work, social and occasion wear."
      },
      {
        "title": "Hair & Makeup Direction",
        "description": "Personalised hairstyle, makeup and grooming recommendations."
      },
      {
        "title": "Complete Image Blueprint",
        "description": "One consolidated reference bringing together every aspect of your transformation."
      }
    ],
    "results": [
      {
        "title": "A complete transformation.",
        "description": "Every element of your appearance works together."
      },
      {
        "title": "A style that reflects you.",
        "description": "Aligned with your personality, lifestyle and aspirations."
      },
      {
        "title": "Confidence in every choice.",
        "description": "Know what colours, clothes, hairstyles and makeup work for you."
      },
      {
        "title": "A cohesive personal image.",
        "description": "One clear direction across your appearance and presentation."
      }
    ],
    "faqs": [
      {
        "question": "What is a complete personal image makeover?",
        "answer": "A complete personal image makeover goes beyond clothing and styling. It brings together colour analysis, body shape assessment, face shape evaluation, personal style, wardrobe, hairstyles, makeup and grooming to create a cohesive image that reflects who you are."
      },
      {
        "question": "What does a 360° image consultant do?",
        "answer": "A 360° image consultant evaluates every aspect of your personal presentation and provides tailored recommendations across colours, clothing, hairstyles, makeup, accessories and grooming, bringing everything together into one cohesive image."
      },
      {
        "question": "How is The Signature 360° Presence & Image Edit different from Personal Style Reset?",
        "answer": "Personal Style Reset focuses on redefining your personal style, discovering your aesthetic and creating a style direction that reflects who you are and how you want to be perceived.\nThe Signature 360° Presence & Image Edit goes further by bringing together every aspect of image consulting, including colour analysis, body shape, face shape, personal style, wardrobe, hairstyles, makeup and grooming, into one complete personal image transformation."
      },
      {
        "question": "Who should book The Signature 360° Presence & Image Edit?",
        "answer": "Anyone looking for a complete personal makeover, a fresh style direction or a cohesive image that reflects their personality, lifestyle and aspirations."
      },
      {
        "question": "How many sessions does the complete image consultation take?",
        "answer": "The Signature 360° Presence & Image Edit typically involves four to five personalised sessions, allowing time to explore, assess and develop each aspect of your image."
      },
      {
        "question": "Can I consult an image consultant in Hyderabad online?",
        "answer": "Yes. The Image Project, based in Hyderabad, offers personalised image consulting services through in-person and online consultations, subject to the service requirements."
      }
    ]
  },
  "wardrobe-audit-style-reset": {
    "promise": "Ready for a new version of you?",
    "directAnswer": "Style Reset is a personalised style transformation for anyone looking to redefine how they present themselves, create a new personal image or align their style with their evolving goals and aspirations. We help you discover and build a personal style that reflects who you are, how you want to be perceived and the impression you want to create across different settings.",
    "intro": [
      "You leave with a personalised Style Blueprint that brings clarity, consistency and impact to your image across every role and aspect of your life."
    ],
    "quickFacts": [
      {
        "label": "Ideal for",
        "value": "People looking to redefine their personal style and image, stepping into new careers, motherhood or life chapters"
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
    "pairs": [
      {
        "title": "Signature Style Discovery"
      },
      {
        "title": "Personal Shopping",
        "slug": "personal-shopper"
      }
    ],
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
        "title": "Re-defining your new style",
        "description": "A style that reflects who you are and who you aspire to be."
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
    "deliverablesIntro": "A personalised style blueprint built around your personality, aspirations, lifestyle and how you want to be perceived.",
    "deliverables": [
      {
        "title": "Personal style direction",
        "description": "Define the aesthetic and image you want to create."
      },
      {
        "title": "Signature looks",
        "description": "Discover styles and outfit inspirations that reflect your desired image."
      },
      {
        "title": "Styling recommendations",
        "description": "Guidance on how to bring your style together."
      },
      {
        "title": "Personal Style Blueprint",
        "description": "A practical guide to carry your new style across different settings and occasions."
      }
    ],
    "results": [
      {
        "title": "A style that reflects you.",
        "description": "Aligned with your personality and aspirations."
      },
      {
        "title": "A stronger personal image.",
        "description": "Create the impression you want across every role."
      },
      {
        "title": "Confidence in your choices.",
        "description": "Know what to wear and how to style it."
      },
      {
        "title": "A consistent identity.",
        "description": "A recognisable personal style across all aspects of life."
      }
    ],
    "faqs": [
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
    ]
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
    "pairs": [
      {
        "title": "Personal Shopping",
        "slug": "personal-shopper"
      },
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      }
    ],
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
    ]
  },
  "personal-shopper": {
    "promise": "Every piece, chosen with purpose.",
    "directAnswer": "Personal shopping is a guided shopping experience with an image consultant, in Hyderabad stores and boutiques or online. We choose pieces that suit your colours, proportions and style.",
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
        "value": "In-store in Hyderabad, or online shopping links."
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
        "value": "Chosen pieces, outfit combinations, shopping links and a shopping record."
      }
    ],
    "pairLabel": "Pairs with",
    "pairs": [
      {
        "title": "Korean Colour Analysis",
        "slug": "korean-colour-analysis"
      },
      {
        "title": "Body Shape Assessment",
        "slug": "body-shape-analysis"
      },
      {
        "title": "Style Reset",
        "slug": "wardrobe-audit-style-reset"
      }
    ],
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
        "description": "Suited to your requirements."
      },
      {
        "title": "Outfit combinations",
        "description": "Curated combinations from your shopping."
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
    ]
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
    "pairs": [
      {
        "title": "Personal Shopping",
        "slug": "personal-shopper"
      },
      {
        "title": "Event Styling for guests",
        "slug": "event-styling"
      }
    ],
    "pairSuffix": ".",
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
        "description": "Understand the wedding functions, venues, schedules, traditions and overall vision."
      },
      {
        "title": "Analysis",
        "description": "Individual colour, body shape and face shape analysis for each person."
      },
      {
        "title": "Curated outfit looks",
        "description": "Personalised outfit looks curated for every function, creating a cohesive wedding wardrobe."
      },
      {
        "title": "Shopping support",
        "description": "Optional personal shopping assistance and coordination with designers."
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
    ]
  }
};
