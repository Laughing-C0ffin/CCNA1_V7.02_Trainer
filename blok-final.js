// =========================================================================
// DATOVÝ BLOK 1 – CCNA 1: ITN 7.02 (Final Exam: Otázky 1–170 ... i other case otázky)
// =========================================================================
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.EXHIBITS = window.EXHIBITS || {};

Object.assign(window.EXHIBITS, {
  "exhibit_final_35_cli": "<div class=\"p-4 font-mono text-xs sm:text-sm text-left text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed\">Switch1&gt; config t<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^<br>% Invalid input detected at '^' marker.</div>"
});

window.QUIZ_DATA.push(
  {
    "id": "final-1",
    "source": "final",
    "itexamNumber": 1,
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
    "explanation_cs": "Protokol RTP (Real-Time Transport Protocol) zajišťuje přenos multimediálních dat v reálném čase nad protokolem UDP. Využívají ho především hlasové (voice / VoIP) a obrazové (video) přenosy, které vyžadují minimální zpoždění.",
    "explanation_en": "The Real-Time Transport Protocol (RTP) works alongside UDP to deliver real-time multimedia traffic such as interactive voice (VoIP) and live video streaming where low latency is critical."
  },
  {
    "id": "final-2",
    "source": "final",
    "itexamNumber": 2,
    "chapter": 4,
    "topic": "Topic 4.6.2",
    "categories": [],
    "type": "single",
    "question": "Which wireless technology has low-power and data rate requirements making it popular in home automation applications?",
    "options": [
      "ZigBee",
      "LoRaWAN",
      "5G",
      "Wi-Fi"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "ZigBee (standard IEEE 802.15.4) je bezdrátová technologie s velmi nízkou spotřebou energie a nízkou přenosovou rychlostí na krátké vzdálenosti, což ji činí ideální pro chytrou domácnost (home automation) a IoT senzory.",
    "explanation_en": "ZigBee is an IEEE 802.15.4 wireless standard designed for low-power, low-data-rate personal-area networks, making it ideal for home automation and IoT devices."
  },
  {
    "id": "final-3",
    "source": "final",
    "itexamNumber": 3,
    "chapter": 3,
    "topic": "Topic 3.5.3",
    "categories": [],
    "type": "single",
    "question": "Which layer of the TCP/IP model provides a route to forward messages through an internetwork?",
    "options": [
      "application",
      "network access",
      "internet",
      "transport"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Vrstva Internet modelu TCP/IP (odpovídá síťové vrstvě modelu OSI) zajišťuje logické adresování (IP) a směrování paketů napříč propojenými sítěmi.",
    "explanation_en": "The internet layer of the TCP/IP model corresponds to the OSI network layer and is responsible for IP addressing and routing packets across an internetwork."
  },
  {
    "id": "final-4",
    "source": "final",
    "itexamNumber": 4,
    "chapter": 15,
    "topic": "Topic 15.4.2",
    "categories": [],
    "type": "single",
    "question": "Which type of server relies on record types such as A, NS, AAAA, and MX in order to provide services?",
    "options": [
      "DNS",
      "email",
      "file",
      "web"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "DNS server ukládá záznamy pro překlad jmen a směrování pošty: A (IPv4 adresa), AAAA (IPv6 adresa), NS (autoritativní jmenný server) a MX (poštovní server domény).",
    "explanation_en": "A DNS server uses resource records such as A (IPv4 address), AAAA (IPv6 address), NS (authoritative name server), and MX (mail exchange) to resolve names and direct mail traffic."
  },
  {
    "id": "final-5",
    "source": "final",
    "itexamNumber": 5,
    "chapter": 3,
    "topic": "Topic 3.3.4",
    "categories": [],
    "type": "single",
    "question": "What are proprietary protocols?",
    "options": [
      "protocols developed by private organizations to operate on any vendor hardware",
      "protocols that can be freely used by any organization or vendor",
      "protocols developed by organizations who have control over their definition and operation",
      "a collection of protocols known as the TCP/IP protocol suite"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Proprietární protokoly jsou vyvíjeny konkrétní společností nebo organizací, která má plnou kontrolu nad jejich definicí, vývojem a fungováním (např. Cisco EIGRP nebo AppleTalk).",
    "explanation_en": "Proprietary protocols are owned and controlled by a single company or organization that governs their definition, development, and operation."
  },
  {
    "id": "final-6",
    "source": "final",
    "itexamNumber": 6,
    "chapter": 15,
    "topic": "Topic 15.4.1",
    "categories": [],
    "type": "single",
    "question": "What service is provided by DNS?",
    "options": [
      "Resolves domain names, such as cisco.com, into IP addresses.",
      "A basic set of rules for exchanging text, graphic images, sound, video, and other multimedia files on the web.",
      "Allows for data transfers between a client and a file server.",
      "Uses encryption to secure the exchange of text, graphic images, sound, and video on the web."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Systém DNS (Domain Name System) automaticky překládá čitelná doménová jména (např. cisco.com) na číselné IP adresy potřebné pro směrování v síti.",
    "explanation_en": "The Domain Name System (DNS) translates human-readable domain names, such as cisco.com, into the numeric IP addresses needed to route network traffic."
  },
  {
    "id": "final-7",
    "source": "final",
    "itexamNumber": 7,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 110. What service is the client requesting?",
    "options": [
      "DNS",
      "DHCP",
      "SMTP",
      "POP3"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Dobře známý port TCP 110 je vyhrazen pro protokol POP3 (Post Office Protocol version 3), který slouží ke stahování e-mailů ze serveru do poštovního klienta.",
    "explanation_en": "Well-known TCP port 110 is assigned to POP3 (Post Office Protocol version 3), which email clients use to retrieve messages from a mail server."
  },
  {
    "id": "final-8",
    "source": "final",
    "itexamNumber": 8,
    "chapter": 17,
    "topic": "Topic 17.5.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "What command can be used on a Windows PC to see the IP configuration of that computer?",
    "options": [
      "show ip interface brief",
      "ping",
      "show interfaces",
      "ipconfig"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Příkaz ipconfig zobrazí v příkazovém řádku Windows aktuální IP konfiguraci síťových adaptérů (IPv4/IPv6 adresu, masku podsítě a výchozí bránu). Příkazy show patří do Cisco IOS.",
    "explanation_en": "The ipconfig command displays a Windows computer's current TCP/IP network configuration, including IP address, subnet mask, and default gateway."
  },
  {
    "id": "final-9",
    "source": "final",
    "itexamNumber": 9,
    "chapter": 1,
    "topic": "Topic 1.2.2",
    "categories": [],
    "type": "single",
    "question": "A wired laser printer is attached to a home computer. That printer has been shared so that other computers on the home network can also use the printer. What networking model is in use?",
    "options": [
      "client-based",
      "master-slave",
      "point-to-point",
      "peer-to-peer (P2P)"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "V síti peer-to-peer (P2P) neexistuje vyhrazený server; jednotlivé stanice sdílejí své prostředky (např. lokálně připojenou tiskárnu nebo soubory) přímo s ostatními počítači v síti.",
    "explanation_en": "In a peer-to-peer (P2P) network, devices share resources such as printers or files directly with one another without relying on a dedicated server."
  },
  {
    "id": "final-10",
    "source": "final",
    "itexamNumber": 10,
    "chapter": 16,
    "topic": "Topic 16.2.1",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes a virus?",
    "options": [
      "a network device that filters access and traffic coming into a network",
      "the use of stolen credentials to access private data",
      "an attack that slows or crashes a device or network service",
      "malicious software or code running on an end device"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Počítačový virus je škodlivý software nebo kód běžící na koncovém zařízení, který se obvykle připojuje k legitimním spustitelným souborům a šíří se při jejich spuštění.",
    "explanation_en": "A virus is malicious software or code running on an end device that typically attaches itself to legitimate files or programs and spreads when executed."
  },
  {
    "id": "final-11",
    "source": "final",
    "itexamNumber": 11,
    "chapter": 1,
    "topic": "Topic 1.6.4",
    "categories": [],
    "type": "single",
    "question": "Three bank employees are using the corporate network. The first employee uses a web browser to view a company web page in order to read some announcements. The second employee accesses the corporate database to perform some financial transactions. The third employee participates in an important live audio conference with other corporate managers in branch offices. If QoS is implemented on this network, what will be the priorities from highest to lowest of the different data types?",
    "options": [
      "financial transactions, web page, audio conference",
      "audio conference, financial transactions, web page",
      "financial transactions, audio conference, web page",
      "audio conference, web page, financial transactions"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Mechanismy QoS (Quality of Service) upřednostňují provoz citlivý na zpoždění: nejvyšší prioritu má živý hlasový přenos (audio conference), následují databázové finanční transakce a nejnižší prioritu má běžné prohlížení webu.",
    "explanation_en": "QoS prioritizes latency-sensitive real-time voice traffic (audio conference) first, followed by time-sensitive financial transactions, and finally standard web browsing."
  },
  {
    "id": "final-12",
    "source": "final",
    "itexamNumber": 12,
    "chapter": 12,
    "topic": "Topic 12.3.6",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the description to the IPv6 addressing component. (Not all options are used.)",
    "pairs": [
      {
        "left": "This network portion of the address is assigned by the provider.",
        "right": "global routing prefix"
      },
      {
        "left": "This part of the address is used by an organization to identify subnets.",
        "right": "subnet ID"
      },
      {
        "left": "This part of the address is the equivalent to the host portion of an IPv4 address.",
        "right": "interface ID"
      }
    ],
    "extraChoices": [
      "subnet mask"
    ],
    "explanation_cs": "Globální unicast IPv6 adresa (GUA) má tři části: global routing prefix (přiděluje poskytovatel), subnet ID (pro vnitřní podsítě organizace) a interface ID (obdoba hostitelské části v IPv4).",
    "explanation_en": "An IPv6 global unicast address consists of three parts: the global routing prefix (assigned by the ISP), the subnet ID (used by an organization to identify subnets), and the interface ID (equivalent to the host portion in IPv4)."
  },
  {
    "id": "final-13",
    "source": "final",
    "itexamNumber": 13,
    "chapter": 3,
    "topic": "Topic 3.5.3",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. If Host1 were to transfer a file to the server, what layers of the TCP/IP model would be used?",
    "image": "images/final/image2.png",
    "options": [
      "only application and Internet layers",
      "only Internet and network access layers",
      "only application, Internet, and network access layers",
      "application, transport, Internet, and network access layers",
      "only application, transport, network, data link, and physical layers",
      "application, session, transport, network, data link, and physical layers"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Při přenosu souboru (např. přes FTP/HTTP) mezi koncovým hostitelem a serverem se uplatní všechny 4 vrstvy modelu TCP/IP: aplikační (application), transportní (transport), internetová (Internet) a vrstva přístupu k síti (network access). Sedmivrstvé rozdělení patří modelu OSI.",
    "explanation_en": "Transferring a file between Host1 and the server uses all four layers of the TCP/IP model: application, transport, internet, and network access."
  },
  {
    "id": "final-14",
    "source": "final",
    "itexamNumber": 14,
    "chapter": 7,
    "topic": "Topic 7.4.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the characteristic to the forwarding method.",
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
        "left": "begins forwarding when the destination address is received",
        "right": "cut-through"
      },
      {
        "left": "always stores the entire frame",
        "right": "store-and-forward"
      },
      {
        "left": "checks the CRC before forwarding",
        "right": "store-and-forward"
      },
      {
        "left": "checks the frame length before forwarding",
        "right": "store-and-forward"
      }
    ],
    "extraLeft": [ "does not forward broadcasts" ],
    "extraChoices": [],
    "explanation_cs": "Metoda store-and-forward uloží celý rámec, zkontroluje délku a kontrolní součet CRC/FCS a až poté ho odešle. Metoda cut-through začne rámec přeposílat ihned po přečtení cílové MAC adresy — má minimální zpoždění (low latency), ale může přeposlat i poškozené nebo zkrácené rámce (runt frames).",
    "explanation_en": "Store-and-forward switching buffers the entire frame and verifies frame length and CRC before forwarding. Cut-through switching starts forwarding as soon as the destination MAC address is read, offering low latency at the risk of forwarding runt or corrupted frames."
  },
  {
    "id": "final-15",
    "source": "final",
    "itexamNumber": 15,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The IP address of which device interface should be used as the default gateway setting of host H1?",
    "image": "images/final/image4.jpeg",
    "options": [
      "R1: S0/0/0",
      "R2: S0/0/1",
      "R1: G0/0",
      "R2: S0/0/0"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Výchozí bránou (default gateway) hostitele H1 musí být rozhraní routeru připojené přímo do jeho lokální sítě (LAN), což je v topologii rozhraní G0/0 na routeru R1.",
    "explanation_en": "The default gateway for host H1 is the router interface directly connected to H1's local LAN segment, which is interface G0/0 on router R1."
  },
  {
    "id": "final-16",
    "source": "final",
    "itexamNumber": 16,
    "chapter": 1,
    "topic": "Topic 1.2.1",
    "categories": [],
    "type": "single",
    "question": "What service is provided by Internet Messenger?",
    "options": [
      "An application that allows real-time chatting among remote users.",
      "Allows remote access to network devices and servers.",
      "Resolves domain names, such as cisco.com, into IP addresses.",
      "Uses encryption to provide secure remote access to network devices and servers."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Internet Messenger (instant messaging) je aplikační služba umožňující vzdáleným uživatelům komunikovat formou textových zpráv v reálném čase.",
    "explanation_en": "Internet Messenger (instant messaging) provides real-time text chatting between remote users over a network."
  },
  {
    "id": "final-17",
    "source": "final",
    "itexamNumber": 17,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations",
      "matching"
    ],
    "type": "matching",
    "question": "Refer to the exhibit. Match the network with the correct IP address and prefix that will satisfy the usable host addressing requirements for each network.",
    "image": "images/final/image5.png",
    "pairs": [
      {
        "left": "Network A (100 Hosts)",
        "right": "192.168.0.128 /25"
      },
      {
        "left": "Network B (50 Hosts)",
        "right": "192.168.0.0 /26"
      },
      {
        "left": "Network C (25 Hosts)",
        "right": "192.168.0.96 /27"
      },
      {
        "left": "Network D (2 Hosts)",
        "right": "192.168.0.80 /30"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Výpočet VLSM: Network A (100 hostů) potřebuje /25 (126 použitelných adres), Network B (50 hostů) potřebuje /26 (62 adres), Network C (25 hostů) potřebuje /27 (30 adres) a spoj mezi routery Network D (2 hosté) potřebuje /30 (2 použitelné adresy).",
    "explanation_en": "Network A needs 192.168.0.128 /25 (126 usable hosts), Network B needs 192.168.0.0 /26 (62 usable hosts), Network C needs 192.168.0.96 /27 (30 usable hosts), and Network D needs 192.168.0.80 /30 (2 usable hosts)."
  },
  {
    "id": "final-18",
    "source": "final",
    "itexamNumber": 18,
    "chapter": 9,
    "topic": "Topic 9.2.7",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Which protocol was responsible for building the table that is shown?",
    "image": "images/final/image7.jpeg",
    "options": [
      "DHCP",
      "ARP",
      "DNS",
      "ICMP"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Výpis odpovídá příkazu arp -a ve Windows, který zobrazuje ARP tabulku mapující IPv4 adresy (Internet Address) na fyzické MAC adresy (Physical Address).",
    "explanation_en": "The output shown is generated by the Windows arp -a command, which displays the ARP cache mapping IPv4 addresses to physical MAC addresses."
  },
  {
    "id": "final-19",
    "source": "final",
    "itexamNumber": 19,
    "chapter": 4,
    "topic": "Topic 4.3.1",
    "categories": [],
    "type": "multiple",
    "question": "A network administrator notices that some newly installed Ethernet cabling is carrying corrupt and distorted data signals. The new cabling was installed in the ceiling close to fluorescent lights and electrical equipment. Which two factors may interfere with the copper cabling and result in signal distortion and data corruption? (Choose two.)",
    "options": [
      "crosstalk",
      "extended length of cabling",
      "RFI",
      "EMI",
      "signal attenuation"
    ],
    "correct": [
      2,
      3
    ],
    "explanation_cs": "Zářivky a elektrická zařízení v podhledech vytvářejí elektromagnetické rušení (EMI) a vysokofrekvenční rušení (RFI), které zkreslují elektrické signály v metalických (měděných) kabelech.",
    "explanation_en": "Fluorescent lights and electrical equipment generate electromagnetic interference (EMI) and radio frequency interference (RFI), which distort electrical signals in copper cabling."
  },
  {
    "id": "final-20",
    "source": "final",
    "itexamNumber": 20,
    "chapter": 9,
    "topic": "Topic 9.2.5",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A host is trying to send a packet to a device on a remote LAN segment, but there are currently no mappings in its ARP cache. How will the device obtain a destination MAC address?",
    "options": [
      "It will send the frame and use its own MAC address as the destination.",
      "It will send an ARP request for the MAC address of the destination device.",
      "It will send the frame with a broadcast MAC address.",
      "It will send a request to the DNS server for the destination MAC address.",
      "It will send an ARP request for the MAC address of the default gateway."
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Pokud cílová IP adresa leží ve vzdálené síti, musí hostitel odeslat rámec na svou výchozí bránu (router). Protože nemá její MAC adresu v ARP cache, vyšle ARP dotaz (ARP request) na IP adresu výchozí brány.",
    "explanation_en": "When sending a packet to a remote network, the host must forward the frame to its default gateway. If the gateway's MAC address is not cached, the host sends an ARP request for the default gateway's IP address."
  },
  {
    "id": "final-22",
    "source": "final",
    "itexamNumber": 22,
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
  {
    "id": "final-23",
    "source": "final",
    "itexamNumber": 23,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 25 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.128",
      "255.255.255.192",
      "255.255.255.224",
      "255.255.255.240"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pro 25 zařízení potřebujeme alespoň 5 hostitelských bitů (2^5 − 2 = 30 použitelných adres; 4 bity by daly jen 14). Prefix /27 (32 − 5 = 27) odpovídá masce 255.255.255.224.",
    "explanation_en": "Supporting 25 hosts requires 5 host bits (2^5 - 2 = 30 usable addresses), which corresponds to a /27 prefix or subnet mask 255.255.255.224."
  },
  {
    "id": "final-24",
    "source": "final",
    "itexamNumber": 24,
    "chapter": 16,
    "topic": "Topic 16.2.1",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes a Trojan horse?",
    "options": [
      "malicious software or code running on an end device",
      "an attack that slows or crashes a device or network service",
      "the use of stolen credentials to access private data",
      "a network device that filters access and traffic coming into a network"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Trojský kůň (Trojan horse) je škodlivý software nebo kód běžící na koncovém zařízení, který se maskuje za legitimní a užitečný program, aby oklamal uživatele ke spuštění.",
    "explanation_en": "A Trojan horse is malicious software or code running on an end device that disguises itself as a legitimate program to trick users into executing it."
  },
  {
    "id": "final-25",
    "source": "final",
    "itexamNumber": 25,
    "chapter": 15,
    "topic": "Topic 15.3.2",
    "categories": [],
    "type": "single",
    "question": "What service is provided by HTTPS?",
    "options": [
      "Uses encryption to provide secure remote access to network devices and servers.",
      "Resolves domain names, such as cisco.com, into IP addresses.",
      "Uses encryption to secure the exchange of text, graphic images, sound, and video on the web.",
      "Allows remote access to network devices and servers."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Protokol HTTPS rozšiřuje HTTP o šifrování pomocí TLS/SSL, čímž zabezpečuje přenos webového obsahu (textu, obrázků, zvuku i videa) mezi prohlížečem a webovým serverem.",
    "explanation_en": "HTTPS uses TLS/SSL encryption to secure the exchange of web content—including text, images, audio, and video—between a web browser and a web server."
  },
  {
    "id": "final-26",
    "source": "final",
    "itexamNumber": 26,
    "chapter": 14,
    "topic": "Topic 14.4.1",
    "categories": [],
    "type": "single",
    "question": "A technician with a PC is using multiple applications while connected to the Internet. How is the PC able to keep track of the data flow between multiple application sessions and have each application receive the correct packet flows?",
    "options": [
      "The data flow is being tracked based on the destination MAC address of the technician PC.",
      "The data flow is being tracked based on the source port number that is used by each application.",
      "The data flow is being tracked based on the source IP address that is used by the PC of the technician.",
      "The data flow is being tracked based on the destination IP address that is used by the PC of the technician."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Operační systém přidělí každé odchozí aplikační relaci unikátní náhodný zdrojový port (source port). Podle tohoto čísla portu pak transportní vrstva doručí vracející se odpovědi správné aplikaci.",
    "explanation_en": "Each outgoing application session is assigned a unique dynamically generated source port number, allowing the transport layer to track and route returning packet flows to the correct application."
  },
  {
    "id": "final-27",
    "source": "final",
    "itexamNumber": 27,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 61 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.240",
      "255.255.255.224",
      "255.255.255.192",
      "255.255.255.128"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pro 61 zařízení potřebujeme 6 hostitelských bitů (2^6 − 2 = 62 použitelných adres). Prefix /26 (32 − 6 = 26) odpovídá masce podsítě 255.255.255.192.",
    "explanation_en": "Supporting 61 hosts requires 6 host bits (2^6 - 2 = 62 usable addresses), which corresponds to a /26 prefix or subnet mask 255.255.255.192."
  },
  {
    "id": "final-28",
    "source": "final",
    "itexamNumber": 28,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations",
      "matching"
    ],
    "type": "matching",
    "question": "Refer to the exhibit. Match the network with the correct IP address and prefix that will satisfy the usable host addressing requirements for each network. (Not all options are used.)",
    "image": "images/final/image8.jpeg",
    "pairs": [
      {
        "left": "Network A (100 Hosts)",
        "right": "192.168.0.0 /25"
      },
      {
        "left": "Network B (50 Hosts)",
        "right": "192.168.0.128 /26"
      },
      {
        "left": "Network C (25 Hosts)",
        "right": "192.168.0.192 /27"
      },
      {
        "left": "Network D (2 Hosts)",
        "right": "192.168.0.224 /30"
      }
    ],
    "extraChoices": [
      "192.168.0.0 /24",
      "192.168.0.228 /32"
    ],
    "explanation_cs": "Postupné dělení VLSM od největší sítě: Network A (100 hostů) dostane 192.168.0.0/25 (126 adres), Network B (50 hostů) 192.168.0.128/26 (62 adres), Network C (25 hostů) 192.168.0.192/27 (30 adres) a Network D (2 hosté) 192.168.0.224/30 (2 adresy).",
    "explanation_en": "Using VLSM from largest to smallest: Network A (100 hosts) uses 192.168.0.0 /25, Network B (50 hosts) uses 192.168.0.128 /26, Network C (25 hosts) uses 192.168.0.192 /27, and Network D (2 hosts) uses 192.168.0.224 /30."
  },
  {
    "id": "final-29",
    "source": "final",
    "itexamNumber": 29,
    "chapter": 16,
    "topic": "Topic 16.2.4",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes a DoS attack?",
    "options": [
      "the use of stolen credentials to access private data",
      "a network device that filters access and traffic coming into a network",
      "software that is installed on a user device and collects information about the user",
      "an attack that slows or crashes a device or network service"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Útok odepření služby (DoS – Denial of Service) zahltí cílové zařízení nebo síťovou službu tak, že ji zpomalí nebo zcela shodí a znemožní k ní přístup oprávněným uživatelům.",
    "explanation_en": "A Denial of Service (DoS) attack overwhelms a target system or network service to slow it down or crash it, preventing legitimate users from accessing resources."
  },
  {
    "id": "final-30",
    "source": "final",
    "itexamNumber": 30,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the application protocols to the correct transport protocols.",
    "pairs": [
      {
        "left": "FTP",
        "right": "TCP"
      },
      {
        "left": "HTTP",
        "right": "TCP"
      },
      {
        "left": "SMTP",
        "right": "TCP"
      },
      {
        "left": "DHCP",
        "right": "UDP"
      },
      {
        "left": "TFTP",
        "right": "UDP"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Protokoly FTP, HTTP a SMTP vyžadují spolehlivý, potvrzovaný a seřazený přenos dat, proto využívají TCP. Protokoly DHCP a TFTP fungují na jednoduchém modelu požadavek/odpověď s minimální režií, proto využívají UDP.",
    "explanation_en": "FTP, HTTP, and SMTP rely on TCP because file transfers, web pages, and email delivery require reliable, ordered, and error-checked transmission. DHCP and TFTP use UDP for lightweight request/response exchanges without TCP overhead."
  },
  {
    "id": "final-31",
    "source": "final",
    "itexamNumber": 31,
    "chapter": 15,
    "topic": "Topic 15.3.4",
    "categories": [],
    "type": "single",
    "question": "What service is provided by SMTP?",
    "options": [
      "Allows clients to send email to a mail server and the servers to send email to other servers.",
      "Allows remote access to network devices and servers.",
      "Uses encryption to provide secure remote access to network devices and servers.",
      "An application that allows real-time chatting among remote users."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Protokol SMTP (Simple Mail Transfer Protocol) slouží k odesílání elektronické pošty od klienta na poštovní server a k přeposílání zpráv mezi poštovními servery navzájem.",
    "explanation_en": "Simple Mail Transfer Protocol (SMTP) enables email clients to send messages to a mail server and allows mail servers to relay messages to other servers."
  },
  {
    "id": "final-32",
    "source": "final",
    "itexamNumber": 32,
    "chapter": 14,
    "topic": "Topic 14.1.2",
    "categories": [],
    "type": "single",
    "question": "Which scenario describes a function provided by the transport layer?",
    "options": [
      "A student is using a classroom VoIP phone to call home. The unique identifier burned into the phone is a transport layer address used to contact another network device on the same network.",
      "A student is playing a short web-based movie with sound. The movie and sound are encoded within the transport layer header.",
      "A student has two web browser windows open in order to access two web sites. The transport layer ensures the correct web page is delivered to the correct browser window.",
      "A corporate worker is accessing a web server located on a corporate network. The transport layer formats the screen so the web page appears properly no matter what device is being used to view the web site."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Transportní vrstva pomocí zdrojových a cílových čísel portů rozlišuje jednotlivé relace (konverzace), takže dokáže doručit data každé webové stránky do správného okna prohlížeče.",
    "explanation_en": "The transport layer uses source and destination port numbers to multiplex and track separate conversations, ensuring each web page is delivered to the correct browser window."
  },
  {
    "id": "final-33",
    "source": "final",
    "itexamNumber": 33,
    "chapter": 9,
    "topic": "Topic 9.1.2",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Host B on subnet Teachers transmits a packet to host D on subnet Students. Which Layer 2 and Layer 3 addresses are contained in the PDUs that are transmitted from host B to the router?",
    "image": "images/final/image11.png",
    "options": [
      "Layer 2 destination address = 00-00-0c-94-36-ab | Layer 2 source address = 00-00-0c-94-36-bb | Layer 3 destination address = 172.16.20.200 | Layer 3 source address = 172.16.10.200",
      "Layer 2 destination address = 00-00-0c-94-36-dd | Layer 2 source address = 00-00-0c-94-36-bb | Layer 3 destination address = 172.16.20.200 | Layer 3 source address = 172.16.10.200",
      "Layer 2 destination address = 00-00-0c-94-36-cd | Layer 2 source address = 00-00-0c-94-36-bb | Layer 3 destination address = 172.16.20.99 | Layer 3 source address = 172.16.10.200",
      "Layer 2 destination address = 00-00-0c-94-36-ab | Layer 2 source address = 00-00-0c-94-36-bb | Layer 3 destination address = 172.16.20.200 | Layer 3 source address = 172.16.100.200"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "IP adresy (Layer 3) zůstávají od zdroje ke konečnému cíli neměnné: zdrojová IP Host B (172.16.10.200), cílová IP Host D (172.16.20.200). MAC adresy (Layer 2) platí jen lokálně: zdrojová MAC Host B (00-00-0c-94-36-bb) a cílová MAC rozhraní Fa0 výchozí brány routeru (00-00-0c-94-36-ab).",
    "explanation_en": "Layer 3 IP addresses remain end-to-end (Source: 172.16.10.200, Destination: 172.16.20.200), whereas Layer 2 MAC addresses apply to the local hop (Source: Host B 00-00-0c-94-36-bb, Destination: Router Fa0 00-00-0c-94-36-ab)."
  },
  {
    "id": "final-34",
    "source": "final",
    "itexamNumber": 34,
    "chapter": 4,
    "topic": "Topic 4.3.1",
    "categories": [],
    "type": "single",
    "question": "What does the term \"attenuation\" mean in data communication?",
    "options": [
      "strengthening of a signal by a networking device",
      "leakage of signals from one cable pair to another",
      "time for a signal to reach its destination",
      "loss of signal strength as distance increases"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Útlum (attenuation) označuje slábnutí intenzity signálu se vzrůstající vzdáleností, kterou signál urazí po přenosovém médiu.",
    "explanation_en": "Attenuation refers to the gradual loss of signal strength as the signal travels farther along a transmission medium."
  },
  {
    "id": "final-35",
    "source": "final",
    "itexamNumber": 35,
    "chapter": 2,
    "topic": "Topic 2.2.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. An administrator is trying to configure the switch but receives the error message that is displayed in the exhibit. What is the problem?",
    "exhibit": "exhibit_final_35_cli",
    "options": [
      "The entire command, configure terminal, must be used.",
      "The administrator is already in global configuration mode.",
      "The administrator must first enter privileged EXEC mode before issuing the command.",
      "The administrator must connect via the console port to access global configuration mode."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Znak '>' za názvem zařízení (Switch1>) značí uživatelský režim (User EXEC). Pro vstup do globální konfigurace (config t) je nutné nejprve přejít do privilegovaného režimu (Switch1#) příkazem enable.",
    "explanation_en": "The '>' prompt indicates user EXEC mode. The administrator must first enter privileged EXEC mode using the 'enable' command before issuing 'configure terminal' (config t)."
  },
  {
    "id": "final-36",
    "source": "final",
    "itexamNumber": 36,
    "chapter": 3,
    "topic": "Topic 3.3.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two protocols operate at the top layer of the TCP/IP protocol suite? (Choose two.)",
    "options": [
      "TCP",
      "IP",
      "UDP",
      "POP",
      "DNS",
      "Ethernet"
    ],
    "correct": [
      3,
      4
    ],
    "explanation_cs": "Nejvyšší vrstvou modelu TCP/IP je aplikační vrstva (Application layer), na které pracují protokoly jako POP a DNS. TCP a UDP patří do transportní vrstvy, IP do internetové vrstvy a Ethernet do vrstvy přístupu k síti.",
    "explanation_en": "The top layer of the TCP/IP suite is the application layer, where protocols such as POP and DNS operate. TCP and UDP are transport layer protocols, IP is at the internet layer, and Ethernet is at the network access layer."
  },
  {
    "id": "final-37",
    "source": "final",
    "itexamNumber": 37,
    "chapter": 16,
    "topic": "Topic 16.3.4",
    "categories": [],
    "type": "single",
    "question": "A company has a file server that shares a folder named Public. The network security policy specifies that the Public folder is assigned Read-Only rights to anyone who can log into the server while the Edit rights are assigned only to the network admin group. Which component is addressed in the AAA network service framework?",
    "options": [
      "automation",
      "accounting",
      "authentication",
      "authorization"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "V rámci architektury AAA určuje autorizace (authorization), ke kterým prostředkům má již přihlášený uživatel přístup a jaká oprávnění (např. čtení vs. úpravy) smí vykonávat.",
    "explanation_en": "Within the AAA security framework, authorization determines which resources an authenticated user can access and which operations (such as Read-Only vs. Edit) they are permitted to perform."
  },
  {
    "id": "final-38",
    "source": "final",
    "itexamNumber": 38,
    "chapter": 3,
    "topic": "Topic 3.1.5",
    "categories": [],
    "type": "multiple",
    "question": "What three requirements are defined by the protocols used in network communcations to allow message transmission across a network? (Choose three.)",
    "options": [
      "message size",
      "message encoding",
      "connector specifications",
      "media selection",
      "delivery options",
      "end-device installation"
    ],
    "correct": [
      0,
      1,
      4
    ],
    "explanation_cs": "Síťové komunikační protokoly definují pravidla pro kódování zpráv (message encoding), velikost zpráv / segmentaci (message size) a způsob doručení — unicast, multicast, broadcast (delivery options).",
    "explanation_en": "Network communication protocols define rules for message encoding, message size (segmentation), and delivery options (unicast, multicast, or broadcast)."
  },
  {
    "id": "final-39",
    "source": "final",
    "itexamNumber": 39,
    "chapter": 8,
    "topic": "Topic 8.1.3",
    "categories": [],
    "type": "multiple",
    "question": "What are two characteristics of IP? (Choose two.)",
    "options": [
      "does not require a dedicated end-to-end connection",
      "operates independently of the network media",
      "retransmits packets if errors occur",
      "re-assembles out of order packets into the correct order at the receiver end",
      "guarantees delivery of packets"
    ],
    "correct": [
      0,
      1
    ],
    "explanation_cs": "Protokol IP je nespojovaný (connectionless — nevyžaduje vyhrazené spojení před odesláním), pracuje systémem best-effort (negarantuje doručení ani pořadí) a je nezávislý na přenosovém médiu (media independent).",
    "explanation_en": "IP is a connectionless, best-effort protocol that does not require a dedicated end-to-end connection and operates independently of the underlying physical network media."
  },
  {
    "id": "final-40",
    "source": "final",
    "itexamNumber": 40,
    "chapter": 1,
    "topic": "Topic 1.6.1",
    "categories": [],
    "type": "multiple",
    "question": "An employee of a large corporation remotely logs into the company using the appropriate username and password. The employee is attending an important video conference with a customer concerning a large sale. It is important for the video quality to be excellent during the meeting. The employee is unaware that after a successful login, the connection to the company ISP failed. The secondary connection, however, activated within seconds. The disruption was not noticed by the employee or other employees. What three network characteristics are described in this scenario? (Choose three.)",
    "options": [
      "security",
      "quality of service",
      "scalability",
      "powerline networking",
      "integrity",
      "fault tolerance"
    ],
    "correct": [
      0,
      1,
      5
    ],
    "explanation_cs": "Přihlášení jménem a heslem představuje bezpečnost (security), zajištění plynulého obrazu pro videokonferenci řeší kvalita služeb (quality of service) a okamžité záložní připojení při výpadku ISP bez přerušení provozu je odolnost proti chybám (fault tolerance).",
    "explanation_en": "User authentication demonstrates security, maintaining high video quality during a call relies on quality of service (QoS), and seamless failover to a backup ISP link illustrates fault tolerance."
  },
  {
    "id": "final-41",
    "source": "final",
    "itexamNumber": 41,
    "chapter": 4,
    "topic": "Topic 4.4.2",
    "categories": [],
    "type": "multiple",
    "question": "What are two common causes of signal degradation when using UTP cabling? (Choose two.)",
    "options": [
      "improper termination",
      "low-quality shielding in cable",
      "installing cables in conduit",
      "low-quality cable or connectors",
      "loss of light over long distances"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Mezi nejčastější příčiny zhoršení signálu u nestíněné kroucené dvojlinky (UTP) patří nesprávné zakončení/nakrimpování konektorů (improper termination) a použití nekvalitních kabelů či konektorů.",
    "explanation_en": "Common causes of signal degradation in UTP cabling include improper cable termination and the use of low-quality cables or connectors."
  },
  {
    "id": "final-42",
    "source": "final",
    "itexamNumber": 42,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "Which subnet would include the address 192.168.1.96 as a usable host address?",
    "options": [
      "192.168.1.64/26",
      "192.168.1.32/27",
      "192.168.1.32/28",
      "192.168.1.64/29"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Podsíť 192.168.1.64/26 má velikost bloku 64 (adresy .64 až .127). První použitelná adresa je 192.168.1.65 a poslední 192.168.1.126, takže 192.168.1.96 leží uvnitř tohoto rozsahu.",
    "explanation_en": "The subnet 192.168.1.64/26 spans from 192.168.1.64 to 192.168.1.127, giving a usable host range of 192.168.1.65 through 192.168.1.126, which includes 192.168.1.96."
  },
  {
    "id": "final-43",
    "source": "final",
    "itexamNumber": 43,
    "chapter": 17,
    "topic": "Topic 17.4.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "multiple",
    "question": "Refer to the exhibit. On the basis of the output, which two statements about network connectivity are correct? (Choose two.)",
    "image": "images/final/image13.jpeg",
    "options": [
      "This host does not have a default gateway configured.",
      "There are 4 hops between this device and the device at 192.168.100.1.",
      "There is connectivity between this device and the device at 192.168.100.1.",
      "The connectivity between these two hosts allows for videoconferencing calls.",
      "The average transmission time between the two hosts is 2 milliseconds."
    ],
    "correct": [
      1,
      2
    ],
    "explanation_cs": "Výpis příkazu tracert skončil zprávou 'Trace complete', takže konektivita k cíli 192.168.100.1 funguje. Cíl je na 5. řádku, což znamená 4 mezilehlé směrovače (hopy) mezi zdrojovým a cílovým zařízením.",
    "explanation_en": "The tracert output ends with 'Trace complete,' confirming connectivity to 192.168.100.1, and shows 4 intermediate router hops before reaching the destination on hop 5."
  },
  {
    "id": "final-44",
    "source": "final",
    "itexamNumber": 44,
    "chapter": 17,
    "topic": "Topic 17.3.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements describe how to assess traffic flow patterns and network traffic types using a protocol analyzer? (Choose two.)",
    "options": [
      "Capture traffic on the weekends when most employees are off work.",
      "Capture traffic during peak utilization times to get a good representation of the different traffic types.",
      "Only capture traffic in the areas of the network that receive most of the traffic such as the data center.",
      "Perform the capture on different network segments.",
      "Only capture WAN traffic because traffic to the web is responsible for the largest amount of traffic on a network."
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Pro objektivní analýzu síťového provozu je nutné zachytávat pakety v době špičkového vytížení (peak utilization times) a provádět měření na různých síťových segmentech, protože část provozu zůstává lokální.",
    "explanation_en": "To accurately assess traffic patterns and types, captures should be taken during peak utilization periods and across multiple network segments."
  },
  {
    "id": "final-45",
    "source": "final",
    "itexamNumber": 45,
    "chapter": 12,
    "topic": "Topic 12.5.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "What is the consequence of configuring a router with the ipv6 unicast-routing global configuration command?",
    "options": [
      "All router interfaces will be automatically activated.",
      "The IPv6 enabled router interfaces begin sending ICMPv6 Router Advertisement messages.",
      "Each router interface will generate an IPv6 link-local address.",
      "It statically creates a global unicast address on this router."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Globální příkaz ipv6 unicast-routing zapne na routeru směrování IPv6 a způsobí, že jeho rozhraní s aktivním IPv6 začnou odesílat zprávy ICMPv6 Router Advertisement (RA) pro koncové stanice.",
    "explanation_en": "The ipv6 unicast-routing command enables IPv6 routing on the router and causes its IPv6-enabled interfaces to begin sending ICMPv6 Router Advertisement (RA) messages."
  },
  {
    "id": "final-46",
    "source": "final",
    "itexamNumber": 46,
    "chapter": 15,
    "topic": "Topic 15.1.1",
    "categories": [],
    "type": "multiple",
    "question": "Which three layers of the OSI model map to the application layer of the TCP/IP model? (Choose three.)",
    "options": [
      "application",
      "network",
      "data link",
      "session",
      "presentation",
      "transport"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Horní tři vrstvy referenčního modelu OSI — aplikační (application), prezentační (presentation) a relační (session) — odpovídají jediné aplikační vrstvě (application layer) modelu TCP/IP.",
    "explanation_en": "The top three layers of the OSI model—application, presentation, and session—map directly to the single application layer of the TCP/IP model."
  },
  {
    "id": "final-47",
    "source": "final",
    "itexamNumber": 47,
    "chapter": 6,
    "topic": "Topic 6.1.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. If PC1 is sending a packet to PC2 and routing has been configured between the two routers, what will R1 do with the Ethernet frame header attached by PC1?",
    "image": "images/final/image14.png",
    "options": [
      "nothing, because the router has a route to the destination network",
      "open the header and use it to determine whether the data is to be sent out S0/0/0",
      "open the header and replace the destination MAC address with a new one",
      "remove the Ethernet header and configure a new Layer 2 header before sending it out S0/0/0"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Když router R1 přijme ethernetový rámec, odstraní hlavičku 2. vrstvy (Ethernet), zkontroluje cílovou IP adresu na 3. vrstvě a před odesláním sériovým rozhraním S0/0/0 zapouzdří paket do nové hlavičky 2. vrstvy pro sériovou linku.",
    "explanation_en": "When R1 receives the frame, it strips off the Ethernet Layer 2 header, routes the IP packet, and encapsulates it in a new Layer 2 header appropriate for the S0/0/0 serial link."
  },
  {
    "id": "final-48",
    "source": "final",
    "itexamNumber": 48,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [],
    "type": "single",
    "question": "What will happen if the default gateway address is incorrectly configured on a host?",
    "options": [
      "The host cannot communicate with other hosts in the local network.",
      "The host cannot communicate with hosts in other networks.",
      "A ping from the host to 127.0.0.1 would not be successful.",
      "The host will have to use ARP to determine the correct address of the default gateway.",
      "The switch will not forward packets initiated by the host."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Komunikace v rámci lokální sítě (LAN) probíhá přímo na 2. vrstvě bez výchozí brány. Pokud je ale výchozí brána nastavena chybně, hostitel nedokáže odesílat pakety do jiných (vzdálených) sítí.",
    "explanation_en": "A host does not need a default gateway to communicate with devices on its local LAN, so local communication still works, but it cannot communicate with hosts on remote networks."
  },
  {
    "id": "final-49",
    "source": "final",
    "itexamNumber": 49,
    "chapter": 9,
    "topic": "Topic 9.2.2",
    "categories": [],
    "type": "multiple",
    "question": "What are two features of ARP? (Choose two.)",
    "options": [
      "When a host is encapsulating a packet into a frame, it refers to the MAC address table to determine the mapping of IP addresses to MAC addresses.",
      "An ARP request is sent to all devices on the Ethernet LAN and contains the IP address of the destination host and its multicast MAC address.",
      "If a host is ready to send a packet to a local destination device and it has the IP address but not the MAC address of the destination, it generates an ARP broadcast.",
      "If no device responds to the ARP request, then the originating node will broadcast the data packet to all devices on the network segment.",
      "If a device receiving an ARP request has the destination IPv4 address, it responds with an ARP reply."
    ],
    "correct": [
      2,
      4
    ],
    "explanation_cs": "Pokud hostitel zná cílovou lokální IPv4 adresu, ale nezná její MAC adresu, vyšle všesměrový ARP dotaz (ARP broadcast). Zařízení, kterému tato IPv4 adresa patří, odpoví unicastovou zprávou ARP reply se svou MAC adresou.",
    "explanation_en": "When a host knows the destination IPv4 address on the local network but not its MAC address, it sends an ARP broadcast request, and the device with that IPv4 address responds with an ARP reply."
  },
  {
    "id": "final-50",
    "source": "final",
    "itexamNumber": 50,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 90 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.128",
      "255.255.255.240",
      "255.255.255.248",
      "255.255.255.224"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pro 90 zařízení potřebujeme 7 hostitelských bitů (2^7 − 2 = 126 použitelných adres; 6 bitů by dalo jen 62). Prefix /25 (32 − 7 = 25) odpovídá masce podsítě 255.255.255.128.",
    "explanation_en": "Supporting 90 hosts requires 7 host bits (2^7 - 2 = 126 usable addresses), which corresponds to a /25 prefix or subnet mask 255.255.255.128."
  },
  {
    "id": "final-51",
    "source": "final",
    "itexamNumber": 51,
    "chapter": 13,
    "topic": "Topic 13.1.5",
    "categories": [],
    "type": "multiple",
    "question": "What are two ICMPv6 messages that are not present in ICMP for IPv4? (Choose two.)",
    "options": [
      "Neighbor Solicitation",
      "Destination Unreachable",
      "Host Confirmation",
      "Time Exceeded",
      "Router Advertisement",
      "Route Redirection"
    ],
    "correct": [0, 4],
    "explanation_cs": "ICMPv6 zavádí zprávy protokolu Neighbor Discovery (NDP), které v ICMPv4 neexistují — patří mezi ně Neighbor Solicitation (NS) pro zjištění MAC adresy a detekci duplicitních adres a Router Advertisement (RA) pro oznamování síťových parametrů routerem. Zprávy Destination Unreachable a Time Exceeded existují v obou verzích.",
    "explanation_en": "ICMPv6 introduces Neighbor Discovery Protocol (NDP) messages that do not exist in ICMPv4, including Neighbor Solicitation (NS) and Router Advertisement (RA), whereas Destination Unreachable and Time Exceeded are used in both IPv4 and IPv6."
  },
  {
    "id": "final-52",
    "source": "final",
    "itexamNumber": 52,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 80. What service is the client requesting?",
    "options": [
      "DHCP",
      "SMTP",
      "DNS",
      "HTTP"
    ],
    "correct": [3],
    "explanation_cs": "Dobře známý port TCP 80 je standardně vyhrazen pro nešifrovaný webový protokol HTTP (Hypertext Transfer Protocol).",
    "explanation_en": "Well-known TCP port 80 is assigned to HTTP (Hypertext Transfer Protocol) for standard web traffic."
  },
  {
    "id": "final-53",
    "source": "final",
    "itexamNumber": 53,
    "chapter": 15,
    "topic": "Topic 15.3.4",
    "categories": [],
    "type": "single",
    "question": "What is an advantage for small organizations of adopting IMAP instead of POP?",
    "options": [
      "POP only allows the client to store messages in a centralized way, while IMAP allows distributed storage.",
      "Messages are kept in the mail servers until they are manually deleted from the email client.",
      "When the user connects to a POP server, copies of the messages are kept in the mail server for a short time, but IMAP keeps them for a long time.",
      "IMAP sends and retrieves email, but POP only retrieves email."
    ],
    "correct": [1],
    "explanation_cs": "Protokol IMAP ponechává kopie e-mailových zpráv uložené na poštovním serveru, dokud je uživatel ručně nesmaže z poštovního klienta, což umožňuje synchronizovaný přístup z více zařízení a snadnější zálohování. POP3 zprávy ve výchozím nastavení po stažení ze serveru smaže.",
    "explanation_en": "Unlike POP3, which downloads messages and typically deletes them from the server, IMAP keeps copies of messages on the mail server until the user manually deletes them from the email client."
  },
  {
    "id": "final-54",
    "source": "final",
    "itexamNumber": 54,
    "chapter": 15,
    "topic": "Topic 15.4.4",
    "categories": ["procedural"],
    "type": "single",
    "question": "A technician can ping the IP address of the web server of a remote company but cannot successfully ping the URL address of the same web server. Which software utility can the technician use to diagnose the problem?",
    "options": [
      "tracert",
      "ipconfig",
      "netstat",
      "nslookup"
    ],
    "correct": [3],
    "explanation_cs": "Pokud funguje ping na IP adresu, ale selhává na doménové jméno (URL), problém je v překladu jmen DNS. Nástroj nslookup slouží k ručnímu dotazování DNS serverů a ověření překladu doménových jmen.",
    "explanation_en": "Because pinging the IP address succeeds while pinging the URL fails, the issue points to DNS name resolution, which can be diagnosed using the nslookup utility to manually query DNS servers."
  },
  {
    "id": "final-55",
    "source": "final",
    "itexamNumber": 55,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the LLC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "implements CSMA/CD over legacy shared half-duplex media",
      "enables IPv4 and IPv6 to utilize the same physical medium",
      "integrates Layer 2 flows between 10 Gigabit Ethernet over fiber and 1 Gigabit Ethernet over copper",
      "implements a process to delimit fields within an Ethernet 2 frame",
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame"
    ],
    "correct": [1, 4],
    "explanation_cs": "Horní podvrstva LLC (Logical Link Control) zajišťuje komunikaci mezi síťovým softwarem vyšších vrstev a hardwarem síťové karty (NIC). Vkládá do rámce informaci o tom, jaký protokol 3. vrstvy (např. IPv4 nebo IPv6) je v rámci zapouzdřen, díky čemuž může více síťových protokolů sdílet stejné fyzické médium.",
    "explanation_en": "The Logical Link Control (LLC) sublayer handles communication between upper-layer networking software and NIC hardware, placing protocol identification information in the frame so multiple Layer 3 protocols such as IPv4 and IPv6 can share the same physical medium."
  },
  {
    "id": "final-56",
    "source": "final",
    "itexamNumber": 56,
    "chapter": 10,
    "topic": "Topic 10.3.2",
    "categories": ["procedural"],
    "type": "single",
    "question": "The global configuration command ip default-gateway 172.16.100.1 is applied to a switch. What is the effect of this command?",
    "options": [
      "The switch can communicate with other hosts on the 172.16.100.0 network.",
      "The switch can be remotely managed from a host on another network.",
      "The switch is limited to sending and receiving frames to and from the gateway 172.16.100.1.",
      "The switch will have a management interface with the address 172.16.100.1."
    ],
    "correct": [1],
    "explanation_cs": "Příkaz ip default-gateway nastaví na přepínači 2. vrstvy výchozí bránu (adresu lokálního routeru), což umožní vzdálenou správu přepínače (např. přes SSH nebo Telnet) z hostitelů v jiných (vzdálených) sítích.",
    "explanation_en": "Configuring ip default-gateway on a Layer 2 switch tells the switch where to send packets destined for remote subnets, enabling it to be remotely managed from hosts on other networks."
  },
  {
    "id": "final-57",
    "source": "final",
    "itexamNumber": 57,
    "chapter": 16,
    "topic": "Topic 16.4.4",
    "categories": ["procedural"],
    "type": "single",
    "question": "What happens when the transport input ssh command is entered on the switch vty lines?",
    "options": [
      "The SSH client on the switch is enabled.",
      "The switch requires a username/password combination for remote access.",
      "Communication between the switch and remote users is encrypted.",
      "The switch requires remote connections via a proprietary client software."
    ],
    "correct": [2],
    "explanation_cs": "Příkaz transport input ssh v konfiguraci virtuálních terminálových linek (line vty) omezí příchozí vzdálenou správu pouze na protokol SSH, čímž zajistí šifrování veškeré komunikace mezi správcem a přepínačem.",
    "explanation_en": "Entering transport input ssh on the VTY lines restricts incoming remote management sessions to SSH, ensuring all communication between the switch and remote administrators is encrypted."
  },
  {
    "id": "final-58",
    "source": "final",
    "itexamNumber": 58,
    "chapter": 16,
    "topic": "Topic 16.1.3",
    "categories": ["matching"],
    "type": "matching",
    "question": "Match the type of threat with the cause.",
    "pairs": [
      {
        "left": "electrical threats",
        "right": "voltage spikes, insufficient supply voltage (brownouts), unconditioned power (noise), and total power loss"
      },
      {
        "left": "hardware threats",
        "right": "physical damage to servers, routers, switches, cabling plant, and workstations"
      },
      {
        "left": "environmental threats",
        "right": "temperature extremes (too hot or too cold) or humidity extremes (too wet or too dry)"
      },
      {
        "left": "maintenance threats",
        "right": "poor handling of key electrical components (electrostatic discharge), lack of critical spare parts, poor cabling, and poor labeling"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Fyzické hrozby pro síťovou infrastrukturu se dělí do čtyř kategorií: elektrické (přepětí, podpětí/brownouty, rušení v napájení, výpadky proudu), hardwarové (fyzické poškození serverů, routerů, switchů a kabeláže), environmentální (extrémní teploty a vlhkost) a údržbové (neodborná manipulace způsobující ESD, chybějící náhradní díly, špatná kabeláž a značení).",
    "explanation_en": "Physical infrastructure threats fall into four categories: electrical threats (voltage spikes, brownouts, unconditioned power noise, and total power loss), hardware threats (physical damage to servers, routers, switches, cabling, and workstations), environmental threats (temperature or humidity extremes), and maintenance threats (poor handling causing electrostatic discharge, lack of critical spare parts, poor cabling, and poor labeling)."
  },
  {
    "id": "final-59",
    "source": "final",
    "itexamNumber": 59,
    "chapter": 16,
    "topic": "Topic 16.2.2",
    "categories": [],
    "type": "single",
    "question": "A disgruntled employee is using some free wireless networking tools to determine information about the enterprise wireless networks. This person is planning on using this information to hack the wireless network. What type of attack is this?",
    "options": [
      "DoS",
      "access",
      "reconnaissance",
      "Trojan horse"
    ],
    "correct": [2],
    "explanation_cs": "Průzkumný útok (reconnaissance attack) spočívá v neoprávněném zjišťování a mapování informací o síti, zařízeních, službách nebo zranitelnostech jako příprava před samotným průnikem.",
    "explanation_en": "A reconnaissance attack involves the unauthorized discovery and mapping of networks, systems, services, or vulnerabilities in preparation for a subsequent attack."
  },
  {
    "id": "final-60",
    "source": "final",
    "itexamNumber": 60,
    "chapter": 15,
    "topic": "Topic 15.3.1",
    "categories": [],
    "type": "single",
    "question": "What service is provided by HTTP?",
    "options": [
      "Uses encryption to secure the exchange of text, graphic images, sound, and video on the web.",
      "Allows for data transfers between a client and a file server.",
      "An application that allows real-time chatting among remote users.",
      "A basic set of rules for exchanging text, graphic images, sound, video, and other multimedia files on the web."
    ],
    "correct": [3],
    "explanation_cs": "Protokol HTTP (Hypertext Transfer Protocol) definuje základní sadu pravidel pro výměnu textu, obrázků, zvuku, videa a dalších multimediálních souborů mezi webovým prohlížečem a serverem na webu (bez šifrování).",
    "explanation_en": "HTTP (Hypertext Transfer Protocol) defines the basic set of rules for exchanging text, graphic images, sound, video, and other multimedia files across the World Wide Web."
  },
  {
    "id": "final-61",
    "source": "final",
    "itexamNumber": 61,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 67. What service is the client requesting?",
    "options": [
      "FTP",
      "DHCP",
      "Telnet",
      "SSH"
    ],
    "correct": [1],
    "explanation_cs": "Port UDP 67 je dobře známý port pro serverovou část služby DHCP (Dynamic Host Configuration Protocol), na který klienti odesílají žádosti o přidělení IP adresy. Klient naslouchá na portu UDP 68.",
    "explanation_en": "Well-known UDP port 67 is used by DHCP servers to receive incoming requests from clients seeking dynamic IP configuration (while DHCP clients listen on UDP port 68)."
  },
  {
    "id": "final-62",
    "source": "final",
    "itexamNumber": 62,
    "chapter": 9,
    "topic": "Topic 9.2.8",
    "categories": [],
    "type": "multiple",
    "question": "What are two problems that can be caused by a large number of ARP request and reply messages? (Choose two.)",
    "options": [
      "Switches become overloaded because they concentrate all the traffic from the attached subnets.",
      "The ARP request is sent as a broadcast, and will flood the entire subnet.",
      "The network may become overloaded because ARP reply messages have a very large payload due to the 48-bit MAC address and 32-bit IP address that they contain.",
      "A large number of ARP request and reply messages may slow down the switching process, leading the switch to make many changes in its MAC table.",
      "All ARP request messages must be processed by all nodes on the local network."
    ],
    "correct": [1, 4],
    "explanation_cs": "Žádosti ARP (ARP request) se odesílají jako všesměrový broadcast na 2. vrstvě, takže zaplaví celou podsíť (přepínač je rozpošle na všechny porty) a každé koncové zařízení v lokální síti je musí přijmout a zpracovat procesorem.",
    "explanation_en": "ARP requests are transmitted as Layer 2 broadcasts that flood the entire local subnet, forcing every node on the local network to receive and process each ARP request."
  },
  {
    "id": "final-63",
    "source": "final",
    "itexamNumber": 63,
    "chapter": 17,
    "topic": "Topic 17.5.1",
    "categories": ["procedural"],
    "type": "multiple",
    "question": "A group of Windows PCs in a new subnet has been added to an Ethernet network. When testing the connectivity, a technician finds that these PCs can access local network resources but not the Internet resources. To troubleshoot the problem, the technician wants to initially confirm the IP address and DNS configurations on the PCs, and also verify connectivity to the local router. Which three Windows CLI commands and utilities will provide the necessary information? (Choose three.)",
    "options": [
      "netsh interface ipv6 show neighbor",
      "arp -a",
      "tracert",
      "ping",
      "ipconfig",
      "nslookup",
      "telnet"
    ],
    "correct": [3, 4, 5],
    "explanation_cs": "Příkaz ipconfig zobrazí IP adresu, masku a výchozí bránu stanice, nástroj nslookup ověří konfiguraci a funkčnost DNS serveru a příkaz ping otestuje konektivitu k lokálnímu routeru (výchozí bráně).",
    "explanation_en": "In Windows, ipconfig verifies the host's IP address and default gateway settings, nslookup tests DNS server configuration and name resolution, and ping checks connectivity to the local router."
  },
  {
    "id": "final-64",
    "source": "final",
    "itexamNumber": 64,
    "chapter": 8,
    "topic": "Topic 8.5.1",
    "categories": ["procedural"],
    "type": "single",
    "question": "During the process of forwarding traffic, what will the router do immediately after matching the destination IP address to a network on a directly connected routing table entry?",
    "options": [
      "analyze the destination IP address",
      "switch the packet to the directly connected interface",
      "look up the next-hop address for the packet",
      "discard the traffic after consulting the route table"
    ],
    "correct": [1],
    "explanation_cs": "Pokud cílová IP adresa paketu odpovídá přímo připojené síti ve směrovací tabulce, router nepotřebuje další směrovač (next-hop) a okamžitě přepne paket na příslušné přímo připojené výstupní rozhraní.",
    "explanation_en": "When a packet's destination IP address matches a directly connected network entry in the routing table, the router immediately switches the packet out that directly connected interface."
  },
  {
    "id": "final-65",
    "source": "final",
    "itexamNumber": 65,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes antispyware?",
    "options": [
      "applications that protect end devices from becoming infected with malicious software",
      "a network device that filters access and traffic coming into a network",
      "software on a router that filters traffic based on IP addresses or applications",
      "a tunneling protocol that provides remote users with secure access into the network of an organization"
    ],
    "correct": [0],
    "explanation_cs": "Antispyware je aplikační software provozovaný na koncových zařízeních (PC, noteboocích, telefonech), který je chrání před napadením škodlivým softwarem (zejména spywarem sledujícím aktivitu uživatele).",
    "explanation_en": "Antispyware refers to host-based applications that protect end devices from becoming infected with malicious software that secretly gathers user information."
  },
  {
    "id": "final-66",
    "source": "final",
    "itexamNumber": 66,
    "chapter": 2,
    "topic": "Topic 2.1.4",
    "categories": [],
    "type": "single",
    "question": "A network administrator needs to keep the user ID, password, and session contents private when establishing remote CLI connectivity with a switch to manage it. Which access method should be chosen?",
    "options": [
      "Telnet",
      "AUX",
      "SSH",
      "Console"
    ],
    "correct": [2],
    "explanation_cs": "Protokol SSH (Secure Shell) šifruje přihlašovací údaje (jméno a heslo) i veškerý obsah vzdálené relace CLI po síti, na rozdíl od protokolu Telnet, který přenáší data v otevřeném (nešifrovaném) textu.",
    "explanation_en": "SSH (Secure Shell) encrypts user credentials and all remote CLI session contents over the network, whereas Telnet transmits all data in plaintext."
  },
  {
    "id": "final-67",
    "source": "final",
    "itexamNumber": 67,
    "chapter": 16,
    "topic": "Topic 16.3.3",
    "categories": [],
    "type": "multiple",
    "question": "What are the two most effective ways to defend against malware? (Choose two.)",
    "options": [
      "Implement a VPN.",
      "Implement network firewalls.",
      "Implement RAID.",
      "Implement strong passwords.",
      "Update the operating system and other application software.",
      "Install and update antivirus software."
    ],
    "correct": [4, 5],
    "explanation_cs": "Dvěma nejúčinnějšími způsoby obrany proti malwaru jsou pravidelná aktualizace operačního systému a aplikací (záplatování zranitelností) a instalace i průběžná aktualizace antivirového softwaru.",
    "explanation_en": "The two most effective defenses against malware are keeping the operating system and applications patched/updated and installing and regularly updating antivirus software."
  },
  {
    "id": "final-68",
    "source": "final",
    "itexamNumber": 68,
    "chapter": 16,
    "topic": "Topic 16.2.1",
    "categories": [],
    "type": "single",
    "question": "Which type of security threat would be responsible if a spreadsheet add-on disables the local software firewall?",
    "options": [
      "brute-force attack",
      "Trojan horse",
      "DoS",
      "buffer overflow"
    ],
    "correct": [1],
    "explanation_cs": "Trojský kůň (Trojan horse) je škodlivý kód ukrytý uvnitř zdánlivě legitimního a užitečného programu nebo doplňku (např. doplňku tabulkového procesoru), který po spuštění provede neautorizovanou akci, jako je vypnutí firewallu.",
    "explanation_en": "A Trojan horse is malicious code disguised within seemingly legitimate software—such as a spreadsheet add-on—that performs harmful background actions like disabling a local firewall."
  },
  {
    "id": "final-69",
    "source": "final",
    "itexamNumber": 69,
    "chapter": 6,
    "topic": "Topic 6.3.2",
    "categories": [],
    "type": "single",
    "question": "Which frame field is created by a source node and used by a destination node to ensure that a transmitted data signal has not been altered by interference, distortion, or signal loss?",
    "options": [
      "User Datagram Protocol field",
      "transport layer error check field",
      "flow control field",
      "frame check sequence field",
      "error correction process field"
    ],
    "correct": [3],
    "explanation_cs": "Pole FCS (Frame Check Sequence) v závěru (traileru) rámce 2. vrstvy obsahuje kontrolní součet CRC vypočítaný odesílatelem. Příjemce výpočet zopakuje a při neshodě poškozený rámec zahodí.",
    "explanation_en": "The Frame Check Sequence (FCS) field in the data link trailer stores a CRC value calculated by the sender so the receiver can verify whether the frame was altered during transmission."
  },
  {
    "id": "final-70",
    "source": "final",
    "itexamNumber": 70,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": ["calculations"],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 4 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.248",
      "255.255.255.0",
      "255.255.255.128",
      "255.255.255.192"
    ],
    "correct": [0],
    "explanation_cs": "Pro 4 zařízení potřebujeme alespoň 3 hostitelské bity (2^3 − 2 = 6 použitelných adres; 2 bity by daly pouze 2 adresy). Prefix /29 (32 − 3 = 29) odpovídá masce podsítě 255.255.255.248.",
    "explanation_en": "Supporting 4 connected devices requires 3 host bits (2^3 - 2 = 6 usable host addresses), which corresponds to a /29 prefix or subnet mask 255.255.255.248."
  },
  {
    "id": "final-71",
    "source": "final",
    "itexamNumber": 71,
    "chapter": 15,
    "topic": "Topic 15.3.4",
    "categories": [],
    "type": "single",
    "question": "What service is provided by POP3?",
    "options": [
      "Retrieves email from the server by downloading the email to the local mail application of the client.",
      "An application that allows real-time chatting among remote users.",
      "Allows remote access to network devices and servers.",
      "Uses encryption to provide secure remote access to network devices and servers."
    ],
    "correct": [0],
    "explanation_cs": "Protokol POP3 (Post Office Protocol version 3) slouží ke stahování e-mailových zpráv z poštovního serveru do lokální poštovní aplikace klienta (a ve výchozím nastavení je poté ze serveru odstraní).",
    "explanation_en": "POP3 (Post Office Protocol version 3) retrieves email messages from a mail server by downloading them to the client's local email application."
  },
  {
    "id": "final-72",
    "source": "final",
    "itexamNumber": 72,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "multiple",
    "question": "What two security solutions are most likely to be used only in a corporate environment? (Choose two.)",
    "options": [
      "antispyware",
      "virtual private networks",
      "intrusion prevention systems",
      "strong passwords",
      "antivirus software"
    ],
    "correct": [1, 2],
    "explanation_cs": "Zatímco antivirus, antispyware a silná hesla se běžně používají i v domácnostech, systémy prevence průniku (IPS) a podnikové virtuální privátní sítě (VPN) se nasazují především ve firemním prostředí.",
    "explanation_en": "While antivirus, antispyware, and strong passwords are common in both home and business environments, intrusion prevention systems (IPS) and corporate virtual private networks (VPNs) are typically deployed in enterprise networks."
  },
  {
    "id": "final-73",
    "source": "final",
    "itexamNumber": 73,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes antivirus software?",
    "options": [
      "applications that protect end devices from becoming infected with malicious software",
      "a network device that filters access and traffic coming into a network",
      "a tunneling protocol that provides remote users with secure access into the network of an organization",
      "software on a router that filters traffic based on IP addresses or applications"
    ],
    "correct": [0],
    "explanation_cs": "Antivirový software tvoří aplikace instalované přímo na koncových zařízeních (PC, noteboocích, telefonech), které detekují a blokují škodlivý software (malwarovou infekci).",
    "explanation_en": "Antivirus software consists of host-based applications designed to protect end devices from becoming infected with malicious software."
  },
  {
    "id": "final-74",
    "source": "final",
    "itexamNumber": 74,
    "chapter": 8,
    "topic": "Topic 8.2.2",
    "categories": [],
    "type": "single",
    "question": "What mechanism is used by a router to prevent a received IPv4 packet from traveling endlessly on a network?",
    "options": [
      "It checks the value of the TTL field and if it is 0, it discards the packet and sends a Destination Unreachable message to the source host.",
      "It checks the value of the TTL field and if it is 100, it discards the packet and sends a Destination Unreachable message to the source host.",
      "It decrements the value of the TTL field by 1 and if the result is 0, it discards the packet and sends a Time Exceeded message to the source host.",
      "It increments the value of the TTL field by 1 and if the result is 100, it discards the packet and sends a Parameter Problem message to the source host."
    ],
    "correct": [2],
    "explanation_cs": "Každý router při přijetí paketu sníží hodnotu pole TTL (Time-to-Live) v IPv4 hlavičce o 1. Pokud hodnota klesne na 0, router paket zahodí a odešle zdrojovému hostiteli zprávu ICMP Time Exceeded.",
    "explanation_en": "Each router decrements the IPv4 Time-to-Live (TTL) field by 1 upon receiving a packet; if the value reaches 0, the router discards the packet and sends an ICMP Time Exceeded message to the source host."
  },
  {
    "id": "final-75",
    "source": "final",
    "itexamNumber": 75,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 69. What service is the client requesting?",
    "options": [
      "DNS",
      "DHCP",
      "SMTP",
      "TFTP"
    ],
    "correct": [3],
    "explanation_cs": "Dobře známý port UDP 69 je vyhrazen pro jednoduchý protokol přenosu souborů TFTP (Trivial File Transfer Protocol), který pracuje bez navázání spojení nad UDP.",
    "explanation_en": "Well-known UDP port 69 is assigned to the Trivial File Transfer Protocol (TFTP) for lightweight, connectionless file transfers."
  },
  {
    "id": "final-76",
    "source": "final",
    "itexamNumber": 76,
    "chapter": 16,
    "topic": "Topic 16.4.4",
    "categories": ["procedural"],
    "type": "multiple",
    "question": "An administrator defined a local user account with a secret password on router R1 for use with SSH. Which three additional steps are required to configure R1 to accept only encrypted SSH connections? (Choose three.)",
    "options": [
      "Configure DNS on the router.",
      "Generate two-way pre-shared keys.",
      "Configure the IP domain name on the router.",
      "Generate the SSH keys.",
      "Enable inbound vty SSH sessions.",
      "Enable inbound vty Telnet sessions."
    ],
    "correct": [2, 3, 4],
    "explanation_cs": "Pro zprovoznění čistě šifrovaného přístupu přes SSH na routeru Cisco je po vytvoření lokálního uživatele nutné: 1) nastavit doménové jméno (ip domain-name), 2) vygenerovat RSA klíče (crypto key generate rsa) a 3) povolit na VTY linkách pouze SSH (transport input ssh).",
    "explanation_en": "After creating a local user account, configuring SSH-only access requires setting an IP domain name (ip domain-name), generating RSA encryption keys (crypto key generate rsa), and restricting VTY lines to SSH (transport input ssh)."
  },
  {
    "id": "final-77",
    "source": "final",
    "itexamNumber": 77,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the MAC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "handles communication between upper layer networking software and Ethernet NIC hardware",
      "implements trailer with frame check sequence for error detection",
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame",
      "implements a process to delimit fields within an Ethernet 2 frame",
      "adds Ethernet control information to network protocol data"
    ],
    "correct": [1, 3],
    "explanation_cs": "Spodní podvrstva MAC (Media Access Control) zajišťuje zapouzdření rámce a řízení přístupu k médiu: vymezuje jednotlivá pole ethernetového rámce (frame delimiting), přidává zdrojovou a cílovou MAC adresu a vytváří závěr (trailer) s kontrolním součtem FCS pro detekci chyb.",
    "explanation_en": "The Media Access Control (MAC) sublayer handles frame delimiting to synchronize field boundaries, applies source and destination MAC addresses, and appends a trailer containing the Frame Check Sequence (FCS) for error detection."
  },
  {
    "id": "final-78",
    "source": "final",
    "itexamNumber": 78,
    "chapter": 12,
    "topic": "Topic 12.7.2",
    "categories": [],
    "type": "single",
    "question": "An IPv6 enabled device sends a data packet with the destination address of FF02::2. What is the target of this packet?",
    "options": [
      "all IPv6 enabled devices on the local link",
      "all IPv6 DHCP servers",
      "all IPv6 enabled devices across the network",
      "all IPv6 configured routers on the local link"
    ],
    "correct": [3],
    "explanation_cs": "IPv6 multicastová adresa FF02::2 je vyhrazena pro všechny IPv6 směrovače na lokální lince (all-routers multicast group). Adresa FF02::1 označuje všechny IPv6 uzly na lince.",
    "explanation_en": "The IPv6 multicast address FF02::2 targets all IPv6-configured routers on the local link, whereas FF02::1 targets all IPv6-enabled nodes on the local link."
  },
  {
    "id": "final-79",
    "source": "final",
    "itexamNumber": 79,
    "chapter": 12,
    "topic": "Topic 12.3.5",
    "categories": [],
    "type": "multiple",
    "question": "What are the three parts of an IPv6 global unicast address? (Choose three.)",
    "options": [
      "subnet ID",
      "subnet mask",
      "broadcast address",
      "global routing prefix",
      "interface ID"
    ],
    "correct": [0, 3, 4],
    "explanation_cs": "Globální unicast IPv6 adresa (GUA) se skládá ze tří částí: global routing prefix (síťová část přidělená poskytovatelem, obvykle /48), subnet ID (identifikace podsítě v organizaci, obvykle 16 bitů) a interface ID (identifikace rozhraní, obvykle 64 bitů).",
    "explanation_en": "An IPv6 global unicast address consists of three parts: the global routing prefix, the subnet ID, and the interface ID."
  },
  {
    "id": "final-80",
    "source": "final",
    "itexamNumber": 80,
    "chapter": 4,
    "topic": "Topic 4.6.1",
    "categories": [],
    "type": "multiple",
    "question": "A network administrator is designing the layout of a new wireless network. Which three areas of concern should be accounted for when building a wireless network? (Choose three.)",
    "options": [
      "extensive cabling",
      "mobility options",
      "packet collision",
      "interference",
      "security",
      "coverage area"
    ],
    "correct": [3, 4, 5],
    "explanation_cs": "Při návrhu bezdrátové sítě (WLAN) musí správce řešit tři klíčové oblasti: velikost oblasti pokrytí (coverage area), rušení signálu z okolních zařízení (interference) a zabezpečení bezdrátového přenosu (security).",
    "explanation_en": "When designing a wireless network, administrators must account for three main areas of concern: coverage area, interference, and security."
  },
  {
    "id": "final-81",
    "source": "final",
    "itexamNumber": 81,
    "chapter": 2,
    "topic": "Topic 2.4.5",
    "categories": ["procedural"],
    "type": "single",
    "question": "A new network administrator has been asked to enter a banner message on a Cisco device. What is the fastest way a network administrator could test whether the banner is properly configured?",
    "options": [
      "Enter CTRL-Z at the privileged mode prompt.",
      "Exit global configuration mode.",
      "Power cycle the device.",
      "Reboot the device.",
      "Exit privileged EXEC mode and press Enter."
    ],
    "correct": [4],
    "explanation_cs": "Uvítací zpráva (banner motd) se zobrazuje při zahájení relace na konzoli nebo VTY lince. Nejrychlejší způsob ověření je odhlásit se z privilegovaného režimu (příkazem exit nebo disable + exit) a stisknout klávesu Enter.",
    "explanation_en": "The fastest way to verify a MOTD banner configuration is to exit privileged EXEC mode back to the login prompt and press Enter."
  },
  {
    "id": "final-82",
    "source": "final",
    "itexamNumber": 82,
    "chapter": 6,
    "topic": "Topic 6.2.8",
    "categories": [],
    "type": "single",
    "question": "What method is used to manage contention-based access on a wireless network?",
    "options": [
      "token passing",
      "CSMA/CA",
      "priority ordering",
      "CSMA/CD"
    ],
    "correct": [1],
    "explanation_cs": "Bezdrátové sítě Wi-Fi (IEEE 802.11) využívají metodu CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance), která se snaží kolizím předcházet, protože bezdrátová stanice nedokáže během vysílání současně kolizi detekovat (CSMA/CD se používá u staršího sdíleného Ethernetu).",
    "explanation_en": "Wireless networks use CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance) to manage media contention, whereas legacy half-duplex wired Ethernet uses CSMA/CD."
  },
  {
    "id": "final-83",
    "source": "final",
    "itexamNumber": 83,
    "chapter": 6,
    "topic": "Topic 6.1.1",
    "categories": [],
    "type": "single",
    "question": "What is a function of the data link layer?",
    "options": [
      "provides the formatting of data",
      "provides end-to-end delivery of data between hosts",
      "provides delivery of data between two applications",
      "provides for the exchange of frames over a common local media"
    ],
    "correct": [3],
    "explanation_cs": "Linková vrstva (2. vrstva modelu OSI) zajišťuje výměnu rámců mezi síťovými rozhraními (NIC) přes sdílené lokální přenosové médium.",
    "explanation_en": "The data link layer (Layer 2) is responsible for exchanging frames between nodes over a common local physical medium."
  },
  {
    "id": "final-84",
    "source": "final",
    "itexamNumber": 84,
    "chapter": 14,
    "topic": "Topic 14.6.5",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of the TCP sliding window?",
    "options": [
      "to ensure that segments arrive in order at the destination",
      "to end communication when data transmission is complete",
      "to inform a source to retransmit data from a specific point forward",
      "to request that a source decrease the rate at which it transmits data"
    ],
    "correct": [3],
    "explanation_cs": "Mechanismus posuvného okna TCP (sliding window) slouží k řízení toku dat (flow control) — příjemce může zmenšit velikost okna (Window Size) v TCP hlavičce a tím požádat odesílatele, aby zpomalil rychlost vysílání.",
    "explanation_en": "The TCP sliding window provides flow control by allowing a destination host to reduce the advertised window size, requesting that the sender slow down its transmission rate."
  },
  {
    "id": "final-85",
    "source": "final",
    "itexamNumber": 85,
    "chapter": 1,
    "topic": "Topic 1.8.1",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes spyware?",
    "options": [
      "a network device that filters access and traffic coming into a network",
      "software that is installed on a user device and collects information about the user",
      "an attack that slows or crashes a device or network service",
      "the use of stolen credentials to access private data"
    ],
    "correct": [1],
    "explanation_cs": "Spyware je škodlivý software nainstalovaný na zařízení uživatele (často bez jeho vědomí), který tajně shromažďuje informace o uživateli, jeho aktivitě nebo přihlašovacích údajích.",
    "explanation_en": "Spyware is malicious software installed on a user's device that covertly collects information about the user and their activity."
  },
  {
    "id": "final-86",
    "source": "final",
    "itexamNumber": 86,
    "chapter": 7,
    "topic": "Topic 7.4.1",
    "categories": [],
    "type": "single",
    "question": "Which switching method drops frames that fail the FCS check?",
    "options": [
      "store-and-forward switching",
      "borderless switching",
      "ingress port buffering",
      "cut-through switching"
    ],
    "correct": [0],
    "explanation_cs": "Přepínání metodou store-and-forward přijme celý rámec do vyrovnávací paměti, spočítá kontrolní součet CRC a porovná jej s polem FCS. Pokud kontrola selže, přepínač poškozený rámec zahodí.",
    "explanation_en": "Store-and-forward switching buffers the entire frame and verifies the Frame Check Sequence (FCS), dropping any frame that fails the error check."
  },
  {
    "id": "final-87",
    "source": "final",
    "itexamNumber": 87,
    "chapter": 12,
    "topic": "Topic 12.3.7",
    "categories": [],
    "type": "single",
    "question": "Which range of link-local addresses can be assigned to an IPv6-enabled interface?",
    "options": [
      "FEC0::/10",
      "FDEE::/7",
      "FE80::/10",
      "FF00::/8"
    ],
    "correct": [2],
    "explanation_cs": "IPv6 link-local adresy (sloužící ke komunikaci pouze v rámci jedné lokální linky/podsítě) leží v rozsahu FE80::/10 (tj. FE80:: až FEBF::). Rozsah FC00::/7 (např. FDEE::/7) patří Unique Local adresám a FF00::/8 multicastu.",
    "explanation_en": "IPv6 link-local unicast addresses are allocated from the FE80::/10 range (FE80:: through FEBF::), whereas FDEE::/7 falls within Unique Local (FC00::/7) and FF00::/8 is multicast."
  },
  {
    "id": "final-88",
    "source": "final",
    "itexamNumber": 88,
    "chapter": 15,
    "topic": "Topic 15.5.1",
    "categories": [],
    "type": "single",
    "question": "What service is provided by FTP?",
    "options": [
      "A basic set of rules for exchanging text, graphic images, sound, video, and other multimedia files on the web.",
      "An application that allows real-time chatting among remote users.",
      "Allows for data transfers between a client and a file server.",
      "Uses encryption to secure the exchange of text, graphic images, sound, and video on the web."
    ],
    "correct": [2],
    "explanation_cs": "Protokol FTP (File Transfer Protocol) umožňuje spolehlivý přenos souborů (nahrávání i stahování dat) mezi klientem a souborovým serverem přes protokol TCP (porty 21 a 20).",
    "explanation_en": "FTP (File Transfer Protocol) enables reliable file and data transfers between a client and a file server over TCP."
  },
  {
    "id": "final-89",
    "source": "final",
    "itexamNumber": 89,
    "chapter": 11,
    "topic": "Topic 11.1.2",
    "categories": [],
    "type": "multiple",
    "question": "A user is attempting to access http://www.cisco.com/ without success. Which two configuration values must be set on the host to allow this access? (Choose two.)",
    "options": [
      "DNS server",
      "source port number",
      "HTTP server",
      "source MAC address",
      "default gateway"
    ],
    "correct": [0, 4],
    "explanation_cs": "Pro přístup na webovou stránku mimo lokální síť (http://www.cisco.com/) musí mít stanice nastavenou adresu DNS serveru (pro překlad doménového jména na IP adresu) a výchozí bránu (default gateway, aby mohla odeslat pakety mimo lokální podsíť).",
    "explanation_en": "To reach an external website by domain name, a host must have a DNS server configured (to resolve www.cisco.com to an IP address) and a default gateway configured (to route packets outside the local subnet)."
  },
  {
    "id": "final-90",
    "source": "final",
    "itexamNumber": 90,
    "chapter": 12,
    "topic": "Topic 12.1.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements accurately describe an advantage or a disadvantage when deploying NAT for IPv4 in a network? (Choose two.)",
    "options": [
      "NAT adds authentication capability to IPv4.",
      "NAT introduces problems for some applications that require end-to-end connectivity.",
      "NAT will impact negatively on switch performance.",
      "NAT provides a solution to slow down the IPv4 address depletion.",
      "NAT improves packet handling.",
      "NAT causes routing tables to include more information."
    ],
    "correct": [1, 3],
    "explanation_cs": "Hlavní výhodou překladu adres NAT je zpomalení vyčerpání veřejných IPv4 adres sdílením jedné nebo několika veřejných adres pro mnoho privátních stanic. Nevýhodou je narušení přímé adresace end-to-end, což komplikuje fungování některých aplikací a protokolů.",
    "explanation_en": "NAT helps slow IPv4 address depletion by allowing many private addresses to share a small pool of public addresses, but it breaks true end-to-end addressing and can interfere with certain applications."
  },
  {
    "id": "final-91",
    "source": "final",
    "itexamNumber": 91,
    "chapter": 12,
    "topic": "Topic 12.5.6",
    "categories": ["calculations"],
    "type": "single",
    "question": "What would be the interface ID of an IPv6 enabled interface with a MAC address of 1C-6F-65-C2-BD-F8 when the interface ID is generated by using the EUI-64 process?",
    "options": [
      "0C6F:65FF:FEC2:BDF8",
      "1E6F:65FF:FEC2:BDF8",
      "C16F:65FF:FEC2:BDF8",
      "106F:65FF:FEC2:BDF8"
    ],
    "correct": [1],
    "explanation_cs": "Postup EUI-64 z MAC adresy 1C-6F-65-C2-BD-F8: 1) Doprostřed vložíme hexadecimální hodnotu FFFE -> 1C6F:65FF:FEC2:BDF8. 2) Invertujeme 7. bit (U/L bit) prvního bajtu 1C (0001 1100 -> 0001 1110 = 1E). Výsledné Interface ID je 1E6F:65FF:FEC2:BDF8.",
    "explanation_en": "Using EUI-64 on 1C-6F-65-C2-BD-F8: insert FFFE in the middle (1C6F:65FF:FEC2:BDF8) and flip the 7th bit of the first byte from 0 to 1 (hex C becomes E), yielding 1E6F:65FF:FEC2:BDF8."
  },
  {
    "id": "final-92",
    "source": "final",
    "itexamNumber": 92,
    "chapter": 9,
    "topic": "Topic 9.2.4",
    "categories": ["exhibit", "procedural"],
    "type": "single",
    "question": "Refer to the exhibit. PC1 issues an ARP request because it needs to send a packet to PC2. In this scenario, what will happen next?",
    "image": "images/final/image16.jpeg",
    "options": [
      "SW1 will send an ARP reply with the SW1 Fa0/1 MAC address.",
      "SW1 will send an ARP reply with the PC2 MAC address.",
      "PC2 will send an ARP reply with the PC2 MAC address.",
      "RT1 will send an ARP reply with the RT1 Fa0/0 MAC address.",
      "RT1 will send an ARP reply with the PC2 MAC address."
    ],
    "correct": [2],
    "explanation_cs": "PC1 a PC2 jsou připojeny ke stejnému přepínači SW1 v jedné lokální síti (LAN). Přepínač SW1 rozpošle všesměrový ARP dotaz na všechny ostatní porty a cílové zařízení PC2 samo odpoví zprávou ARP reply obsahující jeho vlastní MAC adresu.",
    "explanation_en": "PC1 and PC2 reside on the same local LAN segment; SW1 floods the ARP broadcast request, and the target host PC2 responds directly with an ARP reply containing its own MAC address."
  },
  {
    "id": "final-93",
    "source": "final",
    "itexamNumber": 93,
    "chapter": 3,
    "topic": "Topic 3.3.4",
    "categories": [],
    "type": "single",
    "question": "What service is provided by BOOTP?",
    "options": [
      "Uses encryption to secure the exchange of text, graphic images, sound, and video on the web.",
      "Allows for data transfers between a client and a file server.",
      "Legacy application that enables a diskless workstation to discover its own IP address and find a BOOTP server on the network.",
      "A basic set of rules for exchanging text, graphic images, sound, video, and other multimedia files on the web."
    ],
    "correct": [2],
    "explanation_cs": "BOOTP (Bootstrap Protocol) je starší předchůdce protokolu DHCP, který umožňoval bezdiskovým pracovním stanicím zjistit při startu vlastní IP adresu, najít BOOTP server a stáhnout zaváděcí obraz systému.",
    "explanation_en": "BOOTP (Bootstrap Protocol) is a legacy precursor to DHCP that enabled diskless workstations to discover their own IP address and locate a boot server on the network."
  },
  {
    "id": "final-94",
    "source": "final",
    "itexamNumber": 94,
    "chapter": 1,
    "topic": "Topic 1.8.1",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes adware?",
    "options": [
      "a network device that filters access and traffic coming into a network",
      "software that is installed on a user device and collects information about the user",
      "the use of stolen credentials to access private data",
      "an attack that slows or crashes a device or network service"
    ],
    "correct": [1],
    "explanation_cs": "Adware (stejně jako spyware) je software nainstalovaný na uživatelském zařízení, který sleduje chování uživatele, sbírá o něm informace a využívá je k cílení nevyžádané reklamy.",
    "explanation_en": "Adware, like spyware, is software installed on a user device that gathers information about the user and their browsing behavior."
  },
  {
    "id": "final-95",
    "source": "final",
    "itexamNumber": 95,
    "chapter": 7,
    "topic": "Topic 7.4.2",
    "categories": [],
    "type": "single",
    "question": "When a switch configuration includes a user-defined error threshold on a per-port basis, to which switching method will the switch revert when the error threshold is reached?",
    "options": [
      "cut-through",
      "store-and-forward",
      "fast-forward",
      "fragment-free"
    ],
    "correct": [1],
    "explanation_cs": "U adaptivního přepínání cut-through může správce nastavit práh chybovosti na port. Jakmile počet chybných rámců překročí stanovený limit, port se automaticky přepne do režimu store-and-forward, aby poškozené rámce filtroval pomocí kontroly FCS.",
    "explanation_en": "When a port configured for cut-through switching exceeds a user-defined error threshold, it automatically reverts to store-and-forward switching so corrupt frames are checked and dropped."
  },
  {
    "id": "final-96",
    "source": "final",
    "itexamNumber": 96,
    "chapter": 15,
    "topic": "Topic 15.2.2",
    "categories": ["matching"],
    "type": "matching",
    "question": "Match a statement to the related network model. (Not all options are used.)",
    "pairs": [
      {
        "left": "no dedicated server is required",
        "right": "peer-to-peer network"
      },
      {
        "left": "client and server roles are set on a per request basis",
        "right": "peer-to-peer network"
      },
      {
        "left": "requires a specific user interface",
        "right": "peer-to-peer application"
      },
      {
        "left": "a background service is required",
        "right": "peer-to-peer application"
      }
    ],
    "extraLeft": [
      "devices can only function in one role at a time"
    ],
    "extraChoices": [],
    "explanation_cs": "Síť peer-to-peer (P2P network) nevyžaduje vyhrazený server a role klienta a serveru se určují dynamicky pro každý jednotlivý požadavek. Aplikace peer-to-peer (P2P application) vyžaduje specifické uživatelské rozhraní a službu běžící na pozadí.",
    "explanation_en": "A peer-to-peer network requires no dedicated server and assigns client and server roles on a per-request basis, whereas a peer-to-peer application requires both a specific user interface and a background service."
  },
  {
    "id": "final-97",
    "source": "final",
    "itexamNumber": 97,
    "chapter": 7,
    "topic": "Topic 7.1.3",
    "categories": [],
    "type": "multiple",
    "question": "What are two primary responsibilities of the Ethernet MAC sublayer? (Choose two.)",
    "options": [
      "error detection",
      "frame delimiting",
      "accessing the media",
      "data encapsulation",
      "logical addressing"
    ],
    "correct": [2, 3],
    "explanation_cs": "Dvěma hlavními odpovědnostmi podvrstvy MAC jsou zapouzdření dat (data encapsulation — zahrnuje vymezení rámce, MAC adresování a detekci chyb FCS) a řízení přístupu k přenosovému médiu (accessing the media).",
    "explanation_en": "The two primary responsibilities of the Ethernet MAC sublayer are data encapsulation (which encompasses framing, addressing, and error detection) and accessing the physical media."
  },
  {
    "id": "final-98",
    "source": "final",
    "itexamNumber": 98,
    "chapter": 17,
    "topic": "Topic 17.5.7",
    "categories": ["exhibit", "procedural"],
    "type": "multiple",
    "question": "Refer to the exhibit. What three facts can be determined from the viewable output of the show ip interface brief command? (Choose three.)",
    "image": "images/final/image18.jpeg",
    "options": [
      "Two physical interfaces have been configured.",
      "The switch can be remotely managed.",
      "One device is attached to a physical interface.",
      "Passwords have been configured on the switch.",
      "Two devices are attached to the switch.",
      "The default SVI has been configured."
    ],
    "correct": [1, 2, 5],
    "explanation_cs": "Z výpisu show ip interface brief vyplývá: 1) Výchozí virtuální rozhraní SVI (Vlan1) má nakonfigurovanou IP adresu 192.168.11.3 a je aktivní (up/up). 2) Díky funkčnímu SVI lze přepínač vzdáleně spravovat po síti. 3) Pouze jedno fyzické rozhraní (FastEthernet0/1) je ve stavu up/up, takže k fyzickému portu je připojeno jedno zařízení.",
    "explanation_en": "The show ip interface brief output confirms that the default SVI (Vlan1) is configured with an IP address and active, allowing the switch to be remotely managed, and that one physical interface (FastEthernet0/1) is up/up with a connected device."
  },
  {
    "id": "final-99",
    "source": "final",
    "itexamNumber": 99,
    "chapter": 6,
    "topic": "Topic 6.3.2",
    "categories": ["matching"],
    "type": "matching",
    "question": "Match each type of frame field to its function. (Not all options are used.)",
    "pairs": [
      {
        "left": "addressing",
        "right": "This field helps to direct the frame toward its destination."
      },
      {
        "left": "error detection",
        "right": "This field checks if the frame has been damaged during the transfer."
      },
      {
        "left": "type",
        "right": "This field is used by the LLC to identify the Layer 3 protocol."
      },
      {
        "left": "frame start",
        "right": "This field identifies the beginning of a frame."
      }
    ],
    "extraChoices": [
      "This field identifies special flow control services."
    ],
    "explanation_cs": "Pole rámce 2. vrstvy: addressing (zdrojová a cílová MAC adresa směrující rámec k cíli), error detection (pole FCS ověřující, zda nedošlo k poškození při přenosu), type (určuje protokol 3. vrstvy pro podvrstvu LLC) a frame start (preambule a SFD označující začátek rámce). Řízení toku (flow control) řeší vyšší vrstvy, např. TCP.",
    "explanation_en": "Data link frame fields perform distinct roles: addressing directs the frame toward its destination using MAC addresses, error detection (FCS) checks whether the frame was damaged during transfer, type identifies the encapsulated Layer 3 protocol for the LLC sublayer, and frame start marks the beginning of the frame. (Flow control is handled at higher layers such as TCP, not by an Ethernet frame field.)"
  },
  {
    "id": "final-100",
    "source": "final",
    "itexamNumber": 100,
    "chapter": 12,
    "topic": "Topic 12.3.6",
    "categories": [],
    "type": "single",
    "question": "What is the subnet ID associated with the IPv6 address 2001:DA48:FC5:A4:3D1B::1/64?",
    "options": [
      "2001:DA48::/64",
      "2001:DA48:FC5::A4:/64",
      "2001:DA48:FC5:A4::/64",
      "2001::/64"
    ],
    "correct": [2],
    "explanation_cs": "Prefix /64 zahrnuje první čtyři 16bitové skupiny (hextety) IPv6 adresy — první tři (2001:DA48:FC5) tvoří globální směrovací prefix a čtvrtá (A4) je Subnet ID. Síťová adresa podsítě se zapíše vynulováním zbývajících 64 bitů jako 2001:DA48:FC5:A4::/64.",
    "explanation_en": "With a /64 prefix, the first four hextets represent the network and subnet portion (including the fourth hextet A4 as the subnet ID), giving the subnet address 2001:DA48:FC5:A4::/64."
  },
  {
    "id": "final-101",
    "source": "final",
    "itexamNumber": 101,
    "chapter": 16,
    "topic": "Topic 16.3.6",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the firewall function to the type of threat protection it provides to the network. (Not all options are used.)",
    "pairs": [
      {
        "left": "prevents access by port number",
        "right": "application filtering"
      },
      {
        "left": "prevents access based on IP or MAC address",
        "right": "packet filtering"
      },
      {
        "left": "prevents unsolicited incoming sessions",
        "right": "stateful packet inspection"
      },
      {
        "left": "prevents access to websites",
        "right": "URL filtering"
      }
    ],
    "extraChoices": [
      "Network address translator"
    ],
    "explanation_cs": "Application filtering blokuje provoz podle čísel portů, packet filtering podle IP nebo MAC adres, stateful packet inspection (SPI) blokuje nevyžádané příchozí relace a URL filtering omezuje přístup na konkrétní webové stránky.",
    "explanation_en": "Application filtering blocks traffic by port number, packet filtering by IP or MAC address, stateful packet inspection blocks unsolicited incoming sessions, and URL filtering restricts access to websites."
  },
  {
    "id": "final-102",
    "source": "final",
    "itexamNumber": 102,
    "chapter": 17,
    "topic": "Topic 17.4.5",
    "categories": [],
    "type": "single",
    "question": "Users are reporting longer delays in authentication and in accessing network resources during certain time periods of the week. What kind of information should network engineers check to find out if this situation is part of a normal network behavior?",
    "options": [
      "syslog records and messages",
      "the network performance baseline",
      "debug output and packet captures",
      "network configuration files"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Aby síťoví inženýři zjistili, zda jde o běžné špičkové vytížení nebo o anomálii, porovnají aktuální chování s dokumentovaným výchozím profilem výkonu sítě (network performance baseline).",
    "explanation_en": "Engineers compare current behavior against the documented network performance baseline to determine whether observed delays represent normal peak usage or an anomaly."
  },
  {
    "id": "final-103",
    "source": "final",
    "itexamNumber": 103,
    "chapter": 2,
    "topic": "Topic 2.4.4",
    "categories": [],
    "type": "single",
    "question": "How does the service password-encryption command enhance password security on Cisco routers and switches?",
    "options": [
      "It requires encrypted passwords to be used when connecting remotely to a router or switch with Telnet.",
      "It encrypts passwords that are stored in router or switch configuration files.",
      "It requires that a user type encrypted passwords to gain console access to a router or switch.",
      "It encrypts passwords as they are sent across the network."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz service password-encryption zašifruje všechna nešifrovaná hesla uložená v konfiguračním souboru (running-config/startup-config), aby je nebylo možné přečíst prostým zobrazením konfigurace.",
    "explanation_en": "The service password-encryption command encrypts plaintext passwords stored in the device configuration file so unauthorized viewers cannot read them."
  },
  {
    "id": "final-104",
    "source": "final",
    "itexamNumber": 104,
    "chapter": 8,
    "topic": "Topic 8.3.3",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements are correct in a comparison of IPv4 and IPv6 packet headers? (Choose two.)",
    "options": [
      "The Source Address field name from IPv4 is kept in IPv6.",
      "The Version field from IPv4 is not kept in IPv6.",
      "The Destination Address field is new in IPv6.",
      "The Header Checksum field name from IPv4 is kept in IPv6.",
      "The Time-to-Live field from IPv4 has been replaced by the Hop Limit field in IPv6."
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Hlavička IPv6 zachovává pole Source Address (i Version a Destination Address), odstraňuje Header Checksum a nahrazuje pole Time-to-Live (TTL) z IPv4 polem Hop Limit.",
    "explanation_en": "The IPv6 header retains the Source Address field and replaces the IPv4 Time-to-Live (TTL) field with the Hop Limit field."
  },
  {
    "id": "final-105",
    "source": "final",
    "itexamNumber": 105,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator wants to have the same network mask for all networks at a particular small site. The site has the following networks and number of devices:\n• IP phones – 22 addresses\n• PCs – 20 addresses needed\n• Printers – 2 addresses needed\n• Scanners – 2 addresses needed\n\nThe network administrator has deemed that 192.168.10.0/24 is to be the network used at this site. Which single subnet mask would make the most efficient use of the available addresses to use for the four subnetworks?",
    "options": [
      "255.255.255.192",
      "255.255.255.252",
      "255.255.255.240",
      "255.255.255.248",
      "255.255.255.0",
      "255.255.255.224"
    ],
    "correct": [
      5
    ],
    "explanation_cs": "Při použití jednotné masky se řídíme největší podsítí (22 IP telefonů). Potřebujeme 5 hostitelských bitů (2^5 − 2 = 30 adres), tedy prefix /27 a masku 255.255.255.224.",
    "explanation_en": "When using a single subnet mask, size for the largest subnet (22 IP phones), which requires 5 host bits (30 usable hosts) and a /27 mask of 255.255.255.224."
  },
  {
    "id": "final-106",
    "source": "final",
    "itexamNumber": 106,
    "chapter": 1,
    "topic": "Topic 1.8.1",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes identity theft?",
    "options": [
      "the use of stolen credentials to access private data",
      "software on a router that filters traffic based on IP addresses or applications",
      "software that identifies fast-spreading threats",
      "a tunneling protocol that provides remote users with secure access into the network of an organization"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Krádež identity (identity theft) spočívá ve zneužití odcizených přihlašovacích údajů nebo osobních dat k neoprávněnému přístupu k soukromým informacím a účtům.",
    "explanation_en": "Identity theft involves using stolen login credentials or personal information to gain unauthorized access to private data."
  },
  {
    "id": "final-107",
    "source": "final",
    "itexamNumber": 107,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 200 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.240",
      "255.255.255.0",
      "255.255.255.248",
      "255.255.255.224"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pro 200 zařízení nestačí 7 hostitelských bitů (2^7 − 2 = 126), proto potřebujeme 8 hostitelských bitů (2^8 − 2 = 254 použitelných adres), což odpovídá masce 255.255.255.0 (/24).",
    "explanation_en": "Supporting 200 hosts requires 8 host bits (2^8 - 2 = 254 usable addresses), corresponding to a /24 prefix or subnet mask 255.255.255.0."
  },
  {
    "id": "final-108",
    "source": "final",
    "itexamNumber": 108,
    "chapter": 4,
    "topic": "Topic 4.4.2",
    "categories": [],
    "type": "multiple",
    "question": "What are three commonly followed standards for constructing and installing cabling? (Choose three.)",
    "options": [
      "cost per meter (foot)",
      "cable lengths",
      "connector color",
      "pinouts",
      "connector types",
      "tensile strength of plastic insulator"
    ],
    "correct": [
      1,
      3,
      4
    ],
    "explanation_cs": "Standardy strukturované kabeláže (např. TIA/EIA-568) definují maximální délky kabelů (cable lengths), typy konektorů (connector types) a zapojení pinů/vodičů (pinouts).",
    "explanation_en": "Cabling standards such as TIA/EIA-568 specify cable lengths, connector types, and wire pinouts."
  },
  {
    "id": "final-109",
    "source": "final",
    "itexamNumber": 109,
    "chapter": 4,
    "topic": "Topic 4.4.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What is wrong with the displayed termination?",
    "image": "images/final/image21.png",
    "options": [
      "The woven copper braid should not have been removed.",
      "The wrong type of connector is being used.",
      "The untwisted length of each wire is too long.",
      "The wires are too thick for the connector that is used."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Na obrázku jsou jednotlivé žíly kabelu rozpletené příliš daleko mimo konektor RJ-45 a plášť kabelu není zalisovaný uvnitř konektoru, což zvyšuje přeslechy (crosstalk) a zhoršuje signál.",
    "explanation_en": "The untwisted wires extend too far outside the RJ-45 connector and the cable jacket is not crimped inside the plug, increasing crosstalk and signal degradation."
  },
  {
    "id": "final-110",
    "source": "final",
    "itexamNumber": 110,
    "chapter": 9,
    "topic": "Topic 9.1.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the characteristic to the category. (Not all options are used.)",
    "pairs": [
      {
        "left": "contained in the Layer 3 header",
        "right": "IP address"
      },
      {
        "left": "separated into a network portion and a unique identifier",
        "right": "IP address"
      },
      {
        "left": "32 or 128 bits",
        "right": "IP address"
      },
      {
        "left": "contained in the Layer 2 header",
        "right": "MAC address"
      },
      {
        "left": "separated into OUI and a unique identifier",
        "right": "MAC address"
      },
      {
        "left": "48 bits",
        "right": "MAC address"
      }
    ],
    "extraLeft": [
      "64 bits"
    ],
    "extraChoices": [],
    "explanation_cs": "IP adresa je v hlavičce 3. vrstvy, dělí se na síťovou a hostitelskou část a má 32 bitů (IPv4) nebo 128 bitů (IPv6). MAC adresa je v hlavičce 2. vrstvy, dělí se na OUI výrobce a unikátní identifikátor a má délku 48 bitů.",
    "explanation_en": "An IP address resides in the Layer 3 header, splits into a network portion and unique host identifier, and is 32 or 128 bits long; a MAC address resides in the Layer 2 header, splits into an OUI and unique identifier, and is 48 bits long."
  },
  {
    "id": "final-111",
    "source": "final",
    "itexamNumber": 111,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 143. What service is the client requesting?",
    "options": [
      "IMAP",
      "FTP",
      "SSH",
      "Telnet"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Dobře známý port TCP 143 je vyhrazen pro protokol IMAP (Internet Message Access Protocol), který slouží ke správě a čtení e-mailů přímo na poštovním serveru.",
    "explanation_en": "Well-known TCP port 143 is assigned to IMAP (Internet Message Access Protocol) for accessing and managing email on a mail server."
  },
  {
    "id": "final-112",
    "source": "final",
    "itexamNumber": 112,
    "chapter": 14,
    "topic": "Topic 14.1.2",
    "categories": [],
    "type": "multiple",
    "question": "What are two characteristics shared by TCP and UDP? (Choose two.)",
    "options": [
      "default window size",
      "connectionless communication",
      "port numbering",
      "3-way handshake",
      "ability to to carry digitized voice",
      "use of checksum"
    ],
    "correct": [
      2,
      5
    ],
    "explanation_cs": "Protokoly TCP i UDP pracují na transportní vrstvě a oba využívají čísla zdrojových a cílových portů (port numbering) pro rozlišení aplikací a kontrolní součet (checksum) pro ověření integrity dat.",
    "explanation_en": "Both TCP and UDP use source and destination port numbers to multiplex application traffic and a checksum to verify data integrity."
  },
  {
    "id": "final-113",
    "source": "final",
    "itexamNumber": 113,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "multiple",
    "question": "Refer to the exhibit. Which two network addresses can be assigned to the network containing 10 hosts? Your answers should waste the fewest addresses, not reuse addresses that are already assigned, and stay within the 10.18.10.0/24 range of addresses. (Choose two.)",
    "image": "images/final/image23.png",
    "options": [
      "10.18.10.200/28",
      "10.18.10.208/28",
      "10.18.10.240/27",
      "10.18.10.200/27",
      "10.18.10.224/27",
      "10.18.10.224/28"
    ],
    "correct": [
      1,
      5
    ],
    "explanation_cs": "Pro 10 hostů potřebujeme 4 hostitelské bity (14 použitelných adres), tedy prefix /28 (násobky 16). Rozsah .192–.207 je již obsazený, .200/28 není platná adresa sítě, takže volné platné podsítě /28 jsou 10.18.10.208/28 a 10.18.10.224/28.",
    "explanation_en": "Supporting 10 hosts requires a /28 prefix (block size 16, 14 usable hosts). Since .192–.207 is already allocated and .200/28 is not a valid network boundary, the valid available /28 subnets are 10.18.10.208/28 and 10.18.10.224/28."
  },
  {
    "id": "final-114",
    "source": "final",
    "itexamNumber": 114,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 21. What service is the client requesting?",
    "options": [
      "FTP",
      "LDAP",
      "SLP",
      "SNMP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Port TCP 21 je standardní řídicí port protokolu FTP (File Transfer Protocol) pro přenos příkazů mezi klientem a souborovým serverem.",
    "explanation_en": "Well-known TCP port 21 is assigned to the File Transfer Protocol (FTP) control connection."
  },
  {
    "id": "final-115",
    "source": "final",
    "itexamNumber": 115,
    "chapter": 7,
    "topic": "Topic 7.2.2",
    "categories": [],
    "type": "single",
    "question": "What attribute of a NIC would place it at the data link layer of the OSI model?",
    "options": [
      "attached Ethernet cable",
      "IP address",
      "MAC address",
      "RJ-45 port",
      "TCP/IP protocol stack"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Fyzická MAC adresa vypálená v paměti síťové karty (NIC) je adresou 2. vrstvy (linkové vrstvy) modelu OSI. Konektor RJ-45 a kabel patří do 1. vrstvy a IP adresa do 3. vrstvy.",
    "explanation_en": "The MAC address encoded onto a network interface card (NIC) operates at Layer 2 (the data link layer) of the OSI model."
  },
  {
    "id": "final-116",
    "source": "final",
    "itexamNumber": 116,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is adding a new LAN to a branch office. The new LAN must support 10 connected devices. What is the smallest network mask that the network administrator can use for the new network?",
    "options": [
      "255.255.255.192",
      "255.255.255.248",
      "255.255.255.224",
      "255.255.255.240"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro 10 zařízení nestačí 3 hostitelské bity (2^3 − 2 = 6), potřebujeme 4 hostitelské bity (2^4 − 2 = 14 použitelných adres), tedy prefix /28 a masku 255.255.255.240.",
    "explanation_en": "Supporting 10 hosts requires 4 host bits (2^4 - 2 = 14 usable addresses), which corresponds to a /28 prefix or subnet mask 255.255.255.240."
  },
  {
    "id": "final-117",
    "source": "final",
    "itexamNumber": 117,
    "chapter": 4,
    "topic": "Topic 4.4.1",
    "categories": [],
    "type": "single",
    "question": "What technique is used with UTP cable to help protect against signal interference from crosstalk?",
    "options": [
      "wrapping a foil shield around the wire pairs",
      "twisting the wires together into pairs",
      "terminating the cable with special grounded connectors",
      "encasing the cables within a flexible plastic sheath"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "U nestíněné kroucené dvojlinky (UTP) se vodiče zakrucují do párů (twisting), čímž se jejich elektromagnetická pole vzájemně vyruší a omezí se přeslechy (crosstalk).",
    "explanation_en": "UTP cables twist pairs of copper wires together so their opposing magnetic fields cancel each other out, minimizing crosstalk."
  },
  {
    "id": "final-118",
    "source": "final",
    "itexamNumber": 118,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The network administrator has assigned the LAN of LBMISS an address range of 192.168.10.0. This address range has been subnetted using a /29 prefix. In order to accommodate a new building, the technician has decided to use the fifth subnet for configuring the new network (subnet zero is the first subnet). By company policies, the router interface is always assigned the first usable host address and the workgroup server is given the last usable host address. Which configuration should be entered into the properties of the workgroup server to allow connectivity to the Internet?",
    "image": "images/final/image24.jpeg",
    "options": [
      "IP address: 192.168.10.65 subnet mask: 255.255.255.240, default gateway: 192.168.10.76",
      "IP address: 192.168.10.38 subnet mask: 255.255.255.240, default gateway: 192.168.10.33",
      "IP address: 192.168.10.38 subnet mask: 255.255.255.248, default gateway: 192.168.10.33",
      "IP address: 192.168.10.41 subnet mask: 255.255.255.248, default gateway: 192.168.10.46",
      "IP address: 192.168.10.254 subnet mask: 255.255.255.0, default gateway: 192.168.10.1"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Prefix /29 (maska 255.255.255.248) má krok 8: 1. podsíť .0, 2. .8, 3. .16, 4. .24, 5. podsíť 192.168.10.32/29 (broadcast .39). První použitelná adresa pro router je 192.168.10.33 a poslední pro server je 192.168.10.38.",
    "explanation_en": "With a /29 mask (255.255.255.248, block size 8), the fifth subnet is 192.168.10.32/29 (broadcast .39), giving the router .33 (default gateway) and the server .38."
  },
  {
    "id": "final-119",
    "source": "final",
    "itexamNumber": 119,
    "chapter": 11,
    "topic": "Topic 11.4.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The switches are in their default configuration. Host A needs to communicate with host D, but host A does not have the MAC address for its default gateway. Which network hosts will receive the ARP request sent by host A?",
    "image": "images/final/image25.jpeg",
    "options": [
      "only host D",
      "only router R1",
      "only hosts A, B, and C",
      "only hosts A, B, C, and D",
      "only hosts B and C",
      "only hosts B, C, and router R1"
    ],
    "correct": [
      5
    ],
    "explanation_cs": "ARP dotaz je vysílán jako všesměrový rámec (Layer 2 broadcast), který přepínač rozešle na všechny porty v lokální síti kromě zdrojového portu (Host A). Dorazí tedy k hostitelům B, C a rozhraní routeru R1, který broadcast dál nepropustí.",
    "explanation_en": "The ARP broadcast is flooded throughout the local Layer 2 broadcast domain to hosts B and C and router R1, while R1 does not forward broadcasts to other networks."
  },
  {
    "id": "final-121",
    "source": "final",
    "itexamNumber": 121,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A network engineer has been given the network address of 192.168.99.0 and a subnet mask of 255.255.255.192 to subnet across the four networks shown. How many total host addresses are unused across all four subnets?",
    "image": "images/final/image26.png",
    "options": [
      "88",
      "200",
      "72",
      "224",
      "158"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Maska 255.255.255.192 (/26) poskytuje 62 použitelných adres na každou podsíť, tj. 4 × 62 = 248 adres celkem. Využito je 30 + 14 + 2 + 2 = 48 adres, takže nevyužitých zůstává 248 − 48 = 200 adres.",
    "explanation_en": "Four /26 subnets provide 4 × 62 = 248 usable host addresses. With 30 + 14 + 2 + 2 = 48 addresses assigned, 248 - 48 = 200 addresses remain unused."
  },
  {
    "id": "final-122",
    "source": "final",
    "itexamNumber": 122,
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
      "images/final/image27.png",
      "images/final/image28.png",
      "images/final/image29.png",
      "images/final/image30.png",
      "images/final/image31.png"
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Pro kroucenou dvojlinku (UTP/STP) v ethernetových sítích LAN se používá 8pinový konektor RJ-45. LC a SC jsou optické konektory, BNC je pro koaxiální kabely a RJ-11 pro telefonní linky.",
    "explanation_en": "RJ-45 is the standard 8-pin connector used with twisted-pair (UTP/STP) copper cabling in Ethernet LANs. LC and SC are fiber-optic connectors, BNC is used with coaxial cabling, and RJ-11 is used for telephone lines."
  },
  {
    "id": "final-123",
    "source": "final",
    "itexamNumber": 123,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "A client packet is received by a server. The packet has a destination port number of 22. What service is the client requesting?",
    "options": [
      "SSH",
      "SMB/CIFS",
      "HTTPS",
      "SLP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Dobře známý port TCP 22 je vyhrazen pro protokol SSH (Secure Shell), který zajišťuje šifrovaný vzdálený přístup k příkazovému řádku síťových zařízení a serverů.",
    "explanation_en": "Well-known TCP port 22 is reserved for Secure Shell (SSH), which provides encrypted remote CLI access to network devices and servers."
  },
  {
    "id": "final-124",
    "source": "final",
    "itexamNumber": 124,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes an IPS?",
    "options": [
      "a tunneling protocol that provides remote users with secure access into the network of an organization",
      "a network device that filters access and traffic coming into a network",
      "software that identifies fast-spreading threats",
      "software on a router that filters traffic based on IP addresses or applications"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Systém prevence průniků (IPS – Intrusion Prevention System) analyzuje síťový provoz v reálném čase, rozpoznává signatury rychle se šířících hrozeb (např. zero-day útoků) a okamžitě je blokuje.",
    "explanation_en": "An Intrusion Prevention System (IPS) monitors traffic in real time to identify and immediately block fast-spreading threats such as zero-day attacks."
  },
  {
    "id": "final-125",
    "source": "final",
    "itexamNumber": 125,
    "chapter": 15,
    "topic": "Topic 15.4.6",
    "categories": [],
    "type": "single",
    "question": "What service is provided by DHCP?",
    "options": [
      "An application that allows real-time chatting among remote users.",
      "Allows remote access to network devices and servers.",
      "Dynamically assigns IP addresses to end and intermediary devices.",
      "Uses encryption to provide secure remote access to network devices and servers."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Protokol DHCP (Dynamic Host Configuration Protocol) automaticky a dynamicky přiděluje koncovým i síťovým zařízením IP adresy, masky podsítě, výchozí brány a adresy DNS serverů.",
    "explanation_en": "DHCP dynamically leases IP addresses, subnet masks, default gateways, and DNS server addresses to end and intermediary devices."
  },
  {
    "id": "final-126",
    "source": "final",
    "itexamNumber": 126,
    "chapter": 3,
    "topic": "Topic 3.6.3",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the header field with the appropriate layer of the OSI model. (Not all options are used.)",
    "pairs": [
      {
        "left": "802.2 header",
        "right": "Layer 2"
      },
      {
        "left": "FCS (frame check sequence)",
        "right": "Layer 2"
      },
      {
        "left": "destination MAC address",
        "right": "Layer 2"
      },
      {
        "left": "source IP address",
        "right": "Layer 3"
      },
      {
        "left": "TTL",
        "right": "Layer 3"
      },
      {
        "left": "destination port number",
        "right": "Layer 4"
      },
      {
        "left": "Acknowledgement number",
        "right": "Layer 4"
      }
    ],
    "extraLeft": [ "Destination options" ],
    "extraChoices": [],
    "explanation_cs": "Do 2. vrstvy (linkové) patří 802.2 LLC hlavička, kontrolní součet FCS a cílová MAC adresa; do 3. vrstvy (síťové) zdrojová IP adresa a TTL; do 4. vrstvy (transportní) cílové číslo portu a potvrzovací číslo (Acknowledgement number).",
    "explanation_en": "Layer 2 includes the 802.2 header, FCS, and destination MAC address; Layer 3 includes source IP address and TTL; Layer 4 includes destination port number and acknowledgment number."
  },
  {
    "id": "final-127",
    "source": "final",
    "itexamNumber": 127,
    "chapter": 11,
    "topic": "Topic 11.4.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The switches have a default configuration. Host A needs to communicate with host D, but host A does not have the MAC address for the default gateway. Which network devices will receive the ARP request sent by host A?",
    "image": "images/final/image33.png",
    "options": [
      "only host D",
      "only hosts A, B, C, and D",
      "only hosts B and C",
      "only hosts B, C, and router R1",
      "only hosts A, B, and C",
      "only router R1"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Všesměrový ARP dotaz (broadcast) vyslaný stanicí Host A se šíří pouze v rámci její lokální sítě (broadcastové domény), takže jej obdrží stanice B, C a router R1, který jej dále do druhé sítě nepředá.",
    "explanation_en": "Host A's ARP broadcast stays within its local Layer 2 broadcast domain, reaching hosts B and C and router R1, which does not forward broadcasts."
  },
  {
    "id": "final-128",
    "source": "final",
    "itexamNumber": 128,
    "chapter": 4,
    "topic": "Topic 4.6.2",
    "categories": [],
    "type": "single",
    "question": "Which wireless technology has low-power and low-data rate requirements making it popular in IoT environments?",
    "options": [
      "Bluetooth",
      "Zigbee",
      "WiMAX",
      "Wi-Fi"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Zigbee (IEEE 802.15.4) je bezdrátový standard s minimální spotřebou energie a nízkou přenosovou rychlostí, hojně využívaný v IoT a chytrých domácnostech.",
    "explanation_en": "Zigbee (IEEE 802.15.4) is designed for low-power, low-data-rate communication, making it popular in IoT and smart home environments."
  },
  {
    "id": "final-129",
    "source": "final",
    "itexamNumber": 129,
    "chapter": 9,
    "topic": "Topic 9.3.3",
    "categories": [],
    "type": "multiple",
    "question": "What two ICMPv6 message types must be permitted through IPv6 access control lists to allow resolution of Layer 3 addresses to Layer 2 MAC addresses? (Choose two.)",
    "options": [
      "neighbor solicitations",
      "echo requests",
      "neighbor advertisements",
      "echo replies",
      "router solicitations",
      "router advertisements"
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "Protokol IPv6 nahrazuje ARP protokolem Neighbor Discovery (NDP), který pro překlad IPv6 adres na MAC adresy používá zprávy Neighbor Solicitation (NS) a Neighbor Advertisement (NA).",
    "explanation_en": "IPv6 uses Neighbor Discovery Protocol (NDP) instead of ARP, requiring Neighbor Solicitation (NS) and Neighbor Advertisement (NA) messages to resolve Layer 3 addresses to MAC addresses."
  },
  {
    "id": "final-130",
    "source": "final",
    "itexamNumber": 130,
    "chapter": 12,
    "topic": "Topic 12.5.7",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A client is using SLAAC to obtain an IPv6 address for its interface. After an address has been generated and applied to the interface, what must the client do before it can begin to use this IPv6 address?",
    "options": [
      "It must send a DHCPv6 INFORMATION-REQUEST message to request the address of the DNS server.",
      "It must send a DHCPv6 REQUEST message to the DHCPv6 server to request permission to use this address.",
      "It must send an ICMPv6 Router Solicitation message to determine what default gateway it should use.",
      "It must send an ICMPv6 Neighbor Solicitation message to ensure that the address is not already in use on the network."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Po automatickém vygenerování adresy přes SLAAC musí klient provést detekci duplicitních adres (DAD) odesláním zprávy ICMPv6 Neighbor Solicitation, aby ověřil, že adresu v síti nepoužívá jiné zařízení.",
    "explanation_en": "After generating an address via SLAAC, a client performs Duplicate Address Detection (DAD) by sending an ICMPv6 Neighbor Solicitation message to verify the address is unique."
  },
  {
    "id": "final-131",
    "source": "final",
    "itexamNumber": 131,
    "chapter": 13,
    "topic": "Topic 13.2.3",
    "categories": [],
    "type": "single",
    "question": "Two pings were issued from a host on a local network. The first ping was issued to the IP address of the default gateway of the host and it failed. The second ping was issued to the IP address of a host outside the local network and it was successful. What is a possible cause for the failed ping?",
    "options": [
      "The default gateway is not operational.",
      "The default gateway device is configured with the wrong IP address.",
      "Security rules are applied to the default gateway device, preventing it from processing ping requests.",
      "The TCP/IP stack on the default gateway is not working properly."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Úspěšný ping na vzdáleného hostitele dokazuje, že výchozí brána funguje a směruje provoz. Neúspěšný ping přímo na rozhraní brány je tedy způsoben bezpečnostním pravidlem (ACL/firewallem), které blokuje ICMP dotazy na samotný router.",
    "explanation_en": "Because the ping to the remote host succeeded, the default gateway is routing traffic properly, indicating that security rules on the gateway are blocking ICMP echo requests directed to itself."
  },
  {
    "id": "final-132",
    "source": "final",
    "itexamNumber": 132,
    "chapter": 12,
    "topic": "Topic 12.8.1",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "An organization is assigned an IPv6 address block of 2001:db8:0:ca00::/56. How many subnets can be created without using bits in the interface ID space?",
    "options": [
      "256",
      "512",
      "1024",
      "4096"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Standardní délka síťové části IPv6 podsítě je /64 (64 bitů zůstává pro Interface ID). Z přiděleného bloku /56 tak máme k dispozici 64 − 56 = 8 bitů pro podsítě, což dává 2^8 = 256 podsítí.",
    "explanation_en": "With a /56 prefix and standard /64 subnets, 8 bits (64 - 56 = 8) are available for subnetting, yielding 2^8 = 256 subnets."
  },
  {
    "id": "final-133",
    "source": "final",
    "itexamNumber": 133,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What subnet mask is needed if an IPv4 network has 40 devices that need IP addresses and address space is not to be wasted?",
    "options": [
      "255.255.255.0",
      "255.255.255.240",
      "255.255.255.128",
      "255.255.255.192",
      "255.255.255.224"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro 40 zařízení nestačí 5 hostitelských bitů (2^5 − 2 = 30), potřebujeme 6 bitů (2^6 − 2 = 62 použitelných adres), což odpovídá prefixu /26 a masce 255.255.255.192.",
    "explanation_en": "Accommodating 40 hosts requires 6 host bits (2^6 - 2 = 62 usable addresses), which corresponds to a /26 prefix or subnet mask 255.255.255.192."
  },
  {
    "id": "final-134",
    "source": "final",
    "itexamNumber": 134,
    "chapter": 9,
    "topic": "Topic 9.1.2",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. If host A sends an IP packet to host B, what will the destination address be in the frame when it leaves host A?",
    "image": "images/final/image34.png",
    "options": [
      "DD:DD:DD:DD:DD:DD",
      "172.168.10.99",
      "CC:CC:CC:CC:CC:CC",
      "172.168.10.65",
      "BB:BB:BB:BB:BB:BB",
      "AA:AA:AA:AA:AA:AA"
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Host B je ve vzdálené síti, proto musí Host A odeslat rámec na svou výchozí bránu (router R2). Cílovou adresou v hlavičce rámce 2. vrstvy při opuštění stanice Host A je tedy MAC adresa rozhraní routeru R2: BB:BB:BB:BB:BB:BB.",
    "explanation_en": "Because host B is on a remote network, host A addresses the Layer 2 frame to its default gateway interface on R2, using destination MAC address BB:BB:BB:BB:BB:BB."
  },
  {
    "id": "final-135",
    "source": "final",
    "itexamNumber": 135,
    "chapter": 1,
    "topic": "Topic 1.7.6",
    "categories": [],
    "type": "single",
    "question": "What is a benefit of using cloud computing in networking?",
    "options": [
      "Technology is integrated into every-day appliances allowing them to interconnect with other devices, making them more ‘smart’ or automated.",
      "Network capabilities are extended without requiring investment in new infrastructure, personnel, or software.",
      "End users have the freedom to use personal tools to access information and communicate across a business network.",
      "Home networking uses existing electrical wiring to connect devices to the network wherever there is an electrical outlet, saving the cost of installing data cables."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Cloud computing umožňuje organizacím rozšiřovat výpočetní a síťové kapacity na vyžádání bez nutnosti pořizovat vlastní fyzickou infrastrukturu, školit nový personál nebo nakupovat softwarové licence.",
    "explanation_en": "Cloud computing extends IT and network capabilities on demand without requiring capital investment in new hardware infrastructure, personnel, or software licenses."
  },
  {
    "id": "final-136",
    "source": "final",
    "itexamNumber": 136,
    "chapter": 9,
    "topic": "Topic 9.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements are correct about MAC and IP addresses during data transmission if NAT is not involved? (Choose two.)",
    "options": [
      "Destination IP addresses in a packet header remain constant along the entire path to a target host.",
      "Destination MAC addresses will never change in a frame that goes across seven routers.",
      "Every time a frame is encapsulated with a new destination MAC address, a new destination IP address is needed.",
      "Destination and source MAC addresses have local significance and change every time a frame goes from one LAN to another.",
      "A packet that has crossed four routers has changed the destination IP address four times."
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Bez překladu NAT zůstávají zdrojová a cílová IP adresa (3. vrstva) neměnné po celé trase od zdroje ke konečnému cíli, zatímco MAC adresy (2. vrstva) mají pouze lokální platnost a na každém routeru se přepisují.",
    "explanation_en": "Without NAT, Layer 3 source and destination IP addresses remain constant end-to-end, whereas Layer 2 MAC addresses have local significance and change at every router hop."
  },
  {
    "id": "final-137",
    "source": "final",
    "itexamNumber": 137,
    "chapter": 6,
    "topic": "Topic 6.1.1",
    "categories": [],
    "type": "single",
    "question": "What is one main characteristic of the data link layer?",
    "options": [
      "It generates the electrical or optical signals that represent the 1 and 0 on the media.",
      "It converts a stream of data bits into a predefined code.",
      "It shields the upper layer protocol from being aware of the physical medium to be used in the communication.",
      "It accepts Layer 3 packets and decides the path by which to forward the packet to a remote network."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Linková vrstva (2. vrstva) odděluje protokoly vyšších vrstev (např. IP) od konkrétního fyzického média, takže síťové protokoly nemusí řešit, zda data putují po metalice, optice nebo Wi-Fi.",
    "explanation_en": "The data link layer shields upper-layer protocols from the underlying physical medium used to transmit the data."
  },
  {
    "id": "final-138",
    "source": "final",
    "itexamNumber": 138,
    "chapter": 6,
    "topic": "Topic 6.2.7",
    "categories": [],
    "type": "multiple",
    "question": "What are three characteristics of the CSMA/CD process? (Choose three.)",
    "options": [
      "The device with the electronic token is the only one that can transmit after a collision.",
      "A device listens and waits until the media is not busy before transmitting.",
      "After detecting a collision, hosts can attempt to resume transmission after a random time delay has expired.",
      "All of the devices on a segment see data that passes on the network medium.",
      "A jam signal indicates that the collision has cleared and the media is not busy.",
      "Devices can be configured with a higher transmission priority."
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explanation_cs": "V metodě CSMA/CD všechna zařízení na sdíleném segmentu slyší přenášená data, před vysíláním naslouchají, zda je médium volné, a po detekci kolize vyčkají náhodný časový interval (backoff) před opakováním přenosu.",
    "explanation_en": "In CSMA/CD, all devices on a shared segment see traffic on the medium, listen until the medium is idle before transmitting, and wait a random backoff timer after a collision before retransmitting."
  },
  {
    "id": "final-139",
    "source": "final",
    "itexamNumber": 139,
    "chapter": 2,
    "topic": "Topic 2.5.1",
    "categories": [],
    "type": "single",
    "question": "Which information does the show startup-config command display?",
    "options": [
      "the IOS image copied into RAM",
      "the bootstrap program in the ROM",
      "the contents of the current running configuration file in the RAM",
      "the contents of the saved configuration file in the NVRAM"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Příkaz show startup-config zobrazí uložený konfigurační soubor v energeticky nezávislé paměti NVRAM, který se načte při příštím spuštění zařízení.",
    "explanation_en": "The show startup-config command displays the saved configuration file stored in NVRAM."
  },
  {
    "id": "final-140",
    "source": "final",
    "itexamNumber": 140,
    "chapter": 8,
    "topic": "Topic 8.4.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two commands can be used on a Windows host to display the routing table? (Choose two.)",
    "options": [
      "netstat -s",
      "route print",
      "show ip route",
      "netstat -r",
      "tracert"
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Na počítači se systémem Windows zobrazí lokální směrovací tabulku příkazy route print a netstat -r. Příkaz show ip route patří do Cisco IOS.",
    "explanation_en": "On a Windows host, both route print and netstat -r display the local IP routing table."
  },
  {
    "id": "final-141",
    "source": "final",
    "itexamNumber": 141,
    "chapter": 8,
    "topic": "Topic 8.1.1",
    "categories": [],
    "type": "multiple",
    "question": "What are two functions that are provided by the network layer? (Choose two.)",
    "options": [
      "directing data packets to destination hosts on other networks",
      "placing data on the network medium",
      "carrying data between processes that are running on source and destination hosts",
      "providing dedicated end-to-end connections",
      "providing end devices with a unique network identifier"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Síťová vrstva (3. vrstva) poskytuje koncovým zařízením unikátní logický identifikátor (IP adresu) a zajišťuje směrování paketů k cílovým hostitelům v jiných sítích.",
    "explanation_en": "The network layer provides end devices with a unique logical network identifier (IP address) and routes packets to destination hosts on other networks."
  },
  {
    "id": "final-142",
    "source": "final",
    "itexamNumber": 142,
    "chapter": 8,
    "topic": "Topic 8.5.6",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements describe features of an IPv4 routing table on a router? (Choose two.)",
    "options": [
      "Directly connected interfaces will have two route source codes in the routing table: C and S.",
      "If there are two or more possible routes to the same destination, the route associated with the higher metric value is included in the routing table.",
      "The netstat -r command can be used to display the routing table of a router.",
      "The routing table lists the MAC addresses of each active interface.",
      "It stores information about routes derived from the active router interfaces.",
      "If a default static route is configured in the router, an entry will be included in the routing table with source code S."
    ],
    "correct": [
      4,
      5
    ],
    "explanation_cs": "Směrovací tabulka routeru uchovává informace o přímo připojených sítích z aktivních rozhraní (kód C a L) a při konfiguraci výchozí statické cesty obsahuje záznam označený kódem S (resp. S*).",
    "explanation_en": "A router's IPv4 routing table stores routes derived from active directly connected interfaces and displays static/default static routes with source code S."
  },
  {
    "id": "final-143",
    "source": "final",
    "itexamNumber": 143,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "single",
    "question": "What characteristic describes a VPN?",
    "options": [
      "software on a router that filters traffic based on IP addresses or applications",
      "software that identifies fast-spreading threats",
      "a tunneling protocol that provides remote users with secure access into the network of an organization",
      "a network device that filters access and traffic coming into a network"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Virtuální privátní síť (VPN) využívá šifrované tunelovací protokoly k bezpečnému připojení vzdálených uživatelů nebo poboček do interní sítě organizace přes veřejný internet.",
    "explanation_en": "A Virtual Private Network (VPN) uses encrypted tunneling protocols to give remote users secure access into an organization's private network."
  },
  {
    "id": "final-144",
    "source": "final",
    "itexamNumber": 144,
    "chapter": 10,
    "topic": "Topic 10.3.2",
    "categories": [],
    "type": "single",
    "question": "Why would a Layer 2 switch need an IP address?",
    "options": [
      "to enable the switch to send broadcast frames to attached PCs",
      "to enable the switch to function as a default gateway",
      "to enable the switch to be managed remotely",
      "to enable the switch to receive frames from attached PCs"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Přepínač 2. vrstvy přeposílá rámce na základě MAC adres, ale pro vzdálenou správu po síti (přes SSH, Telnet nebo webové rozhraní) potřebuje nakonfigurovanou IP adresu na virtuálním rozhraní SVI (např. VLAN 1).",
    "explanation_en": "A Layer 2 switch does not need an IP address to forward frames, but requires one on an SVI so administrators can manage it remotely over the network."
  },
  {
    "id": "final-145",
    "source": "final",
    "itexamNumber": 145,
    "chapter": 3,
    "topic": "Topic 3.1.5",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each description to its corresponding term.",
    "pairs": [
      {
        "left": "message encapsulation",
        "right": "the process of placing one message format inside another message format"
      },
      {
        "left": "message sizing",
        "right": "the process of breaking up a long message into individual pieces before being sent over the network"
      },
      {
        "left": "message encoding",
        "right": "the process of converting information from one format into another acceptable for transmission"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Zapouzdření (message encapsulation) vkládá jeden formát zprávy do druhého, dělení zpráv (message sizing) rozděluje dlouhou zprávu na menší části a kódování (message encoding) převádí informace do podoby vhodné pro přenos médiem.",
    "explanation_en": "Message encapsulation places one message format inside another, message sizing breaks long messages into smaller pieces, and message encoding converts information into a format acceptable for transmission."
  },
  {
    "id": "final-146",
    "source": "final",
    "itexamNumber": 146,
    "chapter": 9,
    "topic": "Topic 9.1.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A user sends an HTTP request to a web server on a remote network. During encapsulation for this request, what information is added to the address field of a frame to indicate the destination?",
    "options": [
      "the network domain of the destination host",
      "the IP address of the default gateway",
      "the MAC address of the destination host",
      "the MAC address of the default gateway"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pokud cílový webový server leží ve vzdálené síti, vloží odesílající stanice do cílového adresního pole rámce 2. vrstvy MAC adresu své výchozí brány (routeru).",
    "explanation_en": "When sending a request to a server on a remote network, the host places the MAC address of its default gateway in the Layer 2 destination address field of the frame."
  },
  {
    "id": "final-147",
    "source": "final",
    "itexamNumber": 147,
    "chapter": 3,
    "topic": "Topic 3.4.1",
    "categories": [],
    "type": "single",
    "question": "What is an advantage to using a protocol that is defined by an open standard?",
    "options": [
      "A company can monopolize the market.",
      "The protocol can only be run on equipment from a specific vendor.",
      "An open standard protocol is not controlled or regulated by standards organizations.",
      "It encourages competition and promotes choices."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Otevřené standardy jsou veřejně dostupné a nezávislé na jediném výrobci, což podporuje konkurenci na trhu, interoperabilitu zařízení různých značek a širší výběr pro zákazníky.",
    "explanation_en": "Open-standard protocols are vendor-neutral and freely implementable, encouraging market competition, interoperability, and customer choice."
  },
  {
    "id": "final-148",
    "source": "final",
    "itexamNumber": 148,
    "chapter": 14,
    "topic": "Topic 14.4.2",
    "categories": [],
    "type": "multiple",
    "question": "Data is being sent from a source PC to a destination server. Which three statements correctly describe the function of TCP or UDP in this situation? (Choose three.)",
    "options": [
      "The source port field identifies the running application or service that will handle data returning to the PC.",
      "The TCP process running on the PC randomly selects the destination port when establishing a session with the server.",
      "UDP segments are encapsulated within IP packets for transport across the network.",
      "The UDP destination port number identifies the application or service on the server which will handle the data.",
      "TCP is the preferred protocol when a function requires lower network overhead.",
      "The TCP source port number identifies the sending host on the network."
    ],
    "correct": [
      0,
      2,
      3
    ],
    "explanation_cs": "Zdrojový port identifikuje klientskou aplikaci pro návrat dat, cílový port určuje cílovou službu na serveru a segmenty/datagramy 4. vrstvy se zapouzdřují do IP paketů 3. vrstvy.",
    "explanation_en": "The source port identifies the client application for returning data, the destination port identifies the target service on the server, and Layer 4 segments are encapsulated inside IP packets."
  },
  {
    "id": "final-149",
    "source": "final",
    "itexamNumber": 149,
    "chapter": 14,
    "topic": "Topic 14.6",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each description with the corresponding TCP mechanism. (Not all options are used.)",
    "pairs": [
      {
        "left": "number of bytes a destination device can accept and process at one time",
        "right": "window size"
      },
      {
        "left": "used to identify missing segments of data",
        "right": "sequence numbers"
      },
      {
        "left": "method of managing segments of data loss",
        "right": "retransmission"
      },
      {
        "left": "received by a sender before transmitting more segments in a session",
        "right": "acknowledgment"
      }
    ],
    "extraChoices": [
      "FCS"
    ],
    "explanation_cs": "Window size určuje množství bajtů, které může příjemce najednou zpracovat; sequence numbers slouží k řazení a odhalení chybějících segmentů; retransmission zajišťuje opakované odeslání ztracených dat a acknowledgment potvrzuje přijetí segmentů.",
    "explanation_en": "Window size defines how many bytes a receiver can accept at once, sequence numbers identify missing segments, retransmission recovers lost data, and acknowledgment confirms receipt before more segments are sent."
  },
  {
    "id": "final-150",
    "source": "final",
    "itexamNumber": 150,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A company uses the address block of 128.107.0.0/16 for its network. What subnet mask would provide the maximum number of equal size subnets while providing enough host addresses for each subnet in the exhibit?",
    "image": "images/final/image37.png",
    "options": [
      "255.255.255.192",
      "255.255.255.0",
      "255.255.255.128",
      "255.255.255.240",
      "255.255.255.224"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Největší podsíť ve schématu má 100 hostů, proto potřebujeme alespoň 7 hostitelských bitů (2^7 − 2 = 126 adres). Tomu odpovídá prefix /25 a maska 255.255.255.128, která zároveň poskytne nejvíce stejně velkých podsítí.",
    "explanation_en": "The largest subnet requires 100 hosts, which needs 7 host bits (126 usable hosts) and a /25 subnet mask of 255.255.255.128 to maximize the number of equal-sized subnets."
  },
  {
    "id": "final-151",
    "source": "final",
    "itexamNumber": 151,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator wants to have the same subnet mask for three subnetworks at a small site. The site has the following networks and numbers of devices:\n• Subnetwork A: IP phones – 10 addresses\n• Subnetwork B: PCs – 8 addresses\n• Subnetwork C: Printers – 2 addresses\n\nWhat single subnet mask would be appropriate to use for the three subnetworks?",
    "options": [
      "255.255.255.0",
      "255.255.255.240",
      "255.255.255.248",
      "255.255.255.252"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Největší podsíť (Subnetwork A) potřebuje 10 adres, což vyžaduje 4 hostitelské bity (2^4 − 2 = 14 použitelných adres). Jednotná maska pro všechny tři podsítě je tedy /28 neboli 255.255.255.240.",
    "explanation_en": "Sizing for the largest subnet (10 IP phones) requires 4 host bits (14 usable hosts), making 255.255.255.240 (/28) the appropriate single mask for all three subnets."
  },
  {
    "id": "final-152",
    "source": "final",
    "itexamNumber": 152,
    "chapter": 1,
    "topic": "Topic 1.3.2",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each item to the type of topology diagram on which it is typically identified. (Not all options are used.)",
    "pairs": [
      {
        "left": "location of a desktop PC in a classroom",
        "right": "physical topology diagram"
      },
      {
        "left": "path of cables that connect rooms to wiring closets",
        "right": "physical topology diagram"
      },
      {
        "left": "IP address of a server",
        "right": "logical topology diagram"
      }
    ],
    "extraLeft": [ "USB port on a desktop PC in a classroom" ],
    "extraChoices": [],
    "explanation_cs": "Fyzická topologie (physical topology diagram) zobrazuje reálné umístění zařízení, rozvaděčů a vedení kabelů, zatímco logická topologie (logical topology diagram) zachycuje IP adresaci, podsítě a logické seskupení portů.",
    "explanation_en": "Physical topology diagrams show physical device locations and cable paths, whereas logical topology diagrams depict IP addressing schemes and logical network groupings."
  },
  {
    "id": "final-153",
    "source": "final",
    "itexamNumber": 153,
    "chapter": 10,
    "topic": "Topic 10.2.3",
    "categories": [],
    "type": "multiple",
    "question": "What two pieces of information are displayed in the output of the show ip interface brief command? (Choose two.)",
    "options": [
      "IP addresses",
      "interface descriptions",
      "MAC addresses",
      "next-hop addresses",
      "Layer 1 statuses",
      "speed and duplex settings"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Příkaz show ip interface brief vypisuje přehled rozhraní, jejich přiřazené IP adresy a provozní stav na 1. vrstvě (Status) i 2. vrstvě (Protocol).",
    "explanation_en": "The show ip interface brief command displays each interface's assigned IP address along with its Layer 1 (Status) and Layer 2 (Protocol) operational states."
  },
  {
    "id": "final-154",
    "source": "final",
    "itexamNumber": 154,
    "chapter": 17,
    "topic": "Topic 17.4.3",
    "categories": [],
    "type": "single",
    "question": "A user is complaining that an external web page is taking longer than normal to load. The web page does eventually load on the user machine. Which tool should the technician use with administrator privileges in order to locate where the issue is in the network?",
    "options": [
      "ping",
      "nslookup",
      "tracert",
      "ipconfig /displaydns"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Nástroj tracert (traceroute) zobrazí jednotlivé směrovače (hopy) na trase k cílovému serveru a změří dobu odezvy (RTT) každého úseku, čímž odhalí, kde dochází ke zpomalení.",
    "explanation_en": "The tracert utility maps each router hop along the path to the destination and measures round-trip delays at each hop to pinpoint where latency occurs."
  },
  {
    "id": "final-155",
    "source": "final",
    "itexamNumber": 155,
    "chapter": 8,
    "topic": "Topic 8.2.2",
    "categories": [],
    "type": "single",
    "question": "Which value, that is contained in an IPv4 header field, is decremented by each router that receives a packet?",
    "options": [
      "Header Length",
      "Differentiated Services",
      "Time-to-Live",
      "Fragment Offset"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Každý router při směrování IPv4 paketu sníží hodnotu v poli Time-to-Live (TTL) o 1; pokud hodnota klesne na 0, router paket zahodí a odešle zprávu ICMP Time Exceeded.",
    "explanation_en": "Each router decrements the IPv4 Time-to-Live (TTL) field by 1; if it reaches 0, the router discards the packet and sends an ICMP Time Exceeded message."
  },
  {
    "id": "final-156",
    "source": "final",
    "itexamNumber": 156,
    "chapter": 4,
    "topic": "Topic 4.5.6",
    "categories": [],
    "type": "multiple",
    "question": "A network technician is researching the use of fiber optic cabling in a new technology center. Which two issues should be considered before implementing fiber optic media? (Choose two.)",
    "options": [
      "Fiber optic cabling requires different termination and splicing expertise from what copper cabling requires.",
      "Fiber optic cabling requires specific grounding to be immune to EMI.",
      "Fiber optic cabling is susceptible to loss of signal due to RFI.",
      "Fiber optic cable is able to withstand rough handling.",
      "Fiber optic provides higher data capacity but is more expensive than copper cabling."
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Optická kabeláž nabízí výrazně vyšší přenosovou kapacitu a dosah než metalika, ale je dražší a vyžaduje speciální vybavení a odborné znalosti pro zakončování (konektorování) a svařování vláken.",
    "explanation_en": "Fiber-optic cabling delivers higher data capacity than copper cabling, but it is more expensive and requires specialized termination and splicing expertise."
  },
  {
    "id": "final-157",
    "source": "final",
    "itexamNumber": 157,
    "chapter": 11,
    "topic": "Topic 11.3.4",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each description with an appropriate IP address. (Not all options are used.)",
    "pairs": [
      {
        "left": "an experimental address",
        "right": "240.2.6.255"
      },
      {
        "left": "a link-local address",
        "right": "169.254.1.5"
      },
      {
        "left": "a public address",
        "right": "198.133.219.2"
      },
      {
        "left": "a loopback address",
        "right": "127.0.0.1"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "240.2.6.255 patří do experimentálního rozsahu 240.0.0.0–255.255.255.254, 169.254.1.5 je adresa link-local (APIPA 169.254.0.0/16), 198.133.219.2 je veřejná směrovatelná IPv4 adresa a 127.0.0.1 je adresa zpětné smyčky (loopback 127.0.0.0/8).",
    "explanation_en": "240.2.6.255 is an experimental address (240.0.0.0–255.255.255.254), 169.254.1.5 is a link-local APIPA address (169.254.0.0/16), 198.133.219.2 is a public IPv4 address, and 127.0.0.1 is a loopback address (127.0.0.0/8)."
  },
  {
    "id": "final-158",
    "source": "final",
    "itexamNumber": 158,
    "chapter": 13,
    "topic": "Topic 13.1.4",
    "categories": [],
    "type": "single",
    "question": "A user is executing a tracert to a remote device. At what point would a router, which is in the path to the destination device, stop forwarding the packet?",
    "options": [
      "when the router receives an ICMP Time Exceeded message",
      "when the RTT value reaches zero",
      "when the host responds with an ICMP Echo Reply message",
      "when the value in the TTL field reaches zero",
      "when the values of both the Echo Request and Echo Reply messages reach zero"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Příkaz tracert postupně zvyšuje hodnotu TTL od 1; jakmile router sníží TTL paketu na nulu, přestane paket dále přeposílat a pošle zpět zdrojové stanici zprávu ICMP Time Exceeded.",
    "explanation_en": "When a router decrements the TTL field of a traceroute packet to zero, it stops forwarding the packet and returns an ICMP Time Exceeded message to the source."
  },
  {
    "id": "final-159",
    "source": "final",
    "itexamNumber": 159,
    "chapter": 16,
    "topic": "Topic 16.2.1",
    "categories": [],
    "type": "single",
    "question": "Users report that the network access is slow. After questioning the employees, the network administrator learned that one employee downloaded a third-party scanning program for the printer. What type of malware might be introduced that causes slow performance of the network?",
    "options": [
      "virus",
      "worm",
      "phishing",
      "spam"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Síťový červ (worm) se dokáže samostatně množit a šířit po síti bez dalšího zásahu uživatele, čímž zahlcuje šířku pásma a výrazně zpomaluje celou síť.",
    "explanation_en": "A worm self-replicates and propagates independently across the network, consuming bandwidth and causing severe network slowdowns."
  },
  {
    "id": "final-160",
    "source": "final",
    "itexamNumber": 160,
    "chapter": 2,
    "topic": "Topic 2.6.2",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of a switch virtual interface (SVI)?",
    "options": [
      "An SVI is created in software and requires a configured IP address and a subnet mask in order to provide remote access to the switch.",
      "Although it is a virtual interface, it needs to have physical hardware on the device associated with it.",
      "SVIs do not require the no shutdown command to become enabled.",
      "SVIs come preconfigured on Cisco switches."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Virtuální rozhraní přepínače SVI (např. interface VLAN 1) je čistě softwarové rozhraní bez vazby na konkrétní fyzický port, které po přiřazení IP adresy a masky umožňuje vzdálenou správu přepínače.",
    "explanation_en": "A Switch Virtual Interface (SVI) is created in software and requires an IP address and subnet mask so the switch can be remotely managed over the network."
  },
  {
    "id": "final-161",
    "source": "final",
    "itexamNumber": 161,
    "chapter": 11,
    "topic": "Topic 11.3.4",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each description with an appropriate IP address. (Not all options are used.)",
    "pairs": [
      {
        "left": "a private address",
        "right": "172.19.20.5"
      },
      {
        "left": "a loopback address",
        "right": "127.0.0.1"
      },
      {
        "left": "an experimental address",
        "right": "240.2.6.255"
      },
      {
        "left": "a TEST-NET address",
        "right": "192.0.2.123"
      },
      {
        "left": "a link-local address",
        "right": "169.254.1.5"
      }
    ],
    "extraLeft": [],
    "extraChoices": [
      "64.102.90.23"
    ],
    "explanation_cs": "172.19.20.5 je privátní adresa (rozsah 172.16.0.0/12), 127.0.0.1 je adresa zpětné smyčky (loopback 127.0.0.0/8), 240.2.6.255 patří do experimentálního rozsahu (240.0.0.0–255.255.255.254), 192.0.2.123 je adresa TEST-NET (192.0.2.0/24) a 169.254.1.5 je adresa link-local (APIPA 169.254.0.0/16). Veřejná adresa 64.102.90.23 zůstává nepoužita.",
    "explanation_en": "172.19.20.5 is a private address (172.16.0.0/12), 127.0.0.1 is a loopback address (127.0.0.0/8), 240.2.6.255 is an experimental address (240.0.0.0–255.255.255.254), 192.0.2.123 is a TEST-NET address (192.0.2.0/24), and 169.254.1.5 is a link-local address (169.254.0.0/16). The public address 64.102.90.23 is not used."
  },
  {
    "id": "final-162",
    "source": "final",
    "itexamNumber": 162,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the LLC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "responsible for internal structure of Ethernet frame",
      "applies source and destination MAC addresses to Ethernet frame",
      "handles communication between upper layer networking software and Ethernet NIC hardware",
      "adds Ethernet control information to network protocol data",
      "implements trailer with frame check sequence for error detection"
    ],
    "correct": [
      2,
      3
    ],
    "explanation_cs": "Podvrstva LLC (Logical Link Control) zajišťuje komunikaci mezi síťovým softwarem vyšších vrstev a hardwarem síťové karty (NIC) a přidává k datům síťového protokolu řídicí informace (identifikaci protokolu 3. vrstvy). Strukturu rámce, MAC adresy i kontrolní součet FCS řeší podvrstva MAC.",
    "explanation_en": "The Logical Link Control (LLC) sublayer handles communication between upper-layer networking software and Ethernet NIC hardware and adds Ethernet control information to network protocol data, whereas framing structure, MAC addressing, and FCS error checking belong to the MAC sublayer."
  },
  {
    "id": "final-163",
    "source": "final",
    "itexamNumber": 163,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the LLC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "integrates Layer 2 flows between 10 Gigabit Ethernet over fiber and 1 Gigabit Ethernet over copper",
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame",
      "implements CSMA/CD over legacy shared half-duplex media",
      "adds Ethernet control information to network protocol data",
      "applies source and destination MAC addresses to Ethernet frame"
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Podvrstva LLC přidává k datům ze síťové vrstvy řídicí informace a vkládá do rámce identifikátor zapouzdřeného protokolu 3. vrstvy (např. IPv4 nebo IPv6). MAC adresování a řízení přístupu k médiu (CSMA/CD) spadají pod podvrstvu MAC.",
    "explanation_en": "The LLC sublayer places information in the frame identifying which network layer protocol is encapsulated and adds control information to network protocol data, while MAC addressing and CSMA/CD are handled by the MAC sublayer."
  },
  {
    "id": "final-164",
    "source": "final",
    "itexamNumber": 164,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the LLC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "enables IPv4 and IPv6 to utilize the same physical medium",
      "adds Ethernet control information to network protocol data",
      "applies source and destination MAC addresses to Ethernet frame",
      "responsible for the internal structure of Ethernet frame",
      "implements trailer with frame check sequence for error detection"
    ],
    "correct": [
      0,
      1
    ],
    "explanation_cs": "Podvrstva LLC doplňuje k datům síťové vrstvy řídicí informace (identifikaci protokolu 3. vrstvy), čímž umožňuje protokolům IPv4 a IPv6 sdílet stejné fyzické médium. Struktura rámce, MAC adresy i FCS patří do podvrstvy MAC.",
    "explanation_en": "By adding control and protocol-identification information to network protocol data, the LLC sublayer enables multiple Layer 3 protocols such as IPv4 and IPv6 to share the same physical medium."
  },
  {
    "id": "final-165",
    "source": "final",
    "itexamNumber": 165,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the LLC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "enables IPv4 and IPv6 to utilize the same physical medium",
      "applies source and destination MAC addresses to Ethernet frame",
      "integrates Layer 2 flows between 10 Gigabit Ethernet over fiber and 1 Gigabit Ethernet over copper",
      "handles communication between upper layer networking software and Ethernet NIC hardware",
      "responsible for internal structure of Ethernet frame"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Podvrstva LLC zprostředkovává komunikaci mezi síťovým softwarem vyšších vrstev a hardwarem síťové karty (NIC) a díky identifikaci protokolu 3. vrstvy umožňuje IPv4 a IPv6 využívat stejné fyzické médium.",
    "explanation_en": "The LLC sublayer handles communication between upper-layer networking software and NIC hardware and enables IPv4 and IPv6 to utilize the same physical medium."
  },
  {
    "id": "final-166",
    "source": "final",
    "itexamNumber": 166,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the MAC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame",
      "adds Ethernet control information to network protocol data",
      "responsible for internal structure of Ethernet frame",
      "enables IPv4 and IPv6 to utilize the same physical medium",
      "implements trailer with frame check sequence for error detection"
    ],
    "correct": [
      2,
      4
    ],
    "explanation_cs": "Podvrstva MAC (Media Access Control) zodpovídá za vnitřní strukturu ethernetového rámce a za detekci chyb pomocí závěru (traileru) obsahujícího kontrolní součet FCS. Zbývající tři možnosti jsou funkce horní podvrstvy LLC.",
    "explanation_en": "The MAC sublayer defines the internal structure of the Ethernet frame and implements the trailer containing the Frame Check Sequence (FCS) for error detection, whereas the other options describe LLC sublayer functions."
  },
  {
    "id": "final-167",
    "source": "final",
    "itexamNumber": 167,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the MAC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "integrates Layer 2 flows between 10 Gigabit Ethernet over fiber and 1 Gigabit Ethernet over copper",
      "enables IPv4 and IPv6 to utilize the same physical medium",
      "handles communication between upper layer networking software and Ethernet NIC hardware",
      "adds Ethernet control information to network protocol data",
      "implements CSMA/CD over legacy shared half-duplex media"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Podvrstva MAC řídí přístup k přenosovému médiu (včetně metody CSMA/CD na starších sdílených poloduplexních sítích) a propojuje komunikaci na 2. vrstvě napříč různými fyzickými médii (např. optikou a metalikou). Ostatní tři možnosti patří podvrstvě LLC.",
    "explanation_en": "The MAC sublayer manages media access control (including CSMA/CD on legacy shared half-duplex media) and integrates Layer 2 flows across different physical media such as fiber and copper, whereas the remaining three choices belong to the LLC sublayer."
  },
  {
    "id": "final-168",
    "source": "final",
    "itexamNumber": 168,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the MAC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "applies delimiting of Ethernet frame fields to synchronize communication between nodes",
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame",
      "adds Ethernet control information to network protocol data",
      "implements trailer with frame check sequence for error detection",
      "handles communication between upper layer networking software and Ethernet NIC hardware"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Podvrstva MAC zajišťuje vymezení polí ethernetového rámce (frame delimiting) pro synchronizaci uzlů a připojuje závěr s kontrolním součtem FCS pro detekci přenosových chyb. Ostatní možnosti jsou funkce podvrstvy LLC.",
    "explanation_en": "The MAC sublayer performs frame field delimiting to synchronize communication between nodes and appends a trailer with the Frame Check Sequence (FCS) for error detection."
  },
  {
    "id": "final-169",
    "source": "final",
    "itexamNumber": 169,
    "chapter": 6,
    "topic": "Topic 6.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two functions are performed at the MAC sublayer of the OSI Data Link Layer to facilitate Ethernet communication? (Choose two.)",
    "options": [
      "applies delimiting of Ethernet frame fields to synchronize communication between nodes",
      "applies source and destination MAC addresses to Ethernet frame",
      "places information in the Ethernet frame that identifies which network layer protocol is being encapsulated by the frame",
      "handles communication between upper layer networking software and Ethernet NIC hardware",
      "adds Ethernet control information to network protocol data"
    ],
    "correct": [
      0,
      1
    ],
    "explanation_cs": "Podvrstva MAC zajišťuje vymezení polí ethernetového rámce (frame delimiting) a vkládá do rámce zdrojovou a cílovou fyzickou MAC adresu. Zbývající tři možnosti popisují horní podvrstvu LLC.",
    "explanation_en": "The MAC sublayer delimits Ethernet frame fields to synchronize node communication and applies source and destination MAC addresses to the frame, while the remaining three options are LLC sublayer functions."
  },
  {
    "id": "final-170",
    "source": "final",
    "itexamNumber": 170,
    "chapter": 8,
    "topic": "Topic 8.5.6",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements describe features of an IPv4 routing table on a router? (Choose two.)",
    "options": [
      "The netstat -r command can be used to display the routing table of a router.",
      "The routing table stores information about routes derived from the active router interfaces.",
      "The routing table lists the MAC addresses of each active interface.",
      "Directly connected interfaces will have two route source codes in the routing table: C and S.",
      "If a default static route is configured in the router, an entry will be included in the routing table with source code S."
    ],
    "correct": [
      1,
      4
    ],
    "explanation_cs": "Směrovací tabulka routeru uchovává informace o přímo připojených sítích z aktivních rozhraní (kódy C a L) a při konfiguraci výchozí statické cesty obsahuje záznam označený kódem S (resp. S*). Příkaz netstat -r se používá na koncových stanicích (Windows/Linux), nikoli na routeru Cisco.",
    "explanation_en": "A router's IPv4 routing table stores routes derived from active directly connected interfaces and includes an entry with source code S when a default static route is configured."
  }
);
