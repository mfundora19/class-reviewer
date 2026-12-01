window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 1: Introduction to Information Security",
items: [
{
type: "mcq",
q: "A computer information systems student has no prior work experience. Which information-security position would they most likely be offered?",
options: ["Security administrator", "Security manager", "Chief information security officer", "Security technician", "Security auditor"],
answer: 3,
explain: "The security technician is described as a generally entry-level position requiring technical skills.",
tags: ["roles", "technician"]
},
{
type: "mcq",
q: "Which role reports to the CISO, supervises technicians and administrators, and works on priorities identified by the CISO?",
options: ["Security technician", "Security administrator", "Help-desk analyst", "Network engineer", "Security manager"],
answer: 4,
explain: "The security manager reports to the CISO and supervises security staff, resolving issues reported by technicians.",
tags: ["roles", "manager"]
},
{
type: "mcq",
q: "Which role combines technical knowledge with management skills and handles the daily security-technology operations of an enterprise?",
options: ["Security administrator", "Security technician", "Chief information officer", "Security manager", "Compliance auditor"],
answer: 0,
explain: "The security administrator manages daily security-technology operations and may analyze and design solutions.",
tags: ["roles", "administrator"]
},
{
type: "mcq",
q: "Which executive is responsible for assessing, managing, and implementing security, and typically reports to the CIO?",
options: ["Security technician", "Security administrator", "Security manager", "Chief information security officer", "Chief financial officer"],
answer: 3,
explain: "The CISO is responsible for assessing, managing, and implementing security, typically reporting to the CIO.",
tags: ["roles", "ciso"]
},
{
type: "mcq",
q: "Which exam must be passed to earn the CompTIA Security+ certification?",
options: ["SY0-401", "SY0-501", "SY0-601", "SY0-801", "SY0-701"],
answer: 4,
explain: "CompTIA Security+ is a vendor-neutral credential requiring the SY0-701 exam.",
tags: ["certification", "security-plus"]
},
{
type: "mcq",
q: "The CompTIA Security+ certification meets the ISO 17024 standard and is approved under which U.S. DoD directive?",
options: ["DoD 8140/8570.01-M", "DoD 5220.22-M", "DoD 8510.01", "DoD 5200.01", "DoD 8570.02-A"],
answer: 0,
explain: "Security+ meets ISO 17024 and is approved for multiple levels of the DoD 8140/8570.01-M directive.",
tags: ["certification", "dod"]
},
{
type: "mcq",
q: "Alongside years of experience, employment sector, and geographic location, which factor is associated with higher security salary?",
options: ["Office location size", "Commute distance", "Holding a security certification", "Number of social media followers", "University ranking"],
answer: 2,
explain: "Holding a security certification is a primary factor associated with higher salary.",
tags: ["certification", "salary"]
},
{
type: "tf",
q: "CompTIA Security+ is a vendor-neutral credential recognized as a foundation-level certification for IT security professionals.",
answer: true,
explain: "Security+ is vendor-neutral and widely recognized as a foundation-level certification and baseline for IT security professionals.",
tags: ["certification", "security-plus"]
},
{
type: "mcq",
q: "Which statement best describes the relationship between security and convenience?",
options: ["They are directly proportional", "They have no measurable relationship", "They are inversely proportional", "They are proportional only during attacks", "Convenience always improves security"],
answer: 2,
explain: "Security and convenience are inversely proportional: increasing security tends to decrease convenience.",
tags: ["principles", "convenience"]
},
{
type: "fill",
q: "The word security comes from Latin meaning free from ___.",
answer: "care",
accepts: ["worry"],
explain: "Security comes from the Latin for free from care, meaning either freedom from danger or the measures taken to ensure safety.",
tags: ["principles", "definition"]
},
{
type: "mcq",
q: "Which CIA element ensures that only authorized parties can view protected information?",
options: ["Integrity", "Availability", "Authentication", "Credentiality", "Confidentiality"],
answer: 4,
explain: "Confidentiality restricts viewing to authorized parties, using protections such as encryption and physical door locks.",
tags: ["cia", "confidentiality"]
},
{
type: "mcq",
q: "Changing a purchase amount from $10,000.00 to $1.00 without authorization violates which CIA element?",
options: ["Confidentiality", "Availability", "Authentication", "Accounting", "Integrity"],
answer: 4,
explain: "Integrity keeps information correct and unaltered by unauthorized people or malicious software.",
tags: ["cia", "integrity"]
},
{
type: "mcq",
q: "Warehouse employees can retrieve the correct order information to ship goods, while competitors cannot access it. Which CIA element is shown?",
options: ["Confidentiality", "Integrity", "Authentication", "Non-repudiation", "Availability"],
answer: 4,
explain: "Availability ensures authorized users can access information when needed while unauthorized parties are not granted access.",
tags: ["cia", "availability"]
},
{
type: "match",
q: "Match each CIA element to its protection goal.",
pairs: [
{ item: "Confidentiality", match: "Only authorized parties can view sensitive information" },
{ item: "Integrity", match: "Information remains correct and unaltered" },
{ item: "Availability", match: "Authorized users can access information when needed" }
],
explain: "Confidentiality controls viewing, integrity controls correctness, and availability controls timely authorized access.",
tags: ["cia"]
},
{
type: "mcq",
q: "A system checks whether presented credentials are genuine to verify a user is who they claim to be. Which AAA element is this?",
options: ["Identification", "Authentication", "Authorization", "Accounting", "Auditing"],
answer: 1,
explain: "Authentication verifies that presented credentials are genuine, such as a password or fingerprint scan.",
tags: ["aaa", "authentication"]
},
{
type: "mcq",
q: "After a user logs in with a valid username and password, the system grants access only to the files required for their duties. Which AAA element is applied?",
options: ["Identification", "Authentication", "Authorization", "Accounting", "Certification"],
answer: 2,
explain: "Authorization grants permission for particular actions and resources after the identity is authenticated.",
tags: ["aaa", "authorization"]
},
{
type: "mcq",
q: "A log records who accessed the enterprise network, which resources they used, and when they disconnected. Which AAA element is this?",
options: ["Identification", "Authentication", "Authorization", "Accounting", "Classification"],
answer: 3,
explain: "Accounting records who accessed the network, which resources they accessed, and when they disconnected.",
tags: ["aaa", "accounting"]
},
{
type: "mcq",
q: "A person checks a visitor's badge to determine whether it is genuine before allowing entry. In AAA terms, which element does the badge check represent?",
options: ["Identification", "Authentication", "Authorization", "Accounting", "Registration"],
answer: 1,
explain: "Verifying the badge is genuine parallels authentication: validating presented credentials as genuine before granting anything.",
tags: ["aaa", "authentication"]
},
{
type: "multi",
q: "Which of the following are standard uses of AAA accounting data?",
options: ["Providing an audit trail", "Supporting billing", "Trend analysis", "Identifying resource usage and capacity planning", "Decrypting user passwords"],
answer: [0, 1, 2, 3],
explain: "Accounting data supports audit trails, billing, trend analysis, resource-usage identification, and future capacity planning.",
tags: ["aaa", "accounting"]
},
{
type: "tf",
q: "In a computer system, identification is the step in which a user enters a username to be recognized apart from other users.",
answer: true,
explain: "Identification recognizes and distinguishes a user from other users, for example by entering a username.",
tags: ["aaa", "identification"]
},
{
type: "mcq",
q: "An acceptable use policy states that users should not visit malicious websites. Which broad control category is this?",
options: ["Managerial", "Operational", "Technical", "Physical", "Corrective"],
answer: 0,
explain: "Managerial controls use administrative methods such as acceptable use policies.",
tags: ["controls", "managerial"]
},
{
type: "mcq",
q: "Workshops train users to identify and delete suspicious messages. Which broad control category is this?",
options: ["Managerial", "Technical", "Operational", "Physical", "Detective"],
answer: 2,
explain: "Operational controls are implemented and executed by people, such as training workshops.",
tags: ["controls", "operational"]
},
{
type: "mcq",
q: "Hardware blocks malicious content from entering the network. Which broad control category is this?",
options: ["Managerial", "Operational", "Physical", "Directive", "Technical"],
answer: 4,
explain: "Technical controls are incorporated into hardware, software, or firmware.",
tags: ["controls", "technical"]
},
{
type: "mcq",
q: "A fence prevents unauthorized entry to a building. Which broad control category is this?",
options: ["Managerial", "Operational", "Technical", "Physical", "Preventive"],
answer: 3,
explain: "Physical controls implement security in a defined structure or location, such as a fence.",
tags: ["controls", "physical"]
},
{
type: "match",
q: "Match each broad control category to its method.",
pairs: [
{ item: "Managerial", match: "Controls using administrative methods" },
{ item: "Operational", match: "Controls implemented and executed by people" },
{ item: "Technical", match: "Controls in hardware, software, or firmware" },
{ item: "Physical", match: "Controls in a defined structure or location" }
],
explain: "Managerial is administrative, operational is people-executed, technical is built into systems, and physical secures structures.",
tags: ["controls", "categories"]
},
{
type: "mcq",
q: "Signs state that an area is under video surveillance. Which specific control type is this?",
options: ["Preventive", "Detective", "Deterrent", "Corrective", "Compensating"],
answer: 2,
explain: "Deterrent controls discourage an attack before it occurs, such as surveillance warning signs.",
tags: ["controls", "deterrent"]
},
{
type: "mcq",
q: "Security-awareness training is given to all users to keep threats from reaching vulnerabilities. Which specific control type is this?",
options: ["Deterrent", "Detective", "Corrective", "Compensating", "Preventive"],
answer: 4,
explain: "Preventive controls stop a threat from contacting a vulnerability and act before an attack.",
tags: ["controls", "preventive"]
},
{
type: "mcq",
q: "Employees who pass a training course receive bonus points convertible to cash, a program shown to raise gym return visits by 27%. Which specific control type do incentives exemplify?",
options: ["Deterrent", "Directive", "Detective", "Corrective", "Preventive"],
answer: 1,
explain: "Directive controls ensure a particular outcome is achieved; incentives are the carrot rather than the stick.",
tags: ["controls", "directive"]
},
{
type: "mcq",
q: "Motion-detection sensors identify an intruder that has reached the facility. Which specific control type is this?",
options: ["Deterrent", "Preventive", "Directive", "Detective", "Corrective"],
answer: 3,
explain: "Detective controls identify a threat that has reached the system and act during an attack.",
tags: ["controls", "detective"]
},
{
type: "mcq",
q: "An infected computer is isolated on a different network because the normal control cannot be used. Which specific control type is this?",
options: ["Deterrent", "Preventive", "Corrective", "Directive", "Compensating"],
answer: 4,
explain: "Compensating controls provide an alternative when a normal control cannot be used, acting during an attack.",
tags: ["controls", "compensating"]
},
{
type: "mcq",
q: "A virus is removed from an infected server to lessen the damage of an incident. Which specific control type is this?",
options: ["Deterrent", "Preventive", "Detective", "Compensating", "Corrective"],
answer: 4,
explain: "Corrective controls mitigate or lessen damage caused by the incident and act after an attack.",
tags: ["controls", "corrective"]
},
{
type: "match",
q: "Match each specific control type to when it acts.",
pairs: [
{ item: "Deterrent", match: "Before an attack, to discourage it" },
{ item: "Preventive", match: "Before an attack, to block contact with a vulnerability" },
{ item: "Directive", match: "Before an attack, to ensure an outcome" },
{ item: "Detective", match: "During an attack, to identify the threat" },
{ item: "Corrective", match: "After an attack, to lessen damage" }
],
explain: "Deterrent, preventive, and directive act before; detective and compensating act during; corrective acts after.",
tags: ["controls", "timing"]
},
{
type: "fill",
q: "A control that provides an alternative when the normal control cannot be used is called a ___ control.",
answer: "compensating",
explain: "Compensating controls substitute an alternative safeguard during an attack when normal controls cannot apply.",
tags: ["controls", "compensating"]
},
{
type: "tf",
q: "Detective controls act during an attack, while deterrent, preventive, and directive controls act before an attack.",
answer: true,
explain: "Detective controls identify a threat that has reached the system (during), while deterrent, preventive, and directive controls act before.",
tags: ["controls", "timing"]
},
{
type: "multi",
q: "Which specific control types act before an attack occurs?",
options: ["Deterrent", "Preventive", "Directive", "Detective", "Corrective"],
answer: [0, 1, 2],
explain: "Deterrent, preventive, and directive controls act before an attack; detective acts during and corrective acts after.",
tags: ["controls", "timing"]
},
{
type: "mcq",
q: "Which term primarily refers to protecting electronic devices, networks, and programs that process and store electronic data?",
options: ["Information security", "Cybersecurity", "Physical security", "Personnel security", "Operations security"],
answer: 1,
explain: "Cybersecurity covers practices and technologies protecting devices, networks, and programs with electronic data.",
tags: ["concepts", "cybersecurity"]
},
{
type: "mcq",
q: "Which term protects valuable processed information whether it is electronic or non-electronic, such as files and paper documents?",
options: ["Cybersecurity", "Information security", "Network security", "Cloud security", "Endpoint security"],
answer: 1,
explain: "Information security protects information valuable to an enterprise in electronic and other formats.",
tags: ["concepts", "information-security"]
},
{
type: "multi",
q: "In the three-layer information-security protection model, which three layers combine to protect information?",
options: ["Products", "People", "Policies and procedures", "Firewalls", "Antivirus signatures"],
answer: [0, 1, 2],
explain: "Protection combines products (tools), people (operators and users), and policies and procedures (guidance).",
tags: ["concepts", "layers"]
},
{
type: "mcq",
q: "Information security protects enterprise information when it is manipulated by a processor, stored on a device, or transmitted over what?",
options: ["A local area network or the Internet", "A USB cable only", "A paper shredder", "A telephone pole", "A satellite dish only"],
answer: 0,
explain: "Information security protects information when processed, stored, or transmitted over a network such as a LAN or the Internet.",
tags: ["concepts", "information-security"]
},
{
type: "tf",
q: "Complete prevention of all attacks is possible, so information security is a one-time project rather than an ongoing cycle.",
answer: false,
explain: "Complete prevention is not possible; attackers exploit weaknesses and defenders respond with improved defenses in an ongoing cycle.",
tags: ["concepts", "information-security"]
},
{
type: "fill",
q: "The CIA triad is sometimes reordered as AIC while keeping the same three ___.",
answer: "principles",
accepts: ["elements"],
explain: "CIA was reordered to AIC with the same principles: confidentiality, integrity, and availability.",
tags: ["cia", "aic"]
},
{
type: "mcq",
q: "Early cyberattacks often sought fame and recognition, but financial gain is now considered the primary focus of what?",
options: ["Cybercrime", "Academic research", "Software testing", "Hardware recycling", "Technical support"],
answer: 0,
explain: "Financial gain became a major motivation and is described as the primary focus of cybercrime.",
tags: ["threat-actors", "motivation"]
},
{
type: "mcq",
q: "Attackers who lack the technical knowledge to conduct attacks independently and rely on easy-to-use free or low-cost tools are called what?",
options: ["Nation-state actors", "Brokers", "Cyberterrorists", "Unskilled attackers", "Insiders"],
answer: 3,
explain: "Unskilled attackers, early examples called script kiddies, use downloadable automated attack software.",
tags: ["threat-actors", "unskilled"]
},
{
type: "mcq",
q: "In early 2023, forum participants with little coding experience used ChatGPT to craft attack emails with a harmful Excel attachment containing what?",
options: ["Visual Basic for Applications (VBA) code", "A BIOS firmware image", "An encrypted disk partition", "A digitally signed driver", "A printer spool file"],
answer: 0,
explain: "Researchers created an email with an Excel attachment containing harmful VBA code, showing tools doing much of the coding work.",
tags: ["threat-actors", "unskilled"]
},
{
type: "mcq",
q: "An employee bypasses the approval process and buys software with a personal credit card to solve a work problem, introducing malware. What is this practice?",
options: ["Social engineering", "Penetration testing", "Asset inventory", "Shadow IT", "Change management"],
answer: 3,
explain: "Shadow IT bypasses the organization's approval process for technology purchases and can introduce malware or vulnerable hardware.",
tags: ["threat-actors", "shadow-it"]
},
{
type: "mcq",
q: "What is considered the motivation of an employee who practices shadow IT?",
options: ["Deception", "Ignorance", "Malicious intent", "Revenge", "Ethical"],
answer: 4,
explain: "The employee may believe they are solving a problem, so the motivation can be ethical even though security is weakened.",
tags: ["threat-actors", "shadow-it"]
},
{
type: "mcq",
q: "About one-third of successful corporate-data thefts involve data stored on unapproved hardware or accessed through unapproved software obtained through what?",
options: ["Shadow IT", "Penetration tests", "Software audits", "Vendor contracts", "Insurance claims"],
answer: 0,
explain: "About one-third of successful corporate-data thefts involve unapproved hardware or software from shadow IT.",
tags: ["threat-actors", "shadow-it"]
},
{
type: "mcq",
q: "Which threat actor is a close-knit, highly centralized enterprise whose main cyberattack motivation is financial gain?",
options: ["Hacktivists", "Cyberterrorists", "Brokers", "Organized crime", "Competitors"],
answer: 3,
explain: "Organized crime expanded into cyberattacks, which it considers less risky and more rewarding, mainly for financial gain.",
tags: ["threat-actors", "organized-crime"]
},
{
type: "mcq",
q: "A healthcare worker passed over for promotion collects celebrities' health records and sells them to the media. Which threat actor is this?",
options: ["Hacktivist", "Nation-state actor", "Insider threat", "Broker", "Cyberterrorist"],
answer: 2,
explain: "An insider threat comes from an employee, contractor, or partner attacking from a trusted position, such as retaliation for being passed over.",
tags: ["threat-actors", "insider"]
},
{
type: "tf",
q: "Many intellectual-property thefts are believed to occur within 30 days of an employee resigning.",
answer: true,
explain: "Many IP thefts occur within 30 days of resignation; some insiders believe the property belongs to them.",
tags: ["threat-actors", "insider"]
},
{
type: "mcq",
q: "Attackers who combine hacking with activism and are strongly motivated by philosophical or political beliefs are called what?",
options: ["Script kiddies", "Brokers", "Hacktivists", "Competitors", "Insiders"],
answer: 2,
explain: "Hacktivists act on ideology, aiming to make statements, retaliate, or create disruption and chaos.",
tags: ["threat-actors", "hacktivists"]
},
{
type: "mcq",
q: "A group posted breached health-organization credentials on social media to harass agencies during the COVID-19 pandemic. Which actor fits?",
options: ["Organized crime", "Hacktivists", "Brokers", "Shadow IT", "Competitors"],
answer: 1,
explain: "Hacktivists ran disinformation campaigns and posted breached NIH, CDC, and WHO credentials to harass and distract.",
tags: ["threat-actors", "hacktivists"]
},
{
type: "mcq",
q: "Which tool is most commonly associated with nation-state actors?",
options: ["Closed-Source Resistant Malware", "Unlimited Harvest Attack", "Network Spider Threat", "Advanced Persistent Threat (APT)", "Manual password guessing"],
answer: 3,
explain: "APTs use advanced tools to silently extract data over extended periods and are commonly associated with nation-state actors.",
tags: ["threat-actors", "apt"]
},
{
type: "mcq",
q: "Unlike a financially motivated attacker who moves to a softer target, a nation-state actor will keep attacking a strategic target because it is what?",
options: ["Highly skilled and well funded", "Unaware of defenses", "Acting alone", "Uninterested in success", "Limited to one tool"],
answer: 0,
explain: "Nation-state actors may keep attacking a strategically important target until successful because they are skilled and well funded.",
tags: ["threat-actors", "nation-state"]
},
{
type: "match",
q: "Match each threat actor to its key motivation.",
pairs: [
{ item: "Unskilled attackers", match: "Data exfiltration and service disruption with ready-made tools" },
{ item: "Organized crime", match: "Financial gain through lower-risk cyberattacks" },
{ item: "Hacktivists", match: "Ideology and philosophical or political beliefs" },
{ item: "Nation-state actors", match: "Espionage and strategic conflict through persistent campaigns" }
],
explain: "Unskilled actors seek loot and disruption, organized crime seeks money, hacktivists serve ideology, and nation-states pursue espionage.",
tags: ["threat-actors", "motivations"]
},
{
type: "mcq",
q: "A rival firm steals product research and a customer list to gain advantage. Which threat actor is this?",
options: ["Broker", "Cyberterrorist", "Hacktivist", "Competitor", "Unskilled attacker"],
answer: 3,
explain: "Competitors attack an opponent's systems to steal classified or proprietary information for competitive advantage.",
tags: ["threat-actors", "competitors"]
},
{
type: "mcq",
q: "Someone sells knowledge of an unknown software weakness to a government instead of reporting it to the vendor. Which threat actor is this?",
options: ["Competitor", "Broker", "Cyberterrorist", "Insider", "Hacktivist"],
answer: 1,
explain: "Brokers sell knowledge of a weakness to attackers or governments instead of reporting it to the vendor.",
tags: ["threat-actors", "brokers"]
},
{
type: "mcq",
q: "Attackers strike systems controlling an electrical power grid to cause disruption and panic. Which threat actor is this?",
options: ["Broker", "Competitor", "Shadow IT", "Unskilled attacker", "Cyberterrorists"],
answer: 4,
explain: "Cyberterrorists attack a nation's network and computer infrastructure to cause disruption and panic.",
tags: ["threat-actors", "cyberterrorists"]
},
{
type: "multi",
q: "Which attributes distinguish threat actors from one another?",
options: ["Level of sophistication and capability", "Resources and funding", "Internal or external position", "Favorite color", "Preferred lunch menu"],
answer: [0, 1, 2],
explain: "Threat actors differ by sophistication/capability, resources/funding, and whether they are internal or external.",
tags: ["threat-actors", "attributes"]
},
{
type: "tf",
q: "An Advanced Persistent Threat silently extracts data from an infected system over an extended period.",
answer: true,
explain: "APTs use advanced attack tools, then silently extract data over an extended period.",
tags: ["threat-actors", "apt"]
},
{
type: "fill",
q: "Early cyberattacks often sought ___ and recognition for technical skill before financial gain became dominant.",
answer: "fame",
explain: "Early cyberattacks often sought fame and recognition for technical skill.",
tags: ["threat-actors", "motivation"]
},
{
type: "mcq",
q: "A specialist probes systems for weaknesses and reports findings to the organization. Which precise term applies?",
options: ["Black-hat hacker", "White-hat hacker", "Cyberterrorist", "Broker", "Script kiddie"],
answer: 1,
explain: "A white-hat hacker, also called an ethical attacker, probes systems and reports findings to the organization.",
tags: ["threat-actors", "white-hat"]
},
{
type: "mcq",
q: "What is another name for attack surface?",
options: ["Vulnerability exposure", "Threat vector", "Legacy platform", "Attack floor", "Security baseline"],
answer: 1,
explain: "Attack surface, also called threat vector, is a digital platform targeted for exploitation.",
tags: ["attack-surfaces", "threat-vector"]
},
{
type: "match",
q: "Match each mainstream software attack surface to its meaning.",
pairs: [
{ item: "Vulnerable software", match: "Software containing security weaknesses, client-based or agentless" },
{ item: "File-based", match: "Attacks infecting individual files on a computer" },
{ item: "Image-based", match: "A vulnerability permitting an attack on a copy of a computer's contents" },
{ item: "Unsupported systems and applications", match: "Systems missing updates because support ended" }
],
explain: "Software surfaces span weak programs, infected files, compromised images, and unsupported systems missing security updates.",
tags: ["attack-surfaces", "software"]
},
{
type: "match",
q: "Match each hardware or network attack surface to its meaning.",
pairs: [
{ item: "Removable devices", match: "A USB drive infected elsewhere that infects a clean computer" },
{ item: "Unsecure networks", match: "A breached network exposing hundreds of connected devices" },
{ item: "Open service ports", match: "Unnecessary enabled ports giving attackers access" },
{ item: "Default credentials", match: "Well-known vendor passwords left unchanged" }
],
explain: "Removable media, unsecured networks, open ports, and default credentials each open mainstream paths into systems.",
tags: ["attack-surfaces", "hardware-network"]
},
{
type: "mcq",
q: "Almost 94% of malware is delivered through which specialized threat vector?",
options: ["Email", "Voice calls", "Removable devices", "Open ports", "Supply chain"],
answer: 0,
explain: "Almost 94% of malware is delivered through email, urging users to open attachments or click impostor links.",
tags: ["attack-surfaces", "email"]
},
{
type: "mcq",
q: "Short Message Service (SMS) supports messages of up to how many characters?",
options: ["140 characters", "160 characters", "256 characters", "512 characters", "1000 characters"],
answer: 1,
explain: "SMS supports messages of up to 160 characters; MMS adds attachments such as pictures, videos, or links.",
tags: ["attack-surfaces", "sms"]
},
{
type: "mcq",
q: "Which communications vector may include pictures, videos, emojis, or website links as attachments?",
options: ["SMS", "MMS", "NTP", "FTP", "SNMP"],
answer: 1,
explain: "Multimedia Messaging Service (MMS) can include pictures, videos, emojis, or website links that may install malware.",
tags: ["attack-surfaces", "mms"]
},
{
type: "mcq",
q: "Attackers impersonating a credit-card company call users, claim an account breach, and demand the password. Which vector and likely target group is this?",
options: ["Voice calls, often targeting older users who trust a caller's voice", "MMS, often targeting teenagers", "SMS, often targeting executives", "Instant messages, often targeting gamers", "Email, often targeting vendors"],
answer: 0,
explain: "Voice-call attackers may target older users accustomed to telephone communication who may trust a caller's voice.",
tags: ["attack-surfaces", "voice-calls"]
},
{
type: "multi",
q: "In a typical product supply chain, which participants move a product from creation to the end user?",
options: ["Suppliers providing raw materials", "Manufacturers converting materials", "Vendors purchasing products for resale", "Retailers selling to consumers", "Threat actors writing malware"],
answer: [0, 1, 2, 3],
explain: "The chain runs suppliers, manufacturers, vendors, warehouses, distribution centers, retailers, and end users.",
tags: ["attack-surfaces", "supply-chain"]
},
{
type: "mcq",
q: "In a typical product supply chain running from raw materials to end users, which participant comes first?",
options: ["Vendors", "Retailers", "Suppliers", "Distributors", "Consumers"],
answer: 2,
explain: "Suppliers, providing raw materials, are the first step; vendors purchase products later for resale.",
tags: ["attack-surfaces", "supply-chain"]
},
{
type: "mcq",
q: "A network-management tool used by more than 13,000 clients was modified with malicious code and distributed as a legitimate update. Which infection type is this?",
options: ["Hardware supply-chain infection", "Software supply-chain infection", "Voice-call phishing", "SMS phishing", "File-based firewall rule"],
answer: 1,
explain: "Attackers compromised a software-development and distribution pipeline, spreading malware disguised as a legitimate update.",
tags: ["attack-surfaces", "supply-chain"]
},
{
type: "mcq",
q: "Managed service providers (MSPs) manage networks, computers, cloud resources, or security for other organizations, often which size of business?",
options: ["Small and medium-sized enterprises (SMEs)", "Only national governments", "Only stock exchanges", "Only universities", "Only hospitals"],
answer: 0,
explain: "MSPs often serve SMEs, so one infected MSP can distribute malware to many clients.",
tags: ["attack-surfaces", "msp"]
},
{
type: "mcq",
q: "Why is open-source software an attractive supply-chain target?",
options: ["Its price is too high to audit", "It never receives updates", "Attackers can insert code that volunteers may not thoroughly vet", "It cannot run on servers", "It requires no download"],
answer: 2,
explain: "Open-source code is maintained by volunteers whose contributions may not be thoroughly vetted, letting attackers slip in code.",
tags: ["attack-surfaces", "open-source"]
},
{
type: "mcq",
q: "The late-2021 Log4j vulnerability drew over 100 attacks per minute and 1.2 million attacks within 72 hours. What does it illustrate?",
options: ["The low value of logging tools", "The potential scale of a supply-chain weakness", "That patches are never needed", "That open source is always safe", "That email is the only vector"],
answer: 1,
explain: "Log4j, used for security and performance logging across services and sites, illustrates the scale a supply-chain weakness can reach.",
tags: ["attack-surfaces", "log4j"]
},
{
type: "fill",
q: "The Log4j vulnerability that illustrated supply-chain scale was disclosed in late ___.",
answer: "2021",
explain: "The Log4j vulnerability discovered in late 2021 is Log4j, used to log security and performance information.",
tags: ["attack-surfaces", "log4j"]
},
{
type: "mcq",
q: "Windows 11 is estimated at over 50 million lines of code and Debian Linux at 68 million, versus 4,000 in MS-DOS v1.0. What security point follows?",
options: ["More code and features create more opportunities for weaknesses", "Line counts prove an OS is secure", "Older systems always have more flaws", "Open source has no vulnerabilities", "Code size affects only speed"],
answer: 0,
explain: "More code and features create more opportunities for unintentional weaknesses in OS software.",
tags: ["vulnerabilities", "software"]
},
{
type: "mcq",
q: "Apple's macOS Ventura 13.1 followed 13.0 by about six weeks and fixed at least how many vulnerabilities?",
options: ["5 vulnerabilities", "12 vulnerabilities", "39 vulnerabilities", "200 vulnerabilities", "501 vulnerabilities"],
answer: 2,
explain: "Version 13.0.1 fixed two major vulnerabilities two weeks after release; 13.1 fixed at least 39 six weeks later.",
tags: ["vulnerabilities", "software"]
},
{
type: "mcq",
q: "How many Windows 11 vulnerabilities were addressed in 2022?",
options: ["88", "244", "501", "39", "68"],
answer: 2,
explain: "Windows 11 had 88 vulnerabilities fixed by the end of 2021 and 501 addressed in 2022.",
tags: ["vulnerabilities", "software"]
},
{
type: "mcq",
q: "A user is deceived into downloading code from an attacker-controlled source disguised as a valid application update. What is this?",
options: ["A malicious update", "A security baseline", "A framework profile", "An audit trail", "A honeypot"],
answer: 0,
explain: "A malicious update uses deception to persuade a user to install attacker-controlled code as a seemingly valid update.",
tags: ["vulnerabilities", "malicious-update"]
},
{
type: "match",
q: "Match each hardware vulnerability concept to its meaning.",
pairs: [
{ item: "Firmware", match: "Software embedded in hardware giving low-level control, hard to patch" },
{ item: "Legacy platform", match: "Older hardware not updated despite a newer version existing" },
{ item: "End-of-life (EOL) hardware", match: "Hardware no longer manufactured or supported, though still functional" }
],
explain: "Firmware resists patching, legacy platforms linger unreplaced, and EOL gear loses vendor support without stopping.",
tags: ["vulnerabilities", "hardware"]
},
{
type: "mcq",
q: "Which statement about end-of-life (EOL) hardware is accurate?",
options: ["It immediately stops functioning", "It is always physically destroyed", "It is no longer manufactured or supported but may keep working", "It can never be attacked", "It receives free lifetime upgrades"],
answer: 2,
explain: "EOL means the end of manufacturing and support lifespan; the device may continue functioning without updates.",
tags: ["vulnerabilities", "eol"]
},
{
type: "multi",
q: "Which of the following are recognized risks of keeping end-of-life hardware in service?",
options: ["Lack of security updates", "High maintenance cost", "Loss of comprehensive security", "Legal implications", "Faster processing speed"],
answer: [0, 1, 2, 3],
explain: "EOL risks include unpatched vulnerabilities, costly maintenance, unreliable aging hardware, and regulatory noncompliance.",
tags: ["vulnerabilities", "eol"]
},
{
type: "match",
q: "Match each misconfiguration to its example.",
pairs: [
{ item: "Default settings", match: "A router keeps its widely known default password" },
{ item: "Open ports and services", match: "A firewall leaves FTP ports 20 and 21 open" },
{ item: "Unsecured root accounts", match: "A cloud repository lets any user access all data" },
{ item: "Open permissions", match: "A user holds Read, Write, and Execute instead of Read only" }
],
explain: "Vendor defaults, open services, over-privileged roots, and loose file permissions each create exploitable misconfigurations.",
tags: ["vulnerabilities", "misconfigurations"]
},
{
type: "match",
q: "Match each remaining misconfiguration to its example.",
pairs: [
{ item: "Unsecure protocols", match: "Devices run Telnet or SNMPv1 services" },
{ item: "Weak encryption", match: "A scheme with a known weakness or short key" },
{ item: "Errors", match: "Deprecated settings used instead of current configurations" }
],
explain: "Unprotected protocols, weak encryption, and human setting errors round out the misconfiguration categories.",
tags: ["vulnerabilities", "misconfigurations"]
},
{
type: "mcq",
q: "A vulnerability is exploited before the developer knows about it and before any fix exists. What is this?",
options: ["A legacy platform", "A zero-day vulnerability", "A benchmark guide", "A framework profile", "An audit log"],
answer: 1,
explain: "A zero-day has zero days of warning: exploitation precedes developer awareness and any corrective update.",
tags: ["vulnerabilities", "zero-day"]
},
{
type: "fill",
q: "Google's Project Zero recorded ___ zero-day vulnerabilities in 2014, its first year of keeping records.",
answer: "14",
explain: "Project Zero recorded 14 zero-days in 2014 and 68 used by attackers in 2021, with 244 previously unknown flaws exploited overall.",
tags: ["vulnerabilities", "zero-day"]
},
{
type: "tf",
q: "A zero-day vulnerability is serious mainly because a security fix is already available but uninstalled.",
answer: false,
explain: "Zero-days are serious because systems stay open to attack with no corrective update available at all.",
tags: ["vulnerabilities", "zero-day"]
},
{
type: "match",
q: "Match each data impact to its example.",
pairs: [
{ item: "Data loss", match: "Maliciously erasing patient data used for cancer research" },
{ item: "Data exfiltration", match: "Copying a customer list to sell to a competitor" },
{ item: "Data breach", match: "Stealing credit-card numbers for sale to other threat actors" },
{ item: "Identity theft", match: "Using a stolen Social Security number to obtain a bank loan" }
],
explain: "Loss destroys, exfiltration copies out, breach discloses without authorization, and identity theft impersonates the victim.",
tags: ["impacts", "data"]
},
{
type: "mcq",
q: "Using a stolen Social Security number to obtain a bank loan in the victim's name is an example of what?",
options: ["Data loss", "Data exfiltration", "Data breach", "Availability loss", "Identity theft"],
answer: 4,
explain: "Identity theft uses personally identifiable information to impersonate someone.",
tags: ["impacts", "identity-theft"]
},
{
type: "multi",
q: "Which of the following are broader organizational effects of a successful cyberattack?",
options: ["Availability loss making systems inaccessible", "Lowered productivity", "Financial loss", "Reputational damage", "Stronger encryption by default"],
answer: [0, 1, 2, 3],
explain: "Inaccessibility lowers productivity and income-generating work, producing financial loss, while breaches damage reputation.",
tags: ["impacts", "effects"]
},
{
type: "tf",
q: "Prosecutors in Albania sought house arrest for five IT officials accused of failing to check systems and keep antivirus updated after an alleged nation-state attack.",
answer: true,
explain: "Officials faced abuse-of-post accusations carrying up to seven years after the alleged Iranian nation-state attack.",
tags: ["impacts", "legal"]
},
{
type: "mcq",
q: "The National Institute of Standards and Technology (NIST) operates under which U.S. department?",
options: ["Department of Defense", "Department of Commerce", "Department of Energy", "Department of State", "Department of Education"],
answer: 1,
explain: "NIST operates under the U.S. Department of Commerce and provides frameworks to identify, detect, respond, and recover.",
tags: ["resources", "nist"]
},
{
type: "mcq",
q: "How many core functions does the NIST Cybersecurity Framework define?",
options: ["Three", "Four", "Six", "Seven", "Five"],
answer: 4,
explain: "The five functions are Identify, Protect, Detect, Respond, and Recover.",
tags: ["resources", "nist-csf"]
},
{
type: "mcq",
q: "Which of the following is NOT one of the five NIST Cybersecurity Framework functions?",
options: ["Identify", "Protect", "Detect", "Comply", "Recover"],
answer: 3,
explain: "The five functions are Identify, Protect, Detect, Respond, and Recover; Comply is not among them.",
tags: ["resources", "nist-csf"]
},
{
type: "match",
q: "Match each NIST framework core element to its meaning.",
pairs: [
{ item: "Functions", match: "Most basic security tasks such as Identify and Protect" },
{ item: "Categories", match: "Tasks carried out for each function" },
{ item: "Subcategories", match: "Tasks or challenges within a category" },
{ item: "Information sources", match: "Documents explaining tasks and how to perform them" }
],
explain: "Functions break into categories, categories into subcategories, and information sources document how to do each task.",
tags: ["resources", "nist"]
},
{
type: "mcq",
q: "Ensuring Windows computers have automatic updates enabled is an example of which NIST core element?",
options: ["Function", "Category", "Subcategory", "Implementation tier", "Profile"],
answer: 2,
explain: "Enabling automatic updates on Windows computers is given as a subcategory example within a category.",
tags: ["resources", "nist"]
},
{
type: "mcq",
q: "How many implementation tiers help an organization gauge its level of implementation or compliance?",
options: ["Two", "Three", "Five", "Six", "Four"],
answer: 4,
explain: "Four implementation tiers mark compliance levels; mitigating vulnerabilities moves an organization to higher tiers.",
tags: ["resources", "nist-tiers"]
},
{
type: "mcq",
q: "NIST profiles describe the current state of cybersecurity measures and the roadmap toward compliance for which audience?",
options: ["Executive-level view", "Only help-desk staff", "Only external auditors", "Only software vendors", "Only law enforcement"],
answer: 0,
explain: "Profiles provide an executive-level view of work done and show how functions and categories improve security.",
tags: ["resources", "nist-profiles"]
},
{
type: "mcq",
q: "Which NIST framework provides a roadmap for integrating cybersecurity, privacy, and supply-chain risk management?",
options: ["Risk Management Framework (RMF)", "Cybersecurity Framework (CSF)", "Privacy Shield Accord", "Cloud Audit Charter", "Vendor Review Guide"],
answer: 0,
explain: "The RMF guides assessing and managing risk across cybersecurity, privacy, and supply-chain processes; the CSF benchmarks practices against threats.",
tags: ["resources", "nist-rmf"]
},
{
type: "mcq",
q: "About 84% of U.S. organizations adopted frameworks, with what share using multiple frameworks?",
options: ["12%", "27%", "44%", "69%", "94%"],
answer: 2,
explain: "Estimates placed adoption at about 84%, with 44% using multiple frameworks.",
tags: ["resources", "frameworks"]
},
{
type: "mcq",
q: "California passed its Database Security Breach Notification Act in 2008, and by which year had all other states passed similar laws?",
options: ["2010", "2014", "2018", "2021", "2025"],
answer: 2,
explain: "California acted in 2008 and every other state followed by 2018, though no two state laws were identical.",
tags: ["resources", "legislation"]
},
{
type: "mcq",
q: "In PCI DSS 3.2.1, Requirement 11 states that organizations must do what?",
options: ["Eliminate all passwords", "Regularly test security systems and processes", "Outsource all encryption", "Publish customer card data", "Disable all logging"],
answer: 1,
explain: "PCI DSS establishes minimum card-data handling security; Requirement 11 mandates regularly testing security systems and processes.",
tags: ["resources", "pci-dss"]
},
{
type: "mcq",
q: "A database describing threat-actor behavior and how attacks are organized and managed is known as what?",
options: ["A TTP database", "A phone directory", "A password vault", "A backup schedule", "A billing ledger"],
answer: 0,
explain: "Adversary tactics, techniques, and procedures (TTP) databases describe threat-actor behavior and attack management.",
tags: ["resources", "ttp"]
},
{
type: "fill",
q: "Technical white papers authored by technology bodies are called Requests for ___.",
answer: "comments",
accepts: ["Comments", "Requests for Comments", "RFC"],
explain: "Requests for comments (RFCs) are technical white papers by specialists, engineers, and scientists.",
tags: ["resources", "rfc"]
},
{
type: "tf",
q: "Compliance with an information-security standard is strictly mandatory in all cases.",
answer: false,
explain: "Standards are consensus-approved but compliance is not strictly mandatory, though noncompliance may carry restrictions.",
tags: ["resources", "standards"]
},
{
type: "match",
q: "Match each information-security resource to its description.",
pairs: [
{ item: "Framework", match: "Documented processes defining policies for managing controls" },
{ item: "Legislation", match: "Laws enacted by governments as security resources" },
{ item: "Standard", match: "Consensus-approved rules, not strictly mandatory" },
{ item: "Benchmark guide", match: "Vendor-specific instructions to harden a device" }
],
explain: "Frameworks define processes, legislation enacts laws, standards guide by consensus, and benchmarks harden specific products.",
tags: ["resources", "summary"]
},
{
type: "mcq",
q: "Reported malware totals rose from 182 million instances in 2013 to over what total in the period described?",
options: ["300 million", "750 million", "1.34 billion", "5 billion", "10.5 trillion"],
answer: 2,
explain: "Reported malware totals rose from 182 million in 2013 to over 1.34 billion in the period described.",
tags: ["landscape", "malware"]
},
{
type: "mcq",
q: "AV-TEST was receiving more than how many new malicious programs and PUAs per day?",
options: ["45,000", "100,000", "250,000", "450,000", "1.2 million"],
answer: 3,
explain: "AV-TEST received more than 450,000 new malicious programs and potentially unwanted applications daily.",
tags: ["landscape", "malware"]
},
{
type: "mcq",
q: "One estimate projected cybercrime could reach what annual total by 2025?",
options: ["$427 billion", "$48 million", "$1 trillion", "$10.5 trillion", "$700 billion"],
answer: 3,
explain: "Cybercrime, called the greatest transfer of economic wealth in history, was projected to reach $10.5 trillion annually by 2025.",
tags: ["landscape", "cybercrime"]
},
{
type: "mcq",
q: "The global information-security workforce reached 4.7 million with a shortage of 3.4 million; how many U.S. security jobs sat unfilled?",
options: ["More than 700,000", "About 156,000", "About 60,000", "About 13,000", "About 10,000"],
answer: 0,
explain: "Nearly half a million workers joined yearly, yet 3.4 million posts were short globally and over 700,000 U.S. jobs went unfilled.",
tags: ["landscape", "workforce"]
},
{
type: "mcq",
q: "An 18-year-old breached a telecom system, exposed 156,000 customers' data at a $48 million cost, and faced device registration plus unannounced inspections for how long after release?",
options: ["Six months", "One year", "Three years", "Seven years", "Ten years"],
answer: 2,
explain: "After two years served, the attacker faced three years of restrictions including device registration and inspections.",
tags: ["landscape", "trending-cyber"]
},
{
type: "fill",
q: "Restrictions on convicted cyberattackers, such as device registration and limits on internet use, can last up to ___ years after release.",
answer: "10",
accepts: ["ten"],
explain: "Technology-use restrictions for convicted attackers can last up to 10 years after release.",
tags: ["landscape", "trending-cyber"]
}
]
});
