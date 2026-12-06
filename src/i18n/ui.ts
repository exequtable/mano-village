export const languages = {
  en: "English",
  th: "ไทย",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

export const ui = {
  en: {
    // Navigation
    "nav.story": "The Story",
    "nav.build": "How we build",
    "nav.place": "The Place",
    "nav.stay": "Stay",
    "nav.follow": "Follow",

    // Hero
    "hero.title": "Mano Village",
    "hero.subtitle":
      "We are building earth bungalows in rural Kalasin, Thailand, by hand, using the soil from our own land.",
    "hero.cta": "Follow the build",

    // Story
    "story.title": "The story",
    "story.p1":
      "József is from Hungary. He spent years in construction there. Mukda is Thai. Together they decided to build something of their own in the countryside of Kalasin.",
    "story.p2":
      "They are doing it themselves, with their own money and their own hands. No big investors. Just the two of them, and sometimes a bit of local help, filling bags with earth and stacking them into walls.",
    "story.p3":
      "They call it Manó Village. The houses feel a bit like something out of a storybook, but they are solid and real.",

    // Build
    "build.title": "How it is built",
    "build.p1":
      "The walls are made from earthbags. These are strong woven polypropylene sacks filled with soil dug on the site. The bags are stacked in courses like giant bricks, tamped solid, and locked together with barbed wire laid between each row. The barbed wire acts like mortar and gives the wall strength.",
    "build.p2":
      "The lower courses are often filled with gravel instead of soil. This stops moisture from rising up into the walls. Above that comes the earth fill. Once the walls are up they are covered with plaster to protect the bags from sun and rain.",
    "build.p3":
      "In Thailand the rainy season is the biggest challenge. Wide roof overhangs, a raised base, good site drainage, and careful waterproofing are essential. When these details are done right, the houses stay cool inside and feel solid and connected to the ground.",

    // Place
    "place.title": "The place",
    "place.p1":
      "Rural Kalasin. Quiet. Rice fields. Local life. Not a tourist area. The kind of place where you hear the frogs at night and the sky is actually dark.",

    // Stay
    "stay.title": "Staying here",
    "stay.p1":
      "When the bungalows are ready, people will be able to rent them for short stays. Simple rooms, natural materials, no luxury packaging, just a quiet place to sleep in a house made of earth.",
    "stay.p2":
      "For now it is still under construction. You can follow the progress on their YouTube channel.",

    // Barbara
    "barbara.title": "A visit from Barbara",
    "barbara.p1":
      "Hungarian YouTuber Barbara travelled to Kalasin to see the project in person. In her video she walks through the site with József and Mukda, looks at how the earthbag walls are made, and talks about the challenges of building this way in a rainy climate. It is a longer, unhurried look at the people and the work.",
    "barbara.watch": "Watch the video",

    // Follow
    "follow.title": "Follow the journey",
    "follow.youtube": "YouTube channel",
    "follow.subscribers": "subscribers",

    // Subscribe
    "subscribe.title": "Get updates",
    "subscribe.desc":
      "Leave your email and we will let you know when the bungalows are ready or when something interesting happens on the build.",
    "subscribe.placeholder": "Your email",
    "subscribe.button": "Subscribe",
    "subscribe.success": "Thanks, you are on the list.",
    "subscribe.error": "Something went wrong. Please try again.",

    // Footer
    "footer.built":
      "Mano Village is being built by József and Mukda in Kalasin, Thailand.",
    "footer.website": "Website by Exequtable",
  },
  th: {
    "nav.story": "เรื่องราว",
    "nav.build": "วิธีสร้าง",
    "nav.place": "สถานที่",
    "nav.stay": "เข้าพัก",
    "nav.follow": "ติดตาม",

    "hero.title": "Mano Village",
    "hero.subtitle":
      "เรากำลังสร้างบังกะโลดินในชนบทกาฬสินธุ์ ประเทศไทย ด้วยมือ โดยใช้ดินจากที่ดินของเราเอง",
    "hero.cta": "ติดตามการก่อสร้าง",

    "story.title": "เรื่องราว",
    "story.p1":
      "József มาจากฮังการี เขาทำงานก่อสร้างมาหลายปี Mukda เป็นคนไทย พวกเขาตัดสินใจสร้างอะไรของตัวเองในชนบทกาฬสินธุ์",
    "story.p2":
      "พวกเขาทำเองด้วยเงินและมือของตัวเอง ไม่มีนักลงทุนใหญ่ แค่สองคน และบางครั้งก็มีคนท้องถิ่นช่วย ใส่ดินลงถุงแล้วเรียงเป็นผนัง",
    "story.p3":
      "พวกเขาเรียกมันว่า Manó Village บ้านดูเหมือนออกมาจากนิทาน แต่แข็งแรงและจริง",

    "build.title": "วิธีสร้าง",
    "build.p1":
      "ผนังทำจากถุงดิน กระสอบโพลีโพรพิลีนที่แข็งแรง ใส่ดินขุดจากที่ดิน เรียงเป็นชั้นเหมือนอิฐขนาดใหญ่ อัดแน่น และยึดด้วยลวดหนามวางระหว่างแต่ละชั้น ลวดหนามทำหน้าที่เหมือนปูนและให้ความแข็งแรงกับผนัง",
    "build.p2":
      "ชั้นล่างมักใส่กรวดแทนดิน เพื่อกันความชื้นไม่ให้ขึ้นไปตามผนัง เหนือจากนั้นจึงเป็นดิน เมื่อผนังขึ้นแล้วจะฉาบปูนเพื่อปกป้องถุงจากแดดและฝน",
    "build.p3":
      "ในประเทศไทยฤดูฝนคือความท้าทายใหญ่ที่สุด หลังคายื่นกว้าง ฐานที่ยกสูง การระบายน้ำที่ดี และการกันน้ำอย่างระมัดระวังจึงจำเป็น เมื่อทำรายละเอียดเหล่านี้ถูก บ้านจะเย็นสบายภายในและรู้สึกแข็งแรง เชื่อมกับพื้นดิน",

    "place.title": "สถานที่",
    "place.p1":
      "ชนบทกาฬสินธุ์ เงียบ นาข้าว ชีวิตท้องถิ่น ไม่ใช่แหล่งท่องเที่ยว ที่ที่คุณได้ยินเสียงกบตอนกลางคืน และท้องฟ้ามืดจริงๆ",

    "stay.title": "เข้าพักที่นี่",
    "stay.p1":
      "เมื่อบังกะโลพร้อม ผู้คนจะสามารถเช่าพักระยะสั้นได้ ห้องเรียบง่าย วัสดุธรรมชาติ ไม่หรูหรา แค่ที่เงียบสงบสำหรับนอนในบ้านที่ทำจากดิน",
    "stay.p2":
      "ตอนนี้ยังอยู่ระหว่างก่อสร้าง คุณสามารถติดตามความคืบหน้าได้บนช่อง YouTube ของพวกเขา",

    "barbara.title": "การเยือนของ Barbara",
    "barbara.p1":
      "ยูทูบเบอร์ชาวฮังการี Barbara เดินทางมาที่กาฬสินธุ์เพื่อดูโครงการด้วยตาตัวเอง ในวิดีโอเธอเดินสำรวจพื้นที่กับ József และ Mukda ดูวิธีสร้างผนังถุงดิน และพูดถึงความท้าทายของการสร้างแบบนี้ในสภาพอากาศที่มีฝน เป็นมุมมองที่ยาวและไม่เร่งรีบเกี่ยวกับคนและงาน",
    "barbara.watch": "ดูวิดีโอ",

    "follow.title": "ติดตามการเดินทาง",
    "follow.youtube": "ช่อง YouTube",
    "follow.subscribers": "ผู้ติดตาม",

    "subscribe.title": "รับอัปเดต",
    "subscribe.desc": "ทิ้งอีเมลไว้ เราจะแจ้งเมื่อบังกะโลพร้อมหรือเมื่อมีการอัปเดตที่น่าสนใจ",
    "subscribe.placeholder": "อีเมลของคุณ",
    "subscribe.button": "สมัคร",
    "subscribe.success": "ขอบคุณ คุณอยู่ในรายชื่อแล้ว",
    "subscribe.error": "มีบางอย่างผิดพลาด กรุณาลองอีกครั้ง",

    "footer.built":
      "Mano Village กำลังถูกสร้างโดย József และ Mukda ในกาฬสินธุ์ ประเทศไทย",
    "footer.website": "เว็บไซต์โดย Exequtable",
  },
} as const;

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)["en"]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
