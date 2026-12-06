export const languages = {
  en: 'English',
  th: 'ไทย',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    // Navigation
    'nav.story': 'The Story',
    'nav.build': 'How we build',
    'nav.place': 'The Place',
    'nav.stay': 'Stay',
    'nav.follow': 'Follow',
    'nav.subscribe': 'Updates',

    // Hero
    'hero.title': 'Mano Village',
    'hero.subtitle': 'We\'re building earth bungalows in rural Kalasin, Thailand — by hand, using the soil from our own land.',
    'hero.cta': 'Follow the build',

    // Story
    'story.title': 'The story',
    'story.p1': 'József is from Hungary. He spent years in construction there. Mukda is Thai. Together they decided to build something of their own in the countryside of Kalasin.',
    'story.p2': 'They\'re doing it themselves, with their own money and their own hands. No big investors. Just the two of them (and sometimes a bit of local help) filling bags with earth and stacking them into walls.',
    'story.p3': 'They call it Manófalu — Goblin Village. The houses feel a bit like something out of a storybook, but they\'re solid and real.',

    // Build
    'build.title': 'How it\'s built',
    'build.p1': 'The walls are made from earthbags — strong sacks filled with soil dug right on the site. They\'re stacked, tamped, and covered. It\'s an old technique that works well if you protect it properly from the rain.',
    'build.p2': 'In Thailand the rainy season is tough on this kind of building, so a lot of care goes into waterproofing. It\'s slower and harder than it looks, but the result is a house that stays cool and feels connected to the ground.',

    // Place
    'place.title': 'The place',
    'place.p1': 'Rural Kalasin. Quiet. Rice fields. Local life. Not a tourist area. The kind of place where you hear the frogs at night and the sky is actually dark.',

    // Stay
    'stay.title': 'Staying here',
    'stay.p1': 'When the bungalows are ready, people will be able to rent them for short stays. Simple rooms, natural materials, no luxury packaging — just a quiet place to sleep in a house made of earth.',
    'stay.p2': 'For now it\'s still under construction. You can follow the progress on their YouTube channel.',

    // Follow
    'follow.title': 'Follow the journey',
    'follow.youtube': 'Their YouTube channel',
    'follow.featured': 'Featured on Barbara\'s channel',

    // Subscribe
    'subscribe.title': 'Get updates',
    'subscribe.desc': 'Leave your email and we\'ll let you know when the bungalows are ready or when something interesting happens on the build.',
    'subscribe.placeholder': 'Your email',
    'subscribe.button': 'Subscribe',
    'subscribe.success': 'Thanks — you\'re on the list.',
    'subscribe.error': 'Something went wrong. Please try again.',

    // Footer
    'footer.built': 'Built by József & Mukda in Kalasin, Thailand',
  },
  th: {
    // Thai translations can be added later
    'nav.story': 'เรื่องราว',
    'nav.build': 'วิธีสร้าง',
    'nav.place': 'สถานที่',
    'nav.stay': 'เข้าพัก',
    'nav.follow': 'ติดตาม',
    'nav.subscribe': 'อัปเดต',

    'hero.title': 'Mano Village',
    'hero.subtitle': 'เรากำลังสร้างบังกะโลดินในชนบทกาฬสินธุ์ ประเทศไทย — ด้วยมือ โดยใช้ดินจากที่ดินของเราเอง',
    'hero.cta': 'ติดตามการก่อสร้าง',

    'story.title': 'เรื่องราว',
    'story.p1': 'József มาจากฮังการี เขาทำงานก่อสร้างมาหลายปี Mukda เป็นคนไทย พวกเขาตัดสินใจสร้างอะไรของตัวเองในชนบทกาฬสินธุ์',
    'story.p2': 'พวกเขาทำเองด้วยเงินและมือของตัวเอง ไม่มีนักลงทุนใหญ่ แค่สองคน (และบางครั้งก็มีคนท้องถิ่นช่วย) ใส่ดินลงถุงแล้วเรียงเป็นผนัง',
    'story.p3': 'พวกเขาเรียกมันว่า Manófalu — หมู่บ้านก็อบลิน บ้านดูเหมือนออกมาจากนิทาน แต่แข็งแรงและจริง',

    'build.title': 'วิธีสร้าง',
    'build.p1': 'ผนังทำจากถุงดิน — กระสอบแข็งแรงที่ใส่ดินขุดจากที่ดิน เรียง อัด และปิดทับ เป็นเทคนิคเก่าที่ทำงานได้ดีถ้าป้องกันฝนได้ดี',
    'build.p2': 'ในประเทศไทยฤดูฝนโหดกับอาคารแบบนี้ จึงต้องระวังเรื่องกันน้ำมาก ช้าและยากกว่าที่เห็น แต่ผลลัพธ์คือบ้านที่เย็นสบายและรู้สึกเชื่อมกับพื้นดิน',

    'place.title': 'สถานที่',
    'place.p1': 'ชนบทกาฬสินธุ์ เงียบ นาข้าว ชีวิตท้องถิ่น ไม่ใช่แหล่งท่องเที่ยว ที่ที่คุณได้ยินเสียงกบตอนกลางคืน และท้องฟ้ามืดจริงๆ',

    'stay.title': 'เข้าพักที่นี่',
    'stay.p1': 'เมื่อบังกะโลพร้อม ผู้คนจะสามารถเช่าพักระยะสั้นได้ ห้องเรียบง่าย วัสดุธรรมชาติ ไม่หรูหรา — แค่ที่เงียบสงบสำหรับนอนในบ้านที่ทำจากดิน',
    'stay.p2': 'ตอนนี้ยังอยู่ระหว่างก่อสร้าง คุณสามารถติดตามความคืบหน้าได้บนช่อง YouTube ของพวกเขา',

    'follow.title': 'ติดตามการเดินทาง',
    'follow.youtube': 'ช่อง YouTube ของพวกเขา',
    'follow.featured': 'ปรากฏในช่องของ Barbara',

    'subscribe.title': 'รับอัปเดต',
    'subscribe.desc': 'ทิ้งอีเมลไว้ เราจะแจ้งเมื่อบังกะโลพร้อมหรือเมื่อมีการอัปเดตที่น่าสนใจ',
    'subscribe.placeholder': 'อีเมลของคุณ',
    'subscribe.button': 'สมัคร',
    'subscribe.success': 'ขอบคุณ — คุณอยู่ในรายชื่อแล้ว',
    'subscribe.error': 'มีบางอย่างผิดพลาด กรุณาลองอีกครั้ง',

    'footer.built': 'สร้างโดย József และ Mukda ในกาฬสินธุ์ ประเทศไทย',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const lang = url.searchParams.get('lang');
  if (lang && lang in languages) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof ui['en']) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}