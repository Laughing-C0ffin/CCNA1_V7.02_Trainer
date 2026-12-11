// =========================================================================
// UKÁZKOVÝ DATOVÝ BLOK – CCNA 1: ITN 7.02 (Šablona struktury dat)
// =========================================================================
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.EXHIBITS = window.EXHIBITS || {};

Object.assign(window.EXHIBITS, {
  "exhibit_final_35_cli": "<div class=\"p-4 font-mono text-xs sm:text-sm text-left text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed\">Switch1&gt; config t<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^<br>% Invalid input detected at '^' marker.</div>"
});

window.QUIZ_DATA.push(
  {
    id: "final-1",
    source: "final",
    itexamNumber: 1,
    chapter: 14,
    topic: "Topic 14.3.4",
    categories: [],
    type: "multiple",
    question: "Which two traffic types use the Real-Time Transport Protocol (RTP)? (Choose two.)",
    options: [
      "video",
      "web",
      "file transfer",
      "voice",
      "peer to peer"
    ],
    correct: [0, 3],
    explanation_cs: "Protokol RTP (Real-Time Transport Protocol) zajišťuje přenos multimediálních dat v reálném čase nad protokolem UDP. Využívají ho především hlasové (voice / VoIP) a obrazové (video) přenosy, které vyžadují minimální zpoždění.",
    explanation_en: "The Real-Time Transport Protocol (RTP) works alongside UDP to deliver real-time multimedia traffic such as interactive voice (VoIP) and live video streaming where low latency is critical."
  },
  {
    id: "final-12",
    source: "final",
    itexamNumber: 12,
    chapter: 12,
    topic: "Topic 12.3.6",
    categories: ["matching"],
    type: "matching",
    question: "Match the description to the IPv6 addressing component. (Not all options are used.)",
    pairs: [
      {
        left: "This network portion of the address is assigned by the provider.",
        right: "global routing prefix"
      },
      {
        left: "This part of the address is used by an organization to identify subnets.",
        right: "subnet ID"
      },
      {
        left: "This part of the address is the equivalent to the host portion of an IPv4 address.",
        right: "interface ID"
      }
    ],
    extraChoices: [
      "subnet mask"
    ],
    explanation_cs: "Globální unicast IPv6 adresa (GUA) má tři části: global routing prefix (přiděluje poskytovatel), subnet ID (pro vnitřní podsítě organizace) a interface ID (obdoba hostitelské části v IPv4).",
    explanation_en: "An IPv6 global unicast address consists of three parts: the global routing prefix (assigned by the ISP), the subnet ID (used by an organization to identify subnets), and the interface ID (equivalent to the host portion in IPv4)."
  },
  {
    id: "final-17",
    source: "final",
    itexamNumber: 17,
    chapter: 11,
    topic: "Topic 11.7.2",
    categories: ["exhibit", "calculations"],
    type: "matching",
    question: "Refer to the exhibit. Match the network with the correct IP address and prefix that will satisfy the usable host addressing requirements for each network.",
    image: "images/final/image5.png",
    pairs: [
      { left: "Network A (100 Hosts)", right: "192.168.0.128 /25" },
      { left: "Network B (50 Hosts)", right: "192.168.0.0 /26" },
      { left: "Network C (25 Hosts)", right: "192.168.0.96 /27" },
      { left: "Network D (2 Hosts)", right: "192.168.0.80 /30" }
    ],
    extraChoices: [],
    explanation_cs: "Výpočet VLSM: Network A (100 hostů) potřebuje /25 (126 použitelných adres), Network B (50 hostů) potřebuje /26 (62 adres), Network C (25 hostů) potřebuje /27 (30 adres) a spoj mezi routery Network D (2 hosté) potřebuje /30 (2 použitelné adresy).",
    explanation_en: "Network A needs 192.168.0.128 /25 (126 usable hosts), Network B needs 192.168.0.0 /26 (62 usable hosts), Network C needs 192.168.0.96 /27 (30 usable hosts), and Network D needs 192.168.0.80 /30 (2 usable hosts)."
  },
  {
    id: "final-35",
    source: "final",
    itexamNumber: 35,
    chapter: 2,
    topic: "Topic 2.2.4",
    categories: ["exhibit", "procedural"],
    type: "single",
    question: "Refer to the exhibit. An administrator is trying to configure the switch but receives the error message that is displayed in the exhibit. What is the problem?",
    exhibit: "exhibit_final_35_cli",
    options: [
      "The entire command, configure terminal, must be used.",
      "The administrator is already in global configuration mode.",
      "The administrator must first enter privileged EXEC mode before issuing the command.",
      "The administrator must connect via the console port to access global configuration mode."
    ],
    correct: [2],
    explanation_cs: "Znak '>' za názvem zařízení (Switch1>) značí uživatelský režim (User EXEC). Pro vstup do globální konfigurace (config t) je nutné nejprve přejít do privilegovaného režimu (Switch1#) příkazem enable.",
    explanation_en: "The '>' prompt indicates user EXEC mode. The administrator must first enter privileged EXEC mode using the 'enable' command before issuing 'configure terminal' (config t)."
  },
  {
    id: "final-91",
    source: "final",
    itexamNumber: 91,
    chapter: 12,
    topic: "Topic 12.5.6",
    categories: ["procedural"],
    type: "single",
    question: "What would be the interface ID of an IPv6 enabled interface with a MAC address of 1C-6F-65-C2-BD-F8 when the interface ID is generated by using the EUI-64 process?",
    options: [
      "0C6F:65FF:FEC2:BDF8",
      "1E6F:65FF:FEC2:BDF8",
      "C16F:65FF:FEC2:BDF8",
      "106F:65FF:FEC2:BDF8"
    ],
    correct: [1],
    explanation_cs: "Postup EUI-64: 1) Rozděl MAC adresu napůl (1C-6F-65 a C2-BD-F8) a doprostřed vlož FF:FE. 2) Invertuj 7. bit zleva (hex C = 1100 -> 1110 = hex E), takže z 1C vznikne 1E. Výsledek: 1E6F:65FF:FEC2:BDF8.",
    explanation_en: "EUI-64 steps: 1) Split the MAC address and insert FFFE in the middle. 2) Flip the 7th bit (U/L bit) from 0 to 1, changing hex C (1100) to E (1110), turning 1C into 1E. Result: 1E6F:65FF:FEC2:BDF8."
  },
  {
    id: "practice-2",
    source: "practice",
    itexamNumber: 2,
    chapter: 14,
    topic: "Topic 14.6.5",
    categories: ["exhibit"],
    type: "single",
    question: "Refer to the exhibit. What does the value of the window size specify?",
    image: "images/practice/image1.jpeg",
    options: [
      "the amount of data that can be sent at one time",
      "the amount of data that can be sent before an acknowledgment is required",
      "the total number of bits received during this TCP session",
      "a random number that is used in establishing a connection with the 3-way handshake"
    ],
    correct: [1],
    explanation_cs: "Velikost okna (Window Size) v TCP hlavičce určuje počet bajtů, které může odesílatel odeslat předtím, než bude vyžadovat potvrzení (ACK) od příjemce.",
    explanation_en: "The TCP window size field specifies the number of bytes that can be sent before an acknowledgment (ACK) is required from the receiving device."
  },
  {
    id: "practice-31",
    source: "practice",
    itexamNumber: 31,
    chapter: 11,
    topic: "Topic 11.5.2",
    categories: ["calculations"],
    type: "single",
    question: "Given network 172.18.109.0, which subnet mask would be used if 6 host bits were available?",
    options: [
      "255.255.192.0",
      "255.255.224.0",
      "255.255.255.192",
      "255.255.255.248",
      "255.255.255.252"
    ],
    correct: [2],
    explanation_cs: "IPv4 adresa má 32 bitů. Pokud zůstane 6 bitů pro hostitele, zbývá 32 − 6 = 26 síťových bitů (/26), což odpovídá masce sítě 255.255.255.192.",
    explanation_en: "With 6 host bits remaining in a 32-bit IPv4 address, 26 bits are used for the network portion (/26), which corresponds to the subnet mask 255.255.255.192."
  }
);
