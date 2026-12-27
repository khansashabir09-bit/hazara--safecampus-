export type AssistantLanguageMode = "both" | "en" | "ur";

interface BilingualReply {
  en: string;
  ur: string;
}

function formatReply(reply: BilingualReply, mode: AssistantLanguageMode): string {
  if (mode === "en") return reply.en;
  if (mode === "ur") return reply.ur;
  return `${reply.en}\n\n${reply.ur}`;
}

export function getSafetyAssistantReply(
  question: string,
  mode: AssistantLanguageMode
): string {
  const q = question.toLowerCase();

  // Earthquake / Zalzala
  if (
    q.includes("earthquake") ||
    q.includes("zalzala") ||
    q.includes("tremor") ||
    q.includes("quake") ||
    q.includes("shaking") ||
    q.includes("زلزلہ") ||
    q.includes("زلزلے")
  ) {
    return formatReply(
      {
        en:
          "Earthquake Safety (Hazara University Campus):\n" +
          "1. Drop, Cover, and Hold On — get under a sturdy desk inside your classroom or hostel room and protect your head and neck.\n" +
          "2. Stay away from windows, glass skylights (Block A), lab shelves (Block B), and tall bookshelves (Central Library).\n" +
          "3. After shaking stops, walk calmly down the stairs — do not run or crowd narrow doors.\n" +
          "4. Assemble at Cricket Ground (Zone A) or Central Main Lawn (Zone B), far from brick walls and power lines.\n" +
          "5. Expect aftershocks and check in using the red SOS or 'I'm Safe' button. Emergency: Rescue 1122 | HU Security: +92-997-414136.",
        ur:
          "زلزلے کے دوران حفاظتی ہدایات (ہزارہ یونیورسٹی کیمپس):\n" +
          "۱۔ جھکیں، چھپیں اور تھام لیں: فوراً مضبوط میز کے نیچے بیٹھ کر اپنا سر اور گردن بچائیں۔\n" +
          "۲۔ کھڑکیوں، شیشے کے دروازوں، لیب کے کیمیکلز اور لائبریری کے اونچے ریکس سے دور رہیں۔\n" +
          "۳۔ جھٹکے رکنے پر سکون سے سیڑھیوں کے ذریعے باہر نکلیں، بھاگیں نہیں۔\n" +
          "۴۔ کرکٹ گراؤنڈ (زون A) یا مین سینٹرل لان (زون B) میں کھلی جگہ پر جمع ہوں۔\n" +
          "۵۔ آفٹر شاکس کا خیال رکھیں اور گھر والوں کو اطلاع دیں۔ ایمرجنسی: ریسکیو 1122 | کیمپس سیکیورٹی: +92-997-414136۔",
      },
      mode
    );
  }

  // Flood / Rain / Balakot / Kunhar / Siran
  if (
    q.includes("flood") ||
    q.includes("rain") ||
    q.includes("sailab") ||
    q.includes("barish") ||
    q.includes("balakot") ||
    q.includes("kunhar") ||
    q.includes("siran") ||
    q.includes("abbottabad") ||
    q.includes("landslide") ||
    q.includes("سیلاب") ||
    q.includes("بارش")
  ) {
    return formatReply(
      {
        en:
          "Flood & Heavy Rain Safety (Mansehra, Balakot & Abbottabad):\n" +
          "1. Stay away from Kunhar River (Balakot), Siran River (Mansehra), and campus drainage nullahs during heavy rainfall.\n" +
          "2. On campus, move uphill to Helipad Ridge (High Ground) — +14 m above the Main Gate level.\n" +
          "3. Never walk or drive across moving floodwater or submerged roads.\n" +
          "4. Watch for landslide warnings along the Balakot–Naran and Abbottabad hill roads; avoid travel after dusk.\n" +
          "5. Keep your phone charged and call PDMA KP 1700 or Rescue 1122 for road/flood emergencies.",
        ur:
          "سیلاب اور تیز بارش سے بچاؤ کی ہدایات (مانسہرہ، بالاکوٹ اور ایبٹ آباد):\n" +
          "۱۔ تیز بارش کے دوران دریائے کنہار (بالاکوٹ)، دریائے سرن اور ندی نالوں سے دور رہیں۔\n" +
          "۲۔ کیمپس میں پانی جمع ہونے کی صورت میں اونچی جگہ یعنی ہیلی پیڈ رج (High Ground) کی طرف جائیں۔\n" +
          "۳۔ بہتے ہوئے پانی میں پیدل یا گاڑی کے ساتھ ہرگز داخل نہ ہوں۔\n" +
          "۴۔ بالاکوٹ اور ایبٹ آباد کی پہاڑی سڑکوں پر لینڈ سلائیڈنگ کا خطرہ رہتا ہے، اندھیرے میں سفر سے گریز کریں۔\n" +
          "۵۔ ایمرجنسی میں پی ڈی ایم اے 1700 یا ریسکیو 1122 پر رابطہ کریں۔",
      },
      mode
    );
  }

  // Safe Routes / Buildings / Assembly Points / CS Block / Hostel
  if (
    q.includes("route") ||
    q.includes("exit") ||
    q.includes("safe ground") ||
    q.includes("assembly") ||
    q.includes("block") ||
    q.includes("cs ") ||
    q.includes("library") ||
    q.includes("cafeteria") ||
    q.includes("hostel") ||
    q.includes("fatima") ||
    q.includes("jinnah") ||
    q.includes("raasta") ||
    q.includes("rasta") ||
    q.includes("راستہ")
  ) {
    return formatReply(
      {
        en:
          "Nearest Safe Assembly Zones (Garden Campus, Dhodial):\n" +
          "1. From Block A (CS/IT), Admin Block, Central Library, or Girls Hostel (Fatima Hall) → walk to Central Main Lawn (Zone B, ~1–3 min).\n" +
          "2. From Block B (Sciences), Cafeteria, or Boys Hostel (Jinnah Hall) → walk to Cricket Ground (Zone A, ~2–3 min).\n" +
          "3. For heavy rain or flood evacuation from any building → head north uphill to Helipad Ridge (High Ground).\n" +
          "4. Open the Safe Routes tab in this app to tap your exact building and view step-by-step directions.",
        ur:
          "قریبی محفوظ کھلے مقامات (گارڈن کیمپس، ڈھوڈیال):\n" +
          "۱۔ بلاک A (CS/IT)، ایڈمن بلاک، سنٹرل لائبریری یا گرلز ہاسٹل سے ← مین سینٹرل لان (زون B) جائیں۔\n" +
          "۲۔ بلاک B (سائنسز)، کیفے ٹیریا یا بوائز ہاسٹل سے ← کرکٹ گراؤنڈ (زون A) جائیں۔\n" +
          "۳۔ شدید بارش یا سیلاب کی صورت میں تمام عمارتوں سے شمال کی جانب اونچی جگہ (ہیلی پیڈ رج) پر جائیں۔\n" +
          "۴۔ تفصیلی نقشے کے لیے ایپ میں 'Safe Routes' ٹیب کھولیں۔",
      },
      mode
    );
  }

  // Bleeding / Wound / Blood
  if (
    q.includes("bleed") ||
    q.includes("blood") ||
    q.includes("cut") ||
    q.includes("khoon") ||
    q.includes("zakham") ||
    q.includes("خون") ||
    q.includes("زخم")
  ) {
    return formatReply(
      {
        en:
          "First Aid for Heavy Bleeding:\n" +
          "1. Call Rescue 1122 immediately for heavy or continuous bleeding.\n" +
          "2. Press a clean folded cloth or gauze firmly directly onto the wound using both hands.\n" +
          "3. Do not remove soaked cloth — add another clean pad on top and keep pressing.\n" +
          "4. Gently raise the injured limb above heart level if no fracture is suspected.\n" +
          "5. Keep the person lying flat and warm until help arrives. Do not remove embedded glass/metal.",
        ur:
          "شدید خون بہنے کی ابتدائی طبی امداد:\n" +
          "۱۔ فوراً ریسکیو 1122 کو کال کریں۔\n" +
          "۲۔ صاف کپڑا یا پٹی زخم پر رکھ کر دونوں ہاتھوں سے مضبوطی سے دبا کر رکھیں۔\n" +
          "۳۔ اگر کپڑا خون سے بھیگ جائے تو اسے نہ اتاریں بلکہ اوپر مزید صاف کپڑا رکھ کر دباتے رہیں۔\n" +
          "۴۔ اگر ہڈی ٹوٹنے کا اندیشہ نہ ہو تو زخمی حصے کو دل کی سطح سے اوپر اٹھائیں۔\n" +
          "۵۔ مریض کو سیدھا لٹائیں اور حوصلہ دیں۔ زخم میں پھنسا شیشہ یا دھات خود نہ نکالیں۔",
      },
      mode
    );
  }

  // Fainting / Unconscious / Injury / Fracture / Burns / Choking / First Aid
  if (
    q.includes("faint") ||
    q.includes("unconscious") ||
    q.includes("behosh") ||
    q.includes("dizzy") ||
    q.includes("first aid") ||
    q.includes("injury") ||
    q.includes("fracture") ||
    q.includes("burn") ||
    q.includes("chok") ||
    q.includes("چوٹ") ||
    q.includes("بے ہوش")
  ) {
    return formatReply(
      {
        en:
          "Emergency First Aid Steps:\n" +
          "1. Fainting: Lay the person flat, loosen tight clothing, raise legs ~30 cm, check breathing, and never pour water into their mouth.\n" +
          "2. Fracture/Injury: Keep the injured area completely still; do not try to straighten a crooked bone. Apply wrapped ice for swelling.\n" +
          "3. Burns: Cool under clean running tap water for 15–20 minutes. Never apply toothpaste, oil, or ice.\n" +
          "4. Call Rescue 1122 if unconscious over 1 minute, breathing is irregular, or head/neck injury is suspected.\n" +
          "5. Open the First Aid tab for full interactive checklists in Urdu and English.",
        ur:
          "فوری ابتدائی طبی امداد:\n" +
          "۱۔ بے ہوشی: مریض کو سیدھا لٹائیں، تنگ کپڑے ڈھیلے کریں، ٹانگیں تھوڑی اونچی کریں اور منہ میں پانی نہ ڈالیں۔\n" +
          "۲۔ چوٹ یا ہڈی ٹوٹنا: متاثرہ حصے کو بالکل نہ ہلائیں اور ٹیڑھی ہڈی کو سیدھا کرنے کی کوشش نہ کریں۔\n" +
          "۳۔ جل جانا: 15 سے 20 منٹ تک عام ٹھنڈے بہتے پانی میں رکھیں۔ ٹوتھ پیسٹ، تیل یا برف ہرگز نہ لگائیں۔\n" +
          "۴۔ شدید حالت یا سر/گردن کی چوٹ میں فوراً ریسکیو 1122 پر کال کریں۔",
      },
      mode
    );
  }

  // Contacts / Numbers / Security / Ambulance / Police
  if (
    q.includes("number") ||
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("1122") ||
    q.includes("police") ||
    q.includes("ambulance") ||
    q.includes("security") ||
    q.includes("warden") ||
    q.includes("نمبر") ||
    q.includes("پولیس")
  ) {
    return formatReply(
      {
        en:
          "Important Emergency Numbers (Mansehra & HU):\n" +
          "1. Rescue 1122 (Ambulance & Disaster): 1122\n" +
          "2. Police Emergency: 15\n" +
          "3. PDMA KP Flood/Disaster Helpline: 1700\n" +
          "4. HU Security Control Room: +92-997-414136 (demo)\n" +
          "5. Girls Hostel Warden: +92-997-414152 | Boys Hostel Warden: +92-997-414155 (demo)\n" +
          "6. King Abdullah Teaching Hospital Mansehra: +92-997-920015 (demo)",
        ur:
          "اہم ایمرجنسی نمبرز (مانسہرہ اور ہزارہ یونیورسٹی):\n" +
          "۱۔ ریسکیو 1122 (ایمبولینس): 1122\n" +
          "۲۔ پولیس ایمرجنسی: 15\n" +
          "۳۔ پی ڈی ایم اے ہیلپ لائن: 1700\n" +
          "۴۔ یونیورسٹی سیکیورٹی کنٹرول روم: +92-997-414136\n" +
          "۵۔ گرلز ہاسٹل وارڈن: +92-997-414152 | بوائز ہاسٹل وارڈن: +92-997-414155\n" +
          "۶۔ کنگ عبداللہ ٹیچنگ ہسپتال مانسہرہ: +92-997-920015",
      },
      mode
    );
  }

  // Lost & Found / Missing Person
  if (
    q.includes("lost") ||
    q.includes("found") ||
    q.includes("missing") ||
    q.includes("id card") ||
    q.includes("bag") ||
    q.includes("mobile") ||
    q.includes("gum") ||
    q.includes("گم")
  ) {
    return formatReply(
      {
        en:
          "Lost & Found / Missing Person Help:\n" +
          "1. Open the Lost & Found tab and tap 'Post Report' to share the item title, location, and your contact number.\n" +
          "2. For a missing student or urgent family check-in, immediately alert HU Security Control Room (+92-997-414136) and Police 15.\n" +
          "3. Found ID cards, phones, or bags can also be dropped safely at the Central Library desk or Main Gate Security.",
        ur:
          "گمشدہ اشیاء یا شخص کی اطلاع:\n" +
          "۱۔ ایپ میں 'Lost & Found' ٹیب کھولیں اور 'Post Report' پر کلک کر کے تفصیل اور رابطہ نمبر درج کریں۔\n" +
          "۲۔ کسی گمشدہ طالب علم کی صورت میں فوراً یونیورسٹی سیکیورٹی (+92-997-414136) اور پولیس 15 کو اطلاع دیں۔\n" +
          "۳۔ ملنے والے آئی ڈی کارڈ، موبائل یا بیگ سنٹرل لائبریری یا مین گیٹ سیکیورٹی ڈیسک پر جمع کروا سکتے ہیں۔",
      },
      mode
    );
  }

  // General / Default helpful response
  return formatReply(
    {
      en:
        "I can help with Hazara University Mansehra campus safety in both English and Urdu.\n" +
        "Try asking about:\n" +
        "1. \"Earthquake aaye to kya karun?\" (drop, cover, evacuation)\n" +
        "2. \"Balakot flood & rain safety tips?\"\n" +
        "3. \"Nearest safe ground from CS Block?\"\n" +
        "4. \"First aid for heavy bleeding\" or \"fainting\"\n" +
        "5. \"Emergency numbers in Mansehra\"\n" +
        "For immediate danger, tap the red SOS button or call Rescue 1122.",
      ur:
        "میں ہزارہ یونیورسٹی مانسہرہ کی حفاظتی رہنمائی اردو اور انگریزی دونوں میں فراہم کر سکتا ہوں۔\n" +
        "آپ زلزلہ، سیلاب و بارش، محفوظ راستے، ابتدائی طبی امداد، گمشدہ اشیاء یا ایمرجنسی نمبرز کے بارے میں پوچھ سکتے ہیں۔\n" +
        "فوری خطرے کی صورت میں سرخ SOS بٹن دبائیں یا ریسکیو 1122 پر کال کریں۔",
    },
    mode
  );
}
