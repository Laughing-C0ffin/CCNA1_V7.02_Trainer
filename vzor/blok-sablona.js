// @ts-check
// =========================================================================
// ŠABLONA DATOVÉHO BLOKU – CCNA 1: ITN 7.02
// Soubor: blok-sablona.js
// Popis: Typová definice (JSDoc + @ts-check) a vzorové příklady všech typů
//        otázek pro generování dalších datových bloků do window.QUIZ_DATA.
// =========================================================================

/**
 * Identifikátor zdroje / bloku otázek.
 * @typedef {'final' | 'repository' | 'old_repository' | 'mod1-3' | 'mod4-7' | 'mod8-10' | 'mod11-13' | 'mod14-15' | 'mod16-17' | string} QuestionSource
 */

/**
 * Povolené filtrační kategorie otázky (pole může být i prázdné `[]`).
 * - `exhibit`      – otázka obsahuje `image`, `exhibit` nebo `optionImages`
 * - `matching`     – otázka typu přiřazování (`type: "matching"`)
 * - `procedural`   – CLI příkazy, konfigurace IOS, diagnostika, postup přeposílání rámců/paketů
 * - `calculations` – subnetting, VLSM, EUI-64, počty hostů/podsítí
 * @typedef {'exhibit' | 'matching' | 'procedural' | 'calculations'} QuestionCategory
 */

/**
 * Dvojice pro přiřazovací otázku (`type: "matching"`).
 * Pozn.: Více položek `left` může ukazovat na stejnou cílovou hodnotu `right` (kategorizace).
 * @typedef {Object} MatchingPair
 * @property {string} left  - Zadání / popis / pojem na levé straně
 * @property {string} right - Správná odpověď / kategorie na pravé straně
 */

/**
 * Společná pole pro všechny typy otázek.
 * @typedef {Object} BaseQuestion
 * @property {string} id - Unikátní ID ve formátu "<source>-<itexamNumber>" (např. "repo-15")
 * @property {QuestionSource} source - Název sady / bloku (shodný s prefixem v `id`)
 * @property {number} itexamNumber - Pořadové číslo otázky 1:1 podle ITExamAnswers
 * @property {number} chapter - Číslo kapitoly/modulu CCNA 1 v7 (1 až 17)
 * @property {string} topic - Konkrétní podkapitola kurikula (např. "Topic 11.7.2" nebo "Topic 14.6")
 * @property {QuestionCategory[]} categories - Štítky pro filtrování v aplikaci (může být `[]`)
 * @property {string} question - Text zadání v angličtině (víceřádkové odrážky oddělovat `\n• `)
 * @property {string} [image] - Volitelná relativní cesta k obrázku zadání (např. "images/repository/image15.png")
 * @property {string} [exhibit] - Volitelný klíč do `window.EXHIBITS` pro HTML/CLI výpis místo obrázku
 * @property {string} explanation_cs - Stručné a věcné vysvětlení správné odpovědi v češtině
 * @property {string} explanation_en - Stručné vysvětlení správné odpovědi v angličtině
 */

/**
 * Otázka s výběrem jedné (`single`) nebo více (`multiple`) odpovědí.
 * @typedef {BaseQuestion & {
 *   type: 'single' | 'multiple',
 *   options: string[],
 *   optionImages?: string[],
 *   correct: number[]
 * }} ChoiceQuestion
 */

/**
 * Přiřazovací otázka (`matching`). Neobsahuje pole `options` ani `correct`.
 * @typedef {BaseQuestion & {
 *   type: 'matching',
 *   pairs: MatchingPair[],
 *   extraChoices?: string[],
 *   extraLeft?: string[]
 * }} MatchingQuestion
 */

/**
 * Sjednocený typ jedné položky v poli `window.QUIZ_DATA`.
 * @typedef {ChoiceQuestion | MatchingQuestion} QuizQuestion
 */

// =========================================================================
// PRAVIDLA PRO GENEROVÁNÍ DALŠÍCH BLOKŮ
// =========================================================================
// 1. `correct` je VŽDY pole 0-based indexů (i pro `type: "single"`, např. `[0]`).
// 2. Pokud otázka používá `image`, `exhibit` nebo `optionImages`, přidej `"exhibit"` do `categories`.
// 3. Pokud je `type: "matching"`, přidej `"matching"` do `categories`.
// 4. U `type: "matching"` NIKDY nepřiřazuj obrázek, který obsahuje vyřešené spojovačky z ITExamAnswers.
// 5. `optionImages` musí mít stejnou délku a pořadí jako `options` (1:1).
// 6. Pro CLI výpisy raději použij čistý HTML blok v `window.EXHIBITS` + klíč `exhibit` než rozmazaný screenshot.
// =========================================================================

/** @type {QuizQuestion[]} */
window.QUIZ_DATA = window.QUIZ_DATA || [];

/** @type {Record<string, string>} */
window.EXHIBITS = window.EXHIBITS || {};

// -------------------------------------------------------------------------
// 1. INLINE HTML EXHIBITY (CLI výpisy, tabulky apod.)
// -------------------------------------------------------------------------
Object.assign(window.EXHIBITS, {
  "exhibit_sablona_cli": "<div class=\"p-4 font-mono text-xs sm:text-sm text-left text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed\">Switch1&gt; config t<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^<br>% Invalid input detected at '^' marker.</div>"
});

// -------------------------------------------------------------------------
// 2. VZOROVÉ PŘÍKLADY VŠECH VARIANT OTÁZEK
// -------------------------------------------------------------------------
/** @type {QuizQuestion[]} */
const SABLONA_QUESTIONS = [
  // VZOR A: Single choice (jedna správná odpověď, bez obrázku)
  {
    "id": "sablona-1",
    "source": "sablona",
    "itexamNumber": 1,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 53. What service is the client requesting?",
    "options": [
      "DNS",
      "NetBIOS (NetBT)",
      "POP3",
      "IMAP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Port 53 (UDP i TCP) je standardní dobře známý port pro službu DNS (Domain Name System), která zajišťuje překlad doménových jmen na IP adresy.",
    "explanation_en": "Well-known port 53 (used over both UDP and TCP) is reserved for the Domain Name System (DNS) service."
  },

  // VZOR B: Multiple choice (více správných odpovědí)
  {
    "id": "sablona-2",
    "source": "sablona",
    "itexamNumber": 2,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two traffic types use the Real-Time Transport Protocol (RTP)? (Choose two.)",
    "options": [
      "video",
      "web",
      "file transfer",
      "voice",
      "peer to peer"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Protokol RTP zajišťuje přenos multimediálních dat v reálném čase nad protokolem UDP. Využívají ho především hlasové (voice) a obrazové (video) přenosy.",
    "explanation_en": "The Real-Time Transport Protocol (RTP) works alongside UDP to deliver real-time multimedia traffic such as interactive voice and live video streaming."
  },

  // VZOR C: Otázka s obrázkem (`image`) + štítky `exhibit` a `procedural`
  {
    "id": "sablona-3",
    "source": "sablona",
    "itexamNumber": 3,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The IP address of which device interface should be used as the default gateway setting of host H1?",
    "image": "images/sablona/image1.jpeg",
    "options": [
      "R1: S0/0/0",
      "R2: S0/0/1",
      "R1: G0/0",
      "R2: S0/0/0"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Výchozí bránou (default gateway) hostitele H1 musí být rozhraní routeru připojené přímo do jeho lokální sítě (LAN), což je rozhraní G0/0 na routeru R1.",
    "explanation_en": "The default gateway for host H1 is the router interface directly connected to H1's local LAN segment, which is interface G0/0 on router R1."
  },

  // VZOR D: Otázka s inline HTML CLI výpisem (`exhibit` odkazující do `window.EXHIBITS`)
  {
    "id": "sablona-4",
    "source": "sablona",
    "itexamNumber": 4,
    "chapter": 2,
    "topic": "Topic 2.2.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. An administrator is trying to configure the switch but receives the error message that is displayed in the exhibit. What is the problem?",
    "exhibit": "exhibit_sablona_cli",
    "options": [
      "The entire command, configure terminal, must be used.",
      "The administrator is already in global configuration mode.",
      "The administrator must first enter privileged EXEC mode before issuing the command.",
      "The administrator must connect via the console port to access global configuration mode."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Znak '>' za názvem zařízení (Switch1>) značí uživatelský režim (User EXEC). Pro vstup do globální konfigurace je nutné nejprve přejít do privilegovaného režimu příkazem enable.",
    "explanation_en": "The '>' prompt indicates user EXEC mode. The administrator must first enter privileged EXEC mode using the 'enable' command before issuing 'configure terminal'."
  },

  // VZOR E: Otázka s obrázky u jednotlivých možností (`optionImages`)
  {
    "id": "sablona-5",
    "source": "sablona",
    "itexamNumber": 5,
    "chapter": 4,
    "topic": "Topic 4.4.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Which connector is used with twisted-pair cabling in an Ethernet LAN?",
    "options": [
      "LC connector",
      "SC connector",
      "BNC connector",
      "RJ-11 connector",
      "RJ-45 connector"
    ],
    "optionImages": [
      "images/sablona/opt1.png",
      "images/sablona/opt2.png",
      "images/sablona/opt3.png",
      "images/sablona/opt4.png",
      "images/sablona/opt5.png"
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Pro kroucenou dvojlinku (UTP/STP) v ethernetových sítích LAN se používá 8pinový konektor RJ-45.",
    "explanation_en": "RJ-45 is the standard 8-pin connector used with twisted-pair copper cabling in Ethernet LANs."
  },

  // VZOR F: Přiřazovací otázka (`matching`) včetně distraktorů `extraLeft` a `extraChoices`
  {
    "id": "sablona-6",
    "source": "sablona",
    "itexamNumber": 6,
    "chapter": 7,
    "topic": "Topic 7.4.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the characteristic to the forwarding method. (Not all options are used.)",
    "pairs": [
      {
        "left": "has low latency",
        "right": "cut-through"
      },
      {
        "left": "may forward runt frames",
        "right": "cut-through"
      },
      {
        "left": "always stores the entire frame",
        "right": "store-and-forward"
      },
      {
        "left": "checks the CRC before forwarding",
        "right": "store-and-forward"
      }
    ],
    "extraLeft": [
      "does not forward broadcasts"
    ],
    "extraChoices": [
      "fragment-free"
    ],
    "explanation_cs": "Metoda store-and-forward uloží celý rámec a před odesláním zkontroluje CRC. Metoda cut-through začne rámec přeposílat ihned po přečtení cílové MAC adresy — má nízké zpoždění, ale může přeposlat i zkrácené rámce (runt frames).",
    "explanation_en": "Store-and-forward switching buffers the entire frame and verifies the CRC before forwarding, whereas cut-through switching forwards immediately with low latency and may forward runt frames."
  }
];

window.QUIZ_DATA.push(...SABLONA_QUESTIONS);

// =========================================================================
// PRÁZDNÉ KOSTRY PRO KOPÍROVÁNÍ PŘI GENEROVÁNÍ NOVÉHO BLOKU
// =========================================================================
/*
  // --- KOSTRA: SINGLE / MULTIPLE ---
  {
    "id": "<SOURCE>-<CISLO>",
    "source": "<SOURCE>",
    "itexamNumber": 0,
    "chapter": 1,
    "topic": "Topic 1.1.1",
    "categories": [],
    // "image": "images/<SOURCE>/imageX.png",
    // "exhibit": "exhibit_<SOURCE>_<CISLO>",
    "type": "single", // nebo "multiple"
    "question": "",
    "options": [
      "",
      "",
      "",
      ""
    ],
    // "optionImages": ["", "", "", ""],
    "correct": [0],
    "explanation_cs": "",
    "explanation_en": ""
  },

  // --- KOSTRA: MATCHING ---
  {
    "id": "<SOURCE>-<CISLO>",
    "source": "<SOURCE>",
    "itexamNumber": 0,
    "chapter": 1,
    "topic": "Topic 1.1.1",
    "categories": ["matching"],
    // "image": "images/<SOURCE>/imageX.png", // POUZE pokud obrázek neobsahuje řešení!
    "type": "matching",
    "question": "",
    "pairs": [
      { "left": "", "right": "" },
      { "left": "", "right": "" }
    ],
    "extraLeft": [],
    "extraChoices": [],
    "explanation_cs": "",
    "explanation_en": ""
  }
*/
