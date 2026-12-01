window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 10: Wireless Network Attacks and Defenses",
items: [
{
front: "Which five wireless technologies does the module cover?",
back: "Cellular networks, Bluetooth, NFC, RFID, and WLANs, with users responsible only for the ones they configure themselves.",
tags: ["security-plus", "wireless", "concepts"]
},
{
front: "Who secures cellular infrastructure?",
back: "Telecom providers own, maintain, and manage their equipment, so end users do not configure or secure the cellular network itself.",
tags: ["security-plus", "wireless", "cellular"]
},
{
front: "What is 5G fixed wireless Internet?",
back: "A stationary receiver takes the wireless signal where wired infrastructure is missing, serving remote or rural areas while mobile users roam.",
tags: ["security-plus", "wireless", "cellular"]
},
{
front: "Wi-Fi speed and economic trajectory?",
back: "About 2 Mbps in 1997 toward a projected 46,210 Mbps next generation; Wi-Fi 7 (802.11be EHT) exceeds 46 Gbps with possible 2024 ratification; value 1.96T dollars in 2018 to 3.47T by 2023, 4.34T by 2025, 4.9T with newer versions.",
tags: ["security-plus", "wireless", "concepts"]
},
{
front: "What is the Intel Long-Term Retention Lab?",
back: "A secret guarded Costa Rica warehouse of 3,000-plus items over 10 years old with 50 new devices weekly, 25 engineers per shift around the clock, and decade-long support, reproducing vulnerabilities in an isolated crash-safe environment.",
tags: ["security-plus", "wireless", "concepts"]
},
{
front: "How did Intel recover legacy design knowledge?",
back: "Contacting original engineers including departures, writing new documentation, and replicating outside researchers' reports, since customers favor proactive testers.",
tags: ["security-plus", "wireless", "concepts"]
},
{
front: "Bluetooth origin and name?",
back: "Ericsson's 1994 cable-replacement PAN project named for King Harald Bluetooth Gormsson; the RadioWire replacement was not ready so the codeword stuck.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluetooth product uses?",
back: "Hands-free cars browsing contacts and navigating, headphones with players, cameras with printers, computer accessories, heart-rate and blood-oxygen fitness tracking, and blood-pressure phones with emergency messaging, plus presentation tools, breathalyzers, and stethoscopes.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluetooth versions and data rates?",
back: "Bluetooth 5.4 from early 2023 with backward compatibility; Classic BR/EDR streams continuously at 1 to 3 Mbps while LE bursts over longer periods at 125 Kbps to 2 Mbps.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluetooth device classes and range factors?",
back: "Class 1 at 328 feet (100 meters), Class 2 at 98 feet (30 meters), Class 3 at 33 feet (10 meters), modified by Physical Layer, sensitivity, power, antenna gain, and path loss.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Piconet roles and flexibility?",
back: "A broadcaster controls traffic centrally while active observers send or receive and parked observers stay connected but idle, with observers able to become broadcasters temporarily.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluetooth topologies?",
back: "Point-to-point one-to-one, point-to-multipoint one-to-many, many-to-many mesh extending range, and rarely used overlapping scatternets.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluejacking vs bluesnarfing?",
back: "Bluejacking sends unsolicited messages, images, or sounds and is generally annoying advertising; bluesnarfing secretly accesses emails, calendars, contacts, pictures, and videos.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "Bluetooth attack mitigations?",
back: "Turn Bluetooth off when unneeded, stay nondiscoverable when not pairing, and reject unknown pairing requests.",
tags: ["security-plus", "wireless", "bluetooth"]
},
{
front: "NFC range and modes?",
back: "About 4 centimeters with active devices reading and transmitting versus passive devices only transmitting stored data without batteries, powered by the interrogator's signal.",
tags: ["security-plus", "wireless", "nfc"]
},
{
front: "NFC communication process?",
back: "The interrogator powers the tag, both antennas couple high-frequency magnetic fields by induction, the interrogator queries the tag type, the tag obeys only valid instructions, and sensitive payments use an encrypted secure channel.",
tags: ["security-plus", "wireless", "nfc"]
},
{
front: "NFC uses and tag types?",
back: "Stadium tickets, building entry and clock-in, PoS coupons, transit turnstiles, and tap-to-pay virtual wallets, across Type 1 to 5 with Type 2 for event tickets and transit and Type 5 for library books.",
tags: ["security-plus", "wireless", "nfc"]
},
{
front: "NFC risks and defenses?",
back: "Eavesdropping on unencrypted exchanges countered by watching surroundings, crowd data theft by bumping readers countered by switching NFC off, MITM forged responses countered by one-way pairing, and stolen-phone purchases countered by passwords or strong PINs.",
tags: ["security-plus", "wireless", "nfc"]
},
{
front: "Matter, Thread, and ZigBee?",
back: "A smart-home standard for cameras and locks, a mesh-based wireless protocol, and a low-power low-rate sensor and IoT specification.",
tags: ["security-plus", "wireless", "nfc"]
},
{
front: "RFID bands and tag power?",
back: "Low, high, and ultra-high frequency bands with passive tags drawing reader-induced current versus active tags carrying their own power.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "Passive RFID tag limits?",
back: "About 0.4 by 0.4 millimeters and thinner than paper, carrying small data such as an ID number over roughly 1/3 inch to 19 feet.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "Retail RFID attacks?",
back: "Unauthorized tag access by rogue readers aiding rivals, fake tags corrupting inventory integrity, eavesdropping exposing purchases for smears, and cloning transferring data between tags even via smartphone.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "RFID cloning vs fake tags?",
back: "Cloning transfers data from one tag to another while fake tags replace authentic tags with fictitious data.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "RFID in identity documents?",
back: "EDLs transmit only a unique code for back-end lookup, passports embed name, address, and photo but transmit only when open, and hotel cards carry room, dates, and possibly occupancy, with short range keeping eavesdropping low risk.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "RFID-blocking wallet catch?",
back: "Shielding may cover 13.56 MHz cards yet miss 125 KHz hotel, building, or badge cards, so labels prove nothing universal.",
tags: ["security-plus", "wireless", "rfid"]
},
{
front: "WLAN version ladder?",
back: "802.11 (1997, 2 Mbps), 802.11b Wi-Fi 1 (1999, 11 Mbps), 802.11a Wi-Fi 2 (1999, 5 GHz, 54 Mbps), 802.11g Wi-Fi 3 (2003, 54 Mbps), 802.11n Wi-Fi 4 (2009, dual, 600 Mbps), 802.11ac Wi-Fi 5 (2014, 7.2 Gbps), 802.11ax Wi-Fi 6/6E (2019/2020, 9.6 Gbps with 6 GHz).",
tags: ["security-plus", "wireless", "wlan-versions"]
},
{
front: "Adapter vs access point?",
back: "Endpoint adapters send and receive through embedded antennas like wired NICs without RJ-45, while APs combine antenna, radio, bridging software, and a wired interface to bridge wireless clients to the LAN in infrastructure mode.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Ad hoc vs Wi-Fi Direct?",
back: "Devices talk directly with no AP and no path to another network; the IEEE calls it an Independent Basic Service Set while the rarely used Alliance counterpart is Wi-Fi Direct.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Residential WLAN gateway?",
back: "A home device combining AP, firewall, router, and DHCP server as the Internet entry point, marketed as a wireless router.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Fat vs thin APs?",
back: "Fat APs are autonomous self-managers suiting small offices, while thin APs push configuration to a central wireless switch for campuses with hundreds of APs.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Stand-alone vs controller APs?",
back: "Stand-alone APs are managed independently while controller APs take centralized WLC configuration including remote sites, with split MAC keeping real-time work local and the rest on the controller.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Controller AP advantages and limits?",
back: "Centralized consistent configuration, faster WLC-authenticated handoffs, and placement and power monitoring tools, without true wired-wireless convergence and locked to same-vendor APs.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Captive portal APs?",
back: "Browser gates that advertise, collect acceptable-use agreement, or take credentials such as hotel passwords before granting access, with VPNs advised on public WLANs.",
tags: ["security-plus", "wireless", "wlan-hardware"]
},
{
front: "Hard edge vs blurred edge?",
back: "A firewall-guarded single entry plus building walls gives a hard edge, while RF leaking past walls and every AP adding entries creates a blurred edge reachable from a nearby vehicle.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Rogue AP mechanics?",
back: "An unauthorized connected AP bypassing security configurations, from an employee's lounge router to Hosted Network SoftAP virtualization, excluding cellular-only smartphone hotspots.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Rogue AP vs evil twin?",
back: "A rogue AP is an unauthorized AP connected to the network while an evil twin impersonates a legitimate AP to capture device transmissions from fooled clients.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Rogue-AP wired exposure?",
back: "Broadcast and multicast wired traffic forwarded onto wireless can reveal wired-network information beyond the WLAN.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Jamming traits and rarity?",
back: "RF noise flooding blocks AP communication but needs costly close transmitters that can be located, so it is rare; microwaves, elevator motors, photocopiers, and outdoor lighting also disrupt.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Disassociation attack and 802.11w limits?",
back: "Spoofed unencrypted unverified deauthentication or disassociation frames disconnect clients repeatedly; 802.11w guards only specific frames, needs AP-plus-client updates, may disrupt security devices, and saw limited rollout.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Duration field values attack?",
back: "A forged RTS frame carries up to 32,767 duration so receivers store nonzero NAV values and withhold transmissions for a long period.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "Consumer WLAN risks?",
back: "Shared-file theft, credential and card capture, behind-firewall malware injection, and illegal downloads blamed on the owner, excluding invented attacks like INKSPOT.",
tags: ["security-plus", "wireless", "wlan-attacks"]
},
{
front: "WEP key and IV mechanics?",
back: "A shared secret of at least 64 bits, optionally 128, joins a 24-bit per-packet IV for encryption, with the receiver separating the IV to recombine it with its key.",
tags: ["security-plus", "wireless", "wep"]
},
{
front: "WEP fatal weaknesses?",
back: "A 24-bit IV even with 128-bit keys, repeating values, detectable patterns, and sub-seven-hour cycling on busy 11 Mbps APs, abandoned by Windows 11 and updated Windows 10 but kept by older Windows and macOS.",
tags: ["security-plus", "wireless", "wep"]
},
{
front: "WPS methods and PIN flaws?",
back: "PIN auto-configuration versus mandatory-router push-button pairing; the PIN has no lockout, a checksum last character, and separately validated halves leaving 11,000 PINs at 1.3 per second or 46 per minute for a sub-four-hour crack, so disable WPS without verified protections.",
tags: ["security-plus", "wireless", "wps"]
},
{
front: "MAC filtering rules and flaws?",
back: "A 48-bit hardware allow-list admitting only listed stations or a block-list denying them, usually allow-listed, defeated by unencrypted initial exchanges enabling spoofing plus heavy admin overhead and poor large-network scalability.",
tags: ["security-plus", "wireless", "mac-filtering"]
},
{
front: "Why hide SSID fails?",
back: "The up-to-32-character name still travels in other AP management frames even when beacons omit it.",
tags: ["security-plus", "wireless", "mac-filtering"]
},
{
front: "WPA modes and standing?",
back: "WPA-Personal suits individuals or offices of about 10 or fewer with a manually entered pre-shared key while WPA-Enterprise serves larger organizations, fitting the old WEP engine but no longer considered secure.",
tags: ["security-plus", "wireless", "wpa"]
},
{
front: "WPA2 foundation?",
back: "The final IEEE 802.11i standard in Personal and Enterprise modes, strengthening encryption and authentication.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "AES-CCMP division of labor?",
back: "Counter Mode supplies data privacy through encryption while Cipher Block Chaining MAC supplies integrity and authentication, with WPA2 mandating AES in the general-purpose CCMP mode.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "802.1X roles and flow?",
back: "The supplicant client requests through the authenticator AP or switch, which forwards encrypted identity to the authentication server for a join-or-deny verdict, blocking ports until approval including on shared wired connections.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "EAP framework essentials?",
back: "A message-format framework carrying authentication methods, not a method itself, with Request, Response, Success, and Failure packets across possibly multiple rounds among 40-plus methods.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "PEAP simplification?",
back: "Reusing Windows logins and passwords inside an encrypted client-to-server channel built by first authenticating the server, then protecting the user exchange within it.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "EAP-TLS vs TTLS vs FAST?",
back: "EAP-TLS authenticates with digital certificates, EAP-TTLS tunnels client passwords inside TLS, and EAP-FAST tunnels any credential form including tokens through TLS.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "WPA3 modes and nature?",
back: "Personal, Enterprise, and optional higher-security Enterprise 192-bit modes as a hardware certification program for the Wi-Fi CERTIFIED label, not a standard or protocol.",
tags: ["security-plus", "wireless", "wpa3"]
},
{
front: "WPA3 improvements?",
back: "SAE strengthens handshakes even with weak passwords, PMFs blunt disassociation, IoT gains screenless configuration, OWE gives per-connection unique keys on open networks against MITM, and Easy Connect onboards by QR or NFC replacing WPS.",
tags: ["security-plus", "wireless", "wpa3"]
},
{
front: "Site survey toolkit?",
back: "In-depth coverage analysis with floor-plan heat maps for weak zones, Wi-Fi analyzers for strength, health, bandwidth, coverage, rate, and interference, and channel overlays for overlap conflicts.",
tags: ["security-plus", "wireless", "solutions"]
},
{
front: "Home router placement rules?",
back: "Central placement crossing at most two rooms and walls, higher mounting since bodies block like walls, and antenna-aware positioning.",
tags: ["security-plus", "wireless", "solutions"]
},
{
front: "AP RF tuning?",
back: "Up to 200 milliwatts with stepped reductions, unused bands disabled, channels separated from neighbors, wider channels trading data for interference, and middle, high, directional antennas starving the perimeter.",
tags: ["security-plus", "wireless", "solutions"]
},
{
front: "Rogue AP detection loop?",
back: "Wireless probes monitor airspace into a central approved-AP database, and management software has the switch disable the rogue's wired port.",
tags: ["security-plus", "wireless", "solutions"]
},
{
front: "Four wireless probe types?",
back: "Idle-scanning laptops with high mobile accuracy, USB-adapter desktops, neighbor-limited uncommon AP probes, and monitor-only dedicated probes resembling APs.",
tags: ["security-plus", "wireless", "solutions"]
},
{
front: "WifiInfoView vs Vistumbler?",
back: "WifiInfoView lists nearby SSIDs, MACs, RSSI, frequency, channels, security, cipher, and WPS status; Vistumbler adds accumulating signal graphs plus authentication, encryption, manufacturer, and radio-type columns with spoken signal strength.",
tags: ["security-plus", "wireless", "tools"]
},
{
front: "TRENDnet emulator lessons?",
back: "Disabling SSID broadcast hides little, WPA2-PSK with a strong key protects, guest networks isolate visitors, access control adds weak filtering, and firmware uploads patch the device.",
tags: ["security-plus", "wireless", "tools"]
},
{
front: "Module review: which wireless facts survive scrutiny?",
back: "Bluesnarfing steals data, RFID cloning transfers between tags, rogue APs bypass configs, WPA2 has Personal and Enterprise modes, CCMP with AES encrypts WPA2, EAP-TLS uses certificates, SAE hardens handshakes, PMFs blunt disassociation, and FAST tunnels passwords plus tokens.",
tags: ["security-plus", "wireless", "review"]
},
{
front: "Module review: which claims fail?",
back: "Cellular users owe no extensive configs, 802.11ax is not final, WEP and WPA2-Enterprise are not the highest modes, thin APs do not answer to WLCs, and INKSPOT and RTS/CTS replay are not listed risks or denial attacks.",
tags: ["security-plus", "wireless", "review"]
},
{
front: "Review characters and their answers?",
back: "NFC wins contactless payments, bluesnarfing explains the CEO theft, rogue APs bypass configs, coffee-shop gates are captive portals, the capture attack is the evil twin, WLCs need controller APs, EAP is a framework, and EAP-FAST tunnels passwords plus tokens.",
tags: ["security-plus", "wireless", "review"]
},
{
front: "Intel lab scale figures?",
back: "Over 100,000 employees served, 24/7 operation with 25 engineers per shift, secret access-controlled location, 3,000 hardware and software items, 50 new devices weekly, 10-year support, and expansion toward 27,000 square feet and 6,000 pieces.",
tags: ["security-plus", "wireless", "concepts"]
},
{
front: "802.1X six-step exchange?",
back: "Supplicant requests, authenticator asks identity, supplicant sends identity, authenticator forwards encrypted credentials to the server, server returns approval or denial, and approved supplicants join and transmit.",
tags: ["security-plus", "wireless", "wpa2"]
},
{
front: "WPS PIN crack arithmetic?",
back: "No lockout plus checksum last character plus separately validated halves leaves 11,000 PINs at 1.3 attempts per second or 46 per minute, falling in under four hours.",
tags: ["security-plus", "wireless", "wps"]
},
{
front: "Which WPA3 features are optional?",
back: "OWE individualized open-network encryption and Wi-Fi Easy Connect QR or NFC onboarding are optional enhancements alongside mandatory SAE, PMF, and IoT improvements.",
tags: ["security-plus", "wireless", "wpa3"]
},
{
front: "Windows netsh wlan powers?",
back: "Show drivers, interfaces, networks, and profiles, disconnect and reconnect by profile, block or display filtered SSIDs, and generate a three-day wlanreport with sessions and adapters.",
tags: ["security-plus", "wireless", "tools"]
}
]
});
