window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 2: Pervasive Attack Surfaces and Controls",
items: [
{
front: "Social engineering in one sentence?",
back: "Eliciting information or persuading a user to take an action that weakens security, usually through deception and manipulation.",
tags: ["security-plus", "social-engineering"]
},
{
front: "Human vector and the 98 percent statistic?",
back: "Exploited people become the attack surface, called the human vector. Social engineering appears in an estimated 98 percent of cybercriminal attacks.",
tags: ["security-plus", "social-engineering"]
},
{
front: "Seven human-manipulation principles with examples?",
back: "Authority (I'm the CEO), intimidation (I'll call your supervisor), consensus (colleague complied), scarcity (no time to waste), urgency (board meeting in 5 minutes), familiarity (praising your evaluation), trust (you know who I am).",
tags: ["security-plus", "manipulation"]
},
{
front: "Prepending with an example?",
back: "Influencing someone before the event, such as hyping a movie as the year's best before viewing. Attackers pair it with urgency to rush password resets.",
tags: ["security-plus", "prepending"]
},
{
front: "Four personal trust techniques?",
back: "Provide a reason (using because), project calm confidence, use evasion and diversion (vague answers, feigned innocence, anger), and make the target laugh (badge jokes).",
tags: ["security-plus", "trust"]
},
{
front: "Phishing definition and name origin?",
back: "A message or site falsely claiming a legitimate source to trick users into actions. Like fishing, attackers cast bait expecting most to ignore it and some to bite with credentials or account data.",
tags: ["security-plus", "phishing"]
},
{
front: "Why do email clients block automatic image display?",
back: "An opened image loads from a website with a code tied to the address, confirming to the phisher that the address is active.",
tags: ["security-plus", "phishing"]
},
{
front: "Spear phishing vs whaling?",
back: "Spear phishing targets specific users with customized personal messages. Whaling aims spear phishing at big fish: wealthy individuals or senior executives worth extra tailoring.",
tags: ["security-plus", "phishing"]
},
{
front: "Vishing vs smishing?",
back: "Vishing uses voice calls or recorded bank messages leading to a callback number that harvests card and account data. Smishing does the same through fraudulent SMS texts.",
tags: ["security-plus", "phishing"]
},
{
front: "Business email compromise (BEC)?",
back: "Fraud abusing seemingly legitimate payment requests, exploiting organizational size and complexity so recipients pay without verifying. Not limited to businesses: stranded-relative pleas and fake charge disputes count too.",
tags: ["security-plus", "bec"]
},
{
front: "Three common BEC attacks?",
back: "Bogus invoice (fake supplier, overdue account, pay now), executive fraud (fake boss orders secret Finance wire for an initiative), account compromise (hijacked Finance mailbox bills vendors for fictitious services).",
tags: ["security-plus", "bec"]
},
{
front: "Fake Norton 360 receipt red flags?",
back: "Invoice NOR04142022GB, one-year term from 2022-04-14, $566.00 auto-debit total, and a refund callback to +1 (877) 209-2392 from a Refund and Settlement Dept. The call exists to extract information.",
tags: ["security-plus", "bec"]
},
{
front: "Phishing vs spam?",
back: "Phishing deceptively harvests credentials through fake legitimacy; spam sends unsolicited advertising. Spam profits on near-zero sending cost: 0.1 percent of 6 million recipients can clear $270,000.",
tags: ["security-plus", "phishing", "spam"]
},
{
front: "Q3 2022 phishing numbers?",
back: "Over 1.2 million attacks in a record quarter; 23 percent hit the financial sector and BEC reports rose 59 percent.",
tags: ["security-plus", "phishing"]
},
{
front: "Why can't appearance prove a message is safe?",
back: "Phishing pages closely mimic logos, colors, and wording, and new fake sites appear faster than browser block lists update, so users must stay vigilant beyond looks.",
tags: ["security-plus", "phishing"]
},
{
front: "Impersonation vs pretexting vs brand impersonation?",
back: "Impersonation plays a real or fictitious role (fake help desk harvesting logins). Pretexting uses impersonation to obtain private information. Brand impersonation borrows a known name like a big bank for instant trust.",
tags: ["security-plus", "impersonation"]
},
{
front: "Why do attackers pose as authority figures?",
back: "People find refusing someone in power difficult, so attackers pick repair staff, IT support, managers, or trusted third parties.",
tags: ["security-plus", "impersonation"]
},
{
front: "Four redirection techniques in one line each?",
back: "Typo squatting harvests misspellings (goggle.com). Cybersquatting ransoms trademarked domains (1999 Act bans it). Bitsquatting exploits one-bit differences (foo.gl vs goo.gl). Pharming corrupts URL-to-IP resolution via malware or poisoned DNS.",
tags: ["security-plus", "redirection"]
},
{
front: "Typo-squatting scale and targets?",
back: "One system found 13,857 mimicking domains in a month, about 450 daily. Targets include search engines, social media, and Paypal, Apple, Royalbank, Netflix, Linkedin, and Amazon; gTLDs passed 1,239.",
tags: ["security-plus", "typo-squatting"]
},
{
front: "Bitsquatting examples and finding?",
back: "aeazon.com for amazon, microsmft.com for microsoft; g becomes f by one bit (01100111 to 01100110). Researchers attributed 20 percent of a 433-domain sample to bitsquatting.",
tags: ["security-plus", "bitsquatting"]
},
{
front: "Pharming mechanism and example?",
back: "Corrupts URL-to-IP conversion so browsers land on fakes: attacker malware on the PC or an infected DNS server. The example resolves www.cengage.com to 69.32.308.75.",
tags: ["security-plus", "pharming"]
},
{
front: "Misinformation vs disinformation?",
back: "Misinformation is false regardless of intent to mislead. Disinformation is knowingly, intentionally spread with malicious intent. Hacktivists and nation-states spread it even outside cyberattacks.",
tags: ["security-plus", "disinformation"]
},
{
front: "IT hoax email anatomy?",
back: "A fake IT warning about a deadly virus orders file deletion and settings changes, demands forwarding to everyone, then destabilized victims call the attacker's fake support. Changes aid compromise; forwarding spreads it.",
tags: ["security-plus", "hoax"]
},
{
front: "Watering hole attack?",
back: "Infecting a website frequented by a small target group, such as manufacturing executives visiting a parts supplier, to reach their computers.",
tags: ["security-plus", "watering-hole"]
},
{
front: "Three data-reconnaissance techniques?",
back: "Dumpster diving (trash calendars, memos, org charts, manuals; also unscrubbed used equipment), Google dorking (advanced search for carelessly posted files), shoulder surfing (keypad codes via hidden webcams or phones).",
tags: ["security-plus", "reconnaissance"]
},
{
front: "Who gets tailored lures among students?",
back: "College students and young adults: free scholarships, high-paying part-time jobs, low-cost car loans, and low-interest credit cards warrant extra suspicion.",
tags: ["security-plus", "targeting"]
},
{
front: "1970s FBI-building break-in takeaway?",
back: "Activists combined weeks of observation, weak barriers (picked, forced, and propped-open doors), and manipulation (the please-don't-lock note). Defenses across physical, operational, and data controls must be weighed together.",
tags: ["security-plus", "trending-cyber"]
},
{
front: "Physical controls in context?",
back: "Countermeasures limiting an asset's exposure to danger, alongside managerial, operational, and technical controls. Often overlooked, yet blocking physical access to a web server rivals blocking remote access.",
tags: ["security-plus", "physical"]
},
{
front: "Industrial camouflage verdict?",
back: "Making a building nondescript is rarely effective alone; perimeters still need barriers, guards, sensors, buffers, and locks.",
tags: ["security-plus", "perimeter"]
},
{
front: "Fence basics and chain-link limits?",
back: "Fencing should be tall and permanent with restricted-area signage and lighting for night monitoring. Standard chain-link can be climbed or cut, so modern fences add deterrents.",
tags: ["security-plus", "fencing"]
},
{
front: "Four fence deterrents?",
back: "Anticlimb paint (non-hardening gel above 8 ft/2.4 m on poles and tops), anticlimb collar (3-ft/1-m spikes guarding equipment poles), roller barrier (spinning 5-in/115-mm cups, school-friendly), rotating spikes (tri-wing collars for high-security lines).",
tags: ["security-plus", "fencing"]
},
{
front: "Barricade vs bollard?",
back: "A barricade directs crowds, stands lower, and can be climbed. A bollard is a short, sturdy post that stops vehicles from ramming secure areas.",
tags: ["security-plus", "bollard"]
},
{
front: "Guard strengths and the two-guard rule?",
back: "Guards patrol, monitor, distinguish intruders from lost visitors, and decide rapidly. High-security posts need multiple guards: two-person integrity/control stops one compromised guard opening a door alone.",
tags: ["security-plus", "guards"]
},
{
front: "Major heists and insider help?",
back: "Many big cash and jewel thefts involved an employee of the bank, airport warehouse, or facility participating in the crime.",
tags: ["security-plus", "insider"]
},
{
front: "CCTV essentials: feeds, domes, drones?",
back: "Closed-circuit television sends video to limited receivers from fixed or 360-degree dome cameras; high-end units record on motion and alert. UAVs (drones) also monitor activity.",
tags: ["security-plus", "cctv"]
},
{
front: "Active monitoring vs recorded video?",
back: "Watched live video enables immediate response (preventive); unmonitored footage only identifies culprits afterward. AI can escalate: spotting a gun on campus triggers alerts and door locks.",
tags: ["security-plus", "cctv"]
},
{
front: "Sensor definition and role?",
back: "A device detecting or measuring a physical property and responding to it. Sensors supplement guards by detecting unusual activity and generating alarms.",
tags: ["security-plus", "sensors"]
},
{
front: "Infrared: transmission vs sensing?",
back: "IR is invisible light-spectrum energy; emitters pulse it and detectors convert it to current (TV remotes). Active IR sensors emit and read reflections (proximity); passive IR senses emitted heat and motion.",
tags: ["security-plus", "infrared"]
},
{
front: "Passive IR range and Wi-Fi footnote?",
back: "Passive IR measures anything above 5 kelvins (-450 F). The original 802.11 Wi-Fi standard allowed IR or radio, but IR never caught on for data.",
tags: ["security-plus", "infrared"]
},
{
front: "Microwave sensor coverage and bonus use?",
back: "High-frequency radio waves work radar-style across 360 degrees, suiting warehouses. They can also sense daylight and dim interior lights to save energy.",
tags: ["security-plus", "microwave"]
},
{
front: "Sound vocabulary: wavelength, frequency, loudness?",
back: "Sound is a vibrating pressure wave. Wavelength spans successive waves; frequency counts waves in hertz; loudness measures pressure intensity in decibels.",
tags: ["security-plus", "ultrasonic"]
},
{
front: "Hearing ranges: humans, cats, bats?",
back: "Humans hear about 16 to 20,000 Hz. Cats hear below (infrasound); bats hear above (ultrasound).",
tags: ["security-plus", "ultrasonic"]
},
{
front: "Ultrasonic distance formula and medical uses?",
back: "Distance = (Time / 2) x 343 m/s. Medical ultrasound images organs, finds tumors, and monitors babies in the womb.",
tags: ["security-plus", "ultrasonic"]
},
{
front: "Ultrasonic advantages and the desk attack?",
back: "Less affected than IR by smoke, gas, and particles; serves as door proximity sensors. Attackers pushed inaudible commands through a desk to hijack a smartphone's texts and calls.",
tags: ["security-plus", "ultrasonic"]
},
{
front: "Pressure sensor units and burial?",
back: "Pressure is force per area: pascals scientifically, PSI in the U.S., kg/cm2 metrically. Units bury a controller with U-shaped tubes 4-6 inches (10-15 cm) deep.",
tags: ["security-plus", "pressure"]
},
{
front: "What can a pressure sensor tell?",
back: "It detects entry, distinguishes pedestrians from cars and trucks, identifies what entered and where it is headed, and reports vehicle direction.",
tags: ["security-plus", "pressure"]
},
{
front: "Three security buffers compared?",
back: "Access control vestibule (high, interlocking mantrap doors, one open at a time), reception area (medium, staff screening after entry), waiting room (low, public-friendly pair of doors with check-in window).",
tags: ["security-plus", "buffers"]
},
{
front: "Vestibule history and placement?",
back: "Officers once checked credentials before opening the second door, potentially trapping fraudsters; modern systems automate it. Used for cash-handling areas and research labs.",
tags: ["security-plus", "vestibule"]
},
{
front: "Reception-area precautions?",
back: "Receptionist focuses on visitors and the log, makes visitors feel observed, calls for help instead of intercepting, anchors furniture, avoids doubling as mail room or escape route, and can electronically lock out suspects.",
tags: ["security-plus", "reception"]
},
{
front: "Waiting-room example?",
back: "Doctor's offices use the low-security buffer: a receptionist checks patients in, then a nurse opens the inner door for appointments.",
tags: ["security-plus", "waiting-room"]
},
{
front: "Four commercial lock categories?",
back: "Storeroom (outside always keyed, inside always free), classroom (outside flexible, inside always free), store entry double-cylinder (either key moves both knobs), communicating double-cylinder (each key moves only its knob). Keys can be lost, stolen, or duplicated.",
tags: ["security-plus", "locks"]
},
{
front: "Electronic and smart locks?",
back: "Electronic locks use button sequences, time-restrict codes, and log openings by code. Smart locks send codes over Bluetooth from a smartphone.",
tags: ["security-plus", "locks"]
},
{
front: "Keypad-code theft and the circle defense?",
back: "Codes leak through shoulder surfing and fingerprint smudges. A design with four circles showing shifting digit groups makes observed presses far less reusable.",
tags: ["security-plus", "locks"]
},
{
front: "Faraday cage and bags?",
back: "A metallic enclosure blocking electromagnetic field entry or escape; grounded fine-mesh copper serves labs. Portable Faraday bags shield devices, and crime-scene teams use them to stop remote evidence wipes.",
tags: ["security-plus", "faraday"]
},
{
front: "Protected distribution system (PDS)?",
back: "A DoD standard shielding classified data between secure areas through cable conduits. Hardened carriers use sealed metallic tubing with inspections; alarmed carriers sense acoustic tampering through fiber.",
tags: ["security-plus", "pds"]
},
{
front: "Hardened vs alarmed PDS details?",
back: "Hardened: special tubing, welded or sealed joints, concrete encasement underground, locked maintenance holes, regular visual inspections. Alarmed: continuous monitoring, concealable above ceilings, no welding or inspections needed.",
tags: ["security-plus", "pds"]
},
{
front: "Laptop hardware controls?",
back: "Cable locks fit steel security slots to tether devices; safes and vaults store one or many units, some charging and updating contents, with cubicle safes guarding papers.",
tags: ["security-plus", "hardware"]
},
{
front: "Data classification purpose and six labels?",
back: "Labels group data with similar protection needs, beating broad customer or financial buckets. Confidential (top sensitivity), sensitive (catastrophic harm), private (need-to-know), restricted (not public), public (open or unlabeled), critical (mission availability).",
tags: ["security-plus", "classification"]
},
{
front: "Classification schemes vary how?",
back: "No universal agreement: three labels (confidential/internal/public), four (CUI/restricted/controlled/public), five (top secret to unclassified), or more. Government currently uses top secret, secret, and confidential by national-security damage.",
tags: ["security-plus", "classification"]
},
{
front: "Regulated data and HIPAA?",
back: "Data under external rules on viewers and contexts. Protected health information covers health status, care provision, and payment, regulated by the Health Insurance Portability and Accountability Act of 1996.",
tags: ["security-plus", "regulated"]
},
{
front: "Intellectual property protections and theft pattern?",
back: "Patents, trademarks, copyrights, or trade secrets guard inventions and creative works. Thieves sell research to foreign suppliers building imitations beyond domestic legal reach.",
tags: ["security-plus", "ip"]
},
{
front: "Three trade-secret requirements?",
back: "Economic value from secrecy, value to others who cannot legitimately get it, and reasonable secrecy efforts. Losing any one ends protection; otherwise duration is unlimited.",
tags: ["security-plus", "trade-secret"]
},
{
front: "Patent bargain and expiry?",
back: "Detailed public disclosure buys time-limited exclusion from practice. Expiry ends protection, and unlike trade secrets, secrecy was never needed.",
tags: ["security-plus", "patent"]
},
{
front: "Legal information vs legal advice?",
back: "Legal information states neutral facts about law and process; legal advice guides a person's rights under their specific facts and circumstances.",
tags: ["security-plus", "legal"]
},
{
front: "Financial information examples?",
back: "Credit-card numbers, third-party credit ratings, financial statements, and payment histories recording monetary transactions.",
tags: ["security-plus", "financial"]
},
{
front: "Machine-readable data with a caveat?",
back: "JSON (lightweight, JavaScript-derived device transport) and XML parse natively on devices, not people, yet trained readers can interpret their structured keys and values.",
tags: ["security-plus", "formats"]
},
{
front: "Breach consequences and fine laws?",
back: "Reputation damage (lost customers, falling stock, public notification letters), IP exposure, and fines under HIPAA, Sarbox (2002), GLBA, PCI DSS, and state laws.",
tags: ["security-plus", "breach"]
},
{
front: "GDPR fine tiers?",
back: "First tier up to 10 million euros or 2 percent of worldwide annual revenue, whichever is higher; second tier 20 million euros or 4 percent.",
tags: ["security-plus", "gdpr"]
},
{
front: "HIPAA breach timing: 500+ vs fewer?",
back: "Breaches of 500 or more records reach the DHHS secretary within 60 days of discovery. Smaller ones wait until 60 days after the calendar year ends: 450 January records mean reporting by March of next year.",
tags: ["security-plus", "hipaa"]
},
{
front: "Three data states with examples?",
back: "In use/processing (printing a report), in transit/motion (email crossing the Internet), at rest (files stored on electronic media).",
tags: ["security-plus", "states"]
},
{
front: "Geolocation vs GeoIP vs sovereignty?",
back: "Geolocation derives latitude and longitude from sources. GeoIP uses the IP address alone (no coordinates; ISP records add city/state). Sovereignty imposes country storage and processing rules; named states include Russia, China, Germany, France, Indonesia, and Vietnam.",
tags: ["security-plus", "location"]
},
{
front: "Data minimization rule?",
back: "Collect only what is directly relevant and necessary: adequate, relevant, not excessive for the task, with periodic collection reviews.",
tags: ["security-plus", "minimization"]
},
{
front: "Masking vs sanitization?",
back: "Masking copies data and obfuscates sensitive elements irreversibly; it is one form of data sanitization, the cleaning of data for privacy.",
tags: ["security-plus", "masking"]
},
{
front: "Tokenization and pseudo-anonymization?",
back: "Sensitive values become random tokens mapped in a token vault for later recovery. Recoverable tokenization is called pseudo-anonymization.",
tags: ["security-plus", "tokenization"]
},
{
front: "Two restriction types with examples?",
back: "Permission restrictions admit only legitimate business needs and devices. Geographic restrictions admit only places, such as hospital HIPAA data on campus only.",
tags: ["security-plus", "restrictions"]
},
{
front: "Segmentation and the protect surface?",
back: "Classify, tag, and separate data so the most sensitive set, the protect surface, gains extra layered controls that survive a breach.",
tags: ["security-plus", "segmentation"]
}
]
});
