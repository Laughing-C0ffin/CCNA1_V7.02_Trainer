// =========================================================================
// DATOVÝ SOUBOR – CCNA 1: ITN 7.02 (Practice Final Exam: Otázky 2–55)
// =========================================================================
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.EXHIBITS = window.EXHIBITS || {};

Object.assign(window.EXHIBITS, {
  "exhibit_practice_15_cli": "<div class=\"p-4 font-mono text-xs sm:text-sm text-left text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed\">Floor(config)# interface gi0/1<br>Floor(config-if)# description Connects to the Registrar LAN<br>Floor(config-if)# ip address 192.168.235.234 255.255.255.0<br>Floor(config-if)# no shutdown<br>Floor(config-if)# interface gi0/0<br>Floor(config-if)# description Connects to the Manager LAN<br>Floor(config-if)# ip address 192.168.234.114 255.255.255.0<br>Floor(config-if)# no shutdown<br>Floor(config-if)# interface s0/0/0<br>Floor(config-if)# description Connects to the ISP<br>Floor(config-if)# ip address 10.234.235.254 255.255.255.0<br>Floor(config-if)# no shutdown<br>Floor(config-if)# interface s0/0/1<br>Floor(config-if)# description Connects to the Head Office WAN<br>Floor(config-if)# ip address 203.0.113.3 255.255.255.0<br>Floor(config-if)# no shutdown<br>Floor(config-if)# end</div>"
});

window.QUIZ_DATA.push(
  {
    "id": "practice-2",
    "source": "practice",
    "itexamNumber": 2,
    "chapter": 14,
    "topic": "Topic 14.6.5",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What does the value of the window size specify?",
    "image": "images/practice/image1.jpeg",
    "options": [
      "the amount of data that can be sent at one time",
      "the amount of data that can be sent before an acknowledgment is required",
      "the total number of bits received during this TCP session",
      "a random number that is used in establishing a connection with the 3-way handshake"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pole Window Size v TCP hlavičce udává počet bajtů, které může odesílatel odeslat předtím, než musí obdržet potvrzení (ACK) od příjemce.",
    "explanation_en": "The TCP window size specifies the number of bytes that a sender can transmit before expecting an acknowledgment from the receiver."
  },
  {
    "id": "practice-3",
    "source": "practice",
    "itexamNumber": 3,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "To which TCP port group does the port 414 belong?",
    "options": [
      "well-known",
      "private or dynamic",
      "public",
      "registered"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Dobře známé porty (well-known ports) pokrývají rozsah 0 až 1023, takže port 414 patří do této skupiny. Registrované porty jsou 1024–49151 a dynamické/privátní 49152–65535.",
    "explanation_en": "Well-known ports span from 0 through 1023, so port 414 belongs to the well-known port group."
  },
  {
    "id": "practice-5",
    "source": "practice",
    "itexamNumber": 5,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [],
    "type": "single",
    "question": "What is a user trying to determine when issuing a ping 10.1.1.1 command on a PC?",
    "options": [
      "if the TCP/IP stack is functioning on the PC without putting traffic on the wire",
      "if there is connectivity with the destination device",
      "the path that traffic will take to reach the destination",
      "what type of device is at the destination"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz ping na konkrétní cílovou IP adresu (zde 10.1.1.1) slouží k ověření síťové konektivity na 3. vrstvě mezi zdrojovým a cílovým zařízením.",
    "explanation_en": "Issuing ping to a destination IP address tests Layer 3 network connectivity between the source host and the destination device."
  },
  {
    "id": "practice-7",
    "source": "practice",
    "itexamNumber": 7,
    "chapter": 2,
    "topic": "Topic 2.1.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the descriptions to the terms. (Not all options are used.)",
    "pairs": [
      {
        "left": "the part of the operating system that interfaces with applications and the user",
        "right": "shell"
      },
      {
        "left": "users interact with the operating system by typing commands",
        "right": "CLI"
      },
      {
        "left": "enables the user to interact with the operating system by pointing and clicking",
        "right": "GUI"
      },
      {
        "left": "the part of the OS that interacts directly with the device hardware",
        "right": "kernel"
      }
    ],
    "extraChoices": [
      "Telnet"
    ],
    "explanation_cs": "Jádro (kernel) komunikuje přímo s hardwarem, shell tvoří rozhraní mezi uživatelem/aplikacemi a jádrem, CLI umožňuje ovládání zadáváním textových příkazů a GUI pomocí grafických prvků.",
    "explanation_en": "The kernel interacts directly with hardware, the shell interfaces with users and applications, CLI uses typed commands, and GUI uses graphical point-and-click interaction."
  },
  {
    "id": "practice-8",
    "source": "practice",
    "itexamNumber": 8,
    "chapter": 7,
    "topic": "Topic 7.1.4",
    "categories": [],
    "type": "single",
    "question": "What happens when a switch receives a frame and the calculated CRC value is different than the value that is in the FCS field?",
    "options": [
      "The switch notifies the source of the bad frame.",
      "The switch places the new CRC value in the FCS field and forwards the frame.",
      "The switch drops the frame.",
      "The switch floods the frame to all ports except the port through which the frame arrived to notify the hosts of the error."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pokud se vypočtený kontrolní součet CRC neshoduje s hodnotou v poli FCS, rámec je poškozený a přepínač jej tiše zahodí (drop).",
    "explanation_en": "When the calculated CRC does not match the FCS field in the trailer, the frame is corrupted and the switch drops it."
  },
  {
    "id": "practice-9",
    "source": "practice",
    "itexamNumber": 9,
    "chapter": 7,
    "topic": "Topic 7.4.2",
    "categories": [],
    "type": "single",
    "question": "Two network engineers are discussing the methods used to forward frames through a switch. What is an important concept related to the cut-through method of switching?",
    "options": [
      "The fragment-free switching offers the lowest level of latency.",
      "Fast-forward switching can be viewed as a compromise between store-and-forward switching and fragment-free switching.",
      "Fragment-free switching is the typical cut-through method of switching.",
      "Packets can be relayed with errors when fast-forward switching is used."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Metoda fast-forward (typický cut-through režim) začíná rámec přeposílat ihned po přečtení cílové MAC adresy bez kontroly FCS, takže může přeposlat i poškozené rámce.",
    "explanation_en": "Fast-forward switching starts forwarding a frame immediately after reading the destination MAC address without checking FCS, meaning corrupted frames can be relayed."
  },
  {
    "id": "practice-10",
    "source": "practice",
    "itexamNumber": 10,
    "chapter": 7,
    "topic": "Topic 7.1.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two issues can cause both runts and giants in Ethernet networks? (Choose two.)",
    "options": [
      "using the incorrect cable type",
      "half-duplex operations",
      "a malfunctioning NIC",
      "electrical interference on serial interfaces",
      "CRC errors"
    ],
    "correct": [
      1,
      2
    ],
    "explanation_cs": "Příliš krátké rámce (runts, pod 64 B) i nadrozměrné rámce (giants, nad 1518 B) vznikají nejčastěji při kolizích v poloduplexním režimu (half-duplex) nebo kvůli vadné síťové kartě (NIC).",
    "explanation_en": "Runt frames (under 64 bytes) and giant frames (over 1518 bytes) are typically caused by collisions in half-duplex operation or by a malfunctioning NIC."
  },
  {
    "id": "practice-12",
    "source": "practice",
    "itexamNumber": 12,
    "chapter": 17,
    "topic": "Topic 17.7.5",
    "categories": [],
    "type": "multiple",
    "question": "Which two commands could be used to check if DNS name resolution is working properly on a Windows PC? (Choose two.)",
    "options": [
      "nslookup cisco.com",
      "ping cisco.com",
      "ipconfig /flushdns",
      "net cisco.com",
      "nbtstat cisco.com"
    ],
    "correct": [
      0,
      1
    ],
    "explanation_cs": "Příkaz nslookup cisco.com přímo dotáže DNS server na překlad doménového jména a příkaz ping cisco.com musí nejprve přeložit jméno přes DNS, aby získal cílovou IP adresu.",
    "explanation_en": "Both nslookup cisco.com and ping cisco.com invoke DNS name resolution to translate the domain name into an IP address."
  },
  {
    "id": "practice-13",
    "source": "practice",
    "itexamNumber": 13,
    "chapter": 17,
    "topic": "Topic 17.1.4",
    "categories": [],
    "type": "single",
    "question": "A small advertising company has a web server that provides critical business service. The company connects to the Internet through a leased line service to an ISP. Which approach best provides cost effective redundancy for the Internet connection?",
    "options": [
      "Add a second NIC to the web server.",
      "Add a connection to the Internet via a DSL line to another ISP.",
      "Add another web server to prepare failover support.",
      "Add multiple connections between the switches and the edge router."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pro zálohování samotného připojení k internetu je cenově nejefektivnějším řešením pořízení záložní linky (např. DSL) k jinému poskytovateli internetu (ISP).",
    "explanation_en": "Adding a secondary DSL link through a different ISP provides cost-effective redundancy for the Internet connection itself."
  },
  {
    "id": "practice-14",
    "source": "practice",
    "itexamNumber": 14,
    "chapter": 12,
    "topic": "Topic 12.5.1",
    "categories": [],
    "type": "single",
    "question": "Only employees connected to IPv6 interfaces are having difficulty connecting to remote networks. The analyst wants to verify that IPv6 routing has been enabled. What is the best command to use to accomplish the task?",
    "options": [
      "copy running-config startup-config",
      "show interfaces",
      "show ip nat translations",
      "show running-config"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Příkaz show running-config zobrazí aktuální konfiguraci routeru, kde lze ověřit přítomnost globálního příkazu ipv6 unicast-routing.",
    "explanation_en": "The show running-config command displays the active router configuration so you can verify whether ipv6 unicast-routing is enabled."
  },
  {
    "id": "practice-15",
    "source": "practice",
    "itexamNumber": 15,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A network administrator is connecting a new host to the Registrar LAN. The host needs to communicate with remote networks. What IP address would be configured as the default gateway on the new host?",
    "exhibit": "exhibit_practice_15_cli",
    "options": [
      "192.168.235.234",
      "203.0.113.3",
      "192.168.235.1",
      "10.234.235.254",
      "192.168.234.114"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Rozhraní gi0/1 je popsáno jako 'Connects to the Registrar LAN' a má přiřazenu IP adresu 192.168.235.234 — tato adresa slouží jako výchozí brána pro všechny stanice v síti Registrar LAN.",
    "explanation_en": "Interface gi0/1 connects to the Registrar LAN and is configured with IP address 192.168.235.234, which serves as the default gateway for hosts on that LAN."
  },
  {
    "id": "practice-16",
    "source": "practice",
    "itexamNumber": 16,
    "chapter": 10,
    "topic": "Topic 10.1.1",
    "categories": [
      "matching",
      "procedural"
    ],
    "type": "matching",
    "question": "Match the command with the device mode at which the command is entered. (Not all options are used.)",
    "pairs": [
      {
        "left": "login",
        "right": "R1(config-line)#"
      },
      {
        "left": "ip address 192.168.4.4 255.255.255.0",
        "right": "R1(config-if)#"
      },
      {
        "left": "service password-encryption",
        "right": "R1(config)#"
      },
      {
        "left": "enable",
        "right": "R1>"
      },
      {
        "left": "copy running-config startup-config",
        "right": "R1#"
      }
    ],
    "extraChoices": [
      "R1(config-router)#"
    ],
    "explanation_cs": "enable se zadává v uživatelském režimu (R1>), copy running-config startup-config v privilegovaném režimu (R1#), service password-encryption v globální konfiguraci (R1(config)#), ip address v konfiguraci rozhraní (R1(config-if)#) a login v konfiguraci linky (R1(config-line)#).",
    "explanation_en": "enable is entered at R1>, copy running-config startup-config at R1#, service password-encryption at R1(config)#, ip address at R1(config-if)#, and login at R1(config-line)#."
  },
  {
    "id": "practice-17",
    "source": "practice",
    "itexamNumber": 17,
    "chapter": 10,
    "topic": "Topic 10.1.1",
    "categories": [],
    "type": "single",
    "question": "A router boots and enters setup mode. What is the reason for this?",
    "options": [
      "The IOS image is corrupt.",
      "Cisco IOS is missing from flash memory.",
      "The configuration file is missing from NVRAM.",
      "The POST process has detected hardware failure."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pokud router při startu nenalezne v paměti NVRAM uložený konfigurační soubor (startup-config), spustí průvodce počátečním nastavením (setup mode).",
    "explanation_en": "When a router boots and finds no startup configuration file in NVRAM, it enters initial setup mode."
  },
  {
    "id": "practice-19",
    "source": "practice",
    "itexamNumber": 19,
    "chapter": 1,
    "topic": "Topic 1.2.2",
    "categories": [],
    "type": "single",
    "question": "Two students are working on a network design project. One student is doing the drawing, while the other student is writing the proposal. The drawing is finished and the student wants to share the folder that contains the drawing so that the other student can access the file and copy it to a USB drive. Which networking model is being used?",
    "options": [
      "peer-to-peer",
      "client-based",
      "master-slave",
      "point-to-point"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Přímé sdílení složek a souborů mezi dvěma koncovými počítači bez použití vyhrazeného serveru odpovídá síťovému modelu peer-to-peer (P2P).",
    "explanation_en": "Sharing files directly between two end devices without a dedicated server is an example of the peer-to-peer (P2P) networking model."
  },
  {
    "id": "practice-20",
    "source": "practice",
    "itexamNumber": 20,
    "chapter": 15,
    "topic": "Topic 15.4.4",
    "categories": [],
    "type": "single",
    "question": "Which command is used to manually query a DNS server to resolve a specific host name?",
    "options": [
      "tracert",
      "ipconfig /displaydns",
      "nslookup",
      "net"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Nástroj nslookup umožňuje ručně dotazovat DNS servery a ověřovat překlad konkrétních doménových jmen na IP adresy.",
    "explanation_en": "The nslookup utility allows an administrator to manually query DNS servers to resolve a specific host name."
  },
  {
    "id": "practice-21",
    "source": "practice",
    "itexamNumber": 21,
    "chapter": 3,
    "topic": "Topic 3.6.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which PDU is processed when a host computer is de-encapsulating a message at the transport layer of the TCP/IP model?",
    "options": [
      "bits",
      "frame",
      "packet",
      "segment"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Datová jednotka (PDU) na transportní vrstvě modelu TCP/IP se nazývá segment (u UDP datagram).",
    "explanation_en": "The Protocol Data Unit (PDU) processed at the transport layer of the TCP/IP model is a segment."
  },
  {
    "id": "practice-22",
    "source": "practice",
    "itexamNumber": 22,
    "chapter": 3,
    "topic": "Topic 3.5.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two OSI model layers have the same functionality as two layers of the TCP/IP model? (Choose two.)",
    "options": [
      "data link",
      "network",
      "physical",
      "session",
      "transport"
    ],
    "correct": [
      1,
      4
    ],
    "explanation_cs": "Síťová vrstva (network) modelu OSI odpovídá internetové vrstvě TCP/IP a transportní vrstva (transport) modelu OSI odpovídá transportní vrstvě TCP/IP.",
    "explanation_en": "The OSI network layer corresponds to the TCP/IP internet layer, and the OSI transport layer corresponds directly to the TCP/IP transport layer."
  },
  {
    "id": "practice-23",
    "source": "practice",
    "itexamNumber": 23,
    "chapter": 3,
    "topic": "Topic 3.5.4",
    "categories": [],
    "type": "multiple",
    "question": "Which three layers of the OSI model are comparable in function to the application layer of the TCP/IP model? (Choose three.)",
    "options": [
      "presentation",
      "physical",
      "network",
      "data link",
      "transport",
      "application",
      "session"
    ],
    "correct": [
      0,
      5,
      6
    ],
    "explanation_cs": "Aplikační vrstva modelu TCP/IP sdružuje funkce tří horních vrstev modelu OSI: aplikační (application), prezentační (presentation) a relační (session).",
    "explanation_en": "The TCP/IP application layer encompasses the functions of the top three OSI layers: application, presentation, and session."
  },
  {
    "id": "practice-24",
    "source": "practice",
    "itexamNumber": 24,
    "chapter": 17,
    "topic": "Topic 17.4.1",
    "categories": [],
    "type": "single",
    "question": "Network information:\n• local router LAN interface: 172.19.29.254 / fe80:65ab:dcc1::10\n• local router WAN interface: 198.133.219.33 / 2001:db8:FACE:39::10\n• remote server: 192.135.250.103\n\nWhat task might a user be trying to accomplish by using the ping 2001:db8:FACE:39::10 command?",
    "options": [
      "verifying that there is connectivity within the local network",
      "creating a network performance benchmark to a server on the company intranet",
      "determining the path to reach the remote server",
      "verifying that there is connectivity to the internet"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Adresa 2001:db8:FACE:39::10 patří vnějšímu WAN rozhraní lokálního routeru směrem k ISP, takže příkaz ping ověřuje konektivitu až na hranici směrem do internetu.",
    "explanation_en": "The address 2001:db8:FACE:39::10 belongs to the local router's WAN interface toward the ISP, so pinging it verifies connectivity out to the Internet."
  },
  {
    "id": "practice-25",
    "source": "practice",
    "itexamNumber": 25,
    "chapter": 13,
    "topic": "Topic 13.1.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two ICMP messages are used by both IPv4 and IPv6 protocols? (Choose two.)",
    "options": [
      "neighbor solicitation",
      "router advertisement",
      "router solicitation",
      "protocol unreachable",
      "route redirection"
    ],
    "correct": [
      3,
      4
    ],
    "explanation_cs": "Zprávy Destination/Protocol Unreachable a Route Redirection existují v ICMPv4 i ICMPv6. Zprávy Neighbor Solicitation, Router Solicitation a Router Advertisement jsou specifické až pro ICMPv6.",
    "explanation_en": "Protocol unreachable and route redirection messages are common to both ICMPv4 and ICMPv6, whereas neighbor/router solicitation and router advertisement are unique to ICMPv6."
  },
  {
    "id": "practice-26",
    "source": "practice",
    "itexamNumber": 26,
    "chapter": 13,
    "topic": "Topic 13.2.2",
    "categories": [],
    "type": "single",
    "question": "A network technician types the command ping 127.0.0.1 at the command prompt on a computer. What is the technician trying to accomplish?",
    "options": [
      "pinging a host computer that has the IP address 127.0.0.1 on the network",
      "tracing the path to a host computer on the network and the network has the IP address 127.0.0.1",
      "checking the IP address on the network card",
      "testing the integrity of the TCP/IP stack on the local machine"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Adresa 127.0.0.1 je vyhrazená zpětná smyčka (loopback), kterou se ověřuje funkčnost lokálního síťového zásobníku TCP/IP bez odesílání dat do sítě.",
    "explanation_en": "127.0.0.1 is the IPv4 loopback address used to verify that the local TCP/IP protocol stack and drivers are functioning properly."
  },
  {
    "id": "practice-27",
    "source": "practice",
    "itexamNumber": 27,
    "chapter": 7,
    "topic": "Topic 7.1.3",
    "categories": [],
    "type": "single",
    "question": "Although CSMA/CD is still a feature of Ethernet, why is it no longer necessary?",
    "options": [
      "the virtually unlimited availability of IPv6 addresses",
      "the use of CSMA/CA",
      "the use of full-duplex capable Layer 2 switches",
      "the development of half-duplex switch operation",
      "the use of Gigabit Ethernet speeds"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Moderní přepínače 2. vrstvy pracují v plně duplexním režimu (full-duplex), kde má každý port oddělený vysílací a přijímací kanál, takže ke kolizím vůbec nedochází.",
    "explanation_en": "Full-duplex Layer 2 switches provide dedicated transmit and receive paths per port, eliminating collisions and removing the need for CSMA/CD."
  },
  {
    "id": "practice-28",
    "source": "practice",
    "itexamNumber": 28,
    "chapter": 6,
    "topic": "Topic 6.1.3",
    "categories": [],
    "type": "single",
    "question": "What does a router do when it receives a Layer 2 frame over the network medium?",
    "options": [
      "re-encapsulates the packet into a new frame",
      "forwards the new frame appropriate to the medium of that segment of the physical network",
      "determines the best path",
      "de-encapsulates the frame"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Prvním krokem po přijetí rámce 2. vrstvy na rozhraní routeru je jeho zapouzdření odstranit (de-encapsulate frame), aby router mohl přečíst cílovou IP adresu na 3. vrstvě.",
    "explanation_en": "Immediately upon receiving a Layer 2 frame from the network medium, a router de-encapsulates the frame to examine the Layer 3 packet header."
  },
  {
    "id": "practice-29",
    "source": "practice",
    "itexamNumber": 29,
    "chapter": 7,
    "topic": "Topic 7.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two acronyms represent the data link sublayers that Ethernet relies upon to operate? (Choose two.)",
    "options": [
      "SFD",
      "LLC",
      "CSMA",
      "MAC",
      "FCS"
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Linková vrstva (Layer 2) u Ethernetu se dělí na dvě podvrstvy: horní LLC (Logical Link Control) a spodní MAC (Media Access Control).",
    "explanation_en": "Ethernet operates across two sublayers of the OSI Data Link Layer: Logical Link Control (LLC) and Media Access Control (MAC)."
  },
  {
    "id": "practice-30",
    "source": "practice",
    "itexamNumber": 30,
    "chapter": 6,
    "topic": "Topic 6.2.4",
    "categories": [],
    "type": "single",
    "question": "A network team is comparing topologies for connecting on a shared media. Which physical topology is an example of a hybrid topology for a LAN?",
    "options": [
      "bus",
      "extended star",
      "ring",
      "partial mesh"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Rozšířená hvězda (extended star), kde jsou centrální přepínače propojeny s dalšími přepínači tvořícími dílčí hvězdy, je typickým příkladem hybridní fyzické topologie v LAN.",
    "explanation_en": "An extended star topology interconnects multiple star topologies through additional switches and is a classic example of a hybrid LAN topology."
  },
  {
    "id": "practice-31",
    "source": "practice",
    "itexamNumber": 31,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "Given network 172.18.109.0, which subnet mask would be used if 6 host bits were available?",
    "options": [
      "255.255.192.0",
      "255.255.224.0",
      "255.255.255.192",
      "255.255.255.248",
      "255.255.255.252"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pokud je pro hostitele vyhrazeno 6 bitů, zbývá 32 − 6 = 26 síťových bitů (/26), což odpovídá masce podsítě 255.255.255.192.",
    "explanation_en": "Leaving 6 host bits in a 32-bit IPv4 address yields a /26 prefix (32 - 6 = 26), which corresponds to subnet mask 255.255.255.192."
  },
  {
    "id": "practice-32",
    "source": "practice",
    "itexamNumber": 32,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations",
      "matching"
    ],
    "type": "matching",
    "question": "Three devices are on three different subnets. Match the network address and the broadcast address with each subnet where these devices are located. (Not all options are used.)\n• Device 1: IP address 192.168.10.77/28 on subnet 1\n• Device 2: IP address 192.168.10.17/30 on subnet 2\n• Device 3: IP address 192.168.10.35/29 on subnet 3",
    "pairs": [
      {
        "left": "Subnet 2 network number",
        "right": "192.168.10.16"
      },
      {
        "left": "Subnet 1 broadcast address",
        "right": "192.168.10.79"
      },
      {
        "left": "Subnet 3 broadcast address",
        "right": "192.168.10.39"
      },
      {
        "left": "Subnet 2 broadcast address",
        "right": "192.168.10.19"
      },
      {
        "left": "Subnet 1 network number",
        "right": "192.168.10.64"
      },
      {
        "left": "Subnet 3 network number",
        "right": "192.168.10.32"
      }
    ],
    "extraChoices": [
      "192.168.10.95",
      "192.168.10.47",
      "192.168.10.48",
      "192.168.10.0",
      "192.168.10.255"
    ],
    "explanation_cs": "Subnet 1 (.77/28, blok 16): síť 192.168.10.64, broadcast 192.168.10.79. Subnet 2 (.17/30, blok 4): síť 192.168.10.16, broadcast 192.168.10.19. Subnet 3 (.35/29, blok 8): síť 192.168.10.32, broadcast 192.168.10.39.",
    "explanation_en": "Subnet 1 (.77/28, block 16): network .64, broadcast .79. Subnet 2 (.17/30, block 4): network .16, broadcast .19. Subnet 3 (.35/29, block 8): network .32, broadcast .39."
  },
  {
    "id": "practice-33",
    "source": "practice",
    "itexamNumber": 33,
    "chapter": 11,
    "topic": "Topic 11.3.1",
    "categories": [],
    "type": "single",
    "question": "What type of address is 198.133.219.162?",
    "options": [
      "link-local",
      "public",
      "loopback",
      "multicast"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Adresa 198.133.219.162 nespadá do žádného privátního (RFC 1918), link-local (169.254.0.0/16), loopback (127.0.0.0/8) ani multicast (224.0.0.0/4) rozsahu, jde tedy o veřejnou (public) IPv4 adresu.",
    "explanation_en": "198.133.219.162 falls outside all private and special-purpose IPv4 blocks, making it a globally routable public address."
  },
  {
    "id": "practice-34",
    "source": "practice",
    "itexamNumber": 34,
    "chapter": 11,
    "topic": "Topic 11.1.6",
    "categories": [],
    "type": "single",
    "question": "What does the IP address 192.168.1.15/29 represent?",
    "options": [
      "subnetwork address",
      "unicast address",
      "multicast address",
      "broadcast address"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Prefix /29 má velikost bloku 8 (podsítě .0, .8, .16...). V podsíti 192.168.1.8/29 je adresa 192.168.1.15 poslední adresou v rozsahu, tedy všesměrovou (broadcast) adresou.",
    "explanation_en": "With a /29 prefix (block size 8), the subnet 192.168.1.8/29 spans .8 to .15, making 192.168.1.15 the directed broadcast address."
  },
  {
    "id": "practice-35",
    "source": "practice",
    "itexamNumber": 35,
    "chapter": 12,
    "topic": "Topic 12.1.1",
    "categories": [],
    "type": "single",
    "question": "Why is NAT not needed in IPv6?",
    "options": [
      "Because IPv6 has integrated security, there is no need to hide the IPv6 addresses of internal networks.",
      "The problems that are induced by NAT applications are solved because the IPv6 header improves packet handling by intermediate routers.",
      "The end-to-end connectivity problems that are caused by NAT are solved because the number of routes increases with the number of nodes that are connected to the Internet.",
      "Any host or user can get a public IPv6 network address because the number of available IPv6 addresses is extremely large."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "128bitový adresní prostor IPv6 poskytuje natolik obrovské množství veřejných adres, že každé zařízení může mít vlastní globálně směrovatelnou adresu bez potřeby překladu NAT.",
    "explanation_en": "IPv6 provides an enormous 128-bit address space, allowing every host or site to obtain public IPv6 addresses without needing NAT."
  },
  {
    "id": "practice-36",
    "source": "practice",
    "itexamNumber": 36,
    "chapter": 8,
    "topic": "Topic 8.5.2",
    "categories": [],
    "type": "single",
    "question": "What routing table entry has a next hop address associated with a destination network?",
    "options": [
      "directly-connected routes",
      "local routes",
      "remote routes",
      "C and L source routes"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "IP adresu dalšího skoku (next-hop address) obsahují pouze záznamy pro vzdálené sítě (remote routes), kam musí router paket předat přes sousední směrovač.",
    "explanation_en": "Only remote route entries in a routing table include a next-hop IP address pointing to the next router along the path."
  },
  {
    "id": "practice-37",
    "source": "practice",
    "itexamNumber": 37,
    "chapter": 8,
    "topic": "Topic 8.2.2",
    "categories": [],
    "type": "single",
    "question": "Which term describes a field in the IPv4 packet header that contains a unicast, multicast, or broadcast address?",
    "options": [
      "destination IPv4 address",
      "protocol",
      "TTL",
      "header checksum"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pole cílové IPv4 adresy (Destination IPv4 address) určuje příjemce paketu a může obsahovat unicastovou, multicastovou nebo broadcastovou adresu (zdrojová adresa je vždy unicast).",
    "explanation_en": "The Destination IPv4 address field identifies the recipient(s) of a packet and can hold a unicast, multicast, or broadcast address."
  },
  {
    "id": "practice-38",
    "source": "practice",
    "itexamNumber": 38,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [],
    "type": "single",
    "question": "If the default gateway is configured incorrectly on the host, what is the impact on communications?",
    "options": [
      "There is no impact on communications.",
      "The host is unable to communicate on the local network.",
      "The host can communicate with other hosts on the local network, but is unable to communicate with hosts on remote networks.",
      "The host can communicate with other hosts on remote networks, but is unable to communicate with hosts on the local network."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Lokální komunikace uvnitř stejné podsítě výchozí bránu nevyužívá, takže funguje dál, ale hostitel se nedokáže spojit se zařízeními ve vzdálených sítích.",
    "explanation_en": "Local LAN communication does not require a default gateway, so local traffic still succeeds while communication with remote networks fails."
  },
  {
    "id": "practice-39",
    "source": "practice",
    "itexamNumber": 39,
    "chapter": 12,
    "topic": "Topic 12.2.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which is the compressed format of the IPv6 address fe80:0000:0000:0000:0220:0b3f:f0e0:0029?",
    "options": [
      "fe80:9ea:0:2200::fe0:290",
      "fe80:9ea0::2020::bf:e0:9290",
      "fe80::220:b3f:f0e0:29",
      "fe80:9ea0::2020:0:bf:e0:9290"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Tři po sobě jdoucí nulové kvartety (0000:0000:0000) nahradíme dvojtečkou :: a v ostatních hextetech vynecháme úvodní nuly (0220→220, 0b3f→b3f, 0029→29), čímž vznikne fe80::220:b3f:f0e0:29.",
    "explanation_en": "Replacing the three consecutive all-zero hextets with :: and omitting leading zeros in each remaining hextet compresses the address to fe80::220:b3f:f0e0:29."
  },
  {
    "id": "practice-40",
    "source": "practice",
    "itexamNumber": 40,
    "chapter": 12,
    "topic": "Topic 12.3.7",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A user issues the command netstat –r on a workstation. Which IPv6 address is one of the link-local addresses of the workstation?",
    "image": "images/practice/image5.png",
    "options": [
      "::1/128",
      "fe80::30d0:115:3f57:fe4c/128",
      "fe80::/64",
      "2001:0:9d38:6ab8:30d0:115:3f57:fe4c/128"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Link-local IPv6 adresy začínají prefixem z rozsahu fe80::/10. Konkrétní hostitelská adresa rozhraní stanice (s maskou /128) je fe80::30d0:115:3f57:fe4c/128 (fe80::/64 je adresa celé sítě).",
    "explanation_en": "Link-local IPv6 addresses use the fe80::/10 prefix, and the workstation's specific host address (/128) shown in the table is fe80::30d0:115:3f57:fe4c/128."
  },
  {
    "id": "practice-41",
    "source": "practice",
    "itexamNumber": 41,
    "chapter": 12,
    "topic": "Topic 12.3.3",
    "categories": [],
    "type": "single",
    "question": "What type of IPv6 address is represented by ::1/128?",
    "options": [
      "EUI-64 generated link-local",
      "global unicast",
      "unspecified",
      "loopback"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Adresa ::1/128 je zpětná smyčka (loopback) v protokolu IPv6 — obdoba IPv4 adresy 127.0.0.1 pro testování lokálního síťového zásobníku.",
    "explanation_en": "The IPv6 address ::1/128 is the loopback address, equivalent to 127.0.0.1 in IPv4."
  },
  {
    "id": "practice-42",
    "source": "practice",
    "itexamNumber": 42,
    "chapter": 1,
    "topic": "Topic 1.6.5",
    "categories": [],
    "type": "single",
    "question": "Which statement describes network security?",
    "options": [
      "It supports growth over time in accordance with approved network design procedures.",
      "It synchronizes traffic flows using timestamps.",
      "It ensures sensitive corporate data is available for authorized users.",
      "It prioritizes data flows in order to give priority to delay-sensitive traffic."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Síťová bezpečnost (network security) chrání důvěrnost, integritu a dostupnost dat (CIA) a zajišťuje, aby citlivá firemní data byla dostupná pouze oprávněným uživatelům.",
    "explanation_en": "Network security protects confidentiality, integrity, and availability, ensuring sensitive corporate data remains accessible to authorized users."
  },
  {
    "id": "practice-43",
    "source": "practice",
    "itexamNumber": 43,
    "chapter": 1,
    "topic": "Topic 1.2.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two devices would be described as intermediary devices? (Choose two.)",
    "options": [
      "wireless LAN controller",
      "server",
      "assembly line robots",
      "IPS",
      "gaming console",
      "retail scanner"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Mezi síťové prvky (intermediary devices) patří kontrolér bezdrátové sítě (wireless LAN controller) a systém prevence průniků (IPS). Servery, herní konzole, skenery i roboti jsou koncová zařízení (end devices).",
    "explanation_en": "A wireless LAN controller and an intrusion prevention system (IPS) are intermediary network devices, whereas servers, gaming consoles, scanners, and robots are end devices."
  },
  {
    "id": "practice-45",
    "source": "practice",
    "itexamNumber": 45,
    "chapter": 7,
    "topic": "Topic 7.3.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The exhibit shows a small switched network and the contents of the MAC address table of the switch. PC1 has sent a frame addressed to PC3. What will the switch do with the frame?",
    "image": "images/practice/image6.png",
    "options": [
      "The switch will discard the frame.",
      "The switch will forward the frame to all ports.",
      "The switch will forward the frame only to port 2.",
      "The switch will forward the frame only to ports 1 and 3.",
      "The switch will forward the frame to all ports except port 4."
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Cílová MAC adresa stanice PC3 není v MAC tabulce přepínače zapsána (unknown unicast). Přepínač proto rámec rozešle (flood) na všechny porty kromě vstupního portu 4, ze kterého rámec přišel.",
    "explanation_en": "Because PC3's MAC address is not in the switch's MAC address table, the switch floods the unknown unicast frame out all ports except port 4, where it entered."
  },
  {
    "id": "practice-46",
    "source": "practice",
    "itexamNumber": 46,
    "chapter": 9,
    "topic": "Topic 9.2.3",
    "categories": [],
    "type": "single",
    "question": "Which destination address is used in an ARP request frame?",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "the physical address of the destination host",
      "FFFF.FFFF.FFFF",
      "AAAA.AAAA.AAAA"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Žádost ARP (ARP request) se odesílá jako všesměrový ethernetový rámec (Layer 2 broadcast) na cílovou MAC adresu FFFF.FFFF.FFFF.",
    "explanation_en": "An ARP request is transmitted as a Layer 2 Ethernet broadcast using the destination MAC address FFFF.FFFF.FFFF."
  },
  {
    "id": "practice-47",
    "source": "practice",
    "itexamNumber": 47,
    "chapter": 9,
    "topic": "Topic 9.2.5",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. PC1 issues an ARP request because it needs to send a packet to PC3. In this scenario, what will happen next?",
    "image": "images/practice/image7.png",
    "options": [
      "SW1 will send an ARP reply with its Fa0/1 MAC address.",
      "RT1 will send an ARP reply with its own Fa0/0 MAC address.",
      "RT1 will forward the ARP request to PC3.",
      "RT1 will send an ARP reply with the PC3 MAC address.",
      "RT1 will send an ARP reply with its own Fa0/1 MAC address."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "PC3 se nachází v jiné síti za routerem RT1, proto PC1 hledá MAC adresu své výchozí brány. Router RT1 odpoví unicastovou zprávou ARP reply se svou MAC adresou rozhraní Fa0/0.",
    "explanation_en": "Because PC3 is on a remote network, PC1 sends an ARP request for its default gateway, and RT1 responds with an ARP reply containing its Fa0/0 MAC address."
  },
  {
    "id": "practice-48",
    "source": "practice",
    "itexamNumber": 48,
    "chapter": 16,
    "topic": "Topic 16.4.3",
    "categories": [],
    "type": "single",
    "question": "A network administrator is issuing the login block-for 180 attempts 2 within 30 command on a router. Which threat is the network administrator trying to prevent?",
    "options": [
      "a user who is trying to guess a password to access the router",
      "a worm that is attempting to access another part of the network",
      "an unidentified individual who is trying to access the network equipment room",
      "a device that is trying to inspect the traffic on a link"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Příkaz login block-for 180 attempts 2 within 30 zablokuje přihlašování na 180 sekund po 2 neúspěšných pokusech během 30 sekund, čímž brání útokům hrubou silou (hádání hesel).",
    "explanation_en": "The login block-for command mitigates brute-force password-guessing attacks by blocking login attempts after repeated failures."
  },
  {
    "id": "practice-49",
    "source": "practice",
    "itexamNumber": 49,
    "chapter": 16,
    "topic": "Topic 16.3.6",
    "categories": [],
    "type": "single",
    "question": "Which statement describes the characteristics of packet-filtering and stateful firewalls as they relate to the OSI model?",
    "options": [
      "A packet-filtering firewall uses session layer information to track the state of a connection, whereas a stateful firewall uses application layer information to track the state of a connection.",
      "Both stateful and packet-filtering firewalls can filter at the application layer.",
      "A packet-filtering firewall typically can filter up to the transport layer, whereas a stateful firewall can filter up to the session layer.",
      "A stateful firewall can filter application layer information, whereas a packet-filtering firewall cannot filter beyond the network layer."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Bezstavový paketový filtr (packet-filtering firewall) kontroluje hlavičky až po transportní vrstvu (IP adresy a porty), zatímco stavový firewall (stateful) sleduje stav spojení až po relační vrstvu (session layer).",
    "explanation_en": "Packet-filtering firewalls inspect headers up to the transport layer, whereas stateful firewalls track connection state up to the session layer of the OSI model."
  },
  {
    "id": "practice-50",
    "source": "practice",
    "itexamNumber": 50,
    "chapter": 1,
    "topic": "Topic 1.8.2",
    "categories": [],
    "type": "multiple",
    "question": "What are two ways to protect a computer from malware? (Choose two.)",
    "options": [
      "Empty the browser cache.",
      "Use antivirus software.",
      "Delete unused software.",
      "Keep software up to date.",
      "Defragment the hard disk."
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Základní a nejúčinnější ochranou koncových stanic proti malwaru je používání antivirového programu a pravidelná aktualizace operačního systému i aplikací.",
    "explanation_en": "Using updated antivirus software and keeping the operating system and applications patched and up to date are two fundamental defenses against malware."
  },
  {
    "id": "practice-51",
    "source": "practice",
    "itexamNumber": 51,
    "chapter": 16,
    "topic": "Topic 16.2.4",
    "categories": [],
    "type": "single",
    "question": "The employees and residents of Ciscoville cannot access the Internet or any remote web-based services. IT workers quickly determine that the city firewall is being flooded with so much traffic that a breakdown of connectivity to the Internet is occurring. Which type of attack is being launched at Ciscoville?",
    "options": [
      "access",
      "Trojan horse",
      "reconnaissance",
      "DoS"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Zahlcení firewallu nebo serveru obrovským množstvím provozu s cílem vyřadit službu z provozu pro oprávněné uživatele je útok odepření služby (DoS – Denial of Service).",
    "explanation_en": "Flooding a firewall or network resource with excessive traffic to disrupt connectivity for legitimate users is a Denial of Service (DoS) attack."
  },
  {
    "id": "practice-52",
    "source": "practice",
    "itexamNumber": 52,
    "chapter": 4,
    "topic": "Topic 4.5.6",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements describe the characteristics of fiber-optic cabling? (Choose two.)",
    "options": [
      "Fiber-optic cabling does not conduct electricity.",
      "Multimode fiber-optic cabling carries signals from multiple sending devices.",
      "Fiber-optic cabling is primarily used as backbone cabling.",
      "Fiber-optic cabling uses LEDs for single-mode cables and laser technology for multimode cables.",
      "Fiber-optic cabling has high signal loss."
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "Optické kabely přenášejí světelné pulzy, takže nevedou elektrický proud (jsou imunní vůči EMI/RFI), a díky velké šířce pásma a dosahu se využívají především jako páteřní kabeláž (backbone).",
    "explanation_en": "Fiber-optic cabling transmits light rather than electricity—making it immune to EMI/RFI—and is primarily deployed for high-bandwidth backbone cabling."
  },
  {
    "id": "practice-53",
    "source": "practice",
    "itexamNumber": 53,
    "chapter": 4,
    "topic": "Topic 4.2.6",
    "categories": [],
    "type": "single",
    "question": "What OSI physical layer term describes the measure of the transfer of bits across a medium over a given period of time?",
    "options": [
      "latency",
      "goodput",
      "throughput",
      "bandwidth"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Propustnost (throughput) vyjadřuje skutečné množství bitů přenesených přes přenosové médium za určitý časový úsek (na rozdíl od teoretické šířky pásma – bandwidth).",
    "explanation_en": "Throughput is the actual measure of bits transferred across a medium over a given period of time, as opposed to theoretical bandwidth."
  },
  {
    "id": "practice-54",
    "source": "practice",
    "itexamNumber": 54,
    "chapter": 4,
    "topic": "Topic 4.2.6",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What is the maximum possible throughput between the PC and the server?",
    "image": "images/practice/image8.png",
    "options": [
      "10 Mb/s",
      "1000 Mb/s",
      "128 kb/s",
      "100 Mb/s"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Maximální možná propustnost (throughput) mezi dvěma uzly je vždy omezena nejpomalejším úsekem na trase — v tomto schématu je to linka o rychlosti 128 kb/s.",
    "explanation_en": "The maximum possible end-to-end throughput between two nodes is limited by the slowest link along the path, which is 128 kb/s."
  },
  {
    "id": "practice-55",
    "source": "practice",
    "itexamNumber": 55,
    "chapter": 4,
    "topic": "Topic 4.3.2",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the description with the media. (Not all options are used.)",
    "pairs": [
      {
        "left": "wireless",
        "right": "This type of media provides the most mobility options."
      },
      {
        "left": "coaxial",
        "right": "Traditionally used for television but can now be used in a network to connect the customer location to the wiring of the customer premises."
      },
      {
        "left": "optical fiber",
        "right": "This type of media is used for high transmission speed and can also transfer data over long distances."
      },
      {
        "left": "STP",
        "right": "This type of copper media is used in industrial or similar environments where there is a lot of interference."
      }
    ],
    "extraChoices": [
      "This type of media is used in wired office environments."
    ],
    "explanation_cs": "Bezdrátová média (wireless) poskytují největší mobilitu, koaxiální kabel (coaxial) se používá u kabelového internetu/TV, optické vlákno (optical fiber) pro vysoké rychlosti na dlouhé vzdálenosti a stíněná kroucená dvojlinka (STP) v průmyslovém prostředí se silným rušením.",
    "explanation_en": "Wireless provides the highest mobility, coaxial connects cable/TV premises, optical fiber delivers high speeds over long distances, and STP protects against heavy interference in industrial environments."
  }
);