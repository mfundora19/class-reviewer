window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 10: Wireless Network Attacks and Defenses",
items: [
{
type: "mcq",
q: "Which five wireless technologies does the module cover as common connectivity options?",
options: ["Dial-up, DSL, cable, fiber, and powerline", "AM radio, FM radio, television, pager, and fax", "USB, Thunderbolt, HDMI, DisplayPort, and Ethernet", "Cellular networks, Bluetooth, NFC, RFID, and WLANs", "Satellite, microwave, infrared, laser, and sonar links"],
answer: 3,
explain: "Provider cellular, personal Bluetooth, tap-range NFC, tag-reader RFID, and Wi-Fi WLANs form the set.",
tags: ["wireless", "concepts"]
},
{
type: "mcq",
q: "Which statement about cellular networks is NOT true?",
options: ["Using a cellular network requires extensive security configurations by the user", "Cellular networks are operated by telecommunication service providers", "Providers own, maintain, and manage their network equipment and facilities", "Cellular networks are the most widespread wireless networks", "Mobile users roam while staying connected"],
answer: 0,
explain: "Provider operation removes user-side infrastructure security duties.",
tags: ["wireless", "cellular"]
},
{
type: "mcq",
q: "How does 5G fixed wireless Internet connectivity serve remote areas?",
options: ["Wires are still required everywhere", "Rural areas are excluded", "A stationary receiver takes the wireless signal where wired infrastructure is missing, even though mobile users normally roam", "Phones must keep moving to hold a signal", "Only cities receive coverage"],
answer: 2,
explain: "Stationary wireless reception substitutes for absent cables.",
tags: ["wireless", "cellular"]
},
{
type: "mcq",
q: "How did Wi-Fi speeds evolve from introduction to the cited next generation?",
options: ["2 Mbps forever with no change", "46,210 Mbps at launch falling to 2 Mbps", "Speeds decreased each generation", "Wi-Fi never exceeded dial-up rates", "About 2 Mbps in 1997 toward a projected next-generation rate near 46,210 Mbps"],
answer: 4,
explain: "Dramatic generational growth spans launch to forecast.",
tags: ["wireless", "wlan-versions"]
},
{
type: "mcq",
q: "What is the next WLAN version and its headline figures?",
options: ["No versions exist beyond 802.11ax", "Wi-Fi 7 (IEEE 802.11be), also called extremely high throughput, exceeding 46 Gbps and possibly ratified in 2024", "Wi-Fi 4 at 600 Mbps as the final word", "802.11b at 11 Mbps forever", "Wi-Fi 5 at 7.2 Gbps as the ceiling"],
answer: 1,
explain: "EHT-class throughput marks the forecasted seventh generation.",
tags: ["wireless", "wlan-versions"]
},
{
type: "mcq",
q: "What economic value did the cited study assign to Wi-Fi?",
options: ["Only millions in total", "Declining value each year", "Value limited to one country", "1.96 trillion dollars in 2018, rising to 3.47 trillion by 2023 and 4.34 trillion by 2025, or 4.9 trillion with newer versions", "No measurable economic value"],
answer: 3,
explain: "Trillion-dollar GDP and employment contributions grow with new versions.",
tags: ["wireless", "concepts"]
},
{
type: "mcq",
q: "Why did Intel build the Long-Term Retention Lab in Costa Rica?",
options: ["Older gear stays in use while becoming untestable, unpatched, and undocumented, so engineers need stocked generations to reproduce vulnerabilities in an isolated crash-safe environment", "To sell old equipment retail", "To destroy legacy hardware", "To avoid all security testing", "To house marketing staff"],
answer: 0,
explain: "Centralized legacy stock plus isolation enables cross-generation research.",
tags: ["wireless", "concepts"]
},
{
type: "mcq",
q: "Which figures describe the Intel retention lab?",
options: ["Engineers visit once yearly", "Documentation is forbidden", "About 3,000 items over 10 years old, 50 new devices weekly, support up to 10 years, 25 engineers per shift around the clock, and expansion toward 27,000 square feet and 6,000 pieces", "One shelf with ten devices", "No new arrivals ever"],
answer: 2,
explain: "Warehouse scale, weekly intake, decade support, and guarded secrecy define it.",
tags: ["wireless", "concepts"]
},
{
type: "mcq",
q: "How did Intel recover lost design knowledge for older products?",
options: ["Guessing without sources", "Deleting all records", "Refusing outside researcher reports", "Testing only in production", "Contacting engineers who built them, including people moved to other projects or out of the company, alongside writing new documentation"],
answer: 4,
explain: "Human memory plus fresh docs plus external replication closes the gap.",
tags: ["wireless", "concepts"]
},
{
type: "mcq",
q: "How did Bluetooth get its name?",
options: ["The founder's surname", "A temporary codeword from 10th-century Danish king Harald Bluetooth Gormsson stuck when the RadioWire replacement was not ready at launch", "A marketing contest winner", "An acronym for radio bands", "A random dictionary word"],
answer: 1,
explain: "Ericsson's 1994 cable-replacement project kept its placeholder royal name.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What is Bluetooth's network role and reach?",
options: ["A wired-only bus", "An undersea cable system", "A postal service", "A short-range personal area network for rapid pairing of computing and telecom devices", "A global satellite backbone"],
answer: 3,
explain: "Close-range device pairing defines the PAN technology.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "Which Bluetooth pairings match the module's product table?",
options: ["Hands-free car systems browsing contacts and navigating, and heart-rate monitors tracking pulse and blood oxygen with a wristwatch", "Cars pairing with satellites only", "Headphones that never play audio", "Keyboards that only print paper", "Watches that forbid sensors"],
answer: 0,
explain: "Driving, entertainment, photo, accessory, fitness, and medical uses fill the table.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "Which devices show Bluetooth hiding in less obvious places?",
options: ["Purely mechanical tools", "Stone tablets", "Presentation-control tools, electronic breathalyzers, and stethoscopes", "Only phones and laptops", "Devices that forbid wireless"],
answer: 2,
explain: "Beyond familiar gadgets, niche connected equipment also pairs.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What is the current Bluetooth version and compatibility rule?",
options: ["Version 1.0 with no compatibility", "A 2023 version that breaks all older devices", "No versions after 2000", "Compatibility is impossible", "Bluetooth 5.4 from early 2023 with backward compatibility to previous versions"],
answer: 4,
explain: "Newest release still talks to older generations.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "How do Bluetooth Classic and Bluetooth Low Energy differ?",
options: ["Rates are identical", "Basic Rate/Enhanced Data Rate sustains short-range continuous links like music streaming at 1 to 3 Mbps, while Low Energy sends short bursts over longer periods like retail inventory at 125 Kbps to 2 Mbps", "Both do exactly the same job", "Classic sends only bursts", "LE streams only music"],
answer: 1,
explain: "Continuous streaming versus bursty sensing splits the implementations.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What are the three Bluetooth device classes by advertised range?",
options: ["Higher numbers mean shorter range", "Classes do not exist", "Range is guaranteed regardless of conditions", "Class 1 at 328 feet (100 meters), Class 2 at 98 feet (30 meters), and Class 3 at 33 feet (10 meters)", "All classes reach exactly one mile"],
answer: 3,
explain: "Class 1 reaches farthest and Class 3 stays closest.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What affects actual Bluetooth range beyond advertised figures?",
options: ["Physical Layer, receiver sensitivity, transmit power, antenna gain, and path loss", "Nothing affects range", "Only the device color", "Only the day of week", "Advertised ranges are guarantees"],
answer: 0,
explain: "Physics and hardware turn maximums into generalizations.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "How do broadcaster and observer roles work in a piconet?",
options: ["No roles exist", "Traffic needs no control", "The broadcaster controls traffic centrally while active observers send or receive and parked observers stay connected but idle", "Observers control the broadcaster", "Parked devices are disconnected"],
answer: 2,
explain: "Central control plus active-versus-parked participation organizes the piconet.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What role flexibility and topologies does Bluetooth support?",
options: ["Roles are permanently fixed", "Only one topology exists", "Mesh shortens range", "Scatternets dominate all deployments", "Observers can temporarily become broadcasters, across point-to-point, point-to-multipoint, range-extending many-to-many mesh, and rarely used overlapping scatternets"],
answer: 4,
explain: "Role switching plus four topologies covers piconet arrangements.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What is bluejacking and how harmful is it?",
options: ["Encrypting files for ransom", "Sending unsolicited messages, images, or sounds to Bluetooth devices, generally annoying rather than data-stealing, sometimes used for advertising", "Silently copying all emails", "Draining bank accounts", "Bricking devices permanently"],
answer: 1,
explain: "Unwanted push content annoys without normally stealing data.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "An investigator suspects a CEO smartphone compromise over Bluetooth with confidential data stolen. Which attack fits?",
options: ["Bluehiking", "Bluejacking", "Bluebugging", "Bluesnarfing", "Blueswiping"],
answer: 3,
explain: "Secret access plus data copying defines the information-theft attack.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What can bluesnarfing copy from a device?",
options: ["Emails, calendars, contact lists, cell-phone pictures, and videos without owner knowledge or permission", "Nothing at all", "Only the time of day", "Only public wallpapers", "Only battery level"],
answer: 0,
explain: "Private personal data leaves silently over the Bluetooth link.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "Three claims are made: bluejacking sends unsolicited messages; RFID cloning replaces authentic tags with fakes; rogue APs bypass security configurations. Which claim is wrong?",
options: ["All three claims are wrong", "None of the claims is wrong", "The RFID claim is wrong, because cloning transfers data between tags while replacing tags is the fake-tags attack", "The bluejacking claim is wrong", "The rogue AP claim is wrong"],
answer: 2,
explain: "Unsolicited messaging and bypassing entry points hold; tag replacement names a different attack.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What three precautions mitigate Bluetooth attacks?",
options: ["Leave Bluetooth always on", "Stay discoverable forever", "Accept every pairing request", "Share PINs publicly", "Turn off Bluetooth when unneeded, stay nondiscoverable when not pairing, and reject unknown pairing requests"],
answer: 4,
explain: "Off, hidden, and selective acceptance shrinks the attack window.",
tags: ["wireless", "bluetooth"]
},
{
type: "mcq",
q: "What defines NFC range and device modes?",
options: ["Batteries required in every tag", "About 4 centimeters of separation with active devices reading and transmitting versus passive devices only transmitting stored data", "Several miles of range", "Passive devices reading everything", "Active devices never transmitting"],
answer: 1,
explain: "Touch-close coupling plus read-write versus transmit-only roles frames NFC.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "A retailer is researching a new store payment system. Which technology predominates for contactless payments?",
options: ["Wi-Fi", "Radio Frequency ID (RFID)", "ZigBee", "Near field communication (NFC)", "Bluetooth"],
answer: 3,
explain: "Tap-to-pay wallets and terminals run on close-proximity NFC.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "How does NFC magnetic induction communication proceed?",
options: ["The interrogator's signal powers the tag, both antennas create coupling high-frequency magnetic fields, the interrogator queries the tag type, the tag answers only valid instructions, and sensitive payments use an encrypted secure channel", "Tags power the phones", "No fields are created", "Invalid instructions are obeyed", "Payments stay unencrypted"],
answer: 0,
explain: "Power-then-couple-then-validate-then-encrypt sequences the tap.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "Which NFC uses and tag types does the module list?",
options: ["No real uses exist", "Tags cannot store anything", "Stadium tickets, building entry, PoS coupons, and transit turnstiles, with Type 2 for event tickets and transit passes and Type 5 for library books", "Only deep-space links", "Type 2 for libraries and Type 5 for tickets"],
answer: 2,
explain: "Entertainment, office, retail, and transit uses split across five tag types.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What is the NFC data-theft attack and its defense?",
options: ["Reading from miles away", "Defense by enabling NFC everywhere", "Theft is impossible", "Crowds prevent all attacks", "Bumping a portable reader against a smartphone in a crowd to steal payment data, countered by turning off NFC in crowds"],
answer: 4,
explain: "Close-contact skimming in crowds meets an off-switch defense.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What is the NFC man-in-the-middle attack and its defense?",
options: ["Both devices should send freely", "Intercepting device communications and forging fictitious responses, countered by pairing devices so one only sends and the other only receives", "No interception is possible", "Defense by removing pairing", "Responses cannot be forged"],
answer: 1,
explain: "Directional pairing blocks forged middle responses.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What are the NFC eavesdropping and device-theft pairs?",
options: ["Stolen phones cannot pay", "Awareness never helps", "PINs weaken security", "Unencrypted payment exchanges intercepted by very close attackers, countered by watching surroundings; stolen phones used for purchases, countered by passwords or strong PINs", "Eavesdropping works from miles away"],
answer: 3,
explain: "Proximity awareness plus phone locks cover the two risks.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What are Matter, Thread, and ZigBee?",
options: ["A smart-home standard for cameras and locks, a mesh-based wireless protocol, and a low-power low-rate sensor and IoT specification", "Three NFC tag types", "Three Bluetooth classes", "Three firewall actions", "Three VPN protocols"],
answer: 0,
explain: "Other short-range standards complement NFC for homes and sensors.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What is a difference between NFC and RFID?",
options: ["NFC pairs more slowly than RFID", "NFC uses satellite links", "NFC requires the sender to be very close to the receiver", "NFC is wireless while RFID is not", "RFID is faster than NFC"],
answer: 2,
explain: "Centimeter-scale closeness distinguishes tap communication.",
tags: ["wireless", "nfc"]
},
{
type: "mcq",
q: "What frequency bands and tag power options does RFID use?",
options: ["Only one band exists", "Passive tags hold big batteries", "Active tags never transmit", "Readers need no signal", "Low, high, and ultra-high frequency bands with passive tags drawing reader-induced current versus active tags carrying their own power"],
answer: 4,
explain: "Three bands plus powered-versus-unpowered tags structure RFID.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "What are passive RFID tag limits?",
options: ["No size advantage exists", "About 0.4 by 0.4 millimeters and thinner than paper, carrying small data such as an ID number over roughly 1/3 inch to 19 feet", "Suitcase-sized tags", "Unlimited data and miles of range", "Tags need wall power"],
answer: 1,
explain: "Tiny batteryless tags trade capacity and range for size.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "How does unauthorized RFID tag access harm a retail store?",
options: ["It helps the store", "Rivals gain nothing", "Readers cannot scan shelves", "A rogue reader inventories shelf stock so a rival manufacturer can negotiate shelf space or placement", "It improves inventory accuracy"],
answer: 3,
explain: "Competitive intelligence leaks through illicit shelf reads.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "How do fake RFID tags and RFID eavesdropping harm stores?",
options: ["Fake tags substitute fictitious product data that corrupts inventory integrity, while eavesdropping on tag-reader chatter can expose embarrassing purchases for smear use", "Fake tags improve accuracy", "Eavesdropping protects privacy", "Integrity is unaffected", "Purchases stay secret"],
answer: 0,
explain: "Falsified data plus overheard transactions attack integrity and confidentiality.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "Which RFID attack transfers data from one tag to another?",
options: ["RFID mirroring", "RFID shadowing", "RFID cloning", "RFID swiping", "RFID duplicating"],
answer: 2,
explain: "Capture-then-transfer reuses tag data fraudulently, even via smartphone.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "How do EDLs, passports, and hotel key cards use RFID?",
options: ["EDLs store full biometrics on the card", "Closed passports transmit freely", "Hotel cards hold no data", "All transmit constantly", "EDLs transmit only a unique code for back-end lookup, passports embed name, address, and photo but transmit only when open, and hotel cards carry room number, dates, and possibly occupancy"],
answer: 4,
explain: "Code-only, open-to-read, and stay-scoped designs limit exposure.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "Why is RFID eavesdropping on identity documents considered low risk?",
options: ["No protections exist", "Short transmission range plus the open-book requirement for passports makes walk-by theft difficult", "Range is unlimited", "Closed books transmit freely", "Walk-by theft is easy"],
answer: 1,
explain: "Physics plus open-cover gating frustrates casual interception.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "What is the catch with RFID-blocking wallets?",
options: ["Frequencies do not matter", "All cards share one band", "Labels guarantee everything", "They may block 13.56 MHz cards yet miss 125 KHz hotel, building, or badge cards, so the label proves nothing universal", "They block every frequency"],
answer: 3,
explain: "Frequency-specific shielding leaves other bands exposed.",
tags: ["wireless", "rfid"]
},
{
type: "mcq",
q: "Which WLAN version rows are correct?",
options: ["802.11b (Wi-Fi 1, 1999, 2.4 GHz, 11 Mbps), 802.11g (Wi-Fi 3, 2003, 2.4 GHz, 54 Mbps), 802.11n (Wi-Fi 4, 2009, dual band, 600 Mbps), and 802.11ac (Wi-Fi 5, 2014, 5 GHz, 7.2 Gbps)", "All versions share one speed", "802.11n runs 5 GHz only", "802.11ac is slower than 802.11b", "Wi-Fi names never map to IEEE names"],
answer: 0,
explain: "Year, band, and rate climb across the generation table.",
tags: ["wireless", "wlan-versions"]
},
{
type: "mcq",
q: "Which statement about WLAN versions is NOT true?",
options: ["WLAN standards are set by the IEEE", "The Wi-Fi Alliance adopted friendly names in 2018", "WLAN-IEEE 8ax is the final version to be released", "New versions have appeared regularly", "Updated versions increased speed, coverage, interference resistance, and security"],
answer: 2,
explain: "Development continues past 802.11ax toward Wi-Fi 7.",
tags: ["wireless", "wlan-versions"]
},
{
type: "mcq",
q: "How do the wireless adapter and access point cooperate?",
options: ["Adapters need cables", "APs never bridge networks", "Infrastructure mode needs no AP", "Bridging is impossible", "The endpoint's adapter sends and receives through an embedded antenna like a wired NIC without RJ-45, while the AP's antenna, radio, bridging software, and wired interface bridge wireless clients to the wired LAN in infrastructure mode"],
answer: 4,
explain: "Antenna endpoints plus bridging hubs join wireless to wired.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "How do ad hoc mode and Wi-Fi Direct relate?",
options: ["IBSS requires a controller", "Devices communicate directly with no AP and no path to another network; the IEEE calls it an Independent Basic Service Set while the rarely used Wi-Fi Alliance counterpart is Wi-Fi Direct", "Ad hoc needs an AP", "Direct mode is dominant", "Devices cannot talk directly"],
answer: 1,
explain: "Peer-to-peer links bypass central connection devices.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "What makes a home device a residential WLAN gateway?",
options: ["No routing at all", "Enterprise-only hardware", "Wired-only operation", "Combining an AP, firewall, router, and DHCP server as the entry point from the Internet into the wireless network", "A single-function antenna"],
answer: 3,
explain: "Four-in-one boxes serve small offices and homes.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "When does a fat AP beat a thin AP?",
options: ["A self-contained autonomous AP managing its own authentication and encryption suits a small office, while hundreds of campus APs each needing separate reconfiguration demand centralized thin APs", "Fat APs need central switches", "Thin APs suit tiny offices", "Autonomous APs cannot self-manage", "Campuses prefer hundreds of solo configs"],
answer: 0,
explain: "Self-sufficiency scales down while centralization scales up.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "An office needs WLCs for centralized management. Which AP type must it buy?",
options: ["Any type of AP can be managed by a WLC", "Thin AP", "Controller AP", "Stand-alone AP", "Fat AP"],
answer: 2,
explain: "Only controller APs take centralized WLC management, including remote sites.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "What is split MAC architecture?",
options: ["APs handle everything", "The WLC handles nothing", "MAC work is never split", "Real-time means delayed", "Controller APs handle only real-time MAC functions internally while the WLC processes the other, non-real-time MAC work"],
answer: 4,
explain: "Timing-critical work stays local while the rest centralizes.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "What advantages do controller APs offer?",
options: ["Manual per-AP visits", "Centralized consistent configuration, faster client handoffs through WLC-side authentication, and environment monitoring for AP placement and power settings", "Slower handoffs", "Inconsistent settings", "No monitoring tools"],
answer: 1,
explain: "One controller aligns settings, mobility, and placement insight.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "What limits wireless LAN controllers?",
options: ["Any vendor mixes freely", "Management gets harder", "Handoffs always slow", "No true wired-wireless convergence plus proprietary same-vendor lock-in for thin APs and WLCs", "They converge everything"],
answer: 3,
explain: "Easier tasks, not unified networks, with single-vendor chains.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "A traveler connects at a coffee shop and must accept a use policy first. Which AP portal is this?",
options: ["Captive portal", "Rogue portal", "Approval portal", "Limited portal", "Secure portal"],
answer: 0,
explain: "Browser gates collect agreement or credentials before access.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "mcq",
q: "How does a WLAN turn a hard edge into a blurred edge?",
options: ["Walls block all RF", "Vehicles cannot receive signals", "RF signals leak past building walls while every AP adds another entry point, so an attacker in a nearby vehicle may listen or inject behind the firewall", "Wireless sharpens perimeters", "APs remove entry points"],
answer: 2,
explain: "Leaky airwaves plus many doors dissolve the single boundary.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "A manager learns an employee installed a personal router in the lounge. Why is this rogue AP an issue?",
options: ["It uses the weaker IEEE 802.11i protocol", "It conflicts with firewalls and disables them", "It requires vulnerable probes on all mobiles", "It improves wireless speed", "It allows an attacker to bypass network security configurations"],
answer: 4,
explain: "Unauthorized entry behind the firewall undoes boundary controls.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How can a computer become a software rogue AP?",
options: ["Software APs need no adapter", "Windows Hosted Network virtualizes one physical adapter into multiple virtual adapters acting as a SoftAP", "Only hardware routers qualify", "Virtualization is impossible", "Phones never hotspot"],
answer: 1,
explain: "One radio splits into virtual APs through hosted networking.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "When is a smartphone hotspot NOT a rogue device?",
options: ["Cellular paths never count", "Corporate WLANs welcome all hotspots", "Phones cannot hotspot", "When it transmits only through a cellular network rather than through the corporate WLAN", "Hotspots are always rogue"],
answer: 3,
explain: "Carrier-only tethering bypasses the corporate airspace entirely.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "An analyst describes an attack capturing legitimate users' wireless transmissions. Which attack is it?",
options: ["Evil twin attack", "NFC capture attack", "WPA grab attack", "Sleeper attack", "WLAN capture attack"],
answer: 0,
explain: "Impersonating APs lure clients into attacker-visible links.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How do rogue APs and evil twins differ?",
options: ["Neither captures data", "Twins are always authorized", "A rogue AP is an unauthorized AP connected to the network while an evil twin is a malicious AP impersonating a legitimate one to capture device transmissions", "They are identical", "Rogues impersonate; twins connect"],
answer: 2,
explain: "Unauthorized entry versus deceptive imitation splits the pair.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "What extra exposure follows a rogue-AP breach of the wired network?",
options: ["Only WLAN data leaks", "Wired traffic never forwards", "Broadcasts stay hidden", "The wired net stays invisible", "Broadcast and multicast wired traffic forwarded onto wireless can reveal wired-network information beyond the WLAN"],
answer: 4,
explain: "Shared-medium forwarding leaks the wired side too.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How does RF jamming deny WLAN access?",
options: ["Adding bandwidth", "Flooding the spectrum with noise so devices cannot communicate with the AP", "Sending polite disconnects", "Encrypting all traffic", "Upgrading firmware"],
answer: 1,
explain: "Noise drowns legitimate transmissions at the physical layer.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "Why are jamming attacks relatively rare, and what also interferes?",
options: ["Transmitters stay far away", "Sources cannot be found", "Only attackers interfere", "They need sophisticated expensive transmitters used close to the target, which can be located; microwaves, elevator motors, photocopiers, and outdoor lighting also disrupt WLANs", "Jamming is common and cheap"],
answer: 3,
explain: "Cost, proximity, and locatability deter attackers while appliances add noise.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How does a disassociation attack exploit management frames?",
options: ["Unencrypted unverified frames carrying source addresses let attackers spoof false deauthentication or disassociation messages that disconnect clients, repeatable against reauthentication attempts", "Frames are always encrypted", "Sources are always verified", "Clients cannot be spoofed", "Reconnection always succeeds"],
answer: 0,
explain: "Implicit frame trust turns forged goodbyes into forced exits.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "What limits IEEE 802.11w against disassociation attacks?",
options: ["It never interferes", "Adoption was universal", "It protects only specific management frames, needs AP-plus-client updates, may disrupt other security devices, and saw limited implementation", "It protects everything everywhere", "No updates are needed"],
answer: 2,
explain: "Partial coverage plus upgrade and coexistence costs curb the fix.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How does the duration field values attack silence a WLAN?",
options: ["It speeds up transmissions", "NAV values are ignored", "RTS/CTS never reserves airtime", "Low values cause the attack", "A forged RTS frame carries an arbitrarily high duration up to 32,767, so receivers store nonzero NAV values and withhold transmissions for a long period"],
answer: 4,
explain: "Maximum reservation claims freeze the shared medium.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "Which is NOT a wireless denial attack on WLAN access?",
options: ["NAV value tracking", "RTS/CTS replay attack", "Duration field values attack", "Disassociation attack", "Jamming"],
answer: 1,
explain: "Jamming, spoofed goodbyes, and NAV hogging form the denial trio.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "Which consumer WLAN risk is NOT listed?",
options: ["Usernames, passwords, and credit-card numbers can be captured", "Malware can be injected into a connected computer", "Attackers can route illegal downloads through the owner's connection", "Wireless devices could be susceptible to an INKSPOT attack", "An attacker can steal data from file-sharing folders"],
answer: 3,
explain: "File theft, credential capture, and malware injection are listed; INKSPOT is not.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "mcq",
q: "How do WEP keys and initialization vectors combine?",
options: ["A shared secret of at least 64 bits, optionally 128, joins a 24-bit per-packet IV for encryption, and the receiver separates the IV to recombine it with its key for decryption", "Keys change every packet", "IVs stay constant", "Receivers need no key", "Decryption needs no IV"],
answer: 0,
explain: "Stable secret plus fresh short randomizer drives each packet.",
tags: ["wireless", "wep"]
},
{
type: "mcq",
q: "Why does WEP fail despite longer keys?",
options: ["Patterns never matter", "Traffic volume never matters", "The IV stays 24 bits even with 128-bit keys, short values repeat, patterns leak cracking clues, and a busy 11 Mbps AP can cycle IVs in under seven hours", "Longer keys fix everything", "IVs never repeat"],
answer: 2,
explain: "Short randomizer reuse under heavy traffic defeats key length.",
tags: ["wireless", "wep"]
},
{
type: "mcq",
q: "Which operating systems still connect to WEP in the module's account?",
options: ["Windows 11 supports WEP", "macOS never supported WEP", "All systems support WEP", "No system ever supported WEP", "Previous Windows versions and current Apple macOS, while Windows 11 and updated Windows 10 refuse WEP connections"],
answer: 4,
explain: "Modern Windows drops WEP while older Windows and macOS retain it.",
tags: ["wireless", "wep"]
},
{
type: "mcq",
q: "How do the two WPS methods differ?",
options: ["WPS has no methods", "The PIN method auto-configures after entering a printed or wizard-displayed code, while push-button joins a physical router button with a virtual button and is mandatory for routers but optional for devices", "Both need no interaction", "Push-button is router-optional", "PIN entry never configures"],
answer: 1,
explain: "Typed code versus pressed buttons splits the easy-setup pair.",
tags: ["wireless", "wps"]
},
{
type: "mcq",
q: "Which WPS method is vulnerable?",
options: ["NFC", "Click-to-send", "Bluetooth", "PIN", "Push-button"],
answer: 3,
explain: "Design flaws expose the code path, not the button path.",
tags: ["wireless", "wps"]
},
{
type: "mcq",
q: "Why does the WPS PIN fall in under four hours?",
options: ["No lockout allows unlimited tries, the last character is only a checksum, halves validate separately, leaving 11,000 PINs at 1.3 attempts per second or 46 per minute", "Lockouts stop attackers", "Checksums add security", "Whole PINs validate together", "Millions of PINs are needed"],
answer: 0,
explain: "Split validation plus unchecked guessing collapses the search space.",
tags: ["wireless", "wps"]
},
{
type: "mcq",
q: "How does MAC address filtering gate WLAN access?",
options: ["Addresses change per packet", "Lists are never used", "A 48-bit hardware address list either admits only listed stations or denies listed ones, with allow-listing the usual practical choice", "IP addresses do the gating", "Block-listing is most practical"],
answer: 2,
explain: "Permit-known beats chase-every-rogue in list management.",
tags: ["wireless", "mac-filtering"]
},
{
type: "mcq",
q: "What defeats MAC address filtering first?",
options: ["All operating systems lack MACs", "APs use IP instead", "Users must type MACs", "Spoofing is impossible", "MAC addresses are initially exchanged unencrypted, so monitors observe an approved address and substitute it onto another device"],
answer: 4,
explain: "Visible identifiers invite impersonation before any crypto.",
tags: ["wireless", "mac-filtering"]
},
{
type: "mcq",
q: "Why does MAC filtering scale poorly?",
options: ["Scalability is unlimited", "Frequent arrivals, departures, and device changes demand near-constant list attention, impractical for large dynamic networks", "Lists never change", "Administration is effortless", "Large networks need no updates"],
answer: 1,
explain: "Churn plus size overwhelms manual allow-lists.",
tags: ["wireless", "mac-filtering"]
},
{
type: "mcq",
q: "Why is hiding the SSID not a security control?",
options: ["Management frames carry nothing", "Attackers cannot sniff", "Beacons are the only frames", "The up-to-32-character name still travels in other AP management frames even when beacons omit it", "Hidden SSIDs never transmit"],
answer: 3,
explain: "Beacon silence leaves the name exposed elsewhere.",
tags: ["wireless", "mac-filtering"]
},
{
type: "mcq",
q: "How do WPA modes and keys work?",
options: ["WPA-Personal suits individuals or small offices of about 10 or fewer with a manually entered pre-shared key on the AP and each device, while WPA-Enterprise serves larger organizations, though WPA is no longer considered secure", "Personal suits enterprises", "Keys configure themselves", "WPA is fully secure today", "Enterprise suits home users"],
answer: 0,
explain: "Shared-secret simplicity fits small nets but not modern threats.",
tags: ["wireless", "wpa"]
},
{
type: "mcq",
q: "What standard and scope underpin WPA2?",
options: ["Only authentication matters", "Only encryption matters", "The final IEEE 802.11i standard in Personal and Enterprise modes, strengthening encryption and authentication", "A proprietary nonstandard", "Only Personal mode exists"],
answer: 2,
explain: "Ratified-standard security spans both deployment sizes.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "Which is the encryption protocol for WPA2?",
options: ["IEEE 802.1x", "XAP", "CBC-MAC", "TKIP", "CCMP"],
answer: 4,
explain: "Counter-mode protocol with AES carries WPA2 privacy and integrity.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How do CCMP's two components divide the work?",
options: ["CCMP needs no cipher", "Counter Mode supplies data privacy through encryption while Cipher Block Chaining Message Authentication Code supplies data integrity and authentication, with WPA2 mandating AES", "CBC-MAC encrypts payloads", "Counter Mode authenticates only", "AES is forbidden"],
answer: 1,
explain: "Privacy plus integrity-authentication compose AES-CCMP.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How does IEEE 802.1X gate network ports?",
options: ["No credentials are stored", "Providers face no limits", "Wireless invented it", "It blocks port traffic until server-stored credentials authenticate the client, also restricting the authentication provider itself, a wired-origin technique reused on WLANs", "Ports stay open always"],
answer: 3,
explain: "Authenticate-first port control migrates from wired to wireless.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "What are the three 802.1X roles and their flow?",
options: ["The supplicant client requests through the authenticator AP or switch, which forwards encrypted identity to the authentication server for a join-or-deny verdict", "The server requests access", "The AP authenticates itself only", "Clients never identify", "Verdicts never return"],
answer: 0,
explain: "Requester, gatekeeper, and verifier stage the six-step exchange.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How can 802.1X share one wired connection between groups?",
options: ["Public users reach internals", "Sharing is impossible", "Trusted employees reach the internal network plus Internet while public users from the same connection get Internet only", "Everyone gets everything", "Employees get nothing"],
answer: 2,
explain: "Identity-driven port policy splits privilege on shared wires.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "A trainer must explain EAP to a new hire. What is the best explanation?",
options: ["It is the transport protocol used in TCP/IP for authentication", "It is a subset of WPA2", "It is a technology used by IEEE 802.11 for encryption", "It is a firewall rule type", "It is a framework for transporting authentication protocols"],
answer: 4,
explain: "Message formats carry methods; EAP itself authenticates nothing alone.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How do EAP packets steer an exchange?",
options: ["Data types stay unknown", "Request packets from the authenticator meet supplicant responses across possibly multiple rounds, ending in Success or Failure, with fields for function, matching identifier, and transported data type", "Only one packet ever flows", "Success never signals", "Identifiers never match"],
answer: 1,
explain: "Request-response rounds with matched identifiers conclude the framework.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How does PEAP simplify 802.1X deployment?",
options: ["The client never checks the server", "Passwords travel openly", "Channels are never built", "It reuses Windows logins and passwords inside an encrypted client-to-server channel built by first authenticating the server, then protecting the user exchange within it", "It removes all encryption"],
answer: 3,
explain: "Server-first trust plus tunneled credentials eases enterprise rollout.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "An admin needs an EAP handling both passwords and tokens over TLS. Which fits?",
options: ["EAP-FAST", "EAP-SSL", "EAP-TLS", "EAP-TTLS", "EAP-MD5"],
answer: 0,
explain: "FAST tunnels any credential form securely through TLS.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "How do EAP-TLS and EAP-TTLS differ?",
options: ["Certificates never authenticate", "Passwords cannot tunnel", "EAP-TLS authenticates with digital certificates while EAP-TTLS tunnels client password authentication inside TLS records", "Both use passwords only", "Neither uses TLS"],
answer: 2,
explain: "Certificate identity versus tunneled password splits the pair.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "Which mode provides the highest level of security?",
options: ["WEP mode", "WPA2-Enterprise mode", "WPA4-X mode", "WPA3-Personal mode", "WPA3-Enterprise 192-bit mode"],
answer: 4,
explain: "The optional 192-bit enterprise mode tops the listed choices.",
tags: ["wireless", "wpa3"]
},
{
type: "mcq",
q: "What is WPA3 formally?",
options: ["An encryption algorithm", "A hardware certification program specifying required standards for the Wi-Fi CERTIFIED WPA3 label and interoperable devices, not itself a standard or protocol", "An IEEE protocol", "A formal standard", "A software patch"],
answer: 1,
explain: "Certification branding, like WPA2, mandates existing standards.",
tags: ["wireless", "wpa3"]
},
{
type: "mcq",
q: "Which WPA3 feature strengthens the handshake?",
options: ["OWE", "PXF", "PMF", "SAE", "WEP"],
answer: 3,
explain: "Simultaneous Authentication of Equals hardens key exchange even with weak passwords.",
tags: ["wireless", "wpa3"]
},
{
type: "mcq",
q: "Which WPA3 technology mitigates association attacks?",
options: ["PMF", "OWE", "SAE", "XR3", "WEP"],
answer: 0,
explain: "Protected Management Frames blunt disassociation attacks.",
tags: ["wireless", "wpa3"]
},
{
type: "mcq",
q: "How do WPA3's IoT, OWE, and Easy Connect options help?",
options: ["WPS remains mandatory", "QR codes weaken security", "Better screenless-device configuration, per-connection unique-key encryption on open networks against MITM, and QR-or-NFC onboarding replacing WPS", "IoT stays unsupported", "Open networks share one key"],
answer: 2,
explain: "Screenless setup, individualized open encryption, and tap-to-join modernize access.",
tags: ["wireless", "wpa3"]
},
{
type: "mcq",
q: "Three claims are made: WPA2 offers Professional, Enterprise, and 192-bit modes; WPA2 encryption uses CCMP with AES; EAP-TLS uses digital certificates. Which claim is wrong?",
options: ["The CCMP claim is wrong", "The EAP-TLS claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The modes claim is wrong, because WPA2 has Personal and Enterprise modes while 192-bit belongs to WPA3-Enterprise"],
answer: 4,
explain: "Personal-versus-Enterprise plus AES-CCMP plus certificate TLS holds.",
tags: ["wireless", "wpa2"]
},
{
type: "mcq",
q: "What do heat maps and Wi-Fi analyzers contribute to a site survey?",
options: ["Surveys never examine sites", "Heat maps overlay coverage strength on floor plans to spot weak zones while analyzers visualize strength, health, bandwidth, coverage, rate, and interference for AP placement", "They hide coverage", "Analyzers measure nothing", "Placement needs no data"],
answer: 1,
explain: "Visual coverage plus metric analysis guides AP positioning.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "How should home routers be placed for coverage?",
options: ["Surrounded by metal", "Bodies never affect signals", "Antennas never matter", "Centrally so signals cross at most two rooms and walls, mounted high since bodies block like walls, with antenna and location shaping the area", "In a far corner on the floor"],
answer: 3,
explain: "Center, height, and antenna orientation minimize obstructions.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "What power range can WLAN APs use?",
options: ["Up to 200 milliwatts maximum with 1, 5, 20, 30, 40, 100, or 200 mW steps where adjustable, lowered to keep signals inside", "Unlimited power always", "Only one fixed level", "Higher power improves security", "Power never adjusts"],
answer: 0,
explain: "Stepped transmit caps contain the RF footprint.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "How do band, channel, and width settings balance speed and interference?",
options: ["Wider channels never interfere", "Settings never matter", "Disable unused bands, pick channels away from neighbors or interference, and widen channels for more data while accepting greater interference risk", "Enable all bands always", "Share channels with neighbors"],
answer: 2,
explain: "Trim spectrum, separate channels, and trade width against noise.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "How should AP antennas be positioned for security?",
options: ["At the property edge", "Low behind furniture", "Broadcasting everywhere", "Omnidirectional always", "Near the coverage middle, high on a wall or ceiling against obstructions and theft, ideally directional toward authorized users to starve the perimeter"],
answer: 4,
explain: "Centered, elevated, focused radiation serves users, not outsiders.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "How does rogue AP detection close the loop?",
options: ["Detection never acts", "Wireless probes monitor airspace into a central database, management software flags unapproved APs, and the switch disables the rogue's wired port", "Rogues are ignored", "No database compares", "Ports stay enabled"],
answer: 1,
explain: "Sense, compare, and disconnect automates rogue removal.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "How do the four wireless probe types compare?",
options: ["AP probes dominate", "Dedicated probes transmit traffic", "Mobile accuracy is lowest", "Laptops scan while idle with high mobile accuracy, desktops add USB adapters, AP probes see only overlapping neighbors and stay uncommon, and dedicated probes monitor exclusively while resembling APs", "All probes are identical"],
answer: 3,
explain: "Idle laptops, USB desktops, limited APs, and monitor-only devices tier the sensing.",
tags: ["wireless", "solutions"]
},
{
type: "mcq",
q: "What can WifiInfoView reveal to any passerby?",
options: ["Nearby SSIDs including hidden-name clues, MAC addresses for spoofing, RSSI strength, frequency and overlapping channels, plus security, cipher, and WPS status", "Nothing is visible", "SSIDs never appear", "MACs cannot be abused", "Security stays secret"],
answer: 0,
explain: "Beaconed details hand attackers a reconnaissance printout.",
tags: ["wireless", "tools"]
},
{
type: "mcq",
q: "What does Vistumbler add beyond listing networks?",
options: ["Audio never assists", "Surveys gain nothing", "Accumulating signal graphs for placement surveys plus authentication, encryption, manufacturer, and radio-type columns with spoken signal strength for walk-around detection", "No graphs exist", "Columns never help attackers"],
answer: 2,
explain: "Trending graphs plus beaconed security profiles aid surveys and foes alike.",
tags: ["wireless", "tools"]
},
{
type: "mcq",
q: "What does the TRENDnet emulator teach about router security?",
options: ["Defaults are always safe", "SSID hiding is strong", "Guest nets touch the LAN", "Firmware never matters", "Disabling SSID broadcast hides little, WPA2-PSK with a strong key protects, guest networks isolate visitors, access control lists add only weak filtering, and firmware uploads patch the device"],
answer: 4,
explain: "Emulated toggles contrast real versus feel-good protections.",
tags: ["wireless", "tools"]
},
{
type: "mcq",
q: "What can Windows netsh wlan commands do?",
options: ["Reports never generate", "Show drivers, interfaces, networks, and profiles, disconnect and reconnect by profile, block or display filtered SSIDs, and generate a three-day wlanreport with sessions and adapters", "Only show the time", "Profiles cannot be managed", "Filters are impossible"],
answer: 1,
explain: "Command-line control spans visibility, blocking, and diagnostics.",
tags: ["wireless", "tools"]
},
{
type: "multi",
q: "Which Bluetooth attack mitigations are listed? (Select all that apply.)",
options: ["Turn off Bluetooth when unneeded", "Stay nondiscoverable when not pairing", "Reject unknown pairing requests", "Accept every pairing request", "Broadcast availability always"],
answer: [0, 1, 2],
explain: "Off, hidden, and selective acceptance are listed; openness invites attacks.",
tags: ["wireless", "bluetooth"]
},
{
type: "multi",
q: "Which NFC risks are listed? (Select all that apply.)",
options: ["Data theft by crowd bumping", "Man-in-the-middle forged responses", "Device theft enabling purchases", "Satellite hijacking", "Eavesdropping on unencrypted exchanges"],
answer: [0, 1, 2, 4],
explain: "Interception, skimming, forging, and stolen-device use are listed.",
tags: ["wireless", "nfc"]
},
{
type: "multi",
q: "Which retail RFID attacks are listed? (Select all that apply.)",
options: ["Eavesdropping", "RFID cloning", "Quantum tunneling", "Unauthorized tag access", "Fake tags"],
answer: [0, 1, 3, 4],
explain: "Rogue reads, falsified tags, overhearing, and data transfer are listed.",
tags: ["wireless", "rfid"]
},
{
type: "multi",
q: "Which controller AP advantages are listed? (Select all that apply.)",
options: ["Monitoring tools for placement and power", "True wired-wireless convergence", "Centralized management and configuration", "Consistent settings across APs", "Reduced handoff delays"],
answer: [0, 2, 3, 4],
explain: "Central control, consistency, mobility, and surveying are listed; convergence is denied.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "multi",
q: "Which WPA3 improvements are listed? (Select all that apply.)",
options: ["Wi-Fi Easy Connect", "SAE handshake strengthening", "Protected Management Frames", "Improved IoT support", "Opportunistic Wireless Encryption"],
answer: [0, 1, 2, 3, 4],
explain: "All five enhancements are listed.",
tags: ["wireless", "wpa3"]
},
{
type: "tf",
q: "Cellular network users must configure and secure the provider's infrastructure themselves.",
answer: false,
explain: "Providers own and manage their equipment; users do not.",
tags: ["wireless", "cellular"]
},
{
type: "tf",
q: "Bluetooth Low Energy is designed for short bursts of data over longer periods.",
answer: true,
explain: "Bursty sensing contrasts continuous Classic streaming.",
tags: ["wireless", "bluetooth"]
},
{
type: "tf",
q: "EAP is a single authentication method rather than a framework.",
answer: false,
explain: "EAP formats and carries authentication methods without defining one.",
tags: ["wireless", "wpa2"]
},
{
type: "tf",
q: "Hiding the SSID prevents attackers from discovering the network name.",
answer: false,
explain: "Management frames still carry the name beyond beacons.",
tags: ["wireless", "mac-filtering"]
},
{
type: "tf",
q: "WPA3 is officially a standard and a protocol.",
answer: false,
explain: "WPA3 is a hardware certification program, like WPA2.",
tags: ["wireless", "wpa3"]
},
{
type: "tf",
q: "Disabling unused frequency bands on an AP improves security.",
answer: true,
explain: "Unneeded spectrum should be disabled with proper settings on the rest.",
tags: ["wireless", "solutions"]
},
{
type: "fill",
q: "Which Bluetooth attack sends unsolicited messages to devices?",
answer: "Bluejacking",
explain: "Unwanted pushes annoy without normally stealing data.",
tags: ["wireless", "bluetooth"]
},
{
type: "fill",
q: "Within how many centimeters do NFC devices establish communication?",
answer: "4",
accepts: ["4 cm", "4 centimeters", "four"],
explain: "Touch-close range bounds the tap connection.",
tags: ["wireless", "nfc"]
},
{
type: "fill",
q: "Which RFID attack captures data from one tag and transfers it to another?",
answer: "cloning",
accepts: ["RFID cloning"],
explain: "Capture-then-transfer reuses tag data fraudulently.",
tags: ["wireless", "rfid"]
},
{
type: "fill",
q: "How many bits long is the WEP initialization vector?",
answer: "24",
accepts: ["24-bit", "24 bits"],
explain: "The short per-packet randomizer repeats under load.",
tags: ["wireless", "wep"]
},
{
type: "fill",
q: "Which WPA3 feature encrypts each open-network connection with a unique key?",
answer: "OWE",
accepts: ["Opportunistic Wireless Encryption"],
explain: "Individualized encryption counters open-network MITM.",
tags: ["wireless", "wpa3"]
},
{
type: "fill",
q: "Which device monitors RF airspace for rogue AP detection?",
answer: "wireless probe",
accepts: ["probe"],
explain: "Airspace sensors feed the approved-AP comparison database.",
tags: ["wireless", "solutions"]
},
{
type: "match",
q: "Match each wireless technology to its trait.",
pairs: [
{ item: "Cellular", match: "Provider-managed wide roaming" },
{ item: "Bluetooth", match: "Short-range PAN pairing" },
{ item: "NFC", match: "4-centimeter tap link" },
{ item: "RFID", match: "Tag-to-reader identification" }
],
explain: "Managed roaming, personal pairing, tap range, and tag reads split the set.",
tags: ["wireless", "concepts"]
},
{
type: "match",
q: "Match each Bluetooth topology to its shape.",
pairs: [
{ item: "Point-to-point", match: "One device to one device" },
{ item: "Point-to-multipoint", match: "One device to many devices" },
{ item: "Mesh", match: "Many-to-many range extension" },
{ item: "Scatternet", match: "Overlapping rarely used piconets" }
],
explain: "One-one, one-many, many-many, and overlapping orders the topologies.",
tags: ["wireless", "bluetooth"]
},
{
type: "match",
q: "Match each WLAN version to its rate.",
pairs: [
{ item: "802.11b", match: "11 Mbps at 2.4 GHz" },
{ item: "802.11g", match: "54 Mbps at 2.4 GHz" },
{ item: "802.11n", match: "600 Mbps dual band" },
{ item: "802.11ac", match: "7.2 Gbps at 5 GHz" },
{ item: "802.11ax", match: "9.6 Gbps with 6E band" }
],
explain: "Rates and bands climb across the generation ladder.",
tags: ["wireless", "wlan-versions"]
},
{
type: "match",
q: "Match each enterprise AP type to its management.",
pairs: [
{ item: "Fat AP", match: "Autonomous self-managed" },
{ item: "Thin AP", match: "Central wireless switch config" },
{ item: "Controller AP", match: "Managed via WLC" },
{ item: "Captive portal AP", match: "Browser gate before access" }
],
explain: "Solo, switched, controlled, and gated cover enterprise designs.",
tags: ["wireless", "wlan-hardware"]
},
{
type: "match",
q: "Match each wireless denial attack to its method.",
pairs: [
{ item: "Jamming", match: "RF noise flood" },
{ item: "Disassociation", match: "Spoofed goodbye frames" },
{ item: "Duration field", match: "Maximum NAV reservation" }
],
explain: "Noise, forged exits, and airtime hogging form the denial trio.",
tags: ["wireless", "wlan-attacks"]
},
{
type: "match",
q: "Match each WLAN weakness to its flaw.",
pairs: [
{ item: "WEP", match: "Short repeating 24-bit IV" },
{ item: "WPS PIN", match: "Split-validated guessable code" },
{ item: "MAC filtering", match: "Unencrypted spoofable addresses" },
{ item: "Hidden SSID", match: "Name leaks in management frames" }
],
explain: "Reused randomizers, split codes, visible IDs, and leaked names fail in turn.",
tags: ["wireless", "vulnerabilities"]
},
{
type: "match",
q: "Match each authentication element to its role.",
pairs: [
{ item: "Supplicant", match: "Client requesting to join" },
{ item: "Authenticator", match: "AP or switch gating access" },
{ item: "Authentication server", match: "Verifies identity verdict" },
{ item: "EAP-FAST", match: "Tunnels any credential via TLS" }
],
explain: "Requester, gatekeeper, verifier, and flexible tunnel stage enterprise auth.",
tags: ["wireless", "wpa2"]
},
{
type: "match",
q: "Match each WPA3 feature to its job.",
pairs: [
{ item: "SAE", match: "Stronger handshake exchange" },
{ item: "PMF", match: "Blocks disassociation attacks" },
{ item: "OWE", match: "Unique keys on open networks" },
{ item: "Easy Connect", match: "QR or NFC onboarding" }
],
explain: "Handshake, management, open-network, and onboarding harden WPA3.",
tags: ["wireless", "wpa3"]
}
]
});
