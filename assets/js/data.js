/*
 * EASE - all editable site content lives in this file.
 * ---------------------------------------------------------------
 * HOW TO EDIT
 *  - Every visible text has an Arabic (ar) and an English (en) version. Change the text between quotes.
 *  - Lines marked "TODO" are placeholders: replace them with real facts before you publish.
 *  - Empty lists ([]) show a placeholder / empty state. `null` hides optional items.
 *  - Do NOT add numbers or claims that are not true (this is a real sales page).
 *  - Texts that sit inside the page markup (index.html) are Arabic; their English versions are in `en` at the bottom.
 */
window.EASE = {
  brand: 'EASE',

  // WhatsApp is the only sales channel. `number` is international format without + or 00.
  whatsapp: { number: '9647732323349', show: '+964 773 232 3349' },

  // Pre-filled WhatsApp messages. {course} {price} {method} are filled in automatically.
  waText: {
    buy: {
      ar: 'مرحباً، أريد شراء {course} بسعر {price}.',
      en: 'Hi, I want to buy {course} for {price}.'
    },
    pay: {
      ar: 'مرحباً، أريد شراء {course} بسعر {price}، وسأدفع عبر {method}.',
      en: 'Hi, I want to buy {course} for {price}, and I will pay with {method}.'
    },
    question: {
      ar: 'مرحباً، عندي سؤال عن كورس EASE.',
      en: 'Hi, I have a question about the EASE course.'
    },
    payOut: {
      ar: 'مرحباً، أنا خارج العراق وأريد شراء {course} بسعر {price}.',
      en: 'Hi, I am outside Iraq and I want to buy {course} for {price}.'
    },
    review: {
      ar: 'مرحباً، اشتريت كورس EASE وأريد مشاركة عملي.',
      en: 'Hi, I took the EASE course and I would like to share my work.'
    }
  },

  course: {
    n: '01',
    title: { ar: 'كورس EASE لتعليم الموشن', en: 'EASE Motion Course' },
    short: { ar: 'كورس EASE', en: 'the EASE course' },

    // Price in US dollars. iqd = price paid inside Iraq (shown as "38,000 د.ع").
    price: { usd: 25, iqd: 38000 },

    // Old price shown crossed out. Leave null unless there is a REAL discount.
    was: { usd: 75 }, // confirmed by the owner: 75$ -> 25$

    // Short course description.
    about: {
      ar: 'كورس عربي يعلّمك الموشن كرافيك من الصفر في 10 دروس، خطوة بخطوة. ومعه سكيلات وبرومبتات جاهزة تستخدمها مباشرة لتطبّق ما تعلّمته بنفسك.',
      en: 'An Arabic course that teaches motion graphics from zero in 10 step-by-step lessons. It comes with ready-made skills and prompts you can use right away to apply what you learn.'
    },

    // "What you get" grid in the About tab. Icons: check, play, curve, diamond, layers, spark, whatsapp, cart, book, zap, film, monitor
    // Confirmed by the owner: 10 lessons + ready-made skills + ready-made prompts.
    features: [
      { ic: 'play',   h: { ar: '10 دروس', en: '10 lessons' },
        p: { ar: 'شرح خطوة بخطوة من الصفر حتى تفهم كل فكرة.', en: 'Step-by-step lessons from zero until every idea is clear.' } },
      { ic: 'zap',    h: { ar: 'سكيلات جاهزة', en: 'Ready-made skills' },
        p: { ar: 'تستلمها مع الكورس وتستخدمها مباشرة في شغلك.', en: 'Included with the course, ready to use in your own work.' } },
      { ic: 'book',   h: { ar: 'برومبتات جاهزة', en: 'Ready-made prompts' },
        p: { ar: 'برومبتات جاهزة تختصر عليك الوقت وتبدأ بها فوراً.', en: 'Ready prompts that save you time so you can start right away.' } },
      { ic: 'check',  h: { ar: 'تبدأ من الصفر', en: 'Start from zero' },
        p: { ar: 'لا تحتاج إلى أي خبرة سابقة في الموشن أو التصميم.', en: 'No previous motion or design experience needed.' } },
      { ic: 'whatsapp', h: { ar: 'الدفع والاستلام عبر واتساب', en: 'Pay and receive via WhatsApp' },
        p: { ar: 'تتواصل معنا مباشرة وتستلم الكورس بعد الدفع.', en: 'Talk to us directly and receive the course after payment.' } },
      { ic: 'spark',  h: { ar: 'اسأل قبل أن تشتري', en: 'Ask before you buy' },
        p: { ar: 'أي سؤال عن الكورس؟ راسلنا على واتساب.', en: 'Any question about the course? Message us on WhatsApp.' } }
    ],

    // Short list "what you need" (About tab). Icons as above.
    needs: [ // TODO: confirm the real requirements
      { ic: 'monitor', t: { ar: 'جهاز كمبيوتر', en: 'A computer' } },
      { ic: 'check',   t: { ar: 'رغبة في التعلّم', en: 'Willingness to learn' } }
    ]
  },

  // Payment methods (Payment tab). Every method opens WhatsApp with a prefilled message.
  // Confirmed by the owner: only Zain Cash and SuperQi are accepted.
  pay: {
    iq: [ // inside Iraq: price in dinar
      { id: 'zaincash', name: { ar: 'زين كاش', en: 'Zain Cash' }, hint: { ar: 'محفظة إلكترونية', en: 'E-wallet' }, badge: { t: 'ZC', bg: '#7B61FF', fg: '#fff' } },
      { id: 'superqi',  name: { ar: 'سوبر كي', en: 'SuperQi' },   hint: { ar: 'محفظة إلكترونية', en: 'E-wallet' }, badge: { t: 'SQ', bg: '#C8FF2E', fg: '#0B0B0F' } }
    ],
    out: [ // outside Iraq: price in dollars, arranged on WhatsApp
      { id: 'wa-out', wa: 'payOut', name: { ar: 'راسلنا على واتساب', en: 'Message us on WhatsApp' }, hint: { ar: 'نرتّب معك الدفع', en: 'We will arrange payment with you' }, badge: { t: 'WA', bg: '#C8FF2E', fg: '#0B0B0F' } }
    ],
    outNote: {
      ar: 'الدفع حالياً عبر زين كاش وسوبر كي. إذا كنت خارج العراق راسلنا على واتساب ونرتّب معك.',
      en: 'Payment is currently via Zain Cash and SuperQi. If you are outside Iraq, message us on WhatsApp and we will arrange it with you.'
    }
  },

  // Our own works (shown in the results band). video = short muted loop on the card, full = full video opened on click,
  // img = poster. Empty = 3 placeholder cards are shown.
  results: [], // TODO: add real student works when you have them

  // Real reviews: { name, text, img?, video? }. Empty = "no reviews yet" state.
  reviews: [], // TODO: add real reviews when you have them

  // "Work with us" section was removed at the owner's request.
  affiliate: null,

  // Contact cards. whatsapp is always shown; instagram / telegram appear only when set.
  contact: {
    instagram: null, // TODO: e.g. { show: '@ease', url: 'https://instagram.com/...' }
    telegram: null   // TODO: e.g. { show: '@ease', url: 'https://t.me/...' }
  },

  /* English versions of the texts written inside index.html (Arabic is the default text in the markup). */
  en: {
    skip: 'Skip to the course',
    nav_label: 'Main menu', theme_label: 'Toggle theme', lang_label: 'التبديل إلى العربية', close: 'Close',
    nav_courses: 'Courses', nav_contact: 'Contact', nav_about: 'About',
    buy_now: 'Buy now',
    hero_h1: 'Motion graphics, <span class="tint">made <span class="ease-w">easy<svg class="uline" viewBox="0 0 200 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17 C 40 22, 70 6, 104 9 S 168 4, 196 6" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg></span></span>',
    hero_more: 'What is inside the course',
    cover_h: '<span class="cover-box">Motion</span> course',
    cover_l1: '10 lessons', cover_l2: 'Ready-made skills', cover_l3: 'Ready-made prompts', cover_l4: 'From zero, step by step',
    films_title: 'Course results', films_h: 'Work made by <span class="tint">our students</span>',
    films_btn: 'What is inside the course', films_ph: 'A student’s work goes here',
    about_title: 'About us',
    about_h: 'EASE: <span class="tint">motion graphics</span> made simple',
    about_p1: 'EASE is a team from Iraq that teaches motion graphics in a simple, clear way, from zero and without complexity.',
    about_p2: 'We believe good motion is learned by doing, so every idea comes with practical steps you can start applying right away.',
    contact_title: 'Contact us', contact_h: 'Message us <span class="tint">any time</span>',
    contact_wa: 'WhatsApp', contact_ig: 'Instagram', contact_tg: 'Telegram',
    close_h: 'Motion graphics, <span class="tint">made easy</span>',
    foot_tag: 'Learn motion graphics from zero',
    foot_site: 'Site', foot_contact: 'Contact', foot_pay: 'Payment methods',
    foot_rights: 'All rights reserved.',
    // modal
    tab_pay: 'Payment', tab_info: 'About the course', tab_reviews: 'Student reviews',
    pay_out: 'Pay from outside Iraq', pay_iq: 'Pay from inside Iraq',
    pay_pick: 'Choose where you are to see the payment methods.',
    price: 'Price', pay_help: 'Choose a method and a WhatsApp chat opens with your order ready.',
    pay_methods: 'Payment methods', pay_note: 'The payment details are sent to you on WhatsApp.',
    get_h: 'What you get', need_h: 'What you need',
    ph_cap: 'Try it yourself: this is easing', ph_time: 'Time', ph_prog: 'Progress',
    reviews_empty: 'No reviews yet. Be the first to share your work.',
    rev_add: 'Share your work on WhatsApp',
    unit_iqd: 'IQD'
  }
};
