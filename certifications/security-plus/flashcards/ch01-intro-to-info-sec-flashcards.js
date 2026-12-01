window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 1: Introduction to Information Security",
items: [
{
front: "What are the two broad groups of information-security personnel?",
back: "Managerial personnel administer and manage security plans, policies, and people; technical personnel design, configure, install, and maintain technical security equipment.",
tags: ["security-plus", "roles"]
},
{
front: "Responsibilities of the Chief Information Security Officer (CISO)?",
back: "Assessing, managing, and implementing security; typically reports to the chief information officer (CIO).",
tags: ["security-plus", "ciso"]
},
{
front: "Security manager vs security administrator?",
back: "Manager reports to the CISO, supervises technicians and administrators, and works on CISO priorities. Administrator combines technical and management skills and runs daily security-technology operations.",
tags: ["security-plus", "roles"]
},
{
front: "Which security position is generally entry-level?",
back: "Security technician: provides support for configuring security hardware, implementing security software, and diagnosing problems.",
tags: ["security-plus", "technician"]
},
{
front: "CompTIA Security+ exam code and standing?",
back: "Vendor-neutral credential requiring the SY0-701 exam; widely recognized foundation-level certification and baseline for IT security professionals.",
tags: ["security-plus", "certification"]
},
{
front: "Security+ standards and DoD approval?",
back: "Meets ISO 17024 and is approved for multiple levels of DoD directive 8140/8570.01-M.",
tags: ["security-plus", "certification"]
},
{
front: "Security and convenience relationship?",
back: "Inversely proportional: more security means less convenience. Example: a 30-second phone screen timeout thwarts thieves but forces frequent logins.",
tags: ["security-plus", "principles"]
},
{
front: "CIA triad: three elements?",
back: "Confidentiality (only authorized parties view), integrity (information stays correct and unaltered), availability (authorized users can access when needed). Module reorders it AIC with identical meaning.",
tags: ["security-plus", "cia"]
},
{
front: "Confidentiality vs integrity vs availability in one line each?",
back: "Confidentiality: a credit-card number stays hidden via encryption and locked doors. Integrity: a $10,000 amount cannot become $1. Availability: warehouse staff get order data; competitors do not.",
tags: ["security-plus", "cia"]
},
{
front: "AAA framework: four stages with the delivery example?",
back: "Identification (badge shown / username entered), authentication (Gabe verifies the badge / password checked), authorization (entry only for pickup / access only to needed files), accounting (Gabe signs / log file records).",
tags: ["security-plus", "aaa"]
},
{
front: "Accounting data is used for what five purposes?",
back: "Audit trail, billing, trend analysis, resource-usage identification, and future capacity planning.",
tags: ["security-plus", "aaa", "accounting"]
},
{
front: "Security control (safeguard/countermeasure) definition?",
back: "A measure used within an enterprise to protect CIA by limiting an asset's exposure to danger.",
tags: ["security-plus", "controls"]
},
{
front: "Four broad control categories with examples?",
back: "Managerial: acceptable use policy. Operational: user workshops run by people. Technical: hardware blocking malicious content. Physical: a fence around a building.",
tags: ["security-plus", "controls", "categories"]
},
{
front: "Six specific control types with examples?",
back: "Deterrent: surveillance signs. Preventive: awareness training. Directive: incentives for passing training. Detective: motion sensors. Compensating: isolating an infected PC on another network. Corrective: removing a virus.",
tags: ["security-plus", "controls", "types"]
},
{
front: "Control timing: before, during, after?",
back: "Before: deterrent, preventive, directive. During: detective, compensating. After: corrective.",
tags: ["security-plus", "controls", "timing"]
},
{
front: "Directive controls and the incentive study?",
back: "Directive controls ensure a particular outcome; incentives are the carrot. Gym-goers offered bonus points raised return visits by 27%.",
tags: ["security-plus", "controls", "directive"]
},
{
front: "Cybersecurity vs information security?",
back: "Cybersecurity protects devices, networks, and programs holding electronic data. Information security protects valuable processed information in any format, electronic or paper. Cybersecurity is generally the umbrella term.",
tags: ["security-plus", "concepts"]
},
{
front: "Three layers protecting information?",
back: "Products (security tools), people (operators and users), and policies and procedures (guidance for using products).",
tags: ["security-plus", "concepts", "layers"]
},
{
front: "Information security protects data in which three states?",
back: "When manipulated by a processor (laptop, server), stored on a device (hard drive, USB), or transmitted over a network (LAN, Internet).",
tags: ["security-plus", "concepts"]
},
{
front: "Why is information security an ongoing cycle?",
back: "Complete prevention is impossible; attackers exploit weaknesses and defenders respond with improved defenses that ward off, survive, and recover quickly.",
tags: ["security-plus", "concepts"]
},
{
front: "Threat actor definition and early motivations?",
back: "An individual or entity responsible for an attack. Early attacks sought fame and recognition; financial gain is now the primary focus of cybercrime.",
tags: ["security-plus", "threat-actors"]
},
{
front: "Three attributes distinguishing threat actors?",
back: "Level of sophistication/capability, resources and funding, and internal vs external position. Listed from least to most sophisticated.",
tags: ["security-plus", "threat-actors"]
},
{
front: "Unskilled attackers (script kiddies)?",
back: "Lack technical skill and use free or cheap ready-made tools. Motives: data exfiltration and service disruption. In 2023 some used ChatGPT to build malware and VBA-laced phishing emails.",
tags: ["security-plus", "unskilled"]
},
{
front: "Shadow IT definition, motive, and stats?",
back: "Bypassing approval to buy tech, sometimes on a personal card. Motive can be ethical (solving a problem). About one-third of corporate-data thefts involve unapproved assets; 52% bought apps without IT knowledge; 69% of tech executives call it their top concern.",
tags: ["security-plus", "shadow-it"]
},
{
front: "Organized crime in cyberattacks?",
back: "Close-knit centralized enterprises finding cyberattacks less risky and more rewarding than traditional crime. Main motive: financial gain.",
tags: ["security-plus", "organized-crime"]
},
{
front: "Insider threat with examples?",
back: "An employee, contractor, or partner attacking from trust: retaliation (selling celebrities' records), coercion or blackmail (stealing R&D), ideology (leaking government secrets). Hard to recognize; much IP theft falls within 30 days of resignation.",
tags: ["security-plus", "insider"]
},
{
front: "Hacktivists: motive and methods?",
back: "Hacking plus activism driven by ideology. Methods: defacement, retaliatory shutdowns, disinformation and fake-news chaos campaigns, posting breached health-agency credentials during COVID-19.",
tags: ["security-plus", "hacktivists"]
},
{
front: "Nation-state actors and APTs?",
back: "State-sponsored attackers seeking espionage or war. Highly skilled and funded, they persist against strategic targets for years. APTs silently extract data over long periods and are commonly tied to nation-states.",
tags: ["security-plus", "nation-state", "apt"]
},
{
front: "Competitors, brokers, cyberterrorists?",
back: "Competitors steal research or customer lists. Brokers sell unknown weaknesses to attackers or governments. Cyberterrorists hit infrastructure like power grids to spread panic.",
tags: ["security-plus", "threat-actors"]
},
{
front: "White-hat hacker (ethical attacker)?",
back: "Probes systems for weaknesses and reports findings to the organization. Prefer precise terms since hacker is often pejorative.",
tags: ["security-plus", "white-hat"]
},
{
front: "Attack surface (threat vector) definition?",
back: "A digital platform that threat actors target for exploitation, mainstream (software, hardware, networks) or specialized (communications, supply chain).",
tags: ["security-plus", "attack-surfaces"]
},
{
front: "Mainstream software attack surfaces?",
back: "Vulnerable software (client-based or agentless), file-based infections, image-based copies, unsupported systems and applications missing updates.",
tags: ["security-plus", "attack-surfaces", "software"]
},
{
front: "Hardware and network mainstream surfaces?",
back: "Unsupported systems, removable USB devices, unsecure networks exposing hundreds of devices, open service ports, and default credentials with known passwords.",
tags: ["security-plus", "attack-surfaces"]
},
{
front: "Email as a threat vector: key facts?",
back: "Almost 94% of malware arrives by email. Lures reference current events (blizzards, floods, relief donations) to trigger clicks on attachments or impostor links.",
tags: ["security-plus", "email"]
},
{
front: "SMS vs MMS vs IM vs voice attacks?",
back: "SMS: 160-character texts with malicious links. MMS: adds pictures, video, emojis, links. IM: real-time messages (Messenger, WhatsApp, WeChat, iMessage) impersonating trusted parties. Voice: callers target older users, e.g. fake credit-card breach demanding a password.",
tags: ["security-plus", "communications"]
},
{
front: "Supply chain links in order?",
back: "Suppliers (raw materials) to manufacturers, vendors, warehouses, distribution centers, retailers, and end users. Every link is a potential threat vector.",
tags: ["security-plus", "supply-chain"]
},
{
front: "Hardware vs software supply-chain infections?",
back: "Hardware: malware injected during manufacturing, storage, or distribution; devices arrive already infected. Software: a trusted update pipeline is poisoned, as in the tool used by 13,000+ clients that infected tens of thousands.",
tags: ["security-plus", "supply-chain"]
},
{
front: "MSPs and open source as supply-chain risks?",
back: "An infected managed service provider spreads malware to many SME clients. Open-source projects rely on volunteers whose code may not be vetted, so attackers can slip in malicious code.",
tags: ["security-plus", "supply-chain"]
},
{
front: "Log4j lesson in numbers?",
back: "Late-2021 logging-library flaw: over 100 attacks per minute at first, 1.2 million within 72 hours, showing how one shared component can expose countless services and sites.",
tags: ["security-plus", "log4j"]
},
{
front: "Software vulnerabilities: code-size argument?",
back: "Bigger, feature-rich operating systems offer more weakness opportunities: MS-DOS v1.0 had 4,000 lines vs 50M+ (Windows 11), 68M (Debian), 86M (macOS). Ventura 13.1 fixed 39+ flaws; Windows 11 had 501 fixes in 2022.",
tags: ["security-plus", "vulnerabilities", "software"]
},
{
front: "Malicious update?",
back: "Deception persuading a user to download attacker-controlled code disguised as a valid application update.",
tags: ["security-plus", "malicious-update"]
},
{
front: "Firmware, legacy platform, EOL?",
back: "Firmware: embedded low-level software, hard to patch. Legacy: older hardware kept despite a newer version for capacity, compatibility, or neglect. EOL: no longer manufactured or supported, though still functional.",
tags: ["security-plus", "vulnerabilities", "hardware"]
},
{
front: "Four EOL risks?",
back: "Unpatched vulnerabilities, high maintenance cost (parts and upgrades unavailable), loss of comprehensive security (unreliable aging gear), and legal noncompliance fines.",
tags: ["security-plus", "eol"]
},
{
front: "Seven misconfigurations with examples?",
back: "Defaults (known router password), open ports (FTP 20/21), unsecured root (open cloud repository), open permissions (RWX instead of Read), unsecure protocols (Telnet, SNMPv1), weak encryption (known flaw or short key), errors (deprecated settings).",
tags: ["security-plus", "misconfigurations"]
},
{
front: "Zero-day vulnerability and Project Zero counts?",
back: "Exploited before the developer knows, with no fix available. Project Zero logged 14 in 2014, 68 used by attackers in 2021, and 244 previously unknown flaws exploited overall.",
tags: ["security-plus", "zero-day"]
},
{
front: "Four data impacts with examples?",
back: "Loss: erasing cancer-research data. Exfiltration: selling a customer list to a competitor. Breach: stealing card numbers for resale. Identity theft: taking a loan on a stolen Social Security number.",
tags: ["security-plus", "impacts", "data"]
},
{
front: "Broader effects of a successful attack?",
back: "Availability loss (inaccessible systems), lower productivity, lost income-generating work and financial loss, reputational damage driving customers away, and possible legal consequences for security staff.",
tags: ["security-plus", "impacts"]
},
{
front: "Albania case: what happened to IT officials?",
back: "Prosecutors sought house arrest for five officials accused of skipping system checks and antivirus updates after an alleged Iranian nation-state attack; abuse of post carried up to seven years.",
tags: ["security-plus", "impacts", "legal"]
},
{
front: "NIST framework: who, adoption, three parts?",
back: "NIST under the U.S. Department of Commerce. About 84% of U.S. organizations adopted frameworks, 44% multiple ones. Parts: core, implementation tiers, profiles.",
tags: ["security-plus", "nist"]
},
{
front: "NIST core: functions, categories, subcategories, sources?",
back: "Functions: Identify, Protect, Detect, Respond, Recover. Categories: tasks per function (updates, anti-malware, access policies). Subcategories: specific challenges (Windows auto-updates). Information sources: manuals for each task.",
tags: ["security-plus", "nist", "csf"]
},
{
front: "NIST tiers and profiles?",
back: "Four implementation tiers mark compliance level; fixing weaknesses raises the tier. Profiles map current status plus the roadmap, giving executives a status view.",
tags: ["security-plus", "nist"]
},
{
front: "RMF vs CSF?",
back: "Risk Management Framework: roadmap for cybersecurity, privacy, and supply-chain risk. Cybersecurity Framework: benchmark comparing practices against threats; lists the five functions.",
tags: ["security-plus", "nist", "rmf", "csf"]
},
{
front: "Other framework sources besides NIST?",
back: "ISO (International Organization for Standardization), AICPA, CIS (Center for Internet Security), and CSA (Cloud Security Alliance).",
tags: ["security-plus", "frameworks"]
},
{
front: "Regulations vs legislation vs standards?",
back: "Regulations: industry or agency compliance rules, reviewed over time. Legislation: government laws, e.g. breach-notification statutes that can overlap or conflict. Standards: consensus documents (rules or guidelines), not strictly mandatory, though violations bring restrictions.",
tags: ["security-plus", "resources"]
},
{
front: "U.S. breach-notification law timeline?",
back: "No federal notification law at the time; California passed its act in 2008 and every other state followed by 2018, with no two state laws identical.",
tags: ["security-plus", "legislation"]
},
{
front: "PCI DSS Requirement 11 (v3.2.1)?",
back: "Payment Card Industry Data Security Standard sets minimum card-data handling security; Requirement 11 says regularly test security systems and processes.",
tags: ["security-plus", "pci-dss"]
},
{
front: "Benchmarks and secure configuration guides?",
back: "Vendor or platform-specific hardening instructions for network devices, operating systems, web and application servers.",
tags: ["security-plus", "benchmarks"]
},
{
front: "Specialized info sources: RFCs, feeds, TTPs?",
back: "RFCs: technical white papers from technology bodies. Vulnerability feeds: new flaws; threat feeds: current attacks. TTP databases: adversary behavior and attack organization.",
tags: ["security-plus", "resources"]
},
{
front: "Threat-landscape numbers to memorize?",
back: "Malware 182M (2013) to 1.34B; AV-TEST 450,000+ new samples daily; cybercrime up to $10.5T yearly by 2025.",
tags: ["security-plus", "landscape"]
},
{
front: "Security workforce numbers?",
back: "4.7 million professionals globally with a 3.4 million shortage; over 700,000 unfilled U.S. jobs; 60%+ of IT workers seek more security certifications.",
tags: ["security-plus", "workforce"]
},
{
front: "#TrendingCyber case in brief?",
back: "An 18-year-old exposed 156,000 telecom customers ($48M damage), served two of four years, then faced three years of device registration and unannounced inspections. Convictions can block certifications and tech jobs for up to 10 years of restrictions.",
tags: ["security-plus", "trending-cyber"]
},
{
front: "Two Rights and a Wrong answers in the module?",
back: "Security: integrity-viewing is wrong (that is confidentiality). Actors: organized-crime disruption is wrong (motive is money). Surfaces: EOL-stops-working is wrong (EOL keeps working). Resources: standards-mandatory is wrong (not strictly mandatory).",
tags: ["security-plus", "review"]
},
{
front: "Module 1 review-question answers (1-10)?",
back: "1 technician, 2 Security+ salary statement is false, 3 inversely proportional, 4 confidentiality, 5 authorization, 6 operational, 7 corrective, 8 directive, 9 detective is not before, 10 products-people-procedures definition.",
tags: ["security-plus", "review"]
},
{
front: "Module 1 review-question answers (11-20)?",
back: "11 unskilled attackers, 12 cybersecurity-subset is the statement NOT made, 13 educated/uneducated is not an attribute, 14 ethical, 15 APT, 16 insiders-dismissed is not true, 17 disruption/chaos, 18 threat vector, 19 network protocols not message-based, 20 vendors-first is wrong (suppliers are first).",
tags: ["security-plus", "review"]
},
{
front: "Data exfiltration vs data breach?",
back: "Exfiltration: unauthorized copying or removal of data. Breach: stolen data disclosed without authorization.",
tags: ["security-plus", "impacts", "data"]
},
{
front: "Service disruption as defined for unskilled attackers?",
back: "Obstructing normal business electronic processes, one of the two typical unskilled-attacker motives alongside data exfiltration.",
tags: ["security-plus", "unskilled"]
},
{
front: "Why do enterprises miss insider attacks?",
back: "The actor is already trusted and attention focuses on outsiders, so trusted-access abuse goes unrecognized.",
tags: ["security-plus", "insider"]
},
{
front: "Financially motivated targets at three levels?",
back: "Individuals: card numbers, bank details, Social Security numbers. Enterprises: research sold to competitors or foreign suppliers. Governments: missile-defense research, or leaks to embarrass and pressure.",
tags: ["security-plus", "motivation"]
},
{
front: "Client-based vs agentless software?",
back: "Client-based: installed on a network-connected computer. Agentless: needs no extra background processes.",
tags: ["security-plus", "attack-surfaces", "software"]
},
{
front: "Hypothetical: one certification body reported how many cybercrime-conviction applications in a decade?",
back: "10 applications from people with a cybercrime charge or conviction, showing how hard certification becomes after offending.",
tags: ["security-plus", "trending-cyber"]
},
{
front: "Hands-on projects in Module 1?",
back: "Examine data breaches visually, configure Windows Sandbox (isolated VM that discards state on close), and check exposure on Have I Been Pwned, changing any compromised passwords first.",
tags: ["security-plus", "projects"]
},
{
front: "What must a forensic-style incident answer (who/what/when/how)?",
back: "Audit-grade records must answer who did what activity, when, and in what way, to prove compliance and reconstruct incidents.",
tags: ["security-plus", "audit"]
},
{
front: "Vulnerability definition in one line?",
back: "A state of exposure to the possibility of attack or harm, grouped into software, hardware, misconfigurations, and zero-days.",
tags: ["security-plus", "vulnerabilities"]
},
{
front: "Which control category is a security-awareness workshop, and which type is the training itself?",
back: "Workshop delivery by people is operational; training that blocks threats from reaching vulnerabilities is preventive.",
tags: ["security-plus", "controls"]
},
{
front: "Surveillance sign vs motion sensor: which types?",
back: "The warning sign deters (deterrent, before); the sensor identifies the intruder present (detective, during).",
tags: ["security-plus", "controls"]
},
{
front: "Isolating an infected PC vs removing its virus: which types?",
back: "Isolation as a substitute safeguard is compensating (during); virus removal lessening damage is corrective (after).",
tags: ["security-plus", "controls"]
},
{
front: "Gabe delivery story mapped to computers?",
back: "Badge shown: username (identification). Badge verified: password (authentication). Entry only for pickup: file access granted (authorization). Signature confirming pickup: log file (accounting).",
tags: ["security-plus", "aaa"]
},
{
front: "Five NIST CSF functions mnemonic?",
back: "Identify, Protect, Detect, Respond, Recover: I Predict Danger Requires Readiness.",
tags: ["security-plus", "nist", "csf"]
},
{
front: "CSF vs RMF in one line each?",
back: "CSF benchmarks practices against threats with five functions. RMF roadmaps cybersecurity, privacy, and supply-chain risk management.",
tags: ["security-plus", "nist"]
},
{
front: "Email lures tied to current events: examples?",
back: "Disaster-relief contribution links and unbelievable flood pictures, exploiting distraction and concern to open attachments or visit malicious sites.",
tags: ["security-plus", "email"]
},
{
front: "Why are hardware supply-chain infections especially dangerous?",
back: "Buyers receive new computers or appliances already infected, with no way to notify every affected user, while global monitoring of each step is practically impossible.",
tags: ["security-plus", "supply-chain"]
}
]
});
