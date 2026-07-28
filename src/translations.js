// ─────────────────────────────────────────────────────────────
//  translations.js  –  Single source of truth for all UI text
// ─────────────────────────────────────────────────────────────

const translations = {
  en: {
    dir: 'ltr',

    // ── Navigation ──────────────────────────────────────────
    nav: {
      home: 'Home',
      collections: 'Collections',
      latest: 'Latest',
      contact: 'Contact',
      search: 'Search pieces…',
      menuLabel: 'Open menu',
      closeLabel: 'Close menu',
      cartLabel: 'Open cart',
    },

    // ── Hero ────────────────────────────────────────────────
    hero: {
      tagline: 'Born from the light of Palestine.',
      sub: 'Shams transforms heritage into timeless jewelry crafted to shine across generations.',
      cta1: 'Explore Collection',
      cta2: 'Our Story',
      heritage: 'Heritage',
      light: 'Light',
      strength: 'Strength',
      beauty: 'Beauty',
    },

    // ── Brand Story ─────────────────────────────────────────
    brandStory: {
      heading: 'The Story of',
      dividerLabel: '',
      p1: 'In Arabic, Shams means "Sun". It represents warmth, life, and an illuminating presence that refuses to be ignored. Our jewelry is crafted with this very spirit in mind.',
      p2: 'Drawing inspiration from the rich textures of Palestinian heritage — the intricate geometry of tatreez, the resilience of the olive tree, and the golden hues of the Levantine sunset — each piece is designed to be more than an accessory. It is a wearable story of identity and elegance.',
      imageCaption: 'Rooted in light.',
    },

    // ── Gallery ─────────────────────────────────────────────
    gallery: {
      sectionLabel: 'Gallery',
      title: 'Moments of Light',
      subtitle: 'Captured in gold.',
      altPrefix: 'Gallery Image',
    },

    // ── Trust Banner ────────────────────────────────────────
    trust: {
      craftsmanship: 'Authentic Palestinian Craftsmanship',
      shipping: 'Secure Worldwide Shipping',
      design: 'Heritage Inspired Design',
    },

    // ── Latest Pieces ───────────────────────────────────────
    latest: {
      sectionLabel: 'Latest Pieces',
      title: 'Just Arrived',
      subtitle: 'Our newest creations — pieces taking shape right now in our atelier.',
      discover: 'Discover Piece',
      tags: {
        New: 'New',
        Limited: 'Limited',
        Bestseller: 'Bestseller',
      },
      items: [
        { name: 'Najma Drop Earrings', subtitle: 'New Arrival',     category: 'Earrings'  },
        { name: 'Crescent Cuff',       subtitle: 'Limited Edition', category: 'Bracelets' },
        { name: 'Shams Signet Ring',   subtitle: 'Bestseller',      category: 'Rings'     },
      ],
    },

    // ── Collections / Product Grid ──────────────────────────
    collections: {
      sectionLabel: 'Collections',
      title: 'Curated Collections',
      subtitle: 'Each piece tells a story.',
      featured: 'Featured',
      discover: 'Discover Piece',
      items: [
        { name: 'Sunray Pendant',           category: 'Necklaces' },
        { name: 'Desert Bloom Ring',        category: 'Rings'     },
        { name: 'Light of Zion Earrings',   category: 'Earrings'  },
        { name: 'Heritage Gold Bracelet',   category: 'Bracelets' },
        { name: 'Shams Signature Ring',     category: 'Rings'     },
      ],
    },

    // ── Product Modal ───────────────────────────────────────
    modal: {
      addToBasket: 'Add to My Basket',
      bespoke: 'Want to craft something bespoke? Speak with our jeweler.',
      description: 'Inspired by the rich heritage of Palestinian craftsmanship, this piece brings timeless elegance to any collection. Every detail is meticulously crafted to shine across generations.',
    },

    // ── Bespoke Section ─────────────────────────────────────
    bespoke: {
      label: 'Bespoke',
      title: 'Craft Your Story',
      body: 'Every great piece begins with a conversation. Work with our master jewelers to bring a vision uniquely yours to life — from the first sketch to the final polish.',
      cta: 'Begin the Journey',
    },

    // ── Cart ────────────────────────────────────────────────
    cart: {
      title: 'Your Basket',
      empty: 'Your basket is empty.',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      qty: '×',
    },

    // ── Checkout Modal ──────────────────────────────────────
    checkout: {
      title: 'Check Out',
      secure: 'Secure, encrypted transaction',
      nameLbl: 'Name',
      namePh: 'Full Name',
      phoneLbl: 'Phone Number',
      phonePh: '+970 5X XXX XXXX',
      addressLbl: 'Address',
      addressPh: 'City, Street, Building',
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal:',
      discountLbl: 'Discount Code',
      discountPh: 'Enter code',
      applyBtn: 'Apply',
      totalPrice: 'Total Price:',
      placeOrder: 'Place your order',
    },

    // ── Order Success Modal ──────────────────────────────────
    orderSuccess: {
      title: 'Thank You.',
      body: 'Your order has been placed successfully.\nWe are preparing your piece of heritage to shine.',
      returnBtn: 'Return to Store',
    },

    // ── Sidebar ─────────────────────────────────────────────
    sidebar: {
      discoverLabel: 'Discover',
      collectionsLabel: 'Collections',
      moreLabel: 'More',
      story: 'Story of Shams',
      exhibitions: 'Exhibitions',
      latestPieces: 'Latest Pieces',
      rings: 'Rings',
      bracelets: 'Bracelets',
      necklaces: 'Necklaces',
      earrings: 'Earrings',
      mensPieces: "Men's Pieces",
      bespoke: 'Craft Your Story',
      careGuide: 'Care Guide',
      contact: 'Contact',
    },

    // ── Footer ──────────────────────────────────────────────
    footer: {
      tagline: 'Born from light, rooted in Palestine. We create jewelry that celebrates heritage and empowers the modern spirit.',
      contactTitle: 'Contact',
      email: 'contact@shamsjewelry.com',
      inspiredTitle: 'Stay Inspired',
      joinPlaceholder: 'Join our world',
      joinBtn: 'Join',
      rights: '© 2026 Shams Jewelry. All Rights Reserved.',
    },
  },

  // ──────────────────────────────────────────────────────────
  ar: {
    dir: 'rtl',

    // ── Navigation ──────────────────────────────────────────
    nav: {
      home: 'الرئيسية',
      collections: 'المجموعات',
      latest: 'الجديد',
      contact: 'تواصل معنا',
      search: 'ابحث عن قطعة…',
      menuLabel: 'افتح القائمة',
      closeLabel: 'أغلق القائمة',
      cartLabel: 'افتح السلة',
    },

    // ── Hero ────────────────────────────────────────────────
    hero: {
      tagline: 'وُلدت من نور فلسطين.',
      sub: 'شمس تحوّل الإرث إلى مجوهرات خالدة تتوهّج عبر الأجيال.',
      cta1: 'استكشف المجموعة',
      cta2: 'قصّتنا',
      heritage: 'إرث',
      light: 'نور',
      strength: 'قوة',
      beauty: 'جمال',
    },

    // ── Brand Story ─────────────────────────────────────────
    brandStory: {
      heading: 'قصة',
      dividerLabel: '',
      p1: '"شمس" بالعربية تعني الشمس. تُجسّد الدفء والحياة والحضور المُضيء الذي يأبى الاختفاء. تُصنع مجوهراتنا بهذه الروح تماماً.',
      p2: 'مستوحاةً من نسيج التراث الفلسطيني الثري — هندسة التطريز المتشابكة، صمود شجرة الزيتون، وأضواء الغروب الذهبية على شواطئ بلاد الشام — كل قطعة صُمِّمت لتكون أكثر من مجرد إكسسوار. إنها قصة هوية وأناقة يمكن ارتداؤها.',
      imageCaption: 'متجذرة في النور.',
    },

    // ── Gallery ─────────────────────────────────────────────
    gallery: {
      sectionLabel: 'معرض الصور',
      title: 'لحظات من النور',
      subtitle: 'ملتقطة بالذهب.',
      altPrefix: 'صورة المعرض',
    },

    // ── Trust Banner ────────────────────────────────────────
    trust: {
      craftsmanship: 'حرفية فلسطينية أصيلة',
      shipping: 'شحن آمن إلى العالم',
      design: 'تصميم مستوحى من التراث',
    },

    // ── Latest Pieces ───────────────────────────────────────
    latest: {
      sectionLabel: 'أحدث القطع',
      title: 'وصل حديثاً',
      subtitle: 'أحدث إبداعاتنا — قطع تتشكّل الآن في ورشة مجوهراتنا.',
      discover: 'اكتشف القطعة',
      tags: {
        New: 'جديد',
        Limited: 'محدود',
        Bestseller: 'الأكثر مبيعاً',
      },
      items: [
        { name: 'أقراط نجمة المتساقطة', subtitle: 'وصل حديثاً',     category: 'أقراط'  },
        { name: 'سوار الهلال',           subtitle: 'إصدار محدود',    category: 'أساور'  },
        { name: 'خاتم شمس المميز',       subtitle: 'الأكثر مبيعاً',  category: 'خواتم'  },
      ],
    },

    // ── Collections / Product Grid ──────────────────────────
    collections: {
      sectionLabel: 'المجموعات',
      title: 'المجموعات المختارة',
      subtitle: 'كلّ قطعة تحكي قصة.',
      featured: 'مميز',
      discover: 'اكتشف القطعة',
      items: [
        { name: 'قلادة أشعة الشمس',     category: 'قلائد'  },
        { name: 'خاتم زهرة الصحراء',    category: 'خواتم'  },
        { name: 'أقراط نور صهيون',      category: 'أقراط'  },
        { name: 'سوار الذهب التراثي',   category: 'أساور'  },
        { name: 'خاتم شمس المميز',      category: 'خواتم'  },
      ],
    },

    // ── Product Modal ───────────────────────────────────────
    modal: {
      addToBasket: 'أضف إلى السلة',
      bespoke: 'هل تريد قطعة خاصة بك؟ تحدّث مع مصمّمنا.',
      description: 'مستوحاةً من الإرث الثري للحرفية الفلسطينية، تُضفي هذه القطعة أناقةً خالدة على أي مجموعة. كل تفصيل مُصنوع بعناية فائقة ليتألق عبر الأجيال.',
    },

    // ── Bespoke Section ─────────────────────────────────────
    bespoke: {
      label: 'تصاميم خاصة',
      title: 'اصنع قصّتك',
      body: 'كلّ قطعة استثنائية تبدأ بحديث. تعاون مع صانعي مجوهراتنا لإحياء رؤيتك الفريدة — من الرسم الأوّل حتى اللمسة الأخيرة.',
      cta: 'ابدأ الرحلة',
    },

    // ── Cart ────────────────────────────────────────────────
    cart: {
      title: 'سلتك',
      empty: 'سلتك فارغة.',
      total: 'الإجمالي',
      checkout: 'إتمام الطلب',
      qty: '×',
    },

    // ── Checkout Modal ──────────────────────────────────────
    checkout: {
      title: 'إتمام الشراء',
      secure: 'معاملة آمنة ومشفّرة',
      nameLbl: 'الاسم',
      namePh: 'الاسم الكامل',
      phoneLbl: 'رقم الهاتف',
      phonePh: '+970 5X XXX XXXX',
      addressLbl: 'العنوان',
      addressPh: 'المدينة، الشارع، المبنى',
      orderSummary: 'ملخص الطلب',
      subtotal: 'الإجمالي الجزئي:',
      discountLbl: 'كود الخصم',
      discountPh: 'أدخل الكود',
      applyBtn: 'تطبيق',
      totalPrice: 'السعر الإجمالي:',
      placeOrder: 'تأكيد الطلب',
    },

    // ── Order Success Modal ──────────────────────────────────
    orderSuccess: {
      title: 'شكراً لك.',
      body: 'تم تأكيد طلبك بنجاح.\nنحن نُعدّ قطعتك التراثية لتتألق.',
      returnBtn: 'العودة إلى المتجر',
    },

    // ── Sidebar ─────────────────────────────────────────────
    sidebar: {
      discoverLabel: 'اكتشف',
      collectionsLabel: 'المجموعات',
      moreLabel: 'المزيد',
      story: 'قصة شمس',
      exhibitions: 'المعارض',
      latestPieces: 'أحدث القطع',
      rings: 'الخواتم',
      bracelets: 'الأساور',
      necklaces: 'القلائد',
      earrings: 'الأقراط',
      mensPieces: 'قطع الرجال',
      bespoke: 'اصنع قصّتك',
      careGuide: 'دليل العناية',
      contact: 'تواصل معنا',
    },

    // ── Footer ──────────────────────────────────────────────
    footer: {
      tagline: 'وُلدت من النور، متجذّرة في فلسطين. نصنع مجوهرات تحتفي بالإرث وتُمكّن الروح الحديثة.',
      contactTitle: 'تواصل معنا',
      email: 'contact@shamsjewelry.com',
      inspiredTitle: 'ابقَ ملهَماً',
      joinPlaceholder: 'انضم إلى عالمنا',
      joinBtn: 'انضم',
      rights: '© 2026 شمس للمجوهرات. جميع الحقوق محفوظة.',
    },
  },
};

export default translations;
