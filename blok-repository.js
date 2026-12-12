// =========================================================================
// DATOVÝ BLOK – CCNA 1: ITN 7.02 (Old Repository: Otázky 1–298)
// =========================================================================
window.QUIZ_DATA = window.QUIZ_DATA || [];
window.EXHIBITS = window.EXHIBITS || {};

window.QUIZ_DATA.push(
  {
    "id": "repository-1",
    "source": "repository",
    "itexamNumber": 1,
    "chapter": 1,
    "topic": "Topic 1.6.1",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of a fault tolerant network?",
    "options": [
      "a network that protects confidential information from unauthorized access",
      "a network that can expand quickly to support new users and applications without impacting the performance of the service delivered to existing users",
      "a network that supports a mechanism for managing congestion and ensuring reliable delivery of content to all users",
      "a network that recovers quickly when a failure occurs and depends on redundancy to limit the impact of a failure"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Síť odolná proti chybám (fault tolerant) využívá redundanci (záložní cesty a prvky), aby omezila dopad výpadku a rychle obnovila provoz.",
    "explanation_en": "Fault-tolerant networks rely on redundancy to limit the impact of a failure and recover quickly when a failure occurs."
  },
  {
    "id": "repository-4",
    "source": "repository",
    "itexamNumber": 4,
    "chapter": 2,
    "topic": "Topic 2.1.1",
    "categories": [],
    "type": "single",
    "question": "What is the function of the shell in an OS?",
    "options": [
      "It interacts with the device hardware.",
      "It interfaces between the users and the kernel.",
      "It provides dedicated firewall services.",
      "It provides the intrusion protection services for the device."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Shell (uživatelské rozhraní, např. CLI nebo GUI) zprostředkovává komunikaci mezi uživatelem a jádrem operačního systému (kernel), které komunikuje s hardwarem.",
    "explanation_en": "The shell acts as the interface between users and the operating system kernel, while the kernel interacts directly with the hardware."
  },
  {
    "id": "repository-5",
    "source": "repository",
    "itexamNumber": 5,
    "chapter": 2,
    "topic": "Topic 2.1.4",
    "categories": [],
    "type": "single",
    "question": "Which connection provides a secure CLI session with encryption to a Cisco switch?",
    "options": [
      "a console connection",
      "an AUX connection",
      "a Telnet connection",
      "an SSH connection"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "SSH (Secure Shell) poskytuje vzdálenou relaci CLI se silným ověřením a šifrováním přenášených dat, na rozdíl od nešifrovaného Telnetu.",
    "explanation_en": "SSH provides a secure remote CLI session by encrypting session data and supporting strong authentication."
  },
  {
    "id": "repository-6",
    "source": "repository",
    "itexamNumber": 6,
    "chapter": 2,
    "topic": "Topic 2.2.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A network technician is attempting to configure an interface by entering the following command: SanJose(config)# ip address 192.168.2.1 255.255.255.0. The command is rejected by the device. What is the reason for this?",
    "options": [
      "The command is being entered from the wrong mode of operation.",
      "The command syntax is wrong.",
      "The subnet mask information is incorrect.",
      "The interface is shutdown and must be enabled before the switch will accept the IP address."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Výzva SanJose(config)# označuje režim globální konfigurace. IP adresu lze nastavit až v režimu konfigurace konkrétního rozhraní SanJose(config-if)#.",
    "explanation_en": "The prompt SanJose(config)# indicates global configuration mode; IP addresses must be configured inside interface configuration mode SanJose(config-if)#."
  },
  {
    "id": "repository-7",
    "source": "repository",
    "itexamNumber": 7,
    "chapter": 2,
    "topic": "Topic 2.3.5",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "An administrator uses the Ctrl-Shift-6 key combination on a switch after issuing the ping command. What is the purpose of using these keystrokes?",
    "options": [
      "to restart the ping process",
      "to interrupt the ping process",
      "to exit to a different configuration mode",
      "to allow the user to complete the command"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Klávesová zkratka Ctrl-Shift-6 slouží v Cisco IOS k okamžitému přerušení běžícího procesu, například ping, traceroute nebo překladu DNS.",
    "explanation_en": "The Ctrl-Shift-6 key combination interrupts an active IOS process such as ping, traceroute, or DNS lookup."
  },
  {
    "id": "repository-8",
    "source": "repository",
    "itexamNumber": 8,
    "chapter": 2,
    "topic": "Topic 2.4.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A network administrator is configuring access control to switch SW1. If the administrator uses a console connection to connect to the switch, which password is needed to access user EXEC mode?",
    "image": "images/repository/image1.png",
    "options": [
      "letmein",
      "secretin",
      "linevtyin",
      "lineconin"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro vstup do uživatelského režimu (user EXEC) přes konzolový port se použije heslo nastavené pod příkazem line console 0, tedy lineconin.",
    "explanation_en": "Accessing user EXEC mode via the console port requires the password configured under line console 0, which is lineconin."
  },
  {
    "id": "repository-9",
    "source": "repository",
    "itexamNumber": 9,
    "chapter": 2,
    "topic": "Topic 2.7.1",
    "categories": [],
    "type": "single",
    "question": "On which switch interface would an administrator configure an IP address so that the switch can be managed remotely?",
    "options": [
      "FastEthernet0/1",
      "VLAN 1",
      "vty 0",
      "console 0"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "IP adresa pro vzdálenou správu přepínače 2. vrstvy se konfiguruje na virtuálním rozhraní SVI (Switch Virtual Interface), standardně interface VLAN 1.",
    "explanation_en": "An IP address for remote management of a Layer 2 switch is configured on a Switch Virtual Interface (SVI), such as interface VLAN 1."
  },
  {
    "id": "repository-10",
    "source": "repository",
    "itexamNumber": 10,
    "chapter": 14,
    "topic": "Topic 14.2.1",
    "categories": [],
    "type": "single",
    "question": "What protocol is responsible for controlling the size of segments and the rate at which segments are exchanged between a web client and a web server?",
    "options": [
      "TCP",
      "IP",
      "HTTP",
      "Ethernet"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Protokol TCP na 4. vrstvě zajišťuje segmentaci dat, řízení toku (flow control) a rychlost výměny segmentů mezi klientem a serverem.",
    "explanation_en": "TCP operates at Layer 4 to segment data and control the size and rate at which segments are exchanged between client and server."
  },
  {
    "id": "repository-12",
    "source": "repository",
    "itexamNumber": 12,
    "chapter": 3,
    "topic": "Topic 3.5.1",
    "categories": [],
    "type": "multiple",
    "question": "What are two benefits of using a layered network model? (Choose two.)",
    "options": [
      "It assists in protocol design.",
      "It speeds up packet delivery.",
      "It prevents designers from creating their own model.",
      "It prevents technology in one layer from affecting other layers.",
      "It ensures a device at one layer can function at the next higher layer."
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Vrstvové síťové modely pomáhají při návrhu protokolů a izolují jednotlivé vrstvy tak, aby změna technologie v jedné vrstvě neovlivnila ostatní vrstvy.",
    "explanation_en": "Layered models assist in protocol design and prevent technology changes in one layer from affecting other layers."
  },
  {
    "id": "repository-14",
    "source": "repository",
    "itexamNumber": 14,
    "chapter": 3,
    "topic": "Topic 3.6.2",
    "categories": [],
    "type": "single",
    "question": "Which name is assigned to the transport layer PDU?",
    "options": [
      "bits",
      "data",
      "frame",
      "packet",
      "segment"
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Datová jednotka (PDU) na transportní vrstvě se nazývá segment (u TCP) nebo datagram (u UDP).",
    "explanation_en": "The Protocol Data Unit (PDU) at the transport layer is called a segment."
  },
  {
    "id": "repository-15",
    "source": "repository",
    "itexamNumber": 15,
    "chapter": 4,
    "topic": "Topic 4.2.3",
    "categories": [],
    "type": "single",
    "question": "Which term describes the capacity at which a medium can carry data?",
    "options": [
      "bandwidth",
      "throughput",
      "latency",
      "goodput"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Šířka pásma (bandwidth) udává teoretickou maximální kapacitu přenosového média pro přenos dat za jednotku času.",
    "explanation_en": "Bandwidth is the theoretical maximum capacity of a medium to carry data over a given period of time."
  },
  {
    "id": "repository-16",
    "source": "repository",
    "itexamNumber": 16,
    "chapter": 4,
    "topic": "Topic 4.4.4",
    "categories": [],
    "type": "single",
    "question": "Which type of UTP cable is used to connect a PC to a switch port?",
    "options": [
      "console",
      "rollover",
      "crossover",
      "straight-through"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro propojení odlišných typů zařízení (PC a přepínač) se používá přímý kabel (straight-through) se stejným zapojením na obou koncích.",
    "explanation_en": "Connecting unlike devices such as a PC and a switch uses a straight-through UTP cable."
  },
  {
    "id": "repository-17",
    "source": "repository",
    "itexamNumber": 17,
    "chapter": 7,
    "topic": "Topic 7.1.2",
    "categories": [],
    "type": "single",
    "question": "What is the minimum size of a valid Ethernet frame?",
    "options": [
      "56 bytes",
      "64 bytes",
      "128 bytes",
      "256 bytes",
      "512 bytes",
      "1024 bytes"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Minimální platná velikost ethernetového rámce je 64 bajtů. Rámce kratší než 64 bajtů se považují za kolizní fragmenty (runt frames) a jsou zahozeny.",
    "explanation_en": "The minimum valid Ethernet frame size is 64 bytes; anything smaller is treated as a runt frame and discarded."
  },
  {
    "id": "repository-18",
    "source": "repository",
    "itexamNumber": 18,
    "chapter": 7,
    "topic": "Topic 7.2.3",
    "categories": [],
    "type": "single",
    "question": "Which destination address is used in an ARP request frame?",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "FFFF.FFFF.FFFF",
      "127.0.0.1",
      "01-00-5E-00-AA-23"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Žádost ARP (ARP request) se odesílá jako všesměrový rámec na 2. vrstvě s cílovou broadcast MAC adresou FF-FF-FF-FF-FF-FF (FFFF.FFFF.FFFF).",
    "explanation_en": "An ARP request is broadcast at Layer 2 using the destination MAC address FFFF.FFFF.FFFF."
  },
  {
    "id": "repository-19",
    "source": "repository",
    "itexamNumber": 19,
    "chapter": 7,
    "topic": "Topic 7.3.1",
    "categories": [],
    "type": "single",
    "question": "Which address does a switch use to build the MAC address table?",
    "options": [
      "the destination IP address",
      "the source IP address",
      "the destination MAC address",
      "the source MAC address"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Přepínač se učí a zapisuje do své MAC tabulky zdrojovou MAC adresu (source MAC address) příchozího rámce spolu s číslem vstupního portu.",
    "explanation_en": "A switch populates its MAC address table by examining the source MAC address of incoming frames and associating it with the ingress port."
  },
  {
    "id": "repository-20",
    "source": "repository",
    "itexamNumber": 20,
    "chapter": 8,
    "topic": "Topic 8.1.3",
    "categories": [],
    "type": "single",
    "question": "What does the term best-effort mean in relation to the IP protocol?",
    "options": [
      "IP uses a reliable end-to-end connection between source and destination hosts.",
      "IP uses a checksum for the data payload of a packet to ensure that no corruption occurs.",
      "IP has no overhead to guarantee the delivery of packets.",
      "IP guarantees that packets will arrive at the destination in the same order that they were sent."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Režim best-effort znamená, že protokol IP nemá žádnou režii pro potvrzování a negarantuje doručení ani pořadí paketů; spolehlivost zajišťují vyšší vrstvy (TCP).",
    "explanation_en": "Best-effort means IP adds no overhead to guarantee packet delivery; reliability is left to upper-layer protocols such as TCP."
  },
  {
    "id": "repository-21",
    "source": "repository",
    "itexamNumber": 21,
    "chapter": 8,
    "topic": "Topic 8.3.2",
    "categories": [],
    "type": "single",
    "question": "What is one advantage that the IPv6 simplified header offers over IPv4?",
    "options": [
      "smaller-sized header",
      "little requirement for processing checksums",
      "smaller-sized source and destination IP addresses",
      "efficient packet handling"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Zjednodušená hlavička IPv6 má pevnou délku 40 bajtů a méně polí (bez kontrolního součtu hlavičky), což routerům umožňuje rychlejší a efektivnější zpracování paketů.",
    "explanation_en": "The streamlined IPv6 header contains fewer fields and a fixed 40-byte length, enabling routers to process packets more efficiently."
  },
  {
    "id": "repository-22",
    "source": "repository",
    "itexamNumber": 22,
    "chapter": 8,
    "topic": "Topic 8.4.3",
    "categories": [],
    "type": "single",
    "question": "Which statement describes a hardware feature of a Cisco 1941 router that has the default hardware configuration?",
    "options": [
      "It does not have an AUX port.",
      "It has three FastEthernet interfaces for LAN access.",
      "It has two types of ports that can be used to access the console.",
      "It requires a CPU cooling fan because of the integrated power supply."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Router Cisco 1941 má dva fyzické konzolové porty pro správu přes CLI: klasický sériový port RJ-45 a port USB mini-B.",
    "explanation_en": "A Cisco 1941 router provides two console access ports: an RJ-45 serial console port and a USB mini-B console port."
  },
  {
    "id": "repository-24",
    "source": "repository",
    "itexamNumber": 24,
    "chapter": 12,
    "topic": "Topic 12.1.2",
    "categories": [],
    "type": "single",
    "question": "Why does a Layer 3 device perform the ANDing process on a destination IP address and subnet mask?",
    "options": [
      "to identify the broadcast address of the destination network",
      "to identify the host address of the destination host",
      "to identify faulty frames",
      "to identify the network address of the destination network"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Bitová operace AND mezi IP adresou a maskou podsítě slouží k určení síťové adresy (network address), do které paket směřuje.",
    "explanation_en": "Performing a bitwise AND between an IP address and a subnet mask determines the network address of the destination network."
  },
  {
    "id": "repository-25",
    "source": "repository",
    "itexamNumber": 25,
    "chapter": 7,
    "topic": "Topic 7.2.2",
    "categories": [],
    "type": "single",
    "question": "What will a host on an Ethernet network do if it receives a frame with a destination MAC address that does not match its own MAC address?",
    "options": [
      "It will discard the frame.",
      "It will forward the frame to the next host.",
      "It will remove the frame from the media.",
      "It will strip off the data-link frame to check the destination IP address."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pokud cílová MAC adresa přijatého rámce neodpovídá vlastní MAC adrese síťové karty (ani broadcastu/multicastu), stanice rámec okamžitě zahodí.",
    "explanation_en": "When an arriving Ethernet frame's destination MAC address does not match the NIC's MAC address (or a broadcast/multicast address), the host discards the frame."
  },
  {
    "id": "repository-26",
    "source": "repository",
    "itexamNumber": 26,
    "chapter": 11,
    "topic": "Topic 11.4.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two IPv4 addresses belong to the same local network? (Choose two.)",
    "options": [
      "192.168.10.25 255.255.255.0",
      "192.168.10.67 255.255.255.224",
      "192.168.10.94 255.255.255.224",
      "192.168.10.105 255.255.255.240",
      "192.168.10.118 255.255.255.240"
    ],
    "correct": [
      1,
      2
    ],
    "explanation_cs": "S maskou 255.255.255.224 (/27, krok 32) patří adresy .67 a .94 obě do stejné podsítě 192.168.10.64/27 (rozsah .65 až .94).",
    "explanation_en": "With mask 255.255.255.224 (/27), both 192.168.10.67 and 192.168.10.94 fall within the 192.168.10.64/27 subnet (.65–.94)."
  },
  {
    "id": "repository-27",
    "source": "repository",
    "itexamNumber": 27,
    "chapter": 11,
    "topic": "Topic 11.4.1",
    "categories": [],
    "type": "single",
    "question": "Which type of IPv4 address is 192.168.16.255/24?",
    "options": [
      "network address",
      "private address",
      "broadcast address",
      "multicast address"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "V síti 192.168.16.0/24 má adresa 192.168.16.255 všechny hostitelské bity nastavené na 1, jedná se tedy o směrovanou všesměrovou (broadcast) adresu podsítě.",
    "explanation_en": "In the 192.168.16.0/24 network, 192.168.16.255 has all host bits set to 1, making it the subnet broadcast address."
  },
  {
    "id": "repository-28",
    "source": "repository",
    "itexamNumber": 28,
    "chapter": 12,
    "topic": "Topic 12.2.3",
    "categories": [],
    "type": "single",
    "question": "Which is the compressed format of the IPv6 address 2001:0db8:0000:0000:0ab8:0001:0000:1000?",
    "options": [
      "2001:db8::ab8:1:0:1000",
      "2001:db8::ab8:1::1000",
      "2001:db8:0:0:ab8:1::1000",
      "2001:db8:0:0:ab8::1:1000"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Zápis :: lze v IPv6 adrese použít pouze jednou (pro nejdelší souvislou řadu nulových bloků) a úvodní nuly v každém bloku se vypouštějí: 2001:db8::ab8:1:0:1000.",
    "explanation_en": "Double colons (::) can only be used once per IPv6 address for the longest run of all-zero hextets, and leading zeros are omitted: 2001:db8::ab8:1:0:1000."
  },
  {
    "id": "repository-30",
    "source": "repository",
    "itexamNumber": 30,
    "chapter": 12,
    "topic": "Topic 12.5.4",
    "categories": [],
    "type": "single",
    "question": "Which message is sent by an IPv6 host to dynamically obtain its IPv6 configuration from a router?",
    "options": [
      "Router Advertisement",
      "Router Solicitation",
      "Neighbor Advertisement",
      "Neighbor Solicitation"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "IPv6 stanice odešle zprávu ICMPv6 Router Solicitation (RS) na multicastovou adresu všech routerů (FF02::2), aby si vyžádala okamžitou odpověď Router Advertisement (RA).",
    "explanation_en": "An IPv6 host sends an ICMPv6 Router Solicitation (RS) message to FF02::2 to request an immediate Router Advertisement (RA) from local routers."
  },
  {
    "id": "repository-31",
    "source": "repository",
    "itexamNumber": 31,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many bits must be borrowed from the host portion of an address to accommodate a router with five connected networks?",
    "options": [
      "two",
      "three",
      "four",
      "five"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pro vytvoření alespoň 5 podsítí potřebujeme vypůjčit 3 bity z hostitelské části (2^3 = 8 podsítí; 2 bity by vytvořily jen 4 podsítě).",
    "explanation_en": "Borrowing 3 host bits creates 2^3 = 8 subnets, which is the minimum needed to support 5 connected networks."
  },
  {
    "id": "repository-32",
    "source": "repository",
    "itexamNumber": 32,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many host addresses are available on the 192.168.10.128/26 network?",
    "options": [
      "30",
      "32",
      "60",
      "62",
      "64"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Prefix /26 ponechává 6 hostitelských bitů (32 − 26 = 6), což poskytuje 2^6 − 2 = 62 použitelných hostitelských IP adres.",
    "explanation_en": "A /26 prefix leaves 6 host bits, providing 2^6 - 2 = 62 usable host IP addresses."
  },
  {
    "id": "repository-33",
    "source": "repository",
    "itexamNumber": 33,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The network administrator for a small advertising company has chosen to use the 192.168.5.96/27 network for internal LAN addressing. As shown in the exhibit, a static IP address is assigned to the company web server. However, the web server cannot access the Internet. The administrator verifies that local workstations with IP addresses that are assigned by a DHCP server can access the Internet, and the web server is able to ping local workstations. Which component is incorrectly configured?",
    "image": "images/repository/image2.jpeg",
    "options": [
      "subnet mask",
      "DNS address",
      "host IP address",
      "default gateway address"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Podsíť 192.168.5.96/27 zahrnuje adresy 192.168.5.97 až 192.168.5.126. Výchozí brána 192.168.5.1 leží mimo tuto podsíť, proto server nedosáhne do internetu.",
    "explanation_en": "The 192.168.5.96/27 subnet spans .97 to .126, so the configured default gateway 192.168.5.1 lies outside the server's local subnet."
  },
  {
    "id": "repository-34",
    "source": "repository",
    "itexamNumber": 34,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command can an administrator execute to determine what interface a router will use to reach remote networks?",
    "options": [
      "show arp",
      "show interfaces",
      "show ip route",
      "show protocols"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz show ip route zobrazí směrovací tabulku routeru včetně známých vzdálených sítí, adres dalšího skoku (next-hop) a výstupních rozhraní.",
    "explanation_en": "The show ip route command displays the router's routing table, showing known remote networks and the exit interfaces used to reach them."
  },
  {
    "id": "repository-35",
    "source": "repository",
    "itexamNumber": 35,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "When a network engineer enters the ping 127.0.0.1 command on a PC, what is being tested?",
    "options": [
      "connectivity to the default gateway",
      "connectivity to a remote host on the Internet",
      "the TCP/IP stack on the local host",
      "physical connectivity to the local switch"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Adresa 127.0.0.1 je adresa zpětné smyčky (loopback). Příkaz ping 127.0.0.1 ověřuje správnou funkčnost síťového zásobníku TCP/IP na lokálním počítači.",
    "explanation_en": "Pinging the loopback address 127.0.0.1 verifies that the internal TCP/IP protocol stack on the local host is functioning properly."
  },
  {
    "id": "repository-36",
    "source": "repository",
    "itexamNumber": 36,
    "chapter": 2,
    "topic": "Topic 2.4.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What will be the result of entering this configuration the next time a network administrator connects a console cable to the router and no additional commands have been entered?",
    "image": "images/repository/image3.png",
    "options": [
      "The administrator will be presented with the Router> prompt.",
      "The administrator will be required to enter Cisco123 before gaining access to the Router> prompt.",
      "The administrator will be required to enter Cisco234 before gaining access to the Router> prompt.",
      "The administrator will be required to enter Cisco789 before gaining access to the Router> prompt."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pod linkou line con 0 bylo nastaveno heslo Cisco789 a povoleno přihlášení příkazem login, proto router při připojení přes konzoli vyžádá heslo Cisco789.",
    "explanation_en": "Because password Cisco789 and the login command were configured under line con 0, the router will prompt for Cisco789 upon console connection."
  },
  {
    "id": "repository-37",
    "source": "repository",
    "itexamNumber": 37,
    "chapter": 14,
    "topic": "Topic 14.3.1",
    "categories": [],
    "type": "multiple",
    "question": "Which three items are contained in a UDP header? (Choose three.)",
    "options": [
      "Sequence Number",
      "Source Port",
      "Acknowledgment Number",
      "Destination Port",
      "Window Size",
      "Checksum"
    ],
    "correct": [
      1,
      3,
      5
    ],
    "explanation_cs": "Hlavička UDP má pouze 8 bajtů a obsahuje čtyři pole: Source Port, Destination Port, Length a Checksum. Sequence Number, Acknowledgment Number a Window Size patří do TCP.",
    "explanation_en": "A UDP header contains only four fields: Source Port, Destination Port, Length, and Checksum."
  },
  {
    "id": "repository-38",
    "source": "repository",
    "itexamNumber": 38,
    "chapter": 14,
    "topic": "Topic 14.5.3",
    "categories": [],
    "type": "single",
    "question": "What happens if the first packet of a TFTP transfer is lost?",
    "options": [
      "The TFTP client will wait indefinitely for the reply.",
      "The transport layer will retry the query if a reply is not received within a specific amount of time.",
      "The TFTP application will retry the query if a reply is not received within a specific amount of time.",
      "The router next hop or the default gateway will provide a reply with an error code."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Protože TFTP běží nad nespolehlivým protokolem UDP, opakování ztracených datagramů po vypršení časového limitu (timeoutu) zajišťuje samotná aplikace TFTP.",
    "explanation_en": "Because TFTP uses connectionless UDP, the TFTP application itself manages timeouts and retransmits unacknowledged requests."
  },
  {
    "id": "repository-39",
    "source": "repository",
    "itexamNumber": 39,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "Which range of port numbers is dynamically assigned by the source host operating system to identify client applications?",
    "options": [
      "0 to 255",
      "0 to 1023",
      "1024 to 49151",
      "49152 to 65535"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Dynamické (soukromé/efemérní) porty v rozsahu 49152 až 65535 přiděluje operační systém klientským relacím jako zdrojové porty.",
    "explanation_en": "Dynamic or private ports (49152 to 65535) are dynamically assigned by the client OS to identify outgoing application sessions."
  },
  {
    "id": "repository-40",
    "source": "repository",
    "itexamNumber": 40,
    "chapter": 14,
    "topic": "Topic 14.5.2",
    "categories": [],
    "type": "single",
    "question": "Which flag in the TCP header is used in response to a received FIN in order to terminate connectivity between two network devices?",
    "options": [
      "FIN",
      "ACK",
      "SYN",
      "RST"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Po přijetí segmentu s příznakem FIN odešle druhá strana potvrzení s příznakem ACK (a následně vlastní segment FIN pro ukončení svého směru přenosu).",
    "explanation_en": "When a device receives a TCP segment with the FIN flag set, it responds with a segment containing the ACK flag to acknowledge the termination request."
  },
  {
    "id": "repository-41",
    "source": "repository",
    "itexamNumber": 41,
    "chapter": 15,
    "topic": "Topic 15.2.1",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of the client-server model?",
    "options": [
      "The role of client and server is set on a per-request basis.",
      "Data is transferred without the use of a dedicated server.",
      "A device can function as both a client and a server simultaneously.",
      "The server is usually a dedicated host that stores information and provides services to many clients."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "V modelu klient-server vystupuje server jako vyhrazený uzel (daemon/služba), který uchovává data a poskytuje služby mnoha klientům současně.",
    "explanation_en": "In the client-server model, a dedicated server host stores information and responds to service requests from multiple clients."
  },
  {
    "id": "repository-43",
    "source": "repository",
    "itexamNumber": 43,
    "chapter": 15,
    "topic": "Topic 15.4.3",
    "categories": [],
    "type": "single",
    "question": "Which type of DNS resource record is used to identify an authoritative name server for a domain?",
    "options": [
      "A",
      "NS",
      "MX",
      "AAAA"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "DNS záznam typu NS (Name Server) určuje autoritativní jmenný server pro danou doménu.",
    "explanation_en": "An NS (Name Server) DNS resource record identifies an authoritative name server for a domain."
  },
  {
    "id": "repository-45",
    "source": "repository",
    "itexamNumber": 45,
    "chapter": 15,
    "topic": "Topic 15.4.5",
    "categories": [],
    "type": "single",
    "question": "Which message does an IPv4 host use to reply when it receives a DHCPOFFER message from a DHCP server?",
    "options": [
      "DHCPDISCOVER",
      "DHCPOFFER",
      "DHCPREQUEST",
      "DHCPACK"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "V procesu DHCP DORA klient po obdržení nabídky DHCPOFFER odešle všesměrovou zprávu DHCPREQUEST, kterou potvrzuje přijetí nabídky od zvoleného serveru.",
    "explanation_en": "Upon receiving a DHCPOFFER, the client broadcasts a DHCPREQUEST message to accept the offered lease from that server."
  },
  {
    "id": "repository-46",
    "source": "repository",
    "itexamNumber": 46,
    "chapter": 17,
    "topic": "Topic 17.2.2",
    "categories": [],
    "type": "single",
    "question": "What is a major factor to consider when choosing the appropriate switch for a small network?",
    "options": [
      "number and types of ports",
      "type of routing protocol supported",
      "number of serial interfaces",
      "support for NAT"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Při výběru přepínače (switche) pro malou síť je klíčový počet a typ portů (rychlost, metalické vs. optické SFP, podpora PoE).",
    "explanation_en": "When selecting a switch for a small network, key considerations include the number and types of ports (speed, copper/fiber, PoE)."
  },
  {
    "id": "repository-47",
    "source": "repository",
    "itexamNumber": 47,
    "chapter": 17,
    "topic": "Topic 17.5.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command is used on a Cisco router or switch to verify the Layer 1 and Layer 2 status of all interfaces along with their IP addresses?",
    "options": [
      "show ip route",
      "show ip interface brief",
      "show running-config",
      "show version"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz show ip interface brief přehledně vypíše všechna rozhraní, jejich IPv4 adresy, stav 1. vrstvy (Status) i stav 2. vrstvy (Protocol).",
    "explanation_en": "The show ip interface brief command summarizes all device interfaces, their IPv4 addresses, Layer 1 status, and Layer 2 protocol status."
  },
  {
    "id": "repository-49",
    "source": "repository",
    "itexamNumber": 49,
    "chapter": 16,
    "topic": "Topic 16.4.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "What is the effect of entering the login block-for 180 attempts 4 within 30 command on a router?",
    "options": [
      "All login attempts will be blocked for 30 seconds if 4 failed attempts occur within 180 seconds.",
      "All login attempts will be blocked for 180 seconds if 4 failed attempts occur within 30 seconds.",
      "Only Telnet logins will be blocked for 180 seconds after 4 failed attempts.",
      "The router will reboot after 4 failed login attempts within 30 seconds."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz login block-for 180 attempts 4 within 30 zablokuje na 180 sekund další pokusy o přihlášení, pokud dojde ke 4 neúspěšným pokusům během 30 sekund.",
    "explanation_en": "The command login block-for 180 attempts 4 within 30 blocks login attempts for 180 seconds if 4 failed attempts occur within a 30-second window."
  },
  {
    "id": "repository-53",
    "source": "repository",
    "itexamNumber": 53,
    "chapter": 3,
    "topic": "Topic 3.2.4",
    "categories": [],
    "type": "single",
    "question": "What delivery method is used to transmit information to one or more end devices, but not all devices on the network?",
    "options": [
      "unicast",
      "multicast",
      "broadcast",
      "anycast"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Multicast doručuje zprávu vybrané skupině cílových hostitelů najednou, nikoliv všem zařízením v síti (což je broadcast).",
    "explanation_en": "Multicast delivers a single message simultaneously to a specific group of destination hosts rather than all hosts on the network."
  },
  {
    "id": "repository-54",
    "source": "repository",
    "itexamNumber": 54,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Consider the IP address of 192.168.10.0/24 that has been assigned to a high school building. The largest network in this building has 100 devices. If 192.168.10.0 is the network number for the largest network, what would be the network number for the next largest network that has 40 devices?",
    "image": "images/repository/image4.jpeg",
    "options": [
      "192.168.10.128",
      "192.168.10.192",
      "192.168.10.224",
      "192.168.10.240"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Největší síť (100 hostů) potřebuje prefix /25 (adresy 192.168.10.0 až 192.168.10.127). Následující síť pro 40 hostů tedy začíná na adrese 192.168.10.128 (/26).",
    "explanation_en": "The largest LAN (100 hosts) requires a /25 block (192.168.10.0–192.168.10.127), so the next subnet for 40 hosts begins at 192.168.10.128 (/26)."
  },
  {
    "id": "repository-55",
    "source": "repository",
    "itexamNumber": 55,
    "chapter": 4,
    "topic": "Topic 4.5.2",
    "categories": [],
    "type": "single",
    "question": "Which type of fiber-optic cable is used for long-distance communications and uses lasers as a light source?",
    "options": [
      "multimode",
      "single-mode",
      "UTP",
      "STP"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Jednovidové optické vlákno (single-mode fiber) má velmi úzké jádro, využívá laser jako zdroj světla a umožňuje přenosy na velmi velké vzdálenosti s minimálním rozptylem.",
    "explanation_en": "Single-mode fiber-optic cable uses a laser light source and a very small core to transmit data over long distances with minimal dispersion."
  },
  {
    "id": "repository-56",
    "source": "repository",
    "itexamNumber": 56,
    "chapter": 5,
    "topic": "Topic 5.1.3",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What is the binary equivalent of the decimal number 232?",
    "options": [
      "11101000",
      "11011000",
      "11100100",
      "11110000"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Rozklad čísla 232 na mocniny dvojky: 128 + 64 + 32 + 8 = 232, což v binární soustavě odpovídá zápisu 11101000.",
    "explanation_en": "232 equals 128 + 64 + 32 + 8, which converts to 11101000 in binary."
  },
  {
    "id": "repository-57",
    "source": "repository",
    "itexamNumber": 57,
    "chapter": 5,
    "topic": "Topic 5.2.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What is the dotted-decimal representation of the IPv4 address 11001011.00000000.01110001.11010011?",
    "options": [
      "192.0.2.199",
      "198.51.100.201",
      "203.0.113.211",
      "209.165.201.223"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Převod jednotlivých oktetů: 11001011 = 203, 00000000 = 0, 01110001 = 113, 11010011 = 211 -> 203.0.113.211.",
    "explanation_en": "Converting each octet from binary to decimal yields 203.0.113.211."
  },
  {
    "id": "repository-58",
    "source": "repository",
    "itexamNumber": 58,
    "chapter": 5,
    "topic": "Topic 5.3.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What is the hexadecimal equivalent of the decimal number 254?",
    "options": [
      "FE",
      "EF",
      "FF",
      "FD"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Číslo 254 = 15 × 16 + 14. V šestnáctkové soustavě je 15 = F a 14 = E, tedy FE.",
    "explanation_en": "254 equals (15 × 16) + 14, which is FE in hexadecimal."
  },
  {
    "id": "repository-60",
    "source": "repository",
    "itexamNumber": 60,
    "chapter": 7,
    "topic": "Topic 7.2.4",
    "categories": [],
    "type": "single",
    "question": "Which multicast MAC address corresponds to the IPv4 multicast address 224.0.0.5?",
    "options": [
      "01-00-5E-00-00-05",
      "01-00-5E-05-00-00",
      "FF-FF-FF-FF-FF-FF",
      "33-33-00-00-00-05"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "IPv4 multicastová MAC adresa začíná prefixem 01-00-5E a doplní se posledními 23 bity IPv4 adresy: 01-00-5E-00-00-05.",
    "explanation_en": "IPv4 multicast MAC addresses begin with 01-00-5E followed by the lower 23 bits of the IPv4 address, yielding 01-00-5E-00-00-05."
  },
  {
    "id": "repository-61",
    "source": "repository",
    "itexamNumber": 61,
    "chapter": 7,
    "topic": "Topic 7.4.3",
    "categories": [],
    "type": "single",
    "question": "Which switching method reads the first 64 bytes of a frame before forwarding it?",
    "options": [
      "fast-forward",
      "fragment-free",
      "store-and-forward",
      "adaptive cut-through"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Metoda fragment-free (varianta cut-through) načte prvních 64 bajtů rámce, čímž zachytí a odfiltruje většinu kolizních fragmentů (runt frames) před přeposláním.",
    "explanation_en": "Fragment-free switching reads the first 64 bytes of a frame before forwarding to filter out most collision fragments (runt frames)."
  },
  {
    "id": "repository-62",
    "source": "repository",
    "itexamNumber": 62,
    "chapter": 1,
    "topic": "Topic 1.4.2",
    "categories": [],
    "type": "single",
    "question": "Which technology allows devices to connect to a LAN using existing electrical wiring?",
    "options": [
      "wireless",
      "DSL",
      "powerline",
      "cable"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Technologie Powerline (PLC) využívá stávající elektrické rozvody v budově k přenosu síťových dat mezi adaptéry.",
    "explanation_en": "Powerline networking uses existing electrical wiring in a home or building to transmit LAN data."
  },
  {
    "id": "repository-63",
    "source": "repository",
    "itexamNumber": 63,
    "chapter": 1,
    "topic": "Topic 1.5.2",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of cloud computing?",
    "options": [
      "It requires every business to maintain its own private data center.",
      "It provides on-demand access to shared pools of configurable computing resources over the Internet.",
      "It eliminates the need for network connectivity.",
      "It only supports local storage on user workstations."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Cloud computing umožňuje přístup na vyžádání (on-demand) ke sdíleným výpočetním prostředkům, úložištím a aplikacím přes síť.",
    "explanation_en": "Cloud computing delivers on-demand network access to a shared pool of configurable computing resources such as servers, storage, and applications."
  },
  {
    "id": "repository-64",
    "source": "repository",
    "itexamNumber": 64,
    "chapter": 2,
    "topic": "Topic 2.5.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command saves the active configuration in RAM to NVRAM on a Cisco device?",
    "options": [
      "copy startup-config running-config",
      "copy running-config startup-config",
      "copy running-config flash",
      "reload"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz copy running-config startup-config uloží aktuální běžící konfiguraci z paměti RAM do energeticky nezávislé paměti NVRAM.",
    "explanation_en": "The copy running-config startup-config command saves the active configuration in RAM to non-volatile NVRAM."
  },
  {
    "id": "repository-66",
    "source": "repository",
    "itexamNumber": 66,
    "chapter": 3,
    "topic": "Topic 3.4.2",
    "categories": [],
    "type": "single",
    "question": "Which organization is responsible for assigning IP addresses, domain names, and protocol parameters?",
    "options": [
      "IEEE",
      "IANA",
      "EIA",
      "TIA"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Organizace IANA (Internet Assigned Numbers Authority) spravuje přidělování IP adres, kořenových zón DNS a čísel portů/protokolů.",
    "explanation_en": "IANA (Internet Assigned Numbers Authority) oversees global IP address allocation, DNS root zone management, and protocol parameter assignments."
  },
  {
    "id": "repository-67",
    "source": "repository",
    "itexamNumber": 67,
    "chapter": 4,
    "topic": "Topic 4.1.2",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of the OSI physical layer?",
    "options": [
      "controlling access to the media",
      "transmitting raw bits over the physical medium",
      "performing error detection on received frames",
      "exchanging frames between nodes over local media"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Fyzická vrstva (1. vrstva modelu OSI) přenáší jednotlivé bity po přenosovém médiu ve formě elektrických, světelných nebo rádiových signálů.",
    "explanation_en": "The OSI physical layer transmits raw bits across a physical medium using electrical, optical, or radio signals."
  },
  {
    "id": "repository-68",
    "source": "repository",
    "itexamNumber": 68,
    "chapter": 6,
    "topic": "Topic 6.2.4",
    "categories": [],
    "type": "single",
    "question": "Which physical topology connects all nodes to a central device such as a switch?",
    "options": [
      "bus",
      "ring",
      "star",
      "mesh"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Hvězdicová topologie (star) připojuje každé koncové zařízení samostatným kabelem k centrálnímu prvku, například k přepínači.",
    "explanation_en": "In a star physical topology, each end device connects directly to a central networking device such as a switch."
  },
  {
    "id": "repository-69",
    "source": "repository",
    "itexamNumber": 69,
    "chapter": 8,
    "topic": "Topic 8.5.3",
    "categories": [],
    "type": "single",
    "question": "What does the routing table code C indicate in Cisco IOS?",
    "options": [
      "a static route",
      "a directly connected network",
      "a dynamic route learned via OSPF",
      "a default route"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Kód C (Connected) ve směrovací tabulce Cisco IOS označuje přímo připojenou síť na aktivním rozhraní routeru.",
    "explanation_en": "The routing table code C indicates a directly connected network on an active router interface."
  },
  {
    "id": "repository-70",
    "source": "repository",
    "itexamNumber": 70,
    "chapter": 10,
    "topic": "Topic 10.1.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command activates an interface on a Cisco router?",
    "options": [
      "enable",
      "no shutdown",
      "activate",
      "interface up"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Rozhraní routeru Cisco jsou ve výchozím stavu administrativně vypnutá; zapnou se v režimu konfigurace rozhraní příkazem no shutdown.",
    "explanation_en": "Router interfaces are administratively down by default and are enabled with the no shutdown interface configuration command."
  },
  {
    "id": "repository-71",
    "source": "repository",
    "itexamNumber": 71,
    "chapter": 11,
    "topic": "Topic 11.2.2",
    "categories": [],
    "type": "multiple",
    "question": "Which three blocks of addresses are defined by RFC 1918 for private network use? (Choose three.)",
    "options": [
      "10.0.0.0/8",
      "127.0.0.0/8",
      "169.254.0.0/16",
      "172.16.0.0/12",
      "192.168.0.0/16",
      "224.0.0.0/4"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "RFC 1918 vyčleňuje tři rozsahy privátních IPv4 adres: 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0–172.31.255.255) a 192.168.0.0/16.",
    "explanation_en": "RFC 1918 defines three private IPv4 address ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16."
  },
  {
    "id": "repository-72",
    "source": "repository",
    "itexamNumber": 72,
    "chapter": 17,
    "topic": "Topic 17.5.5",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A network technician suspects that a particular network connection between two Cisco switches is having a duplex mismatch. Which command would the technician use to see the Layer 1 and Layer 2 details of a switch port?",
    "options": [
      "show mac-address-table",
      "show ip interface brief",
      "show interfaces",
      "show running-config"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz show interfaces zobrazí podrobné parametry 1. a 2. vrstvy každého portu, včetně aktuálního nastavení rychlosti (speed), duplexu a chybových čítačů.",
    "explanation_en": "The show interfaces command displays detailed Layer 1 and Layer 2 port status, including speed, duplex mode, and interface error counters."
  },
  {
    "id": "repository-73",
    "source": "repository",
    "itexamNumber": 73,
    "chapter": 12,
    "topic": "Topic 12.2.2",
    "categories": [],
    "type": "single",
    "question": "How many bits are in an IPv6 address?",
    "options": [
      "32",
      "48",
      "64",
      "128"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "IPv6 adresa má délku 128 bitů a zapisuje se jako osm skupin po čtyřech hexadecimálních číslicích (hextetech).",
    "explanation_en": "An IPv6 address is 128 bits long, written as eight 16-bit hexadecimal hextets."
  },
  {
    "id": "repository-74",
    "source": "repository",
    "itexamNumber": 74,
    "chapter": 2,
    "topic": "Topic 2.2.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the description with the associated IOS mode. (Not all options are used.)",
    "pairs": [
      {
        "left": "limited number of basic monitoring commands",
        "right": "user EXEC mode"
      },
      {
        "left": "the first entrance into the CLI of an IOS device",
        "right": "user EXEC mode"
      },
      {
        "left": "accessed by entering the enable command",
        "right": "privileged EXEC mode"
      },
      {
        "left": "identified by a prompt ending with the # character",
        "right": "privileged EXEC mode"
      },
      {
        "left": "changes made affect the operation of the device as a whole",
        "right": "global configuration mode"
      },
      {
        "left": "accessed by entering the configure terminal command",
        "right": "global configuration mode"
      }
    ],
    "extraLeft": [
      "used to enable the password for vty lines"
    ],
    "extraChoices": [],
    "explanation_cs": "User EXEC (>) je výchozí režim při vstupu do CLI s omezenou sadou monitorovacích příkazů. Privileged EXEC (#) se aktivuje příkazem enable. Global configuration mode (config)# se spouští příkazem configure terminal a mění chování celého zařízení.",
    "explanation_en": "User EXEC mode is the initial CLI mode with limited monitoring commands; privileged EXEC mode is entered via 'enable' and ends with '#'; global configuration mode is entered via 'configure terminal' and affects the entire device."
  },
  {
    "id": "repository-75",
    "source": "repository",
    "itexamNumber": 75,
    "chapter": 8,
    "topic": "Topic 8.5.4",
    "categories": [
      "exhibit",
      "matching"
    ],
    "type": "matching",
    "question": "Refer to the exhibit. Match the packets with their destination IP address to the exiting interfaces on the router. (Not all targets are used.)",
    "image": "images/repository/image7.jpeg",
    "pairs": [
      {
        "left": "packets with destination of 172.17.6.15",
        "right": "FastEthernet0/0"
      },
      {
        "left": "packets with destination of 172.17.14.8",
        "right": "FastEthernet0/1"
      },
      {
        "left": "packets with destination of 172.17.8.20",
        "right": "Serial0/0/0"
      },
      {
        "left": "packets with destination of 172.17.10.5",
        "right": "FastEthernet1/1"
      },
      {
        "left": "packets with destination of 172.17.12.10",
        "right": "FastEthernet1/0"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Podle směrovací tabulky: 172.17.6.0/24 odchází přes FastEthernet0/0, 172.17.14.0/24 přes FastEthernet0/1, 172.17.10.0/24 přes FastEthernet1/1, 172.17.12.0/24 přes FastEthernet1/0 a pro 172.17.8.20 se použije výchozí cesta 0.0.0.0/0 přes Serial0/0/0.",
    "explanation_en": "From the routing table: 172.17.6.15 exits FastEthernet0/0, 172.17.14.8 exits FastEthernet0/1, 172.17.10.5 exits FastEthernet1/1, 172.17.12.10 exits FastEthernet1/0, and 172.17.8.20 uses the default route via Serial0/0/0."
  },
  {
    "id": "repository-76",
    "source": "repository",
    "itexamNumber": 76,
    "chapter": 13,
    "topic": "Topic 13.2.2",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. An administrator is testing connectivity to a remote device with the IP address 10.1.1.1. What does the output of this command indicate?",
    "image": "images/repository/image9.png",
    "options": [
      "Connectivity to the remote device was successful.",
      "A router along the path did not have a route to the destination.",
      "The ping packet was blocked by a security device along the path.",
      "The connection timed out while waiting for a reply from the remote device."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Znak 'U' ve výpisu příkazu ping v Cisco IOS znamená přijetí zprávy ICMP Destination Unreachable — některý směrovač na trase nemá záznam pro cílovou síť.",
    "explanation_en": "The 'U' character in Cisco IOS ping output indicates that an ICMP Destination Unreachable message was received because a router along the path lacked a route to the destination."
  },
  {
    "id": "repository-77",
    "source": "repository",
    "itexamNumber": 77,
    "chapter": 13,
    "topic": "Topic 13.1.2",
    "categories": [],
    "type": "single",
    "question": "Which ICMP message is used by the ping utility to test connectivity between two hosts?",
    "options": [
      "Echo Request and Echo Reply",
      "Destination Unreachable",
      "Time Exceeded",
      "Router Advertisement"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Nástroj ping ověřuje dosažitelnost cíle odesláním zprávy ICMP Echo Request a čekáním na odpověď ICMP Echo Reply.",
    "explanation_en": "The ping utility tests end-to-end reachability by sending an ICMP Echo Request and waiting for an ICMP Echo Reply."
  },
  {
    "id": "repository-78",
    "source": "repository",
    "itexamNumber": 78,
    "chapter": 14,
    "topic": "Topic 14.5.1",
    "categories": [],
    "type": "single",
    "question": "What is the correct sequence of TCP flags used during a TCP three-way handshake?",
    "options": [
      "SYN, SYN-ACK, ACK",
      "SYN, ACK, FIN",
      "ACK, SYN-ACK, SYN",
      "FIN, ACK, FIN-ACK"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Třícestné navázání spojení TCP (three-way handshake) probíhá výměnou segmentů s příznaky SYN $\rightarrow$ SYN-ACK $\rightarrow$ ACK.",
    "explanation_en": "A TCP three-way handshake establishes a session using the sequence SYN, SYN-ACK, and ACK."
  },
  {
    "id": "repository-79",
    "source": "repository",
    "itexamNumber": 79,
    "chapter": 14,
    "topic": "Topic 14.4.3",
    "categories": [],
    "type": "single",
    "question": "Which well-known port number is used by HTTPS?",
    "options": [
      "80",
      "110",
      "143",
      "443"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Šifrovaný webový protokol HTTPS standardně naslouchá na dobře známém portu TCP 443.",
    "explanation_en": "HTTPS uses well-known TCP port 443 for encrypted web communications."
  },
  {
    "id": "repository-80",
    "source": "repository",
    "itexamNumber": 80,
    "chapter": 15,
    "topic": "Topic 15.4.5",
    "categories": [],
    "type": "single",
    "question": "What is the correct order of DHCPv4 messages exchanged between a client and a server?",
    "options": [
      "DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, DHCPACK",
      "DHCPOFFER, DHCPDISCOVER, DHCPREQUEST, DHCPACK",
      "DHCPREQUEST, DHCPDISCOVER, DHCPOFFER, DHCPACK",
      "DHCPDISCOVER, DHCPREQUEST, DHCPOFFER, DHCPACK"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Přidělení adresy přes DHCPv4 probíhá ve čtyřech krocích (DORA): DHCPDISCOVER $\rightarrow$ DHCPOFFER $\rightarrow$ DHCPREQUEST $\rightarrow$ DHCPACK.",
    "explanation_en": "DHCPv4 address assignment follows the DORA sequence: DHCPDISCOVER, DHCPOFFER, DHCPREQUEST, and DHCPACK."
  },
  {
    "id": "repository-81",
    "source": "repository",
    "itexamNumber": 81,
    "chapter": 16,
    "topic": "Topic 16.2.3",
    "categories": [],
    "type": "single",
    "question": "Which type of attack involves an attacker intercepting and possibly altering communication between two devices without their knowledge?",
    "options": [
      "man-in-the-middle",
      "denial-of-service",
      "reconnaissance",
      "password attack"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Útok typu man-in-the-middle (MITM) spočívá v tajném zachycování a případné modifikaci komunikace mezi dvěma účastníky.",
    "explanation_en": "A man-in-the-middle (MITM) attack occurs when an attacker secretly intercepts and potentially alters communication between two parties."
  },
  {
    "id": "repository-82",
    "source": "repository",
    "itexamNumber": 82,
    "chapter": 16,
    "topic": "Topic 16.4.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command generates RSA encryption keys on a Cisco router to support SSH?",
    "options": [
      "crypto key generate rsa",
      "ip ssh version 2",
      "transport input ssh",
      "service password-encryption"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Asymetrické klíče RSA potřebné pro šifrování spojení SSH se v globální konfiguraci generují příkazem crypto key generate rsa.",
    "explanation_en": "The crypto key generate rsa command creates the RSA key pair required to enable SSH on a Cisco device."
  },
  {
    "id": "repository-83",
    "source": "repository",
    "itexamNumber": 83,
    "chapter": 2,
    "topic": "Topic 2.4.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A network administrator is configuring access control to switch SW1. If the administrator has already logged into a Telnet session on the switch, which password is needed to access privileged EXEC mode?",
    "image": "images/repository/image10.jpeg",
    "options": [
      "letmein",
      "secretin",
      "lineconin",
      "linevtyin"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pokud jsou nakonfigurována obě hesla (enable password i enable secret), Cisco IOS vždy vyžaduje silnější šifrované heslo enable secret, tedy secretin.",
    "explanation_en": "When both enable password and enable secret are configured, Cisco IOS always requires the enable secret password, which is secretin."
  },
  {
    "id": "repository-85",
    "source": "repository",
    "itexamNumber": 85,
    "chapter": 1,
    "topic": "Topic 1.3.2",
    "categories": [],
    "type": "single",
    "question": "What is an intranet?",
    "options": [
      "a worldwide collection of interconnected networks",
      "a private connection of LANs and WANs that belongs to an organization and is accessible only by its members",
      "a network connection that provides secure access to individuals who work for a different organization",
      "a public wireless hotspot network"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Intranet je soukromá síť LAN/WAN patřící jedné organizaci, navržená tak, aby byla přístupná pouze jejím zaměstnancům a oprávněným členům.",
    "explanation_en": "An intranet is a private collection of LANs and WANs belonging to an organization and accessible only to authorized internal users."
  },
  {
    "id": "repository-86",
    "source": "repository",
    "itexamNumber": 86,
    "chapter": 2,
    "topic": "Topic 2.3.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which keystroke combination completes a partially typed command in Cisco IOS CLI?",
    "options": [
      "Tab",
      "Ctrl-C",
      "Ctrl-Z",
      "Esc"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Klávesa Tab v rozhraní Cisco IOS automaticky doplní zbytek jednoznačně zadaného příkazu nebo klíčového slova.",
    "explanation_en": "Pressing the Tab key in the Cisco IOS CLI completes the remainder of a partially typed command."
  },
  {
    "id": "repository-88",
    "source": "repository",
    "itexamNumber": 88,
    "chapter": 3,
    "topic": "Topic 3.6.3",
    "categories": [],
    "type": "single",
    "question": "What is the process of placing one message format inside another message format?",
    "options": [
      "encoding",
      "encapsulation",
      "segmentation",
      "multiplexing"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Zapouzdření (encapsulation) je proces vkládání jedné datové jednotky do jiné (přidávání hlaviček a závěrů při sestupu vrstvami síťového modelu).",
    "explanation_en": "Encapsulation is the process of placing one message format inside another by adding protocol headers and trailers down the stack."
  },
  {
    "id": "repository-89",
    "source": "repository",
    "itexamNumber": 89,
    "chapter": 4,
    "topic": "Topic 4.3.2",
    "categories": [],
    "type": "single",
    "question": "Which type of copper cable provides protection against EMI and RFI by surrounding wire pairs with metallic foil or braided shielding?",
    "options": [
      "UTP",
      "STP",
      "single-mode fiber",
      "multimode fiber"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Stíněná kroucená dvojlinka (STP) chrání vodiče před elektromagnetickým (EMI) a vysokofrekvenčním (RFI) rušením pomocí kovové fólie nebo opletení.",
    "explanation_en": "Shielded twisted-pair (STP) cabling uses metallic foil or braided shielding to protect signals against EMI and RFI."
  },
  {
    "id": "repository-91",
    "source": "repository",
    "itexamNumber": 91,
    "chapter": 6,
    "topic": "Topic 6.2.3",
    "categories": [],
    "type": "single",
    "question": "Which WAN topology provides high availability by connecting every site directly to every other site?",
    "options": [
      "hub-and-spoke",
      "point-to-point",
      "full mesh",
      "star"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Topologie úplného propojení (full mesh) spojuje každou lokalitu přímo s každou další, což zajišťuje nejvyšší dostupnost a odolnost proti výpadkům.",
    "explanation_en": "A full mesh WAN topology interconnects every site directly to every other site, maximizing redundancy and availability."
  },
  {
    "id": "repository-92",
    "source": "repository",
    "itexamNumber": 92,
    "chapter": 7,
    "topic": "Topic 7.2.2",
    "categories": [],
    "type": "single",
    "question": "Which two components make up an Ethernet MAC address? (Choose two.)",
    "options": [
      "OUI",
      "network portion",
      "vendor assigned",
      "host portion",
      "subnet ID"
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "48bitová MAC adresa se skládá z prvních 24 bitů identifikujících výrobce (OUI) a zbývajících 24 bitů přidělených výrobcem (vendor assigned).",
    "explanation_en": "A 48-bit MAC address consists of a 24-bit Organizationally Unique Identifier (OUI) followed by a 24-bit vendor-assigned value."
  },
  {
    "id": "repository-93",
    "source": "repository",
    "itexamNumber": 93,
    "chapter": 8,
    "topic": "Topic 8.1.4",
    "categories": [],
    "type": "single",
    "question": "Why is IP described as media independent?",
    "options": [
      "IP packets are not affected by the type of physical medium carrying them.",
      "IP automatically repairs corrupted bits on copper cables.",
      "IP establishes a dedicated circuit before sending packets.",
      "IP always uses the same frame header regardless of the physical layer."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Nezávislost na médiu znamená, že paket IP může cestovat po metalických kabelech, optických vláknech i bezdrátových sítích bez změny samotného IP paketu.",
    "explanation_en": "IP is media independent because IP packets can traverse copper, fiber-optic, and wireless media without altering the Layer 3 packet."
  },
  {
    "id": "repository-94",
    "source": "repository",
    "itexamNumber": 94,
    "chapter": 9,
    "topic": "Topic 9.2.6",
    "categories": [],
    "type": "single",
    "question": "What happens to dynamic entries in an ARP cache over time if they are not used?",
    "options": [
      "They remain permanently until the device reboots.",
      "They expire and are removed after a specified period of time.",
      "They are converted into static ARP entries.",
      "They are backed up to NVRAM."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Dynamické záznamy v ARP tabulce mají omezenou dobu platnosti (ARP cache timer) a při nečinnosti jsou automaticky odstraněny.",
    "explanation_en": "Dynamic ARP cache entries have a limited lifetime and are automatically removed after the ARP cache timer expires."
  },
  {
    "id": "repository-95",
    "source": "repository",
    "itexamNumber": 95,
    "chapter": 10,
    "topic": "Topic 10.1.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command sets a descriptive text label on a router interface?",
    "options": [
      "banner motd",
      "hostname",
      "description",
      "label"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz description v režimu konfigurace rozhraní slouží k uložení textového popisu linky nebo připojené sítě.",
    "explanation_en": "The description interface configuration command adds a descriptive text label to document the interface connection."
  },
  {
    "id": "repository-97",
    "source": "repository",
    "itexamNumber": 97,
    "chapter": 11,
    "topic": "Topic 11.2.4",
    "categories": [],
    "type": "single",
    "question": "Which IPv4 address range is reserved for Automatic Private IP Addressing (APIPA) when a Windows DHCP client cannot contact a DHCP server?",
    "options": [
      "127.0.0.0/8",
      "169.254.0.0/16",
      "172.16.0.0/12",
      "192.168.0.0/16"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pokud stanice s Windows nenajde DHCP server, automaticky si přiřadí link-local IPv4 adresu APIPA z rozsahu 169.254.0.0/16.",
    "explanation_en": "When a Windows DHCP client fails to reach a DHCP server, it assigns itself an APIPA address from the 169.254.0.0/16 range."
  },
  {
    "id": "repository-98",
    "source": "repository",
    "itexamNumber": 98,
    "chapter": 12,
    "topic": "Topic 12.4.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command configures a static IPv6 global unicast address on a router interface?",
    "options": [
      "ip address 2001:db8:acad:1::1/64",
      "ipv6 address 2001:db8:acad:1::1/64",
      "ipv6 address 2001:db8:acad:1::1 link-local",
      "ipv6 unicast-routing"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Globální unicast IPv6 adresa se na rozhraní nastavuje příkazem ipv6 address <adresa>/<prefix>.",
    "explanation_en": "A global unicast IPv6 address is configured on an interface using the ipv6 address <address>/<prefix-length> command."
  },
  {
    "id": "repository-99",
    "source": "repository",
    "itexamNumber": 99,
    "chapter": 12,
    "topic": "Topic 12.7.2",
    "categories": [],
    "type": "single",
    "question": "Which IPv6 multicast address represents all IPv6-enabled nodes on the local link?",
    "options": [
      "FF02::1",
      "FF02::2",
      "FF02::5",
      "FF02::1:FF00:0"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Multicastová adresa FF02::1 (all-nodes multicast group) oslovuje všechna zařízení s aktivním IPv6 na lokální lince.",
    "explanation_en": "The IPv6 multicast address FF02::1 targets all IPv6-enabled nodes on the local link."
  },
  {
    "id": "repository-100",
    "source": "repository",
    "itexamNumber": 100,
    "chapter": 13,
    "topic": "Topic 13.1.4",
    "categories": [],
    "type": "single",
    "question": "Which ICMPv6 message is sent by a router to inform hosts on the local network of the IPv6 network prefix and prefix length?",
    "options": [
      "Router Solicitation",
      "Router Advertisement",
      "Neighbor Solicitation",
      "Neighbor Advertisement"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Zprávy ICMPv6 Router Advertisement (RA) pravidelně rozesílají IPv6 routery a oznamují v nich síťový prefix, délku prefixu a parametry výchozí brány.",
    "explanation_en": "ICMPv6 Router Advertisement (RA) messages are sent by routers to advertise the IPv6 network prefix, prefix length, and default gateway info."
  },
  {
    "id": "repository-101",
    "source": "repository",
    "itexamNumber": 101,
    "chapter": 14,
    "topic": "Topic 14.2.2",
    "categories": [],
    "type": "multiple",
    "question": "Which three features are provided by TCP to ensure reliable delivery? (Choose three.)",
    "options": [
      "establishing a session",
      "connectionless delivery",
      "same-order delivery",
      "best-effort forwarding",
      "flow control",
      "broadcast transmission"
    ],
    "correct": [
      0,
      2,
      4
    ],
    "explanation_cs": "TCP zajišťuje spolehlivost navázáním relace (three-way handshake), seřazením segmentů ve správném pořadí a řízením toku dat (flow control).",
    "explanation_en": "TCP provides reliability through session establishment, ordered delivery of segments, and flow control."
  },
  {
    "id": "repository-102",
    "source": "repository",
    "itexamNumber": 102,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many usable IP addresses are available on the 192.168.1.0/27 network?",
    "options": [
      "256",
      "254",
      "62",
      "30",
      "16",
      "32"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Prefix /27 ponechává 32 - 27 = 5 hostitelských bitů. Počet použitelných IPv4 adres je 2^5 - 2 = 30.",
    "explanation_en": "A /27 prefix leaves 5 host bits (32 - 27 = 5), providing 2^5 - 2 = 30 usable host IPv4 addresses."
  },
  {
    "id": "repository-103",
    "source": "repository",
    "itexamNumber": 103,
    "chapter": 3,
    "topic": "Topic 3.6.1",
    "categories": [],
    "type": "single",
    "question": "What is the process of dividing a data stream into smaller pieces before transmission?",
    "options": [
      "segmentation",
      "encapsulation",
      "encoding",
      "flow control"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Segmentace je proces rozdělení datového proudu na menší části (segmenty) před jejich přenosem po síti.",
    "explanation_en": "Segmentation is the process of dividing a large data stream into smaller pieces before transmission."
  },
  {
    "id": "repository-104",
    "source": "repository",
    "itexamNumber": 104,
    "chapter": 11,
    "topic": "Topic 11.1.2",
    "categories": [],
    "type": "single",
    "question": "When IPv4 addressing is manually configured on a web server, which property of the IPv4 configuration identifies the network and host portion for an IPv4 address?",
    "options": [
      "DNS server address",
      "subnet mask",
      "default gateway",
      "DHCP server address"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Maska podsítě (subnet mask) určuje, která část IPv4 adresy označuje síť (network portion) a která konkrétního hostitele (host portion).",
    "explanation_en": "The subnet mask identifies which bits of an IPv4 address represent the network portion and which bits represent the host portion."
  },
  {
    "id": "repository-105",
    "source": "repository",
    "itexamNumber": 105,
    "chapter": 15,
    "topic": "Topic 15.2.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two roles can a computer assume in a peer-to-peer network where a file is being shared between two computers? (Choose two.)",
    "options": [
      "client",
      "master",
      "server",
      "slave",
      "transient"
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "V síti peer-to-peer může každý počítač vystupovat současně nebo střídavě v roli klienta (žádá o data) i serveru (poskytuje data).",
    "explanation_en": "In a peer-to-peer network, a computer can act as both a client and a server when sharing files."
  },
  {
    "id": "repository-107",
    "source": "repository",
    "itexamNumber": 107,
    "chapter": 15,
    "topic": "Topic 15.2.2",
    "categories": [],
    "type": "single",
    "question": "What is one difference between the client-server and peer-to-peer network models?",
    "options": [
      "Only in the client-server model can file transfers occur.",
      "Every device in a peer-to-peer network can function as a client or a server.",
      "A peer-to-peer network transfers data faster than a transfer using a client-server network.",
      "A data transfer that uses a device serving in a client role requires that a dedicated server be present."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Na rozdíl od modelu klient-server může v síti peer-to-peer každé zařízení plnit roli klienta i serveru bez vyhrazeného centrálního serveru.",
    "explanation_en": "Unlike the client-server model, every device in a peer-to-peer network can function as either a client or a server."
  },
  {
    "id": "repository-108",
    "source": "repository",
    "itexamNumber": 108,
    "chapter": 15,
    "topic": "Topic 15.3.2",
    "categories": [],
    "type": "single",
    "question": "What is the function of the HTTP GET message?",
    "options": [
      "to request an HTML page from a web server",
      "to send error information from a web server to a web client",
      "to upload content to a web server from a web client",
      "to retrieve client email from an email server using TCP port 110"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Zpráva HTTP GET slouží k vyžádání dat (např. HTML stránky nebo obrázku) z webového serveru.",
    "explanation_en": "An HTTP GET message is sent by a client to request an HTML page or other resource from a web server."
  },
  {
    "id": "repository-109",
    "source": "repository",
    "itexamNumber": 109,
    "chapter": 15,
    "topic": "Topic 15.2.1",
    "categories": [],
    "type": "single",
    "question": "Which networking model is being used when an author uploads one chapter document to a file server of a book publisher?",
    "options": [
      "peer-to-peer",
      "master-slave",
      "client/server",
      "point-to-point"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Nahrávání souboru na centrální souborový server vydavatelství využívá síťový model klient/server.",
    "explanation_en": "Uploading a document from a workstation to a publisher's dedicated file server uses the client/server networking model."
  },
  {
    "id": "repository-110",
    "source": "repository",
    "itexamNumber": 110,
    "chapter": 15,
    "topic": "Topic 15.4.1",
    "categories": [],
    "type": "single",
    "question": "What network service resolves the URL entered on a PC to the IP address of the destination server?",
    "options": [
      "DNS",
      "DHCP",
      "FTP",
      "SNMP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Služba DNS (Domain Name System) překládá čitelná doménová jména (URL) na cílové IP adresy serverů.",
    "explanation_en": "DNS (Domain Name System) resolves human-readable domain names into the corresponding destination IP addresses."
  },
  {
    "id": "repository-111",
    "source": "repository",
    "itexamNumber": 111,
    "chapter": 17,
    "topic": "Topic 17.5.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A network engineer is analyzing reports from a recently performed network baseline. Which situation would depict a possible latency issue?",
    "options": [
      "a change in the bandwidth according to the show interfaces output",
      "a next-hop timeout from a traceroute",
      "an increase in host-to-host ping response times",
      "a change in the amount of RAM according to the show version output"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Nárůst doby odezvy (RTT) při testu ping mezi koncovými stanicemi oproti výchozímu stavu (baseline) přímo ukazuje na zvýšenou latenci v síti.",
    "explanation_en": "An increase in host-to-host ping response times compared to the network baseline indicates a latency issue."
  },
  {
    "id": "repository-112",
    "source": "repository",
    "itexamNumber": 112,
    "chapter": 16,
    "topic": "Topic 16.4.1",
    "categories": [],
    "type": "single",
    "question": "Which firewall feature is used to ensure that packets coming into a network are legitimate responses to requests initiated from internal hosts?",
    "options": [
      "stateful packet inspection",
      "URL filtering",
      "application filtering",
      "packet filtering"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Stavová inspekce paketů (Stateful Packet Inspection – SPI) sleduje stav navázaných spojení a propouští dovnitř pouze legitimní odpovědi na požadavky z vnitřní sítě.",
    "explanation_en": "Stateful packet inspection (SPI) tracks active connections and permits incoming packets only if they are legitimate responses to internal requests."
  },
  {
    "id": "repository-113",
    "source": "repository",
    "itexamNumber": 113,
    "chapter": 11,
    "topic": "Topic 11.4.2",
    "categories": [],
    "type": "single",
    "question": "What is one indication that a Windows computer did not receive an IPv4 address from a DHCP server?",
    "options": [
      "The computer cannot ping 127.0.0.1.",
      "Windows displays a DHCP timeout message.",
      "The computer receives an IP address that starts with 169.254.",
      "The computer cannot ping other devices on the same network with IP addresses in the 169.254.0.0/16 range."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pokud počítač s Windows nezíská adresu ze serveru DHCP, automaticky si přiřadí adresu APIPA z rozsahu 169.254.0.0/16.",
    "explanation_en": "When a Windows host cannot contact a DHCP server, it automatically assigns itself an APIPA address in the 169.254.0.0/16 range."
  },
  {
    "id": "repository-114",
    "source": "repository",
    "itexamNumber": 114,
    "chapter": 17,
    "topic": "Topic 17.6.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which command can an administrator issue on a Cisco router to send debug messages to the vty lines?",
    "options": [
      "terminal monitor",
      "logging console",
      "logging buffered",
      "logging synchronous"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Příkaz terminal monitor přesměruje ladicí (debug) a systémové zprávy z konzole do aktuální vzdálené relace VTY (Telnet/SSH).",
    "explanation_en": "The terminal monitor command enables the display of debug and console log messages on a remote VTY session."
  },
  {
    "id": "repository-115",
    "source": "repository",
    "itexamNumber": 115,
    "chapter": 3,
    "topic": "Topic 3.4.3",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. During data communications, a host may need to send a single message to a specific group of destination hosts simultaneously. This message is in the form of a _____ message.",
    "options": [
      "multicast",
      "unicast",
      "broadcast",
      "anycast"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Zpráva typu multicast je doručována najednou konkrétní vybrané skupině příjemců (na rozdíl od broadcastu pro všechny nebo unicastu pro jednoho).",
    "explanation_en": "A multicast message delivers a single packet simultaneously to a specific group of destination hosts."
  },
  {
    "id": "repository-116",
    "source": "repository",
    "itexamNumber": 116,
    "chapter": 1,
    "topic": "Topic 1.5.1",
    "categories": [],
    "type": "single",
    "question": "A medium-sized business is researching available options for connecting to the Internet. The company is looking for a high speed option with dedicated, symmetric access. Which connection type should the company choose?",
    "options": [
      "DSL",
      "dialup",
      "satellite",
      "leased line",
      "cable modem"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Vyhrazený pronajatý okruh (leased line) poskytuje firmám trvalé, symetrické vysokorychlostní připojení s garantovanou šířkou pásma.",
    "explanation_en": "A dedicated leased line provides businesses with permanent, symmetric, high-speed WAN connectivity."
  },
  {
    "id": "repository-117",
    "source": "repository",
    "itexamNumber": 117,
    "chapter": 1,
    "topic": "Topic 1.7.1",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of having a converged network?",
    "options": [
      "to provide high speed connectivity to all end devices",
      "to make sure that all types of data packets will be treated equally",
      "to achieve fault tolerance and high availability of data network infrastructure devices",
      "to reduce the cost of deploying and maintaining the communication infrastructure"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Konvergovaná síť přenáší data, hlas i video po jediné společné infrastruktuře, čímž výrazně snižuje náklady na nasazení a správu.",
    "explanation_en": "A converged network carries voice, video, and data over a single infrastructure, reducing deployment and maintenance costs."
  },
  {
    "id": "repository-118",
    "source": "repository",
    "itexamNumber": 118,
    "chapter": 1,
    "topic": "Topic 1.6.2",
    "categories": [],
    "type": "single",
    "question": "What characteristic of a network enables it to quickly grow to support new users and applications without impacting the performance of the service being delivered to existing users?",
    "options": [
      "reliability",
      "scalability",
      "quality of service",
      "accessibility"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Škálovatelnost (scalability) je schopnost sítě rychle se rozšiřovat o nové uživatele a aplikace bez zhoršení kvality služeb pro stávající uživatele.",
    "explanation_en": "Scalability allows a network to expand quickly to support new users and applications without degrading performance for existing users."
  },
  {
    "id": "repository-119",
    "source": "repository",
    "itexamNumber": 119,
    "chapter": 2,
    "topic": "Topic 2.6.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "After several configuration changes are made to a router, the copy running-configuration startup-configuration command is issued. Where will the changes be stored?",
    "options": [
      "flash",
      "ROM",
      "NVRAM",
      "RAM",
      "the configuration register",
      "a TFTP server"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz copy running-config startup-config uloží aktivní konfiguraci z paměti RAM do energeticky nezávislé paměti NVRAM.",
    "explanation_en": "The copy running-config startup-config command saves the active configuration from RAM into non-volatile NVRAM."
  },
  {
    "id": "repository-120",
    "source": "repository",
    "itexamNumber": 120,
    "chapter": 2,
    "topic": "Topic 2.5.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. From global configuration mode, an administrator is attempting to create a message-of-the-day banner by using the command banner motd V Authorized access only! Violators will be prosecuted! V When users log in using Telnet, the banner does not appear correctly. What is the problem?",
    "image": "images/repository/image11.jpeg",
    "options": [
      "The banner message is too long.",
      "The delimiting character appears in the banner message.",
      "The symbol “!” signals the end of a banner message.",
      "Message-of-the-day banners will only appear when a user logs in through the console port."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Oddělovací znak 'V' (delimiter) se vyskytuje přímo uvnitř textu zprávy ('Violators'), takže IOS ukončí načítání banneru předčasně na tomto znaku.",
    "explanation_en": "The delimiting character 'V' appears inside the banner text ('Violators'), causing IOS to terminate the banner message prematurely."
  },
  {
    "id": "repository-121",
    "source": "repository",
    "itexamNumber": 121,
    "chapter": 2,
    "topic": "Topic 2.7.1",
    "categories": [],
    "type": "multiple",
    "question": "What are three characteristics of an SVI? (Choose three.)",
    "options": [
      "It is designed as a security protocol to protect switch ports.",
      "It is not associated with any physical interface on a switch.",
      "It is a special interface that allows connectivity by different types of media.",
      "It is required to allow connectivity by any device at any location.",
      "It provides a means to remotely manage a switch.",
      "It is associated with VLAN1 by default."
    ],
    "correct": [
      1,
      4,
      5
    ],
    "explanation_cs": "Rozhraní SVI (Switch Virtual Interface) není svázáno s žádným fyzickým portem, umožňuje vzdálenou správu přepínače přes IP a ve výchozím nastavení je přiřazeno k VLAN 1.",
    "explanation_en": "An SVI is a virtual interface not tied to any physical port, associated with VLAN 1 by default, and used for remote switch management."
  },
  {
    "id": "repository-122",
    "source": "repository",
    "itexamNumber": 122,
    "chapter": 2,
    "topic": "Topic 2.7.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A technician configures a switch with these commands:\nSwitchA(config)# interface vlan 1\nSwitchA(config-if)# ip address 192.168.1.1 255.255.255.0\nSwitchA(config-if)# no shutdown\nWhat is the technician configuring?",
    "options": [
      "Telnet access",
      "SVI",
      "password encryption",
      "physical switchport access"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Konfigurace rozhraní interface vlan 1 s IP adresou a příkazem no shutdown vytváří virtuální rozhraní SVI pro správu přepínače.",
    "explanation_en": "Assigning an IP address and issuing no shutdown under interface vlan 1 configures the switch virtual interface (SVI)."
  },
  {
    "id": "repository-123",
    "source": "repository",
    "itexamNumber": 123,
    "chapter": 3,
    "topic": "Topic 3.2.1",
    "categories": [],
    "type": "single",
    "question": "In computer communication, what is the purpose of message encoding?",
    "options": [
      "to convert information to the appropriate form for transmission",
      "to interpret information",
      "to break large messages into smaller frames",
      "to negotiate correct timing for successful communication"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Kódování zpráv (message encoding) převádí informace do vhodné podoby (bitů a signálů) pro přenos přes konkrétní fyzické médium.",
    "explanation_en": "Message encoding converts information into an acceptable format (bits and signals) for transmission across a medium."
  },
  {
    "id": "repository-124",
    "source": "repository",
    "itexamNumber": 124,
    "chapter": 3,
    "topic": "Topic 3.4.3",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of multicast messages?",
    "options": [
      "They are sent to a select group of hosts.",
      "They must be acknowledged.",
      "They are sent to a single destination.",
      "They are sent to all hosts on a network."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Multicastové zprávy jsou odesílány vybrané skupině hostitelů přihlášených k dané multicastové skupině.",
    "explanation_en": "Multicast messages are transmitted to a select group of interested destination hosts."
  },
  {
    "id": "repository-125",
    "source": "repository",
    "itexamNumber": 125,
    "chapter": 1,
    "topic": "Topic 1.7.2",
    "categories": [],
    "type": "single",
    "question": "A large corporation has modified its network to allow users to access network resources from their personal laptops and smart phones. Which networking trend does this describe?",
    "options": [
      "bring your own device",
      "video conferencing",
      "online collaboration",
      "cloud computing"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Trend BYOD (Bring Your Own Device) umožňuje zaměstnancům či studentům připojovat vlastní notebooky, tablety a smartphony k firemní nebo školní síti.",
    "explanation_en": "Bring Your Own Device (BYOD) allows users to access network resources using their own personal laptops and mobile devices."
  },
  {
    "id": "repository-126",
    "source": "repository",
    "itexamNumber": 126,
    "chapter": 15,
    "topic": "Topic 15.2.2",
    "categories": [],
    "type": "single",
    "question": "True or False. A dedicated server is not needed when implementing a peer-to-peer network.",
    "options": [
      "true",
      "false"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pravda (True) – v modelu peer-to-peer sdílejí koncová zařízení prostředky přímo mezi sebou a nevyžadují vyhrazený server.",
    "explanation_en": "True — a peer-to-peer network enables direct resource sharing between devices without needing a dedicated server."
  },
  {
    "id": "repository-127",
    "source": "repository",
    "itexamNumber": 127,
    "chapter": 1,
    "topic": "Topic 1.4.3",
    "categories": [],
    "type": "single",
    "question": "Which term refers to a network that provides secure access to the corporate offices by suppliers, customers and collaborators?",
    "options": [
      "Internet",
      "intranet",
      "extranet",
      "extendednet"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Extranet rozšiřuje přístup k vybraným interním prostředkům organizace pro oprávněné externí partnery, dodavatele nebo zákazníky.",
    "explanation_en": "An extranet provides secure, controlled access to an organization's network resources for external suppliers, customers, and partners."
  },
  {
    "id": "repository-128",
    "source": "repository",
    "itexamNumber": 128,
    "chapter": 11,
    "topic": "Topic 11.6.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What subnet mask is required to support 512 subnets on networks 172.28.0.0/16?",
    "options": [
      "255.255.240.0",
      "255.255.255.224",
      "255.255.255.240",
      "255.255.255.128",
      "255.255.252.0"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro vytvoření 512 podsítí z bloku 172.28.0.0/16 je třeba vypůjčit 9 bitů (2^9 = 512). Nová maska je /25, tedy 255.255.255.128.",
    "explanation_en": "Creating 512 subnets from 172.28.0.0/16 requires borrowing 9 bits (2^9 = 512), resulting in a /25 mask (255.255.255.128)."
  },
  {
    "id": "repository-129",
    "source": "repository",
    "itexamNumber": 129,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A DHCP server is used to assign IP addresses dynamically to the hosts on a network. The address pool is configured with 10.29.244.0/25. There are 19 printers on this network that need to use reserved static IP addresses from the pool. How many IP addresses in the pool are left to be assigned to other hosts?",
    "options": [
      "210",
      "60",
      "109",
      "107",
      "146"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Podsíť /25 má 2^7 - 2 = 126 použitelných hostitelských adres. Po odečtení 19 rezervovaných adres pro tiskárny zbývá 126 - 19 = 107 adres.",
    "explanation_en": "A /25 subnet provides 2^7 - 2 = 126 usable host addresses; reserving 19 for printers leaves 126 - 19 = 107 addresses."
  },
  {
    "id": "repository-131",
    "source": "repository",
    "itexamNumber": 131,
    "chapter": 1,
    "topic": "Topic 1.7.3",
    "categories": [],
    "type": "single",
    "question": "Which communication tool allows real-time collaboration?",
    "options": [
      "wiki",
      "e-mail",
      "weblog",
      "instant messaging"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Okamžité zasílání zpráv (Instant Messaging – IM) umožňuje textovou komunikaci a spolupráci v reálném čase.",
    "explanation_en": "Instant messaging (IM) is a real-time communication tool enabling immediate text-based collaboration."
  },
  {
    "id": "repository-132",
    "source": "repository",
    "itexamNumber": 132,
    "chapter": 1,
    "topic": "Topic 1.2.3",
    "categories": [],
    "type": "multiple",
    "question": "A host is accessing a Web server on a remote network. Which three functions are performed by intermediary network devices during this conversation? (Choose three.)",
    "options": [
      "regenerating data signals",
      "acting as a client or a server",
      "providing a channel over which messages travel",
      "applying security settings to control the flow of data",
      "notifying other devices when errors occur",
      "serving as the source or destination of the messages"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Zprostředkující síťová zařízení (routery, switche, firewally) regenerují signály, uplatňují bezpečnostní pravidla a oznamují chyby při přenosu.",
    "explanation_en": "Intermediary network devices regenerate signals, apply security settings to control data flow, and notify other devices of errors."
  },
  {
    "id": "repository-133",
    "source": "repository",
    "itexamNumber": 133,
    "chapter": 10,
    "topic": "Topic 10.1.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. From which location did this router load the IOS?",
    "image": "images/repository/image12.png",
    "options": [
      "flash memory",
      "NVRAM",
      "RAM",
      "ROM",
      "a TFTP server"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Řádek 'System image file is \"flash0:c1900-universalk9-mz.SPA.153-3.M.bin\"' ve výpisu show version potvrzuje, že IOS byl načten z paměti flash.",
    "explanation_en": "The show version output line 'System image file is \"flash0:...\"' confirms that the router loaded the IOS image from flash memory."
  },
  {
    "id": "repository-134",
    "source": "repository",
    "itexamNumber": 134,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Which action will be successful?",
    "image": "images/repository/image13.jpeg",
    "options": [
      "PC1 can send a ping to 192.168.1.1.",
      "PC1 can send a ping to 192.168.1.254.",
      "PC2 can send a ping to 192.168.1.1.",
      "PC2 can send a ping to 192.168.1.254."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "PC2 (192.168.1.2/24) je ve stejné podsíti 192.168.1.0/24 jako rozhraní routeru 192.168.1.1, takže ping proběhne úspěšně (PC1 má chybnou adresu v jiné podsíti).",
    "explanation_en": "PC2 (192.168.1.2/24) is in the same 192.168.1.0/24 subnet as the router interface 192.168.1.1 and can ping it successfully."
  },
  {
    "id": "repository-135",
    "source": "repository",
    "itexamNumber": 135,
    "chapter": 14,
    "topic": "Topic 14.4.2",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. Port numbers ranging from 0 to 1023 are considered to be _____ ports.",
    "options": [
      "well-known",
      "registered",
      "private",
      "dynamic"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Čísla portů v rozsahu 0 až 1023 jsou označována jako dobře známé porty (well-known ports) a jsou přiřazena standardním síťovým službám.",
    "explanation_en": "Port numbers from 0 through 1023 are classified as well-known ports and are reserved for standard services."
  },
  {
    "id": "repository-136",
    "source": "repository",
    "itexamNumber": 136,
    "chapter": 3,
    "topic": "Topic 3.3.2",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. ISOC, IANA, EIA, and IEEE represent _____ organizations which help to promote and maintain an open Internet.",
    "options": [
      "standards",
      "regulatory",
      "governmental",
      "commercial"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "ISOC, IANA, EIA a IEEE jsou standardizační organizace (standards organizations), které vytvářejí a spravují otevřené internetové a síťové standardy.",
    "explanation_en": "ISOC, IANA, EIA, and IEEE are standards organizations that develop and maintain open Internet and networking standards."
  },
  {
    "id": "repository-139",
    "source": "repository",
    "itexamNumber": 139,
    "chapter": 1,
    "topic": "Topic 1.6.3",
    "categories": [],
    "type": "multiple",
    "question": "A network administrator is upgrading a small business network to give high priority to real-time applications traffic. What two types of network services is the network administrator trying to accommodate? (Choose two.)",
    "options": [
      "SNMP",
      "instant messaging",
      "voice",
      "FTP",
      "video"
    ],
    "correct": [
      2,
      4
    ],
    "explanation_cs": "Hlasový (voice) a obrazový (video) přenos v reálném čase jsou citlivé na zpoždění a kolísání (jitter), proto jim QoS přiděluje nejvyšší prioritu.",
    "explanation_en": "Real-time voice and video traffic are sensitive to latency and jitter, so QoS prioritizes them above standard data traffic."
  },
  {
    "id": "repository-140",
    "source": "repository",
    "itexamNumber": 140,
    "chapter": 4,
    "topic": "Topic 4.2.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the situation with the appropriate use of network media.",
    "pairs": [
      {
        "left": "Horizontal cabling structure",
        "right": "Copper Cables"
      },
      {
        "left": "Desktop PCs in an enterprise office",
        "right": "Copper Cables"
      },
      {
        "left": "Backbone cabling in an enterprise",
        "right": "Fiber Optic"
      },
      {
        "left": "Long-haul networks",
        "right": "Fiber Optic"
      },
      {
        "left": "Guest access in a coffee shop",
        "right": "Wireless"
      },
      {
        "left": "Waiting rooms in a hospital",
        "right": "Wireless"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Metalické kabely (UTP) se používají pro horizontální kabeláž a připojení stolních PC v kanceláři; optická vlákna pro páteřní rozvody a dálkové spoje; Wi-Fi pro hosty v kavárně a čekárny.",
    "explanation_en": "Copper cables suit horizontal cabling and desktop PCs; fiber optics suit enterprise backbones and long-haul links; wireless suits coffee shop guests and hospital waiting rooms."
  },
  {
    "id": "repository-141",
    "source": "repository",
    "itexamNumber": 141,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which IPv4 address can be pinged to test the internal TCP/IP operation of a host?",
    "options": [
      "0.0.0.0",
      "0.0.0.1",
      "127.0.0.1",
      "192.168.1.1",
      "255.255.255.255"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Adresa 127.0.0.1 je IPv4 adresa zpětné smyčky (loopback), jejímž pingnutím se ověří funkčnost lokálního síťového zásobníku TCP/IP.",
    "explanation_en": "Pinging the IPv4 loopback address 127.0.0.1 tests the internal TCP/IP protocol stack on the local host."
  },
  {
    "id": "repository-142",
    "source": "repository",
    "itexamNumber": 142,
    "chapter": 3,
    "topic": "Topic 3.3.1",
    "categories": [],
    "type": "multiple",
    "question": "What three application layer protocols are part of the TCP/IP protocol suite? (Choose three.)",
    "options": [
      "ARP",
      "DHCP",
      "DNS",
      "FTP",
      "NAT",
      "PPP"
    ],
    "correct": [
      1,
      2,
      3
    ],
    "explanation_cs": "DHCP, DNS a FTP jsou protokoly aplikační vrstvy (Application Layer) rodiny protokolů TCP/IP.",
    "explanation_en": "DHCP, DNS, and FTP operate at the application layer of the TCP/IP protocol suite."
  },
  {
    "id": "repository-143",
    "source": "repository",
    "itexamNumber": 143,
    "chapter": 3,
    "topic": "Topic 3.3.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two protocols function at the internet layer? (Choose two.)",
    "options": [
      "ARP",
      "BOOTP",
      "ICMP",
      "IP",
      "PPP"
    ],
    "correct": [
      2,
      3
    ],
    "explanation_cs": "IP a ICMP pracují na síťové (internetové) vrstvě modelu TCP/IP (ARP patří na vrstvu síťového rozhraní, BOOTP na aplikační).",
    "explanation_en": "IP and ICMP function at the internet layer of the TCP/IP model."
  },
  {
    "id": "repository-144",
    "source": "repository",
    "itexamNumber": 144,
    "chapter": 3,
    "topic": "Topic 3.3.2",
    "categories": [],
    "type": "single",
    "question": "Which publicly available resources describe protocols, processes, and technologies for the Internet but do not give implementation details?",
    "options": [
      "Request for Comments",
      "IRTF research papers",
      "protocol models",
      "IEEE standards"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Dokumenty RFC (Request for Comments) publikované organizací IETF popisují internetové protokoly, procesy a technologie bez vazby na konkrétní implementaci.",
    "explanation_en": "Requests for Comments (RFCs) are publicly available documents describing Internet protocols, processes, and standards."
  },
  {
    "id": "repository-145",
    "source": "repository",
    "itexamNumber": 145,
    "chapter": 7,
    "topic": "Topic 7.2.1",
    "categories": [],
    "type": "single",
    "question": "Which address on a PC does not change, even if the PC is moved to a different network?",
    "options": [
      "IP address",
      "default gateway address",
      "MAC address",
      "logical address"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Fyzická MAC adresa je pevně uložena v síťové kartě (BIA – Burned-In Address) a nemění se ani při přesunu počítače do jiné sítě.",
    "explanation_en": "A NIC's burned-in MAC address remains unchanged even when the PC is moved to a different network."
  },
  {
    "id": "repository-146",
    "source": "repository",
    "itexamNumber": 146,
    "chapter": 9,
    "topic": "Topic 9.2.1",
    "categories": [],
    "type": "single",
    "question": "What is the protocol that is used to discover a physical address from a known logical address and what message type does it use?",
    "options": [
      "ARP, multicast",
      "DNS, unicast",
      "DNS, broadcast",
      "ARP, broadcast",
      "PING, multicast",
      "PING, broadcast"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokol ARP zjišťuje fyzickou (MAC) adresu odpovídající známé IPv4 adrese pomocí všesměrového dotazu (ARP broadcast).",
    "explanation_en": "ARP resolves a known logical IPv4 address to a physical MAC address by sending an ARP broadcast request."
  },
  {
    "id": "repository-148",
    "source": "repository",
    "itexamNumber": 148,
    "chapter": 4,
    "topic": "Topic 4.1.2",
    "categories": [],
    "type": "single",
    "question": "What is an important function of the physical layer of the OSI model?",
    "options": [
      "It accepts frames from the physical media.",
      "It encapsulates upper layer data into frames.",
      "It defines the media access method performed by the hardware interface.",
      "It encodes frames into electrical, optical, or radio wave signals."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Fyzická vrstva (1. vrstva OSI) kóduje rámce z linkové vrstvy do elektrických, optických nebo rádiových signálů pro přenos po médiu.",
    "explanation_en": "The OSI physical layer encodes data-link frames into electrical, optical, or radio wave signals for transmission over the medium."
  },
  {
    "id": "repository-150",
    "source": "repository",
    "itexamNumber": 150,
    "chapter": 6,
    "topic": "Topic 6.3.2",
    "categories": [],
    "type": "single",
    "question": "What is contained in the trailer of a data-link frame?",
    "options": [
      "logical address",
      "physical address",
      "data",
      "error detection"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Zápatí rámce (trailer) na 2. vrstvě obsahuje pole FCS (Frame Check Sequence) s kontrolním součtem pro detekci chyb přenosu.",
    "explanation_en": "The trailer of a data-link frame contains error detection information (FCS/CRC) to verify frame integrity."
  },
  {
    "id": "repository-151",
    "source": "repository",
    "itexamNumber": 151,
    "chapter": 7,
    "topic": "Topic 7.3.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A ping to PC3 is issued from PC0, PC1, and PC2 in this exact order. Which MAC addresses will be contained in the S1 MAC address table that is associated with the Fa0/1 port?",
    "image": "images/repository/image15.png",
    "options": [
      "just PC0 and PC1 MAC addresses",
      "just the PC0 MAC address",
      "PC0, PC1, and PC2 MAC addresses",
      "just the PC1 MAC address",
      "just the PC2 MAC address"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "PC0 a PC1 jsou připojeny za přepínačem S2 na portu Fa0/1 přepínače S1, takže při odeslání pingů se k portu Fa0/1 uloží pouze jejich zdrojové MAC adresy (PC2 je na jiném portu).",
    "explanation_en": "PC0 and PC1 connect through S2 into S1's Fa0/1 port, so S1 associates only the source MAC addresses of PC0 and PC1 with Fa0/1."
  },
  {
    "id": "repository-152",
    "source": "repository",
    "itexamNumber": 152,
    "chapter": 10,
    "topic": "Topic 10.2.1",
    "categories": [],
    "type": "single",
    "question": "How does a Layer 3 switch differ from a Layer 2 switch?",
    "options": [
      "A Layer 3 switch supports VLANs, but a Layer 2 switch does not.",
      "An IP address can be assigned to a physical port of a Layer 3 switch. However, this is not supported in Layer 2 switches.",
      "A Layer 3 switch maintains an IP address table instead of a MAC address table.",
      "A Layer 3 switch learns the MAC addresses that are associated with each of its ports. However, a Layer 2 switch does not."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Přepínač na 3. vrstvě (Layer 3 switch) umožňuje přiřadit IP adresu přímo fyzickému portu (routed port pomocí no switchport) a směrovat provoz mezi sítěmi.",
    "explanation_en": "Unlike a Layer 2 switch, a Layer 3 switch can have an IP address assigned directly to a physical routed port."
  },
  {
    "id": "repository-153",
    "source": "repository",
    "itexamNumber": 153,
    "chapter": 8,
    "topic": "Topic 8.1.1",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of the routing process?",
    "options": [
      "to encapsulate data that is used to communicate across a network",
      "to select the paths that are used to direct traffic to destination networks",
      "to convert a URL name into an IP address",
      "to provide secure Internet file transfer",
      "to forward traffic on the basis of MAC addresses"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Účelem směrování (routing) je vybrat nejlepší cestu a předávat pakety směrem k cílovým sítím.",
    "explanation_en": "The routing process selects the best paths to forward packets toward destination networks."
  },
  {
    "id": "repository-154",
    "source": "repository",
    "itexamNumber": 154,
    "chapter": 11,
    "topic": "Topic 11.3.3",
    "categories": [],
    "type": "single",
    "question": "Which technology provides a solution to IPv4 address depletion by allowing multiple devices to share one public IP address?",
    "options": [
      "ARP",
      "DNS",
      "NAT",
      "SMB",
      "DHCP",
      "HTTP"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Technologie NAT (Network Address Translation) překládá privátní IPv4 adresy vnitřní sítě na jednu nebo více veřejných IPv4 adres, čímž šetří veřejný adresní prostor.",
    "explanation_en": "NAT (Network Address Translation) mitigates IPv4 address depletion by allowing multiple internal hosts to share a public IPv4 address."
  },
  {
    "id": "repository-155",
    "source": "repository",
    "itexamNumber": 155,
    "chapter": 10,
    "topic": "Topic 10.3.1",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Consider the IP address configuration shown from PC1. What is a description of the default gateway address?",
    "image": "images/repository/image16.png",
    "options": [
      "It is the IP address of the Router1 interface that connects the company to the Internet.",
      "It is the IP address of the Router1 interface that connects the PC1 LAN to Router1.",
      "It is the IP address of Switch1 that connects PC1 to other devices on the same LAN.",
      "It is the IP address of the ISP network device located in the cloud."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Výchozí brána (default gateway) hostitele je IP adresa rozhraní routeru, které je přímo připojeno do stejné lokální sítě (LAN) jako PC1.",
    "explanation_en": "The default gateway address is the IP address of the router interface directly connected to PC1's local LAN."
  },
  {
    "id": "repository-156",
    "source": "repository",
    "itexamNumber": 156,
    "chapter": 8,
    "topic": "Topic 8.4.1",
    "categories": [],
    "type": "multiple",
    "question": "Which of the following are primary functions of a router? (Choose two.)",
    "options": [
      "packet switching",
      "microsegmentation",
      "domain name resolution",
      "path selection",
      "flow control"
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Dvěma hlavními funkcemi routeru jsou výběr cesty (path selection) a přepínání paketů mezi rozhraními (packet switching / forwarding).",
    "explanation_en": "The two primary functions of a router are path selection and packet switching (forwarding)."
  },
  {
    "id": "repository-157",
    "source": "repository",
    "itexamNumber": 157,
    "chapter": 10,
    "topic": "Topic 10.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements correctly describe a router memory type and its contents? (Choose two.)",
    "options": [
      "ROM is nonvolatile and contains basic diagnostic software.",
      "FLASH is nonvolatile and contains a limited portion of the IOS.",
      "ROM is nonvolatile and stores the running IOS.",
      "RAM is volatile and stores the IP routing table.",
      "NVRAM is nonvolatile and stores other system files."
    ],
    "correct": [
      0,
      3
    ],
    "explanation_cs": "Paměť ROM je energeticky nezávislá a obsahuje základní diagnostický software (POST) a zavaděč; RAM je energeticky závislá a uchovává mimo jiné směrovací tabulku.",
    "explanation_en": "ROM is non-volatile and stores basic boot diagnostics, while RAM is volatile and holds active data structures such as the IP routing table."
  },
  {
    "id": "repository-158",
    "source": "repository",
    "itexamNumber": 158,
    "chapter": 10,
    "topic": "Topic 10.1.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "In which default order will a router search for startup configuration information?",
    "options": [
      "NVRAM, RAM, TFTP",
      "NVRAM, TFTP, setup mode",
      "setup mode, NVRAM, TFTP",
      "TFTP, ROM, NVRAM",
      "flash, ROM, setup mode"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Router při startu hledá počáteční konfiguraci nejprve v paměti NVRAM, poté na serveru TFTP (pokud je nakonfigurován) a nakonec spustí režim počátečního nastavení (setup mode).",
    "explanation_en": "By default, a router searches for startup configuration information in NVRAM first, then TFTP, and finally enters setup mode."
  },
  {
    "id": "repository-159",
    "source": "repository",
    "itexamNumber": 159,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "single",
    "question": "What happens when part of an Internet VoIP transmission is not delivered to the destination?",
    "options": [
      "A delivery failure message is sent to the source host.",
      "The part of the VoIP transmission that was lost is re-sent.",
      "The entire transmission is re-sent.",
      "The transmission continues without the missing portion."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "VoIP využívá nespojovaný protokol UDP/RTP, takže ztracené pakety se znovu neodesílají a hovor plynule pokračuje bez chybějící části.",
    "explanation_en": "Because VoIP uses UDP/RTP for real-time delivery, lost packets are not retransmitted and the call continues without the missing audio."
  },
  {
    "id": "repository-160",
    "source": "repository",
    "itexamNumber": 160,
    "chapter": 11,
    "topic": "Topic 11.3.1",
    "categories": [],
    "type": "multiple",
    "question": "Which three IP addresses are private? (Choose three.)",
    "options": [
      "10.172.168.1",
      "172.32.5.2",
      "192.167.10.10",
      "172.20.4.4",
      "192.168.5.254",
      "224.6.6.6"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Adresy 10.172.168.1 (rozsah 10.0.0.0/8), 172.20.4.4 (rozsah 172.16.0.0/12) a 192.168.5.254 (rozsah 192.168.0.0/16) jsou privátní IPv4 adresy podle RFC 1918.",
    "explanation_en": "10.172.168.1 (10.0.0.0/8), 172.20.4.4 (172.16.0.0/12), and 192.168.5.254 (192.168.0.0/16) fall within the RFC 1918 private IPv4 ranges."
  },
  {
    "id": "repository-161",
    "source": "repository",
    "itexamNumber": 161,
    "chapter": 12,
    "topic": "Topic 12.3.1",
    "categories": [],
    "type": "single",
    "question": "How many bits make up the single IPv6 hextet :10CD:?",
    "options": [
      "4",
      "8",
      "16",
      "32"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Jeden hextet v IPv6 adrese tvoří čtyři hexadecimální číslice, tedy 4 × 4 = 16 bitů.",
    "explanation_en": "Each IPv6 hextet consists of four hexadecimal digits, representing 16 bits."
  },
  {
    "id": "repository-162",
    "source": "repository",
    "itexamNumber": 162,
    "chapter": 12,
    "topic": "Topic 12.4.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "What is the effect of configuring the ipv6 unicast-routing command on a router?",
    "options": [
      "to assign the router to the all-nodes multicast group",
      "to enable the router as an IPv6 router",
      "to permit only unicast packets on the router",
      "to prevent the router from joining the all-routers multicast group"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Globální příkaz ipv6 unicast-routing zapne směrování IPv6 paketů a umožní routeru odesílat zprávy ICMPv6 Router Advertisement (RA).",
    "explanation_en": "The ipv6 unicast-routing command enables the router to forward IPv6 packets and act as an IPv6 router."
  },
  {
    "id": "repository-163",
    "source": "repository",
    "itexamNumber": 163,
    "chapter": 12,
    "topic": "Topic 12.6.1",
    "categories": [],
    "type": "single",
    "question": "Which group of IPv6 addresses cannot be allocated as a host source address?",
    "options": [
      "FEC0::/10",
      "FDFF::/7",
      "FEBF::/10",
      "FF00::/8"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Rozsah FF00::/8 je vyhrazen pro multicastové IPv6 adresy, které lze použít pouze jako cílovou adresu, nikdy jako zdrojovou adresu hostitele.",
    "explanation_en": "IPv6 addresses in the FF00::/8 block are multicast addresses and cannot be assigned as a host source address."
  },
  {
    "id": "repository-164",
    "source": "repository",
    "itexamNumber": 164,
    "chapter": 13,
    "topic": "Topic 13.1.1",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of ICMP messages?",
    "options": [
      "to inform routers about network topology changes",
      "to ensure the delivery of an IP packet",
      "to provide feedback of IP packet transmissions",
      "to monitor the process of a domain name to IP address resolution"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Protokol ICMP slouží k poskytování zpětné vazby a chybových hlášení o doručování IP paketů (např. nedostupný cíl nebo vypršení TTL).",
    "explanation_en": "ICMP messages provide feedback and diagnostic reporting regarding IP packet delivery."
  },
  {
    "id": "repository-165",
    "source": "repository",
    "itexamNumber": 165,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A technician has configured a user workstation with the IP address and default subnet masks that are shown. Although the user can access all local LAN resources, the user cannot access any Internet sites by using either FQDN or IP addresses. Based upon the exhibit, what could account for this failure?",
    "image": "images/repository/image17.jpeg",
    "options": [
      "The DNS server addresses are incorrect.",
      "The default gateway address is incorrect.",
      "The wrong subnet mask was assigned to the workstation.",
      "The workstation is not in the same network as the DNS servers."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Stanice dokáže komunikovat v lokální síti, ale nikoliv mimo ni (ani přes IP adresu), protože výchozí brána (default gateway) je nastavena chybně mimo její podsíť.",
    "explanation_en": "Local LAN access works while all external Internet access fails (even by IP address), indicating an incorrect default gateway configuration."
  },
  {
    "id": "repository-166",
    "source": "repository",
    "itexamNumber": 166,
    "chapter": 11,
    "topic": "Topic 11.4.1",
    "categories": [],
    "type": "single",
    "question": "A network administrator needs to monitor network traffic to and from servers in a data center. Which features of an IP addressing scheme should be applied to these devices?",
    "options": [
      "random static addresses to improve security",
      "addresses from different subnets for redundancy",
      "predictable static IP addresses for easier identification",
      "dynamic addresses to reduce the probability of duplicate addresses"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Serverům v datovém centru se přidělují předvídatelné statické IP adresy, aby je bylo možné snadno identifikovat, monitorovat a nastavovat pro ně pravidla přístupu.",
    "explanation_en": "Data center servers are assigned predictable static IP addresses to simplify identification, monitoring, and access control."
  },
  {
    "id": "repository-167",
    "source": "repository",
    "itexamNumber": 167,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Which IP addressing scheme should be changed?",
    "image": "images/repository/image18.png",
    "options": [
      "Site 1",
      "Site 2",
      "Site 3",
      "Site 4"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Schéma adresování v lokalitě Site 2 se překrývá s jinou podsítí nebo neposkytuje dostatek adres pro požadovaný počet hostitelů, proto je nutné jej upravit.",
    "explanation_en": "The IP addressing scheme assigned to Site 2 conflicts with another subnet or lacks sufficient host addresses and must be changed."
  },
  {
    "id": "repository-168",
    "source": "repository",
    "itexamNumber": 168,
    "chapter": 12,
    "topic": "Topic 12.7.1",
    "categories": [
      "calculations"
    ],
    "type": "multiple",
    "question": "Which two notations are useable nibble boundaries when subnetting in IPv6? (Choose two.)",
    "options": [
      "/62",
      "/64",
      "/66",
      "/68",
      "/70"
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Při dělení IPv6 sítí na hranicích půlbajtů (nibble boundaries – násobky 4 bitů) jsou platné prefixy /64 a /68 (každá hexadecimální číslice odpovídá 4 bitům).",
    "explanation_en": "In IPv6, subnetting on 4-bit nibble boundaries yields prefix lengths that are multiples of 4, such as /64 and /68."
  },
  {
    "id": "repository-169",
    "source": "repository",
    "itexamNumber": 169,
    "chapter": 15,
    "topic": "Topic 15.5.2",
    "categories": [],
    "type": "multiple",
    "question": "A host PC has just booted and is attempting to lease an address through DHCP. Which two messages will the client typically broadcast on the network? (Choose two.)",
    "options": [
      "DHCPDISCOVER",
      "DHCPOFFER",
      "DHCPREQUEST",
      "DHCPACK",
      "DHCPNACK"
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "Při získávání adresy přes DHCPv4 klient odesílá všesměrově (broadcast) zprávu DHCPDISCOVER pro nalezení serveru a následně DHCPREQUEST pro potvrzení vybrané nabídky.",
    "explanation_en": "During DHCPv4 address acquisition, the client broadcasts DHCPDISCOVER and DHCPREQUEST messages."
  },
  {
    "id": "repository-170",
    "source": "repository",
    "itexamNumber": 170,
    "chapter": 16,
    "topic": "Topic 16.4.2",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of the network security accounting function?",
    "options": [
      "to require users to prove who they are",
      "to determine which resources a user can access",
      "to keep track of the actions of a user",
      "to provide challenge and response questions"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Funkce účtování (Accounting) v rámci bezpečnostního modelu AAA zaznamenává a sleduje činnost uživatele v síti (co dělal, kdy a jak dlouho).",
    "explanation_en": "In the AAA security framework, accounting tracks and logs user actions and resource usage."
  },
  {
    "id": "repository-171",
    "source": "repository",
    "itexamNumber": 171,
    "chapter": 10,
    "topic": "Topic 10.1.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The network administrator enters these commands into the R1 router:\nR1# copy running-config tftp\nAddress or name of remote host [ ]?\nWhen the router prompts for an address or remote host name, what IP address should the administrator enter at the prompt?",
    "image": "images/repository/image19.jpeg",
    "options": [
      "192.168.9.254",
      "192.168.10.1",
      "192.168.10.2",
      "192.168.11.252",
      "192.168.11.254"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Router R1 zálohuje konfiguraci na TFTP server, proto musí správce zadat IP adresu samotného TFTP serveru (192.168.11.252).",
    "explanation_en": "When backing up the running configuration via TFTP, the administrator must enter the IP address of the TFTP server (192.168.11.252)."
  },
  {
    "id": "repository-172",
    "source": "repository",
    "itexamNumber": 172,
    "chapter": 12,
    "topic": "Topic 12.4.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the IPv6 address to the IPv6 address type. (Not all options are used.)",
    "pairs": [
      {
        "left": "FE80:0:56BA:FFEE:A0B4:47FF:FE36:532B",
        "right": "Link-Local"
      },
      {
        "left": "FE80::1",
        "right": "Link-Local"
      },
      {
        "left": "FF02::2",
        "right": "Multicast"
      },
      {
        "left": "FF02::1:FF3A:25C9",
        "right": "Multicast"
      },
      {
        "left": "2001:DB8:10::12",
        "right": "Global Unicast"
      },
      {
        "left": "2001:DB8:A1:0B:C78::1",
        "right": "Global Unicast"
      }
    ],
    "extraLeft": [
      "::1",
      "::"
    ],
    "extraChoices": [],
    "explanation_cs": "Adresy začínající FE80:: jsou Link-Local, adresy začínající FF02:: jsou Multicast a adresy z rozsahu 2001:: jsou Global Unicast (::1 je loopback a :: unspecified).",
    "explanation_en": "Addresses starting with FE80:: are Link-Local, FF02:: are Multicast, and 2001:: are Global Unicast; ::1 and :: are special addresses not used here."
  },
  {
    "id": "repository-173",
    "source": "repository",
    "itexamNumber": 173,
    "chapter": 16,
    "topic": "Topic 16.3.2",
    "categories": [],
    "type": "multiple",
    "question": "What two preconfigured settings that affect security are found on most new wireless routers? (Choose two.)",
    "options": [
      "broadcast SSID",
      "MAC filtering enabled",
      "WEP encryption enabled",
      "PSK authentication required",
      "default administrator password"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Většina nových domácích a malých bezdrátových routerů má z výroby zapnuté vysílání SSID a nastavené výchozí administrátorské heslo.",
    "explanation_en": "Most new wireless routers ship with SSID broadcast enabled and a default administrator password."
  },
  {
    "id": "repository-174",
    "source": "repository",
    "itexamNumber": 174,
    "chapter": 16,
    "topic": "Topic 16.3.2",
    "categories": [],
    "type": "single",
    "question": "Which type of wireless security generates dynamic encryption keys each time a client associates with an AP?",
    "options": [
      "EAP",
      "PSK",
      "WEP",
      "WPA"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokol WPA (Wi-Fi Protected Access) dynamicky generuje nové šifrovací klíče při každém připojení klienta k přístupovému bodu (AP).",
    "explanation_en": "WPA dynamically generates new encryption keys each time a wireless client associates with an access point."
  },
  {
    "id": "repository-175",
    "source": "repository",
    "itexamNumber": 175,
    "chapter": 15,
    "topic": "Topic 15.6.2",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. _____ is a best-effort, connectionless application layer protocol that is used to transfer files.",
    "options": [
      "TFTP",
      "FTP",
      "SFTP",
      "HTTP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "TFTP (Trivial File Transfer Protocol) je jednoduchý protokol aplikační vrstvy bez navazování spojení (využívá UDP port 69) určený pro rychlý přenos souborů.",
    "explanation_en": "TFTP (Trivial File Transfer Protocol) is a connectionless, best-effort file transfer protocol operating over UDP."
  },
  {
    "id": "repository-176",
    "source": "repository",
    "itexamNumber": 176,
    "chapter": 4,
    "topic": "Topic 4.6.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two components are necessary for a wireless client to be installed on a WLAN? (Choose two.)",
    "options": [
      "media",
      "wireless NIC",
      "custom adapter",
      "crossover cable",
      "wireless bridge",
      "wireless client software"
    ],
    "correct": [
      1,
      5
    ],
    "explanation_cs": "Pro připojení bezdrátového klienta do sítě WLAN je nutná bezdrátová síťová karta (wireless NIC) a příslušný klientský software/ovladač.",
    "explanation_en": "A wireless client requires a wireless NIC and wireless client software to connect to a WLAN."
  },
  {
    "id": "repository-177",
    "source": "repository",
    "itexamNumber": 177,
    "chapter": 12,
    "topic": "Topic 12.7.1",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "Consider the following range of addresses:\n2001:0DB8:BC15:00A0:0000::\n2001:0DB8:BC15:00A1:0000::\n2001:0DB8:BC15:00A2:0000::\n...\n2001:0DB8:BC15:00AF:0000::\nWhat is the prefix-length for the range of addresses?",
    "options": [
      "/60",
      "/64",
      "/56",
      "/48"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Čtvrtý hextet se mění od 00A0 do 00AF (mění se pouze poslední 4 bity – jedna hexadecimální číslice). Společných zůstává prvních 60 bitů (/60).",
    "explanation_en": "The fourth hextet varies across 00A0–00AF (the last 4 bits / 1 hex digit), leaving the first 60 bits fixed (/60)."
  },
  {
    "id": "repository-178",
    "source": "repository",
    "itexamNumber": 178,
    "chapter": 10,
    "topic": "Topic 10.1.3",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match the phases to their correct stage in the router bootup process. (Not all options are used.)",
    "pairs": [
      {
        "left": "perform the POST",
        "right": "stage 1"
      },
      {
        "left": "load the bootstrap program",
        "right": "stage 2"
      },
      {
        "left": "locate and load the Cisco IOS software",
        "right": "stage 3"
      },
      {
        "left": "locate and load the startup configuration file or enter setup mode",
        "right": "stage 4"
      }
    ],
    "extraLeft": [
      "format the flash"
    ],
    "extraChoices": [],
    "explanation_cs": "Pořadí spouštění routeru Cisco: 1. provedení testu POST, 2. načtení zavaděče bootstrap, 3. nalezení a načtení Cisco IOS, 4. načtení startup-config nebo spuštění setup mode.",
    "explanation_en": "Router bootup sequence: Stage 1 performs POST, Stage 2 loads the bootstrap program, Stage 3 loads Cisco IOS, and Stage 4 loads the startup configuration."
  },
  {
    "id": "repository-179",
    "source": "repository",
    "itexamNumber": 179,
    "chapter": 1,
    "topic": "Topic 1.2.3",
    "categories": [],
    "type": "multiple",
    "question": "A host is accessing an FTP server on a remote network. Which three functions are performed by intermediary network devices during this conversation? (Choose three.)",
    "options": [
      "regenerating data signals",
      "acting as a client or a server",
      "providing a channel over which messages travel",
      "applying security settings to control the flow of data",
      "notifying other devices when errors occur",
      "serving as the source or destination of the messages"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Zprostředkující prvky při komunikaci regenerují signály, uplatňují bezpečnostní pravidla pro řízení toku dat a hlásí chyby.",
    "explanation_en": "Intermediary devices regenerate data signals, enforce security controls, and notify other devices when errors occur."
  },
  {
    "id": "repository-180",
    "source": "repository",
    "itexamNumber": 180,
    "chapter": 1,
    "topic": "Topic 1.5.2",
    "categories": [],
    "type": "single",
    "question": "When is a dial-up connection used to connect to an ISP?",
    "options": [
      "when a cellular telephone provides the service",
      "when a high-speed connection is provided over a cable TV network",
      "when a satellite dish is used",
      "when a regular telephone line is used"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Vytáčené připojení (dial-up) využívá ke spojení s poskytovatelem internetu klasickou analogovou telefonní linku a modem.",
    "explanation_en": "A dial-up connection uses a standard analog telephone line and modem to connect to an ISP."
  },
  {
    "id": "repository-181",
    "source": "repository",
    "itexamNumber": 181,
    "chapter": 1,
    "topic": "Topic 1.6.3",
    "categories": [],
    "type": "single",
    "question": "On a school network, students are surfing the web, searching the library database, and attending an audio conference with their sister school in Japan. If network traffic is prioritized with QoS, how will the traffic be classified from highest priority to lowest priority?",
    "options": [
      "audio conference, database, HTTP",
      "database, HTTP, audio conference",
      "audio conference, HTTP, database",
      "database, audio conference, HTTP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Mechanismy QoS upřednostňují provoz v reálném čase (audio konference), poté transakční databázový provoz a nejnižší prioritu má běžné prohlížení webu (HTTP).",
    "explanation_en": "QoS prioritizes real-time voice (audio conference) highest, followed by interactive database queries, and standard web traffic (HTTP) lowest."
  },
  {
    "id": "repository-182",
    "source": "repository",
    "itexamNumber": 182,
    "chapter": 10,
    "topic": "Topic 10.1.2",
    "categories": [],
    "type": "single",
    "question": "During normal operation, from which location do most Cisco routers run the IOS?",
    "options": [
      "RAM",
      "flash",
      "NVRAM",
      "disk drive"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Za normálního provozu běží operační systém Cisco IOS v operační paměti RAM (kam se při startu zkopíruje z paměti flash).",
    "explanation_en": "During normal operation, Cisco routers execute the IOS image from RAM."
  },
  {
    "id": "repository-183",
    "source": "repository",
    "itexamNumber": 183,
    "chapter": 2,
    "topic": "Topic 2.3.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Which keys act as a hot key combination that is used to interrupt an IOS process?",
    "options": [
      "Ctrl-Shift-X",
      "Ctrl-Shift-6",
      "Ctrl-Z",
      "Ctrl-C"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Klávesová zkratka Ctrl-Shift-6 slouží v Cisco IOS k okamžitému přerušení běžícího příkazu (např. ping, traceroute nebo DNS překladu).",
    "explanation_en": "Ctrl-Shift-6 is the Cisco IOS break sequence used to interrupt an ongoing process."
  },
  {
    "id": "repository-184",
    "source": "repository",
    "itexamNumber": 184,
    "chapter": 2,
    "topic": "Topic 2.4.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. An administrator wants to change the name of a brand new switch, using the hostname command as shown. What prompt will display after the command is issued?",
    "image": "images/repository/image22.png",
    "options": [
      "HR Switch(config)#",
      "Switch(config)#",
      "HRSwitch(config)#",
      "HR(config)#",
      "Switch#"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Název zařízení (hostname) v Cisco IOS nesmí obsahovat mezeru ('HR Switch'), proto příkaz selže s chybou a výzva zůstane nezměněna: Switch(config)#.",
    "explanation_en": "Cisco IOS hostnames cannot contain spaces ('HR Switch'), so the command is rejected and the prompt remains Switch(config)#."
  },
  {
    "id": "repository-185",
    "source": "repository",
    "itexamNumber": 185,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A technician uses the ping 127.0.0.1 command. What is the technician testing?",
    "options": [
      "the TCP/IP stack on a network host",
      "connectivity between two adjacent Cisco devices",
      "connectivity between a PC and the default gateway",
      "connectivity between two PCs on the same network",
      "physical connectivity of a particular PC and the network"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Příkaz ping 127.0.0.1 testuje správnou funkci lokálního zásobníku protokolů TCP/IP na daném hostiteli.",
    "explanation_en": "Issuing ping 127.0.0.1 verifies the local TCP/IP protocol stack on a host."
  },
  {
    "id": "repository-186",
    "source": "repository",
    "itexamNumber": 186,
    "chapter": 3,
    "topic": "Topic 3.6.2",
    "categories": [],
    "type": "single",
    "question": "What is the correct order for PDU encapsulation?",
    "options": [
      "Frame Header | Network Header | Transport Header | Data | Frame Trailer",
      "Network Header | Transport Header | Frame Header | Data | Frame Trailer",
      "Transport Header | Network Header | Frame Header | Data | Frame Trailer",
      "Transport Header | Frame Header | Network Header | Data | Frame Trailer"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Správné pořadí zapouzdření rámce na linkové vrstvě je: hlavička rámce (Frame Header), síťová hlavička (Network Header), transportní hlavička (Transport Header), data a zápatí rámce (Frame Trailer).",
    "explanation_en": "The proper PDU encapsulation order from outer to inner fields is Frame Header, Network Header, Transport Header, Data, and Frame Trailer."
  },
  {
    "id": "repository-187",
    "source": "repository",
    "itexamNumber": 187,
    "chapter": 8,
    "topic": "Topic 8.1.1",
    "categories": [],
    "type": "single",
    "question": "Which device should be used for enabling a host to communicate with another host on a different network?",
    "options": [
      "switch",
      "hub",
      "router",
      "host"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pro komunikaci mezi hostiteli v různých IP sítích (podsítích) je nezbytný směrovač (router), který pracuje na 3. vrstvě.",
    "explanation_en": "A router is required to forward packets between hosts located on different IP networks."
  },
  {
    "id": "repository-188",
    "source": "repository",
    "itexamNumber": 188,
    "chapter": 4,
    "topic": "Topic 4.1.4",
    "categories": [],
    "type": "multiple",
    "question": "A network technician is measuring the transfer of bits across the company backbone for a mission critical application. The technician notices that the network throughput appears lower than the bandwidth expected. Which three factors could influence the differences in throughput? (Choose three.)",
    "options": [
      "the amount of traffic that is currently crossing the network",
      "the sophistication of the encapsulation method applied to the data",
      "the type of traffic that is crossing the network",
      "the latency that is created by the number of network devices that the data is crossing",
      "the bandwidth of the WAN connection to the Internet",
      "the reliability of the gigabit Ethernet infrastructure of the backbone"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "explanation_cs": "Skutečnou propustnost sítě snižuje objem aktuálního provozu, typ provozu a latence způsobená počtem síťových zařízení na trase.",
    "explanation_en": "Actual throughput is lower than theoretical bandwidth due to traffic volume, traffic type, and latency introduced by intermediary devices."
  },
  {
    "id": "repository-189",
    "source": "repository",
    "itexamNumber": 189,
    "chapter": 4,
    "topic": "Topic 4.4.4",
    "categories": [],
    "type": "multiple",
    "question": "Which characteristics describe fiber optic cable? (Choose two.)",
    "options": [
      "It is not affected by EMI or RFI.",
      "Each pair of cables is wrapped in metallic foil.",
      "It combines the technique of cancellation, shielding and twisting to protect data.",
      "It has a maximum speed of 100 Mbps.",
      "It is the most expensive type of LAN cabling"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Optické kabely jsou odolné vůči elektromagnetickému i radiofrekvenčnímu rušení (EMI/RFI) a představují nejdražší typ kabeláže v sítích LAN.",
    "explanation_en": "Fiber-optic cabling is immune to EMI and RFI and is the most expensive type of LAN cabling."
  },
  {
    "id": "repository-190",
    "source": "repository",
    "itexamNumber": 190,
    "chapter": 6,
    "topic": "Topic 6.2.2",
    "categories": [],
    "type": "multiple",
    "question": "What are two features of a physical, star network topology? (Choose two.)",
    "options": [
      "It is straightforward to troubleshoot.",
      "End devices are connected together by a bus.",
      "It is easy to add and remove end devices.",
      "All end devices are connected in a chain to each other.",
      "Each end system is connected to its respective neighbor."
    ],
    "correct": [
      0,
      2
    ],
    "explanation_cs": "Fyzická hvězdicová topologie (star) umožňuje snadné přidávání či odebírání koncových stanic a přehlednou diagnostiku poruch na jednotlivých větvích.",
    "explanation_en": "A physical star topology makes it easy to add or remove end devices and simplifies troubleshooting."
  },
  {
    "id": "repository-191",
    "source": "repository",
    "itexamNumber": 191,
    "chapter": 6,
    "topic": "Topic 6.3.2",
    "categories": [],
    "type": "single",
    "question": "A frame is transmitted from one networking device to another. Why does the receiving device check the FCS field in the frame?",
    "options": [
      "to determine the physical address of the sending device",
      "to verify the network layer protocol information",
      "to compare the interface media type between the sending and receiving ends",
      "to check the frame for possible transmission errors",
      "to verify that the frame destination matches the MAC address of the receiving device"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pole FCS (Frame Check Sequence) v zápatí rámce slouží přijímajícímu zařízení ke kontrole, zda během přenosu nedošlo k poškození bitů.",
    "explanation_en": "The receiving device checks the FCS field in the frame trailer to detect whether transmission errors occurred."
  },
  {
    "id": "repository-192",
    "source": "repository",
    "itexamNumber": 192,
    "chapter": 7,
    "topic": "Topic 7.3.2",
    "categories": [],
    "type": "single",
    "question": "What will a Layer 2 switch do when the destination MAC address of a received frame is not in the MAC table?",
    "options": [
      "It initiates an ARP request.",
      "It broadcasts the frame out of all ports on the switch.",
      "It notifies the sending host that the frame cannot be delivered.",
      "It forwards the frame out of all ports except for the port at which the frame was received."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pokud cílová MAC adresa není v tabulce přepínače (unknown unicast), přepínač rámec rozešle všemi aktivními porty kromě portu, ze kterého rámec přišel.",
    "explanation_en": "When a destination MAC address is not in the MAC address table, a Layer 2 switch floods the frame out all ports except the incoming port."
  },
  {
    "id": "repository-193",
    "source": "repository",
    "itexamNumber": 193,
    "chapter": 8,
    "topic": "Topic 8.4.2",
    "categories": [],
    "type": "single",
    "question": "Which parameter does the router use to choose the path to the destination when there are multiple routes available?",
    "options": [
      "the lower metric value that is associated with the destination network",
      "the lower gateway IP address to get to the destination network",
      "the higher metric value that is associated with the destination network",
      "the higher gateway IP address to get to the destination network"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Při výběru nejlepší cesty ke stejné cílové síti v rámci téhož směrovacího protokolu volí router trasu s nejnižší hodnotou metriky (metric).",
    "explanation_en": "When multiple routes exist via the same routing protocol, a router selects the path with the lowest metric value."
  },
  {
    "id": "repository-194",
    "source": "repository",
    "itexamNumber": 194,
    "chapter": 10,
    "topic": "Topic 10.1.2",
    "categories": [],
    "type": "multiple",
    "question": "Which two statements describe the functions or characteristics of ROM in a router? (Choose two.)",
    "options": [
      "stores routing tables",
      "allows software to be updated without replacing pluggable chips on the motherboard",
      "maintains instructions for POST diagnostics",
      "holds ARP cache",
      "stores bootstrap program"
    ],
    "correct": [
      2,
      4
    ],
    "explanation_cs": "Paměť ROM v routeru uchovává instrukce pro spouštěcí diagnostiku POST a zaváděcí program (bootstrap).",
    "explanation_en": "Router ROM stores POST diagnostic instructions and the bootstrap program."
  },
  {
    "id": "repository-195",
    "source": "repository",
    "itexamNumber": 195,
    "chapter": 10,
    "topic": "Topic 10.1.1",
    "categories": [],
    "type": "single",
    "question": "Which statement describes a characteristic of the Cisco router management ports?",
    "options": [
      "A console port is used for remote management of the router.",
      "A console port is not used for packet forwarding.",
      "Serial and DSL interfaces are types of management ports.",
      "Each Cisco router has a LED indicator to provide information about the status of the management ports."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Konzolový port slouží výhradně k místní správě a konfiguraci routeru (out-of-band) a nepoužívá se k přeposílání uživatelských paketů.",
    "explanation_en": "A console port is a management interface used for out-of-band device configuration and does not forward network packets."
  },
  {
    "id": "repository-196",
    "source": "repository",
    "itexamNumber": 196,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "single",
    "question": "What happens when part of an Internet radio transmission is not delivered to the destination?",
    "options": [
      "A delivery failure message is sent to the source host.",
      "The part of the radio transmission that was lost is re-sent.",
      "The entire transmission is re-sent.",
      "The transmission continues without the missing portion."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Internetové rádio používá protokol UDP, který neprovádí opakované odesílání ztracených datagramů – vysílání pokračuje dál bez ztraceného úseku.",
    "explanation_en": "Internet radio streaming uses UDP without retransmissions, so playback continues without the lost portion."
  },
  {
    "id": "repository-197",
    "source": "repository",
    "itexamNumber": 197,
    "chapter": 11,
    "topic": "Topic 11.2.1",
    "categories": [],
    "type": "single",
    "question": "What types of addresses make up the majority of addresses within the /8 block IPv4 bit space?",
    "options": [
      "private addresses",
      "public addresses",
      "multicast addresses",
      "experimental addresses"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Naprostou většinu IPv4 adresního prostoru tvoří veřejné IP adresy (public addresses), které jsou směrovatelné v internetu.",
    "explanation_en": "Public IPv4 addresses make up the vast majority of the IPv4 address space."
  },
  {
    "id": "repository-198",
    "source": "repository",
    "itexamNumber": 198,
    "chapter": 13,
    "topic": "Topic 13.2.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What is the maximum TTL value that is used to reach the destination www.cisco.com?",
    "image": "images/repository/image24.jpeg",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Výpis příkazu tracert ukazuje 13 směrovačů (skoků) k cíli www.cisco.com, takže maximální použitá hodnota TTL je 13.",
    "explanation_en": "The tracert output shows 13 hops to reach www.cisco.com, meaning the maximum TTL value used was 13."
  },
  {
    "id": "repository-199",
    "source": "repository",
    "itexamNumber": 199,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "multiple",
    "question": "A company has a network address of 192.168.1.64 with a subnet mask of 255.255.255.192. The company wants to create two subnetworks that would contain 10 hosts and 18 hosts respectively. Which two networks would achieve that? (Choose two.)",
    "options": [
      "192.168.1.16/28",
      "192.168.1.64/27",
      "192.168.1.128/27",
      "192.168.1.96/28",
      "192.168.1.192/28"
    ],
    "correct": [
      1,
      3
    ],
    "explanation_cs": "Z bloku 192.168.1.64/26 vytvoříme pro 18 hostitelů podsíť /27 (192.168.1.64/27, až 30 hostitelů) a pro 10 hostitelů navazující podsíť /28 (192.168.1.96/28, až 14 hostitelů).",
    "explanation_en": "Subdividing 192.168.1.64/26 with VLSM yields 192.168.1.64/27 for 18 hosts and 192.168.1.96/28 for 10 hosts."
  },
  {
    "id": "repository-200",
    "source": "repository",
    "itexamNumber": 200,
    "chapter": 11,
    "topic": "Topic 11.6.1",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "In a network that uses IPv4, what prefix would best fit a subnet containing 100 hosts?",
    "options": [
      "/23",
      "/24",
      "/25",
      "/26"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pro 100 hostitelů je třeba 7 hostitelských bitů (2^7 - 2 = 126 použitelných adres), což odpovídá délce prefixu /25.",
    "explanation_en": "A /25 prefix provides 7 host bits (2^7 - 2 = 126 usable addresses), which is the smallest subnet accommodating 100 hosts."
  },
  {
    "id": "repository-201",
    "source": "repository",
    "itexamNumber": 201,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "single",
    "question": "Which protocol supports rapid delivery of streaming media?",
    "options": [
      "Transmission Control Protocol",
      "Real-Time Transport Protocol",
      "Secure File Transfer Protocol",
      "Video over Internet Protocol"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Protokol RTP (Real-Time Transport Protocol) zajišťuje rychlé doručování multimediálních dat v reálném čase nad protokolem UDP.",
    "explanation_en": "The Real-Time Transport Protocol (RTP) supports rapid, real-time delivery of streaming media."
  },
  {
    "id": "repository-202",
    "source": "repository",
    "itexamNumber": 202,
    "chapter": 13,
    "topic": "Topic 13.2.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "Why would a network administrator use the tracert utility?",
    "options": [
      "to determine the active TCP connections on a PC",
      "to check information about a DNS name in the DNS server",
      "to identify where a packet was lost or delayed on a network",
      "to display the IP address, default gateway, and DNS server address for a PC"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Nástroj tracert (traceroute) zobrazuje seznam směrovačů na trase k cíli a pomáhá odhalit, kde se pakety ztrácejí nebo výrazně zpožďují.",
    "explanation_en": "The tracert utility traces the hop-by-hop path to a destination to pinpoint where packets are lost or delayed."
  },
  {
    "id": "repository-203",
    "source": "repository",
    "itexamNumber": 203,
    "chapter": 10,
    "topic": "Topic 10.1.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What is the significance of the asterisk (*) in the exhibited output?",
    "image": "images/repository/image25.jpeg",
    "options": [
      "The asterisk shows which file system was used to boot the system.",
      "The asterisk designates which file system is the default file system.",
      "An asterisk indicates that the file system is bootable.",
      "An asterisk designates that the file system has at least one file that uses that file system."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Hvězdička (*) ve výpisu příkazu show file systems označuje výchozí souborový systém zařízení (typicky flash:).",
    "explanation_en": "In Cisco IOS show file systems output, the asterisk (*) designates the default file system."
  },
  {
    "id": "repository-204",
    "source": "repository",
    "itexamNumber": 204,
    "chapter": 16,
    "topic": "Topic 16.3.2",
    "categories": [],
    "type": "single",
    "question": "Which WLAN security protocol generates a new dynamic key each time a client establishes a connection with the AP?",
    "options": [
      "EAP",
      "PSK",
      "WEP",
      "WPA"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokol WPA generuje nový dynamický šifrovací klíč při každém navázání spojení klienta s přístupovým bodem (AP).",
    "explanation_en": "WPA generates a new dynamic encryption key each time a client associates with an access point."
  },
  {
    "id": "repository-205",
    "source": "repository",
    "itexamNumber": 205,
    "chapter": 4,
    "topic": "Topic 4.2.4",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. Point-to-point communications where both devices can transmit and receive on the medium at the same time are known as _____.",
    "options": [
      "full-duplex",
      "half-duplex",
      "simplex",
      "multiplex"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Plně duplexní komunikace (full-duplex) umožňuje oběma zařízením vysílat i přijímat data současně bez vzniku kolizí.",
    "explanation_en": "Full-duplex communication allows both devices to transmit and receive simultaneously on the medium."
  },
  {
    "id": "repository-206",
    "source": "repository",
    "itexamNumber": 206,
    "chapter": 15,
    "topic": "Topic 15.6.1",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "Match each characteristic to the appropriate email protocol. (Not all options are used.)",
    "pairs": [
      {
        "left": "does not require a centralized backup solution",
        "right": "POP"
      },
      {
        "left": "mail is deleted as it is downloaded",
        "right": "POP"
      },
      {
        "left": "desirable for an ISP or large business",
        "right": "POP"
      },
      {
        "left": "downloads copies of email messages to the client",
        "right": "IMAP"
      },
      {
        "left": "original messages must be manually deleted",
        "right": "IMAP"
      },
      {
        "left": "requires a larger amount of disk space",
        "right": "IMAP"
      }
    ],
    "extraChoices": [],
    "explanation_cs": "Protokol POP stahuje zprávy do klienta a na serveru je maže (nevyžaduje velký prostor ani zálohování na serveru), zatímco IMAP ponechává kopie na serveru a vyžaduje více úložného prostoru.",
    "explanation_en": "POP downloads and deletes mail from the server (requiring less server storage), whereas IMAP keeps messages on the server until manually deleted."
  },
  {
    "id": "repository-207",
    "source": "repository",
    "itexamNumber": 207,
    "chapter": 1,
    "topic": "Topic 1.2.3",
    "categories": [],
    "type": "multiple",
    "question": "A host is accessing a Telnet server on a remote network. Which three functions are performed by intermediary network devices during this conversation? (Choose three.)",
    "options": [
      "regenerating data signals",
      "acting as a client or a server",
      "providing a channel over which messages travel",
      "applying security settings to control the flow of data",
      "notifying other devices when errors occur",
      "serving as the source or destination of the messages"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Zprostředkující zařízení regenerují signály, uplatňují bezpečnostní nastavení a oznamují chyby při přenosu dat.",
    "explanation_en": "Intermediary devices regenerate data signals, apply security controls to manage data flow, and notify other devices when errors occur."
  },
  {
    "id": "repository-208",
    "source": "repository",
    "itexamNumber": 208,
    "chapter": 1,
    "topic": "Topic 1.4.3",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Which area would most likely be an extranet for the company network that is shown?",
    "image": "images/repository/image27.jpeg",
    "options": [
      "area A",
      "area B",
      "area C",
      "area D"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Oblast C propojuje firemní síť s externími obchodními partnery a dodavateli, což odpovídá definici extranetu.",
    "explanation_en": "Area C connects external business partners and suppliers to selected internal company resources, representing an extranet."
  },
  {
    "id": "repository-210",
    "source": "repository",
    "itexamNumber": 210,
    "chapter": 10,
    "topic": "Topic 10.1.2",
    "categories": [],
    "type": "single",
    "question": "During normal operation, from which location do most Cisco switches and routers run the IOS?",
    "options": [
      "RAM",
      "flash",
      "NVRAM",
      "disk drive"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Většina přepínačů a směrovačů Cisco spouští a provozuje obraz systému IOS v operační paměti RAM.",
    "explanation_en": "During normal operation, Cisco switches and routers run the IOS image in RAM."
  },
  {
    "id": "repository-211",
    "source": "repository",
    "itexamNumber": 211,
    "chapter": 2,
    "topic": "Topic 2.6.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A network administrator is making changes to the configuration of a router. After making the changes and verifying the results, the administrator issues the copy running-config startup-config command. What will happen after this command executes?",
    "options": [
      "The configuration will be copied to flash.",
      "The configuration will load when the router is restarted.",
      "The new configuration file will replace the IOS file.",
      "The changes will be lost when the router restarts."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz copy running-config startup-config uloží provedené změny do NVRAM, takže se načtou při dalším restartu routeru.",
    "explanation_en": "Issuing copy running-config startup-config saves the configuration to NVRAM so it loads upon router restart."
  },
  {
    "id": "repository-212",
    "source": "repository",
    "itexamNumber": 212,
    "chapter": 13,
    "topic": "Topic 13.2.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "What information does the loopback test provide?",
    "options": [
      "The TCP/IP stack on the device is working correctly.",
      "The device has end-to-end connectivity.",
      "DHCP is working correctly.",
      "The Ethernet cable is working correctly.",
      "The device has the correct IP address on the network."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Test zpětné smyčky (ping 127.0.0.1 nebo ::1) ověřuje, že síťový zásobník TCP/IP na daném zařízení pracuje správně.",
    "explanation_en": "A loopback test confirms that the TCP/IP protocol stack on the local device is functioning properly."
  },
  {
    "id": "repository-215",
    "source": "repository",
    "itexamNumber": 215,
    "chapter": 4,
    "topic": "Topic 4.2.5",
    "categories": [],
    "type": "single",
    "question": "What is the auto-MDIX feature on a switch?",
    "options": [
      "the automatic configuration of an interface for 10/100/1000 Mb/s operation",
      "the automatic configuration of an interface for a straight-through or a crossover Ethernet cable connection",
      "the automatic configuration of full-duplex operation over a single Ethernet copper or optical cable",
      "the ability to turn a switch interface on or off accordingly if an active connection is detected"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Funkce auto-MDIX automaticky detekuje typ připojeného ethernetového kabelu (přímý nebo křížený) a podle potřeby přizpůsobí vysílací a přijímací páry.",
    "explanation_en": "Auto-MDIX automatically detects whether a straight-through or crossover cable is connected and adjusts the interface accordingly."
  },
  {
    "id": "repository-216",
    "source": "repository",
    "itexamNumber": 216,
    "chapter": 10,
    "topic": "Topic 10.2.2",
    "categories": [],
    "type": "multiple",
    "question": "What are the two main components of Cisco Express Forwarding (CEF)? (Choose two.)",
    "options": [
      "adjacency tables",
      "MAC-address tables",
      "routing tables",
      "ARP tables",
      "forwarding information base (FIB)"
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Mechanismus Cisco Express Forwarding (CEF) využívá dvě hlavní datové struktury: směrovací tabulku FIB (Forwarding Information Base) a tabulku sousedství (adjacency table).",
    "explanation_en": "Cisco Express Forwarding (CEF) relies on two main components: the Forwarding Information Base (FIB) and adjacency tables."
  },
  {
    "id": "repository-217",
    "source": "repository",
    "itexamNumber": 217,
    "chapter": 8,
    "topic": "Topic 8.4.1",
    "categories": [],
    "type": "single",
    "question": "Which statement describes the sequence of processes executed by a router when it receives a packet from a host to be delivered to a host on another network?",
    "options": [
      "It receives the packet and forwards it directly to the destination host.",
      "It de-encapsulates the packet, selects the appropriate path, and encapsulates the packet to forward it toward the destination host",
      "It de-encapsulates the packet and forwards it toward the destination host.",
      "It selects the path and forwards it toward the destination host."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Směrovač nejprve odstraní hlavičku linkové vrstvy (de-encapsulates), podle cílové IP adresy vybere cestu ve směrovací tabulce a poté paket znovu zapouzdří do nového rámce pro odchozí rozhraní.",
    "explanation_en": "A router de-encapsulates the incoming frame, selects the best path for the packet, and re-encapsulates it into a new frame for forwarding."
  },
  {
    "id": "repository-218",
    "source": "repository",
    "itexamNumber": 218,
    "chapter": 10,
    "topic": "Topic 10.3.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Router R1 has two interfaces that were configured with correct IP addresses and subnet masks. Why does the show ip route command output not display any information about the directly connected networks?",
    "image": "images/repository/image28.png",
    "options": [
      "The directly connected networks have to be created manually to be displayed in the routing table.",
      "The routing table will only display information about these networks when the router receives a packet.",
      "The no shutdown command was not issued on these interfaces.",
      "The gateway of last resort was not configured."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Rozhraní routeru Cisco jsou ve výchozím stavu administrativně vypnutá; dokud se nezadá příkaz no shutdown, neobjeví se přímo připojené sítě ve směrovací tabulce.",
    "explanation_en": "Cisco router interfaces are administratively down by default; directly connected networks do not appear in the routing table until no shutdown is issued."
  },
  {
    "id": "repository-219",
    "source": "repository",
    "itexamNumber": 219,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "single",
    "question": "What happens when part of an Internet television transmission is not delivered to the destination?",
    "options": [
      "A delivery failure message is sent to the source host.",
      "The part of the television transmission that was lost is re-sent.",
      "The entire transmission is re-sent.",
      "The transmission continues without the missing portion."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Živé internetové televizní vysílání využívá protokol UDP, který nedoručuje ztracené datagramy znovu – přenos pokračuje bez chybějící části.",
    "explanation_en": "Internet television streaming uses UDP, so lost packets are not retransmitted and playback continues without the missing portion."
  },
  {
    "id": "repository-220",
    "source": "repository",
    "itexamNumber": 220,
    "chapter": 14,
    "topic": "Topic 14.1.1",
    "categories": [],
    "type": "multiple",
    "question": "Which three statements characterize the transport layer protocols? (Choose three.)",
    "options": [
      "TCP and UDP port numbers are used by application layer protocols.",
      "TCP uses port numbers to provide reliable transportation of IP packets.",
      "UDP uses windowing and acknowledgments for reliable transfer of data.",
      "TCP uses windowing and sequencing to provide reliable transfer of data.",
      "TCP is a connection-oriented protocol. UDP is a connectionless protocol."
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation_cs": "Protokoly TCP a UDP používají čísla portů pro rozlišení aplikací; TCP je spojovaný protokol zajišťující spolehlivost pomocí řízení toku a sekvenčních čísel, zatímco UDP je nespojovaný.",
    "explanation_en": "TCP and UDP use port numbers; TCP is connection-oriented and uses windowing and sequencing for reliability, whereas UDP is connectionless."
  },
  {
    "id": "repository-221",
    "source": "repository",
    "itexamNumber": 221,
    "chapter": 14,
    "topic": "Topic 14.3.2",
    "categories": [],
    "type": "single",
    "question": "Which statement is true regarding the UDP client process during a session with a server?",
    "options": [
      "Datagrams that arrive in a different order than that in which they were sent are not placed in order.",
      "A session must be established before datagrams can be exchanged.",
      "A three-way handshake takes place before the transmission of data begins.",
      "Application servers have to use port numbers above 1024 in order to be UDP capable."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "UDP neprovádí číslování ani řazení datagramů na transportní vrstvě – datagramy doručené v jiném pořadí nejsou protokolem UDP seřazeny.",
    "explanation_en": "UDP does not sequence datagrams, so datagrams arriving out of order are not reordered by UDP."
  },
  {
    "id": "repository-222",
    "source": "repository",
    "itexamNumber": 222,
    "chapter": 11,
    "topic": "Topic 11.1.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two components are configured via software in order for a PC to participate in a network environment? (Choose two.)",
    "options": [
      "MAC address",
      "IP address",
      "kernel",
      "shell",
      "subnet mask"
    ],
    "correct": [
      1,
      4
    ],
    "explanation_cs": "Aby mohlo PC komunikovat v síti TCP/IP, musí mít softwarově nakonfigurovanou IP adresu a masku podsítě (subnet mask).",
    "explanation_en": "To participate in a TCP/IP network, a PC must be configured with an IP address and a subnet mask."
  },
  {
    "id": "repository-223",
    "source": "repository",
    "itexamNumber": 223,
    "chapter": 15,
    "topic": "Topic 15.5.1",
    "categories": [],
    "type": "multiple",
    "question": "Which two reasons generally make DHCP the preferred method of assigning IP addresses to hosts on large networks? (Choose two.)",
    "options": [
      "It eliminates most address configuration errors.",
      "It ensures that addresses are only applied to devices that require a permanent address.",
      "It guarantees that every device that needs an address will get one.",
      "It provides an address only to devices that are authorized to be connected to the network.",
      "It reduces the burden on network support staff."
    ],
    "correct": [
      0,
      4
    ],
    "explanation_cs": "Automatické přidělování adres přes DHCP výrazně snižuje administrativní zátěž správců sítě a eliminuje chyby způsobené ručním zadáváním IP parametrů.",
    "explanation_en": "DHCP is preferred on large networks because it reduces administrative burden and eliminates most manual addressing errors."
  },
  {
    "id": "repository-224",
    "source": "repository",
    "itexamNumber": 224,
    "chapter": 12,
    "topic": "Topic 12.7.1",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What is the subnet address for the address 2001:DB8:BC15:A:12AB::1/64?",
    "options": [
      "2001:DB8:BC15::0",
      "2001:DB8:BC15:A::0",
      "2001:DB8:BC15:A:1::1",
      "2001:DB8:BC15:A:12::0"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Pro prefix /64 tvoří síťovou část první čtyři hextety adresy 2001:DB8:BC15:A:12AB::1/64, tedy 2001:DB8:BC15:A::0.",
    "explanation_en": "With a /64 prefix, the network address consists of the first four hextets: 2001:DB8:BC15:A::0."
  },
  {
    "id": "repository-225",
    "source": "repository",
    "itexamNumber": 225,
    "chapter": 16,
    "topic": "Topic 16.4.2",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of the network security authentication function?",
    "options": [
      "to require users to prove who they are",
      "to determine which resources a user can access",
      "to keep track of the actions of a user",
      "to provide challenge and response questions"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Autentizace (Authentication) v modelu AAA ověřuje identitu uživatele – vyžaduje, aby uživatel prokázal, kým je (např. jménem a heslem).",
    "explanation_en": "Authentication in AAA requires users to prove their identity before gaining access."
  },
  {
    "id": "repository-226",
    "source": "repository",
    "itexamNumber": 226,
    "chapter": 16,
    "topic": "Topic 16.3.2",
    "categories": [],
    "type": "single",
    "question": "Which type of wireless security makes use of dynamic encryption keys each time a client establishes a connection with the AP?",
    "options": [
      "EAP",
      "PSK",
      "WEP",
      "WPA"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokol WPA generuje dynamické šifrovací klíče při každém připojení bezdrátového klienta k přístupovému bodu.",
    "explanation_en": "WPA uses dynamic encryption keys generated anew each time a client connects to an access point."
  },
  {
    "id": "repository-227",
    "source": "repository",
    "itexamNumber": 227,
    "chapter": 17,
    "topic": "Topic 17.6.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Open the PT activity. Perform the tasks in the activity instructions and then fill in the blank. The Server0 message is _____.",
    "image": "images/repository/image29.png",
    "options": [
      "winner",
      "success",
      "complete",
      "cisco"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Po dokončení diagnostiky a opravy konfigurace v aktivitě Packet Tracer se na webovém serveru Server0 zobrazí ověřovací zpráva 'winner'.",
    "explanation_en": "After completing the troubleshooting tasks in the Packet Tracer activity, Server0 displays the message 'winner'."
  },
  {
    "id": "repository-228",
    "source": "repository",
    "itexamNumber": 228,
    "chapter": 8,
    "topic": "Topic 8.2.2",
    "categories": [],
    "type": "single",
    "question": "Which field in an IPv4 packet header will typically stay the same during its transmission?",
    "options": [
      "Packet Length",
      "Destination Address",
      "Flag",
      "Time-to-Live"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Cílová IP adresa (Destination Address) v hlavičce IPv4 paketu zůstává během celého přenosu přes směrovače neměnná (na rozdíl od TTL nebo kontrolního součtu hlavičky).",
    "explanation_en": "The Destination Address field in an IPv4 header remains constant throughout packet transit across routers."
  },
  {
    "id": "repository-229",
    "source": "repository",
    "itexamNumber": 229,
    "chapter": 12,
    "topic": "Topic 12.4.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Open the PT Activity. Perform the tasks in the activity instructions and then answer the question. Which IPv6 address is assigned to the Serial0/0/0 interface on RT2?",
    "image": "images/repository/image30.png",
    "options": [
      "2001:db8:abc:1::1",
      "2001:db8:abc:5::1",
      "2001:db8:abc:5::2",
      "2001:db8:abc:10::15"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Po dokončení úlohy v Packet Traceru je na sériovém rozhraní Serial0/0/0 směrovače RT2 nastavena globální IPv6 adresa 2001:db8:abc:5::1.",
    "explanation_en": "Completing the Packet Tracer activity shows that interface Serial0/0/0 on RT2 is configured with 2001:db8:abc:5::1."
  },
  {
    "id": "repository-230",
    "source": "repository",
    "itexamNumber": 230,
    "chapter": 10,
    "topic": "Topic 10.2.2",
    "categories": [],
    "type": "single",
    "question": "What must be configured to enable Cisco Express Forwarding (CEF) on most Cisco devices that perform Layer 3 switching?",
    "options": [
      "Manually configure next-hop Layer 2 addresses.",
      "Issue the no shutdown command on routed ports.",
      "CEF is enabled by default, so no configuration is necessary.",
      "Manually map Layer 2 addresses to Layer 3 addresses to populate the forwarding information base (FIB)."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Na většině přepínačů a směrovačů Cisco podporujících přepínání na 3. vrstvě je technologie CEF zapnuta již ve výchozím nastavení.",
    "explanation_en": "Cisco Express Forwarding (CEF) is enabled by default on most Cisco devices that support Layer 3 switching."
  },
  {
    "id": "repository-231",
    "source": "repository",
    "itexamNumber": 231,
    "chapter": 10,
    "topic": "Topic 10.2.2",
    "categories": [],
    "type": "single",
    "question": "What is the purpose of adjacency tables as used in Cisco Express Forwarding (CEF)?",
    "options": [
      "to populate the forwarding information base (FIB)",
      "to maintain Layer 2 next-hop addresses",
      "to allow the separation of Layer 2 and Layer 3 decision making",
      "to update the forwarding information base (FIB)"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Tabulka sousedství (adjacency table) v CEF uchovává předpočítané hlavičky 2. vrstvy (fyzické MAC adresy dalšího skoku) pro rychlé přeposílání paketů.",
    "explanation_en": "CEF adjacency tables maintain Layer 2 next-hop addressing information for rapid packet forwarding."
  },
  {
    "id": "repository-232",
    "source": "repository",
    "itexamNumber": 232,
    "chapter": 8,
    "topic": "Topic 8.1.1",
    "categories": [],
    "type": "single",
    "question": "Which statement describes a characteristic of the network layer in the OSI model?",
    "options": [
      "It manages the data transport between the processes running on each host.",
      "In the encapsulation process, it adds source and destination port numbers to the IP header.",
      "When a packet arrives at the destination host, its IP header is checked by the network layer to determine where the packet has to be routed.",
      "Its protocols specify the packet structure and processing used to carry the data from one host to another."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokoly síťové vrstvy (3. vrstva OSI) definují strukturu paketu a postupy adresování a směrování potřebné k přenosu dat mezi koncovými hostiteli.",
    "explanation_en": "Network layer protocols define the packet structure and processing required to carry data from one host to another across networks."
  },
  {
    "id": "repository-233",
    "source": "repository",
    "itexamNumber": 233,
    "chapter": 11,
    "topic": "Topic 11.3.3",
    "categories": [],
    "type": "single",
    "question": "A user gets an IP address of 192.168.0.1 from the company network administrator. A friend of the user at a different company gets the same IP address on another PC. How can two PCs use the same IP address and still reach the Internet, send and receive email, and search the web?",
    "options": [
      "Both users must be using the same Internet Service Provider.",
      "ISPs use Network Address Translation to change a user IP address into an address that can be used on the Internet.",
      "ISPs use Domain Name Service to change a user IP address into a public IP address that can be used on the Internet.",
      "Both users must be on the same network."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Díky překladu adres NAT (Network Address Translation) mohou různé lokální sítě používat stejné privátní IPv4 adresy (např. 192.168.0.1) a přesto komunikovat v internetu.",
    "explanation_en": "Network Address Translation (NAT) translates private IPv4 addresses into public Internet-routable addresses, allowing different LANs to reuse private ranges."
  },
  {
    "id": "repository-234",
    "source": "repository",
    "itexamNumber": 234,
    "chapter": 14,
    "topic": "Topic 14.2.1",
    "categories": [],
    "type": "single",
    "question": "Why does HTTP use TCP as the transport layer protocol?",
    "options": [
      "to ensure the fastest possible download speed",
      "because HTTP is a best-effort protocol",
      "because transmission errors can be tolerated easily",
      "because HTTP requires reliable delivery"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Protokol HTTP vyžaduje spolehlivé, kompletní a správně seřazené doručení webových stránek, proto jako transportní protokol využívá TCP.",
    "explanation_en": "HTTP requires reliable, ordered data delivery, so it relies on TCP at the transport layer."
  },
  {
    "id": "repository-235",
    "source": "repository",
    "itexamNumber": 235,
    "chapter": 12,
    "topic": "Topic 12.3.3",
    "categories": [],
    "type": "single",
    "question": "What is the valid most compressed format possible of the IPv6 address 2001:0DB8:0000:AB00:0000:0000:0000:1234?",
    "options": [
      "2001:DB8:0:AB00::1234",
      "2001:DB8:0:AB::1234",
      "2001:DB8::AB00::1234",
      "2001:DB8:0:AB:0:1234"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Vypuštěním úvodních nul v hextetech a nahrazením nejdelší řady nulových hextetů dvojitou dvojtečkou vznikne zápis 2001:DB8:0:AB00::1234 (koncové nuly v AB00 nelze vypustit).",
    "explanation_en": "Omitting leading zeros and compressing the longest run of all-zero hextets yields 2001:DB8:0:AB00::1234."
  },
  {
    "id": "repository-236",
    "source": "repository",
    "itexamNumber": 236,
    "chapter": 13,
    "topic": "Topic 13.1.3",
    "categories": [],
    "type": "single",
    "question": "What field content is used by ICMPv6 to determine that a packet has expired?",
    "options": [
      "TTL field",
      "CRC field",
      "Hop Limit field",
      "Time Exceeded field"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "V IPv6 paketu se pro omezení životnosti paketu používá pole Hop Limit (obdoba TTL v IPv4); při jeho poklesu na 0 odešle router zprávu ICMPv6 Time Exceeded.",
    "explanation_en": "ICMPv6 uses the Hop Limit field in the IPv6 header to determine when a packet has expired."
  },
  {
    "id": "repository-237",
    "source": "repository",
    "itexamNumber": 237,
    "chapter": 16,
    "topic": "Topic 16.4.1",
    "categories": [],
    "type": "single",
    "question": "Which firewall technique blocks incoming packets unless they are responses to internal requests?",
    "options": [
      "port filtering",
      "stateful packet inspection",
      "URL filtering",
      "application filtering"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Stavová inspekce paketů (stateful packet inspection) blokuje příchozí pakety, pokud neodpovídají relaci iniciované zevnitř sítě.",
    "explanation_en": "Stateful packet inspection blocks unsolicited incoming traffic unless it matches an active session initiated internally."
  },
  {
    "id": "repository-238",
    "source": "repository",
    "itexamNumber": 238,
    "chapter": 13,
    "topic": "Topic 13.2.4",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A network technician is investigating network connectivity from a PC to a remote host with the address 10.1.1.5. Which command issued on the PC will return to the technician the complete path to the remote host?",
    "options": [
      "trace 10.1.1.5",
      "traceroute 10.1.1.5",
      "tracert 10.1.1.5",
      "ping 10.1.1.5"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Na stanicích se systémem Windows zobrazí kompletní trasu (seznam směrovačů) ke vzdálenému hostiteli příkaz tracert 10.1.1.5.",
    "explanation_en": "On a Windows PC, the tracert 10.1.1.5 command displays the full hop-by-hop path to the remote host."
  },
  {
    "id": "repository-239",
    "source": "repository",
    "itexamNumber": 239,
    "chapter": 17,
    "topic": "Topic 17.6.1",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. To prevent faulty network devices from carrying dangerous voltage levels, equipment must be _____ correctly.",
    "options": [
      "grounded",
      "shielded",
      "insulated",
      "terminated"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Aby vadná síťová zařízení nepředstavovala úraz elektrickým proudem nebezpečným dotykovým napětím, musí být správně uzemněna (grounded).",
    "explanation_en": "Network equipment must be properly grounded to prevent faulty devices from carrying dangerous voltage levels."
  },
  {
    "id": "repository-240",
    "source": "repository",
    "itexamNumber": 240,
    "chapter": 17,
    "topic": "Topic 17.6.1",
    "categories": [],
    "type": "single",
    "question": "What is a possible hazard that can be caused by network cables in a fire?",
    "options": [
      "The cable insulation could be flammable.",
      "Users could be exposed to excessive voltage.",
      "Network cables could be exposed to water.",
      "The network cable could explode."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Plášť a izolace standardních síťových kabelů (např. PVC) mohou být při požáru hořlavé a uvolňovat toxické zplodiny (proto se do podhledů používají kabely plenum).",
    "explanation_en": "Standard cable jackets and insulation can be flammable and emit hazardous fumes during a fire."
  },
  {
    "id": "repository-241",
    "source": "repository",
    "itexamNumber": 241,
    "chapter": 17,
    "topic": "Topic 17.6.2",
    "categories": [],
    "type": "single",
    "question": "What device is commonly used to verify a UTP cable?",
    "options": [
      "a multimeter",
      "an Optical Time Domain Reflectometer",
      "a cable tester",
      "an ohmmeter"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "K ověření zapojení a celistvosti UTP kabeláže se běžně používá kabelový tester (cable tester).",
    "explanation_en": "A cable tester is commonly used to verify UTP cabling continuity and pinouts."
  },
  {
    "id": "repository-242",
    "source": "repository",
    "itexamNumber": 242,
    "chapter": 17,
    "topic": "Topic 17.6.2",
    "categories": [],
    "type": "single",
    "question": "What needs to be checked when testing a UTP network cable?",
    "options": [
      "capacitance",
      "wire map",
      "inductance",
      "flexibility"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Při testování UTP kabelu je nutné zkontrolovat tzv. wire map (správné zapojení jednotlivých vodičů na piny konektorů RJ-45, absenci zkratu či rozpojení).",
    "explanation_en": "Testing a UTP cable requires checking the wire map to verify proper pin-to-pin continuity and detect shorts or crossed pairs."
  },
  {
    "id": "repository-243",
    "source": "repository",
    "itexamNumber": 243,
    "chapter": 7,
    "topic": "Topic 7.3.1",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A ping to PC2 is issued from PC0, PC1, and PC3 in this exact order. Which MAC addresses will be contained in the S1 MAC address table that is associated with the Fa0/1 port?",
    "image": "images/repository/image15.png",
    "options": [
      "just PC0 and PC1 MAC addresses",
      "just the PC0 MAC address",
      "PC0, PC1, and PC2 MAC addresses",
      "just the PC1 MAC address",
      "just the PC2 MAC address"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "PC0 a PC1 jsou připojeny přes přepínač S2 k portu Fa0/1 přepínače S1, takže v tabulce MAC adres přepínače S1 budou k portu Fa0/1 přiřazeny pouze jejich MAC adresy.",
    "explanation_en": "PC0 and PC1 connect through S2 to S1's Fa0/1 interface, so S1 records only the MAC addresses of PC0 and PC1 on port Fa0/1."
  },
  {
    "id": "repository-244",
    "source": "repository",
    "itexamNumber": 244,
    "chapter": 14,
    "topic": "Topic 14.2.2",
    "categories": [],
    "type": "single",
    "question": "Which function is provided by TCP?",
    "options": [
      "data encapsulation",
      "detection of missing packets",
      "communication session control",
      "path determination for data packets"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Protokol TCP zajišťuje spolehlivost přenosu mimo jiné detekcí chybějících segmentů pomocí sekvenčních a potvrzovacích čísel.",
    "explanation_en": "TCP provides reliable transport by detecting missing segments through sequence and acknowledgment numbers."
  },
  {
    "id": "repository-245",
    "source": "repository",
    "itexamNumber": 245,
    "chapter": 8,
    "topic": "Topic 8.4.1",
    "categories": [],
    "type": "single",
    "question": "What does a router use to determine where to send data it receives from the network?",
    "options": [
      "an ARP table",
      "a routing table",
      "the destination PC physical address",
      "a switching table"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Směrovač rozhoduje o dalším směru odeslání přijatého paketu na základě záznamů ve své směrovací tabulce (routing table).",
    "explanation_en": "A router consults its routing table to determine where to forward incoming packets."
  },
  {
    "id": "repository-246",
    "source": "repository",
    "itexamNumber": 246,
    "chapter": 10,
    "topic": "Topic 10.1.1",
    "categories": [],
    "type": "single",
    "question": "Which router interface should be used for direct remote access to the router via a modem?",
    "options": [
      "an inband router interface",
      "a console port",
      "a serial WAN interface",
      "an AUX port"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Port AUX (auxiliary) na směrovačích Cisco slouží pro vzdálenou mimopásmovou (out-of-band) správu přes telefonní modem.",
    "explanation_en": "The AUX port on a Cisco router is used for out-of-band remote management via a dial-up modem."
  },
  {
    "id": "repository-247",
    "source": "repository",
    "itexamNumber": 247,
    "chapter": 2,
    "topic": "Topic 2.5.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A technician is configuring a router to allow for all forms of management access. As part of each different type of access, the technician is trying to type the command login. Which configuration mode should be entered to do this task?",
    "options": [
      "user executive mode",
      "global configuration mode",
      "any line configuration mode",
      "privileged EXEC mode"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz login zapíná kontrolu hesla na přístupové lince a zadává se v režimu konfigurace linky (line configuration mode, např. line console 0 nebo line vty 0 4).",
    "explanation_en": "The login command must be entered in line configuration mode (such as line console 0 or line vty 0 4)."
  },
  {
    "id": "repository-249",
    "source": "repository",
    "itexamNumber": 249,
    "chapter": 14,
    "topic": "Topic 14.6.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. A TCP segment from a server has been captured by Wireshark, which is running on a host. What acknowledgement number will the host return for the TCP segment that has been received?",
    "image": "images/repository/image31.jpeg",
    "options": [
      "2",
      "21",
      "250",
      "306",
      "2921"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Server odeslal segment se sekvenčním číslem 1 a délkou dat (TCP payload) 305 bajtů; přijímající hostitel proto potvrdí další očekávaný bajt číslem 1 + 305 = 306.",
    "explanation_en": "The server sent a segment with sequence number 1 and 305 bytes of payload, so the host replies with acknowledgment number 1 + 305 = 306."
  },
  {
    "id": "repository-250",
    "source": "repository",
    "itexamNumber": 250,
    "chapter": 12,
    "topic": "Topic 12.5.1",
    "categories": [],
    "type": "single",
    "question": "Which statement is true about an interface that is configured with the IPv6 address command?",
    "options": [
      "IPv6 traffic-forwarding is enabled on the interface.",
      "A link-local IPv6 address is automatically configured on the interface.",
      "A global unicast IPv6 address is dynamically configured on the interface.",
      "Any IPv4 addresses that are assigned to the interface are replaced with an IPv6 address."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Jakmile se na rozhraní routeru Cisco nakonfiguruje globální unicast IPv6 adresa (příkazem ipv6 address), rozhraní si automaticky vygeneruje i adresu link-local (FE80::/10).",
    "explanation_en": "Configuring a global unicast IPv6 address on an interface automatically generates an IPv6 link-local address on that interface."
  },
  {
    "id": "repository-251",
    "source": "repository",
    "itexamNumber": 251,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit",
      "calculations"
    ],
    "type": "single",
    "question": "Refer to the exhibit. An administrator must send a message to everyone on the router A network. What is the broadcast address for network 172.16.16.0/22?",
    "image": "images/repository/image32.png",
    "options": [
      "172.16.16.255",
      "172.16.20.255",
      "172.16.19.255",
      "172.16.23.255",
      "172.16.255.255"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Síť 172.16.16.0/22 má masku 255.255.252.0 (blok 4 ve třetím oktetu), takže zahrnuje adresy 172.16.16.0 až 172.16.19.255. Všesměrová (broadcast) adresa je 172.16.19.255.",
    "explanation_en": "The 172.16.16.0/22 network spans 172.16.16.0 through 172.16.19.255, making 172.16.19.255 the broadcast address."
  },
  {
    "id": "repository-252",
    "source": "repository",
    "itexamNumber": 252,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "A network administrator is variably subnetting a given block of IPv4 addresses. Which combination of network addresses and prefix lengths will make the most efficient use of addresses when the need is for 2 subnets capable of supporting 10 hosts and 1 subnet that can support 6 hosts?",
    "options": [
      "10.1.1.128/28, 10.1.1.144/28, 10.1.1.160/29",
      "10.1.1.128/28, 10.1.1.144/28, 10.1.1.160/28",
      "10.1.1.128/28, 10.1.1.140/28, 10.1.1.158/26",
      "10.1.1.128/26, 10.1.1.144/26, 10.1.1.160/26",
      "10.1.1.128/26, 10.1.1.140/26, 10.1.1.158/28"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pro dvě sítě po 10 hostitelích jsou optimální masky /28 (14 hostitelů: 10.1.1.128/28 a 10.1.1.144/28) a pro jednu síť se 6 hostiteli maska /29 (6 hostitelů: 10.1.1.160/29).",
    "explanation_en": "Using VLSM, two /28 subnets (10.1.1.128/28 and 10.1.1.144/28) each support up to 14 hosts, and a /29 subnet (10.1.1.160/29) supports 6 hosts."
  },
  {
    "id": "repository-253",
    "source": "repository",
    "itexamNumber": 253,
    "chapter": 11,
    "topic": "Topic 11.7.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many additional bits should be borrowed from a /26 subnet mask in order to create subnets for WAN links that need only 2 useable addresses?",
    "options": [
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Pro WAN spoj se 2 použitelnými adresami je potřeba maska /30. Při dělení z /26 na /30 je nutné vypůjčit 30 - 26 = 4 další bity.",
    "explanation_en": "A WAN link needing 2 usable addresses requires a /30 mask, which borrows 30 - 26 = 4 additional bits from a /26 subnet."
  },
  {
    "id": "repository-254",
    "source": "repository",
    "itexamNumber": 254,
    "chapter": 2,
    "topic": "Topic 2.1.2",
    "categories": [
      "matching"
    ],
    "type": "matching",
    "question": "A network administrator requires access to manage routers and switches locally and remotely. Match the description to the access method. (Not all options are used.)",
    "pairs": [
      {
        "left": "remote access via a dialup connection",
        "right": "AUX"
      },
      {
        "left": "preferred out-of-band access method",
        "right": "console"
      },
      {
        "left": "remote access method that uses encryption",
        "right": "SSH"
      },
      {
        "left": "unsecure remote access",
        "right": "Telnet"
      }
    ],
    "extraChoices": [
      "FTP"
    ],
    "explanation_cs": "AUX slouží pro vzdálený přístup přes telefonní modem, console je preferovaný místní přístup mimo datovou síť (out-of-band), SSH je šifrovaný vzdálený přístup a Telnet nešifrovaný vzdálený přístup.",
    "explanation_en": "AUX provides dial-up remote access, console is the preferred out-of-band access method, SSH provides encrypted remote access, and Telnet provides unencrypted remote access."
  },
  {
    "id": "repository-255",
    "source": "repository",
    "itexamNumber": 255,
    "chapter": 2,
    "topic": "Topic 2.5.3",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. The administrator configured the access to the console and the vty lines of a router. Which conclusion can be drawn from this configuration?",
    "image": "images/repository/image34.png",
    "options": [
      "Unauthorized individuals can connect to the router via Telnet without entering a password.",
      "Because the IOS includes the login command on the vty lines by default, access to the device via Telnet will require authentication.",
      "Access to the vty lines will not be allowed via Telnet by anyone.",
      "Because the login command was omitted, the password cisco command is not applied to the vty lines."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Linky VTY v Cisco IOS obsahují příkaz login již ve výchozím stavu, takže po nastavení hesla (password cisco) bude připojení přes Telnet vyžadovat zadání hesla.",
    "explanation_en": "Because Cisco IOS includes the login command on VTY lines by default, configuring a password enables password authentication for Telnet sessions."
  },
  {
    "id": "repository-256",
    "source": "repository",
    "itexamNumber": 256,
    "chapter": 16,
    "topic": "Topic 16.4.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "An administrator issued the service password-encryption command to apply encryption to the passwords configured for enable password, vty, and console lines. What will be the consequences if the administrator later issues the no service password-encryption command?",
    "options": [
      "It will remove encryption from all passwords.",
      "It will reverse only the vty and console password encryptions.",
      "It will not reverse any encryption.",
      "It will reverse only the enable password encryption."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz no service password-encryption pouze zabrání šifrování nově zadaných hesel v budoucnu; již zašifrovaná hesla v konfiguraci zpětně nedešifruje.",
    "explanation_en": "Issuing no service password-encryption prevents future passwords from being encrypted but does not decrypt passwords that were already encrypted."
  },
  {
    "id": "repository-257",
    "source": "repository",
    "itexamNumber": 257,
    "chapter": 2,
    "topic": "Topic 2.6.1",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "After making configuration changes, a network administrator issues a copy running-config startup-config command in a Cisco switch. What is the result of issuing this command?",
    "options": [
      "The new configuration will be stored in flash memory.",
      "The new configuration will be loaded if the switch is restarted.",
      "The current IOS file will be replaced with the newly configured file.",
      "The configuration changes will be removed and the original configuration will be restored."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Příkaz copy running-config startup-config uloží aktuální konfiguraci do paměti NVRAM, takže se načte při příštím spuštění přepínače.",
    "explanation_en": "The copy running-config startup-config command saves changes to NVRAM so that the configuration loads on the next switch reboot."
  },
  {
    "id": "repository-259",
    "source": "repository",
    "itexamNumber": 259,
    "chapter": 14,
    "topic": "Topic 14.4.1",
    "categories": [],
    "type": "multiple",
    "question": "A network administrator is enabling services on a newly installed server. Which two statements describe how services are used on a server? (Choose two.)",
    "options": [
      "Data sent with a service that uses TCP is received in the order the data was sent.",
      "A port is considered to be open when it has an active server application that is assigned to it.",
      "An individual server can have two services that are assigned to the same port number.",
      "An individual server cannot have multiple services running at the same time.",
      "Server security can be improved by closing ports that are associated with unused services."
    ],
    "correct": [
      1,
      4
    ],
    "explanation_cs": "Port serveru je považován za otevřený, pokud na něm naslouchá aktivní serverová aplikace; uzavření portů nevyužívaných služeb zvyšuje bezpečnost serveru.",
    "explanation_en": "A port is open when an active server application is listening on it, and closing unused service ports improves server security."
  },
  {
    "id": "repository-260",
    "source": "repository",
    "itexamNumber": 260,
    "chapter": 5,
    "topic": "Topic 5.1.3",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "Given the binary address of 11101100 00010001 00001100 00001010, which address does this represent in dotted decimal format?",
    "options": [
      "234.17.10.9",
      "234.16.12.10",
      "236.17.12.6",
      "236.17.12.10"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Převod z binární soustavy do desítkové: 11101100 = 236, 00010001 = 17, 00001100 = 12, 00001010 = 10 -> 236.17.12.10.",
    "explanation_en": "Converting each binary octet to decimal: 11101100 = 236, 00010001 = 17, 00001100 = 12, and 00001010 = 10 (236.17.12.10)."
  },
  {
    "id": "repository-261",
    "source": "repository",
    "itexamNumber": 261,
    "chapter": 15,
    "topic": "Topic 15.4.2",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "A particular telnet site does not appear to be responding on a Windows 7 computer. What command could the technician use to show any cached DNS entries for this web page?",
    "options": [
      "ipconfig /all",
      "arp -a",
      "ipconfig /displaydns",
      "nslookup"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Příkaz ipconfig /displaydns zobrazí obsah lokální mezipaměti (cache) překladače DNS v operačním systému Windows.",
    "explanation_en": "On Windows, the ipconfig /displaydns command displays all locally cached DNS resolver entries."
  },
  {
    "id": "repository-262",
    "source": "repository",
    "itexamNumber": 262,
    "chapter": 10,
    "topic": "Topic 10.1.1",
    "categories": [],
    "type": "single",
    "question": "Fill in the blank. Network devices come in two physical configurations. Devices that have expansion slots that provide the flexibility to add new modules have a _____ configuration.",
    "options": [
      "Modular",
      "Fixed",
      "Stackable",
      "Distributed"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Modulární (Modular) síťová zařízení disponují rozšiřujícími sloty, do kterých lze podle potřeby přidávat další rozhraní a moduly.",
    "explanation_en": "Modular network devices feature expansion slots that allow administrators to add interface modules as needed."
  },
  {
    "id": "repository-263",
    "source": "repository",
    "itexamNumber": 263,
    "chapter": 13,
    "topic": "Topic 13.2.4",
    "categories": [
      "exhibit",
      "procedural"
    ],
    "type": "single",
    "question": "Refer to the exhibit. What is the maximum TTL value that is used to reach the destination www.cisco.com?",
    "image": "images/repository/image35.png",
    "options": [
      "11",
      "12",
      "13",
      "14"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Výstup příkazu tracert ukazuje celkem 13 směrovačů na cestě k cíli www.cisco.com, takže nejvyšší hodnota TTL byla 13.",
    "explanation_en": "The tracert output shows 13 hops to www.cisco.com, indicating a maximum TTL value of 13."
  },
  {
    "id": "repository-264",
    "source": "repository",
    "itexamNumber": 264,
    "chapter": 15,
    "topic": "Topic 15.5.2",
    "categories": [],
    "type": "single",
    "question": "Which statement is true about DHCP operation?",
    "options": [
      "When a device that is configured to use DHCP boots, the client broadcasts a DHCPDISCOVER message to identify any available DHCP servers on the network.",
      "A client must wait for lease expiration before it sends another DHCPREQUEST message.",
      "The DHCPDISCOVER message contains the IP address and subnet mask to be assigned, the IP address of the DNS server, and the IP address of the default gateway.",
      "If the client receives several DHCPOFFER messages from different servers, it sends a unicast DHCPREQUEST message to the server from which it chooses to obtain the IP information."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Když nabootuje klient nakonfigurovaný pro DHCP, odešle všesměrovou zprávu DHCPDISCOVER, aby vyhledal dostupné DHCP servery v lokální síti.",
    "explanation_en": "When a DHCP-configured client boots, it broadcasts a DHCPDISCOVER message to locate available DHCP servers on the network."
  },
  {
    "id": "repository-265",
    "source": "repository",
    "itexamNumber": 265,
    "chapter": 16,
    "topic": "Topic 16.3.2",
    "categories": [],
    "type": "single",
    "question": "Which type of wireless security is easily compromised?",
    "options": [
      "EAP",
      "PSK",
      "WEP",
      "WPA"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Protokol WEP (Wired Equivalent Privacy) používá statické klíče a zastaralé šifrování RC4, takže jej lze velmi snadno prolomit.",
    "explanation_en": "WEP (Wired Equivalent Privacy) relies on static keys and weak encryption, making it easily compromised."
  },
  {
    "id": "repository-266",
    "source": "repository",
    "itexamNumber": 266,
    "chapter": 4,
    "topic": "Topic 4.1.4",
    "categories": [],
    "type": "multiple",
    "question": "A network administrator notices that the throughput on the network appears lower than expected when compared to the end-to-end network bandwidth. Which three factors can explain this difference? (Choose three.)",
    "options": [
      "the amount of traffic",
      "the type of data encapsulation in use",
      "the type of traffic",
      "the number and type of network devices that the data is crossing",
      "the bandwidth of the connection to the ISP",
      "the reliability of the network backbone"
    ],
    "correct": [
      0,
      2,
      3
    ],
    "explanation_cs": "Skutečná propustnost sítě je ovlivněna objemem provozu, typem přenášeného provozu a počtem a typem síťových zařízení, kterými data procházejí.",
    "explanation_en": "Throughput is affected by the amount of traffic, the type of traffic, and the number and type of network devices along the path."
  },
  {
    "id": "repository-267",
    "source": "repository",
    "itexamNumber": 267,
    "chapter": 15,
    "topic": "Topic 15.5.2",
    "categories": [],
    "type": "single",
    "question": "A host PC is attempting to lease an address through DHCP. What message is sent by the server to the client know it is able to use the provided IP information?",
    "options": [
      "DHCPDISCOVER",
      "DHCPOFFER",
      "DHCPREQUEST",
      "DHCPACK",
      "DHCPNACK"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Zprávou DHCPACK (DHCP Acknowledgment) server definitivně potvrzuje klientovi pronájem IP adresy a dalších síťových parametrů.",
    "explanation_en": "The DHCP server sends a DHCPACK message to finalize the lease and confirm the client can use the assigned IP parameters."
  },
  {
    "id": "repository-269",
    "source": "repository",
    "itexamNumber": 269,
    "chapter": 11,
    "topic": "Topic 11.6.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many bits would need to be borrowed if a network admin were given the IP addressing scheme of 172.16.0.0/16 and needed no more than 16 subnet with equal number of hosts?",
    "options": [
      "10",
      "12",
      "2",
      "4",
      "8"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Pro vytvoření 16 podsítí je třeba vypůjčit 4 bity (2^4 = 16 podsítí).",
    "explanation_en": "To create 16 subnets, 4 host bits must be borrowed (2^4 = 16)."
  },
  {
    "id": "repository-270",
    "source": "repository",
    "itexamNumber": 270,
    "chapter": 11,
    "topic": "Topic 11.5.2",
    "categories": [
      "exhibit"
    ],
    "type": "single",
    "question": "Refer to the exhibit. Which action will be successful?",
    "image": "images/repository/image13.jpeg",
    "options": [
      "PC1 can send a ping to 192.168.1.1.",
      "PC1 can send a ping to 192.168.1.254.",
      "PC2 can send a ping to 192.168.1.1.",
      "PC2 can send a ping to 192.168.1.254."
    ],
    "correct": [
      2
    ],
    "explanation_cs": "PC2 (192.168.1.2/24) se nachází ve stejné podsíti jako rozhraní routeru 192.168.1.1, takže ping proběhne úspěšně.",
    "explanation_en": "PC2 (192.168.1.2/24) resides in the same subnet as the router interface 192.168.1.1 and can ping it successfully."
  },
  {
    "id": "repository-271",
    "source": "repository",
    "itexamNumber": 271,
    "chapter": 15,
    "topic": "Topic 15.6.2",
    "categories": [],
    "type": "single",
    "question": "Which statement best describes the operation of the File Transfer Protocol?",
    "options": [
      "An FTP client uses a source port number of 21 and a randomly generated destination port number during the establishment of control traffic with an FTP Server.",
      "An FTP client uses a source port number of 20 and a randomly generated destination port number during the establishment of data traffic with an FTP Server.",
      "An FTP server uses a source port number of 20 and a randomly generated destination port number during the establishment of control traffic with an FTP client.",
      "An FTP server uses a source port number of 21 and a randomly generated destination port number during the establishment of control traffic with an FTP client."
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Řídicí spojení protokolu FTP (control connection) navazuje klient na dobře známý port 21 serveru (server tedy odpovídá ze zdrojového portu 21 na náhodný port klienta).",
    "explanation_en": "FTP control traffic uses TCP port 21 on the server side and a dynamically generated ephemeral port on the client side."
  },
  {
    "id": "repository-272",
    "source": "repository",
    "itexamNumber": 272,
    "chapter": 14,
    "topic": "Topic 14.5.2",
    "categories": [],
    "type": "single",
    "question": "A client is establishing a TCP session with a server. How is the acknowledgment number in the response segment to the client determined?",
    "options": [
      "The acknowledgment number field is modified by adding 1 to the randomly chosen initial sequence number in response to the client.",
      "The acknowledgment number is set to 11 to signify an acknowledgment packet and synchronization packet back to the client.",
      "The acknowledgment number field uses a random source port number in response to the client.",
      "The acknowledgment number is set to 1 to signify an acknowledgment packet back to the client."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Při navazování spojení TCP (three-way handshake) server v odpovědi SYN-ACK nastaví potvrzovací číslo (ACK) na hodnotu klientova počátečního sekvenčního čísla (ISN) + 1.",
    "explanation_en": "During TCP session establishment, the server sets the acknowledgment number to the client's initial sequence number (ISN) plus 1."
  },
  {
    "id": "repository-273",
    "source": "repository",
    "itexamNumber": 273,
    "chapter": 11,
    "topic": "Topic 11.1.2",
    "categories": [],
    "type": "single",
    "question": "Why does layer 3 device perform the ANDing process on a destination IP and subnet Mask?",
    "options": [
      "to identify the broadcast address of the destination network",
      "to identify the host address of the destination host",
      "to identify faulty frames",
      "to identify the network address of the destination network"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Zařízení na 3. vrstvě provádí bitový součin (AND) cílové IP adresy a masky podsítě, aby zjistilo adresu cílové sítě (network address).",
    "explanation_en": "A Layer 3 device performs a bitwise AND between the destination IP address and subnet mask to determine the destination network address."
  },
  {
    "id": "repository-274",
    "source": "repository",
    "itexamNumber": 274,
    "chapter": 16,
    "topic": "Topic 16.4.3",
    "categories": [
      "procedural"
    ],
    "type": "single",
    "question": "If you activated service password-encryption in the past and you issue \"no service password-encryption\", which passwords are modified?",
    "options": [
      "no password at all",
      "password of the lines are in clear",
      "login password",
      "enable secret password"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Příkaz no service password-encryption zpětně nezmění žádné již zašifrované heslo – ovlivní až hesla zadaná po jeho spuštění.",
    "explanation_en": "Issuing no service password-encryption leaves all existing encrypted passwords untouched and only affects newly configured passwords."
  },
  {
    "id": "repository-275",
    "source": "repository",
    "itexamNumber": 275,
    "chapter": 6,
    "topic": "Topic 6.4.2",
    "categories": [],
    "type": "single",
    "question": "What type of communication rule would best describe CSMA/CD?",
    "options": [
      "message encapsulation",
      "flow control",
      "message encoding",
      "access method"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "CSMA/CD (Carrier Sense Multiple Access with Collision Detection) je přístupová metoda (access method) pro sdílené půlduplexní ethernetové médium.",
    "explanation_en": "CSMA/CD is a contention-based media access control method used in legacy half-duplex Ethernet networks."
  },
  {
    "id": "repository-276",
    "source": "repository",
    "itexamNumber": 276,
    "chapter": 12,
    "topic": "Topic 12.7.1",
    "categories": [],
    "type": "single",
    "question": "What is the primary reason to subnet IPv6 prefixes?",
    "options": [
      "to conserve IPv6 addresses",
      "to avoid wasting IPv6 addresses",
      "to conserve IPv6 prefixes",
      "to create a hierarchical Layer 3 network design"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "Hlavním důvodem dělení IPv6 prefixů na podsítě není úspora adres (těch je dostatek), ale vytvoření přehledného hierarchického návrhu sítě na 3. vrstvě.",
    "explanation_en": "IPv6 prefixes are subnetted primarily to build a structured, hierarchical Layer 3 network design rather than to conserve addresses."
  },
  {
    "id": "repository-278",
    "source": "repository",
    "itexamNumber": 278,
    "chapter": 7,
    "topic": "Topic 7.2.3",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "Fill in the blank. IPv4 multicast addresses are directly mapped to IEEE 802 (Ethernet) MAC addresses using the last _____ of the 28 available bits in the IPv4 multicast group address.",
    "options": [
      "23",
      "24",
      "28",
      "32"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Při mapování IPv4 multicastové adresy na ethernetovou MAC adresu (01-00-5E-xx-xx-xx) se do MAC adresy zkopíruje posledních 23 bitů z IPv4 adresy.",
    "explanation_en": "IPv4 multicast addresses map to Ethernet MAC addresses (01-00-5E-00-00-00) by placing the low-order 23 bits of the IPv4 group address into the MAC address."
  },
  {
    "id": "repository-279",
    "source": "repository",
    "itexamNumber": 279,
    "chapter": 17,
    "topic": "Topic 17.6.1",
    "categories": [],
    "type": "multiple",
    "question": "How could a faulty network device create a source of hazard for a user? (Choose two.)",
    "options": [
      "It could stop functioning.",
      "It could apply dangerous voltage to other pieces of equipment.",
      "It could explode.",
      "It could produce an unsafe electromagnetic field.",
      "It could apply dangerous voltage to itself."
    ],
    "correct": [
      1,
      4
    ],
    "explanation_cs": "Vadné síťové zařízení může způsobit úraz elektrickým proudem tím, že se nebezpečné napětí objeví na jeho vlastním šasi nebo se přenese po kabeláži na jiná připojená zařízení.",
    "explanation_en": "A faulty network device can pose an electrical hazard by applying dangerous voltage to its own chassis or to other connected equipment."
  },
  {
    "id": "repository-280",
    "source": "repository",
    "itexamNumber": 280,
    "chapter": 11,
    "topic": "Topic 11.4.1",
    "categories": [],
    "type": "multiple",
    "question": "What are three important considerations when planning the structure of an IP addressing scheme? (Choose three.)",
    "options": [
      "preventing duplication of addresses",
      "providing and controlling access",
      "documenting the network",
      "monitoring security and performance",
      "conserving addresses",
      "implementing new services"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation_cs": "Při návrhu adresního schématu IP je klíčové zabránit duplicitám adres, řídit přístup (pomocí ACL/podsítí) a umožnit snadné monitorování bezpečnosti a výkonu.",
    "explanation_en": "Key considerations when planning an IP addressing scheme include preventing duplicate addresses, controlling access, and monitoring security and performance."
  },
  {
    "id": "repository-281",
    "source": "repository",
    "itexamNumber": 281,
    "chapter": 8,
    "topic": "Topic 8.4.2",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "What is the metric value that is used to reach the 10.1.1.0 network in the following routing table entry? D 10.1.1.0/24 [90/2170112] via 209.165.200.226, 00:00:05, Serial0/0/0",
    "options": [
      "24",
      "90",
      "05",
      "2170112"
    ],
    "correct": [
      3
    ],
    "explanation_cs": "V zápisu směrovací tabulky [90/2170112] označuje první číslo (90) administrativní vzdálenost (AD) a druhé číslo (2170112) hodnotu metriky cesty.",
    "explanation_en": "In the routing table entry [90/2170112], 90 is the administrative distance and 2170112 is the metric value."
  },
  {
    "id": "repository-282",
    "source": "repository",
    "itexamNumber": 282,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "multiple",
    "question": "Which two services or protocols use the preferred UDP protocol for fast transmission and low overhead? (Choose two.)",
    "options": [
      "VoIP",
      "DNS",
      "HTTP",
      "FTP",
      "POP3"
    ],
    "correct": [
      0,
      1
    ],
    "explanation_cs": "Služba VoIP (hlas v reálném čase) a dotazy DNS (krátká komunikace požadavek–odpověď) upřednostňují rychlý protokol UDP s nízkou režií.",
    "explanation_en": "VoIP and DNS use UDP for fast transmission and low protocol overhead."
  },
  {
    "id": "repository-283",
    "source": "repository",
    "itexamNumber": 283,
    "chapter": 15,
    "topic": "Topic 15.5.2",
    "categories": [],
    "type": "single",
    "question": "What action does a DHCPv4 client take if it receives more than one DHCPOFFER from multiple DHCP servers?",
    "options": [
      "It sends a DHCPREQUEST that identifies which lease offer the client is accepting.",
      "It sends a DHCPNAK and begins the DHCP process over again.",
      "It discards both offers and sends a new DHCPDISCOVER.",
      "It accepts both DHCPOFFER messages and sends a DHCPACK."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Pokud klient obdrží nabídky DHCPOFFER od více serverů, odešle všesměrovou zprávu DHCPREQUEST obsahující identifikátor serveru, jehož nabídku přijal.",
    "explanation_en": "When multiple DHCPOFFER messages are received, the client broadcasts a DHCPREQUEST identifying the chosen server's lease offer."
  },
  {
    "id": "repository-284",
    "source": "repository",
    "itexamNumber": 284,
    "chapter": 11,
    "topic": "Topic 11.2.4",
    "categories": [],
    "type": "single",
    "question": "To what legacy address class does the address 10.0.0.0 belong?",
    "options": [
      "Class B",
      "Class D",
      "Class A",
      "Class C",
      "Class E"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Rozsah 10.0.0.0/8 (první oktet 1–126) spadá do historické třídy A (Class A).",
    "explanation_en": "The 10.0.0.0 network belongs to legacy Class A addressing (first octet 1–126)."
  },
  {
    "id": "repository-285",
    "source": "repository",
    "itexamNumber": 285,
    "chapter": 11,
    "topic": "Topic 11.6.1",
    "categories": [
      "calculations"
    ],
    "type": "single",
    "question": "How many IPv4 addresses are available to be assigned to hosts on a network that has a mask of 255.255.255.248?",
    "options": [
      "16",
      "14",
      "8",
      "254",
      "6",
      "2"
    ],
    "correct": [
      4
    ],
    "explanation_cs": "Maska 255.255.255.248 (/29) ponechává 3 hostitelské bity: 2^3 - 2 = 6 adresovatelných hostitelů.",
    "explanation_en": "A 255.255.255.248 (/29) subnet mask leaves 3 host bits, providing 2^3 - 2 = 6 usable host addresses."
  },
  {
    "id": "repository-286",
    "source": "repository",
    "itexamNumber": 286,
    "chapter": 4,
    "topic": "Topic 4.6.1",
    "categories": [],
    "type": "single",
    "question": "What type of communication medium is used with a wireless LAN connection?",
    "options": [
      "radio waves",
      "fiber",
      "microwave",
      "UTP"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Bezdrátové sítě WLAN využívají k přenosu dat elektromagnetické rádiové vlny (radio waves).",
    "explanation_en": "Wireless LAN connections use radio waves as the transmission medium."
  },
  {
    "id": "repository-287",
    "source": "repository",
    "itexamNumber": 287,
    "chapter": 12,
    "topic": "Topic 12.5.2",
    "categories": [],
    "type": "single",
    "question": "Which method of IPv6 prefix assignment relies on the prefix contained in RA messages?",
    "options": [
      "EUI-64",
      "static",
      "SLAAC",
      "stateful DHCPv6"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Metoda SLAAC (Stateless Address Autoconfiguration) umožňuje klientovi sestavit vlastní globální IPv6 adresu pomocí síťového prefixu obsaženého ve zprávě Router Advertisement (RA).",
    "explanation_en": "SLAAC relies on the IPv6 network prefix advertised in ICMPv6 Router Advertisement (RA) messages to dynamically configure host addresses."
  },
  {
    "id": "repository-288",
    "source": "repository",
    "itexamNumber": 288,
    "chapter": 15,
    "topic": "Topic 15.4.2",
    "categories": [],
    "type": "single",
    "question": "What is a characteristic of DNS?",
    "options": [
      "DNS servers can cache recent queries to reduce DNS query traffic.",
      "DNS servers are programmed to drop requests for name translations that are not within their zone.",
      "All DNS servers must maintain mappings for the entire DNS structure.",
      "DNS relies on a hub-and-spoke topology with centralized servers."
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Servery DNS ukládají nedávné překlady jmen do dočasné mezipaměti (cache), čímž urychlují odpovědi a snižují objem DNS provozu v síti.",
    "explanation_en": "DNS servers cache recent name-to-IP resolutions to speed up lookups and reduce DNS query traffic."
  },
  {
    "id": "repository-289",
    "source": "repository",
    "itexamNumber": 289,
    "chapter": 12,
    "topic": "Topic 12.3.4",
    "categories": [],
    "type": "single",
    "question": "What is the prefix for the host address 2001:DB8:BC15:A:12AB::1/64?",
    "options": [
      "2001:DB8:BC15",
      "2001:DB8:BC15:A",
      "2001:DB8:BC15:A:1",
      "2001:DB8:BC15:A:12"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Prefix délky /64 odpovídá prvním čtyřem hextetům adresy 2001:DB8:BC15:A:12AB::1/64, tedy 2001:DB8:BC15:A.",
    "explanation_en": "The /64 network prefix for 2001:DB8:BC15:A:12AB::1/64 consists of the first four hextets: 2001:DB8:BC15:A."
  },
  {
    "id": "repository-290",
    "source": "repository",
    "itexamNumber": 290,
    "chapter": 10,
    "topic": "Topic 10.2.2",
    "categories": [],
    "type": "single",
    "question": "What information is maintained in the CEF adjacency table?",
    "options": [
      "Layer 2 next hops",
      "MAC address to IPv4 address mappings",
      "IP address to interface mappings",
      "the IP addresses of all neighboring routers"
    ],
    "correct": [
      0
    ],
    "explanation_cs": "Tabulka sousedství (adjacency table) v CEF uchovává adresy dalšího skoku na 2. vrstvě (MAC adresy) pro jednotlivé sousední uzly.",
    "explanation_en": "The CEF adjacency table maintains Layer 2 next-hop addressing information."
  },
  {
    "id": "repository-292",
    "source": "repository",
    "itexamNumber": 292,
    "chapter": 15,
    "topic": "Topic 15.4.3",
    "categories": [],
    "type": "single",
    "question": "What is an example of a top-level domain?",
    "options": [
      "root.cisco.com",
      "http://www.cisco.com",
      ".com",
      "cisco.com"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Doména nejvyšší úrovně (TLD – Top-Level Domain) je např. .com, .org, .net nebo národní doména .cz.",
    "explanation_en": ".com is an example of a top-level domain (TLD) in the DNS hierarchy."
  },
  {
    "id": "repository-293",
    "source": "repository",
    "itexamNumber": 293,
    "chapter": 14,
    "topic": "Topic 14.2.1",
    "categories": [],
    "type": "single",
    "question": "Which protocol requires the establishment of a session between sender and receiver hosts prior to transmitting data?",
    "options": [
      "UDP",
      "TCP",
      "IP",
      "ICMP"
    ],
    "correct": [
      1
    ],
    "explanation_cs": "Protokol TCP je spojovaný (connection-oriented) protokol, který před samotným odesíláním dat naváže relaci pomocí třícestného handshaku.",
    "explanation_en": "TCP is a connection-oriented protocol that establishes a session via a three-way handshake before transmitting data."
  },
  {
    "id": "repository-295",
    "source": "repository",
    "itexamNumber": 295,
    "chapter": 14,
    "topic": "Topic 14.3.2",
    "categories": [],
    "type": "single",
    "question": "What does a client do when it has UDP datagrams to send?",
    "options": [
      "It sends to the server a segment with the SYN flag set to synchronize the conversation.",
      "It just sends the datagrams.",
      "It queries the server to see if it is ready to receive data.",
      "It sends a simplified three-way handshake to the server."
    ],
    "correct": [
      1
    ],
    "explanation_cs": "UDP je nespojovaný protokol bez navazování relace – klient jednoduše zabalí data do datagramů a ihned je odešle.",
    "explanation_en": "Because UDP is connectionless, a client simply transmits its datagrams without establishing a prior session."
  },
  {
    "id": "repository-297",
    "source": "repository",
    "itexamNumber": 297,
    "chapter": 14,
    "topic": "Topic 14.3.4",
    "categories": [],
    "type": "single",
    "question": "Which protocol or service uses UDP for a client-to-server communication and TCP for server-to-server communication?",
    "options": [
      "FTP",
      "HTTP",
      "DNS",
      "SMTP"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "Služba DNS využívá rychlý protokol UDP (port 53) pro běžné klientské dotazy a spolehlivý protokol TCP (port 53) pro přenos zónových souborů (zone transfers) mezi servery.",
    "explanation_en": "DNS uses UDP for standard client-to-server queries and TCP for server-to-server zone transfers."
  },
  {
    "id": "repository-298",
    "source": "repository",
    "itexamNumber": 298,
    "chapter": 15,
    "topic": "Topic 15.2.3",
    "categories": [],
    "type": "single",
    "question": "In what networking model would eDonkey, eMule, BitTorrent, Bitcoin, and LionShare be used?",
    "options": [
      "master-slave",
      "client-based",
      "peer-to-peer",
      "point-to-point"
    ],
    "correct": [
      2
    ],
    "explanation_cs": "BitTorrent, eMule, eDonkey a podobné aplikace pro přímé sdílení souborů mezi uživateli pracují v síťovém modelu peer-to-peer (P2P).",
    "explanation_en": "Applications such as BitTorrent, eMule, and eDonkey operate using the peer-to-peer (P2P) networking model."
  }
);
