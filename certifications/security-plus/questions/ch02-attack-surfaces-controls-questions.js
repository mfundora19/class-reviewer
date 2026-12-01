window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 2: Pervasive Attack Surfaces and Controls",
items: [
{
type: "mcq",
q: "An attacker deceives an employee into revealing credentials so security is weakened. Which attack category is this?",
options: ["Social engineering", "Pharming", "Bitsquatting", "Tokenization", "Segmentation"],
answer: 0,
explain: "Social engineering elicits information or persuades a user to act in ways that weaken security, usually through deception and manipulation.",
tags: ["social-engineering", "definition"]
},
{
type: "mcq",
q: "When attackers exploit people rather than technology flaws, what do the targeted humans become?",
options: ["The human vector and attack surface", "A protected distribution system", "A token vault", "A Faraday cage", "A security buffer"],
answer: 0,
explain: "Because social engineering exploits people, the human being becomes the attack surface, called the human vector.",
tags: ["social-engineering", "human-vector"]
},
{
type: "fill",
q: "One estimate places social engineering in ___ percent of cybercriminal attacks.",
answer: "98",
accepts: ["98%"],
explain: "Social engineering appears in an estimated 98 percent of cybercriminal attacks, often opening later attack stages.",
tags: ["social-engineering", "statistics"]
},
{
type: "match",
q: "Match each human-manipulation principle to its tactic.",
pairs: [
{ item: "Authority", match: "Impersonating a figure of power, such as claiming to be the CEO" },
{ item: "Intimidation", match: "Threatening harm, such as contacting the target's supervisor" },
{ item: "Consensus", match: "Claiming others already complied, such as a colleague resetting a password" },
{ item: "Scarcity", match: "Suggesting limited supply or time, such as refusing to wait" },
{ item: "Urgency", match: "Demanding immediate action before a board meeting" },
{ item: "Familiarity", match: "Pretending prior regard, such as citing a good evaluation" },
{ item: "Trust", match: "Assuming confidence, such as saying you know who I am" }
],
explain: "The seven principles are authority, intimidation, consensus, scarcity, urgency, familiarity, and trust.",
tags: ["social-engineering", "manipulation"]
},
{
type: "mcq",
q: "A caller says, \"I'm the CEO calling,\" to pressure an employee. Which manipulation principle is this?",
options: ["Scarcity", "Consensus", "Authority", "Familiarity", "Urgency"],
answer: 2,
explain: "Authority uses someone impersonating an authority figure or falsely claiming authority.",
tags: ["social-engineering", "authority"]
},
{
type: "mcq",
q: "A caller says, \"If you don't reset my password, I will call your supervisor.\" Which manipulation principle is this?",
options: ["Intimidation", "Consensus", "Familiarity", "Trust", "Authority"],
answer: 0,
explain: "Intimidation frightens or coerces the target with a threat of negative consequences.",
tags: ["social-engineering", "intimidation"]
},
{
type: "mcq",
q: "A caller says, \"My meeting with the board starts in 5 minutes, reset my password now.\" Which manipulation principle dominates?",
options: ["Consensus", "Scarcity", "Familiarity", "Urgency", "Trust"],
answer: 3,
explain: "Urgency claims action must happen immediately, here combined with a board-meeting deadline.",
tags: ["social-engineering", "urgency"]
},
{
type: "mcq",
q: "Calling a movie \"the best film you will see this year\" before the audience watches it illustrates which influence technique?",
options: ["Prepending", "Pharming", "Tokenization", "Masking", "Pretexting"],
answer: 0,
explain: "Prepending influences a person before the event occurs; attackers combine it with urgency to rush password resets.",
tags: ["social-engineering", "prepending"]
},
{
type: "multi",
q: "Which personal techniques do attackers use to gain a target's trust in direct interaction?",
options: ["Provide a reason for the request", "Project calm confidence", "Use evasion and diversion", "Make the target laugh", "Demand immediate compliance"],
answer: [0, 1, 2, 3],
explain: "Attackers add rationales with because, act calmly authorized, deflect with vague answers or anger, and use humor such as badge jokes.",
tags: ["social-engineering", "trust"]
},
{
type: "mcq",
q: "An attacker adds, \"because the director's office manager is out sick today,\" to a request. Which trust technique is this?",
options: ["Intimidation", "Projecting confidence", "Providing a reason", "Evasion and diversion", "Making them laugh"],
answer: 2,
explain: "Providing a reason adds a rationale to a request, often using the word because.",
tags: ["social-engineering", "trust"]
},
{
type: "mcq",
q: "Why is phishing named as it is?",
options: ["It jams wireless signals", "It encrypts the victim's files for ransom", "Attackers send bait expecting most to ignore it but some to respond", "It floods networks with traffic", "It clones entire websites pixel by pixel"],
answer: 2,
explain: "Like fishing, attackers send bait expecting most people to ignore it while a few respond with credentials or account data.",
tags: ["phishing", "definition"]
},
{
type: "mcq",
q: "A deceptive email asks the recipient to visit an impostor site and update bank account numbers. What does the attacker capture?",
options: ["Only the browser version", "Only the email open time", "The information the user enters on the fake site", "The user's printer model", "Nothing until malware is installed"],
answer: 2,
explain: "Phishing captures passwords, card numbers, Social Security numbers, or bank details the user submits.",
tags: ["phishing", "definition"]
},
{
type: "mcq",
q: "Why do some email clients block automatic image display?",
options: ["Images bypass spam filters entirely", "Images consume too much disk space", "Opening an image can confirm the address is active via a coded request", "Images cannot be scanned for viruses", "HTML email is illegal"],
answer: 2,
explain: "A unique code links an image request to the recipient, telling the phisher the address is valid.",
tags: ["phishing", "tracking"]
},
{
type: "match",
q: "Match each phishing variant to its method.",
pairs: [
{ item: "Spear phishing", match: "Customized messages targeting specific users with personal details" },
{ item: "Whaling", match: "Spear phishing aimed at wealthy individuals or senior executives" },
{ item: "Vishing", match: "Phone calls or recordings impersonating banks to harvest account data" },
{ item: "Smishing", match: "Fraudulent SMS texts urging calls that capture card data" },
{ item: "Business email compromise", match: "Seemingly legitimate payment requests exploiting organizational complexity" }
],
explain: "Spear targets individuals, whaling targets big fish, vishing uses voice, smishing uses SMS, and BEC abuses payment workflows.",
tags: ["phishing", "variants"]
},
{
type: "mcq",
q: "An email addresses a finance manager by name and references their real projects to look legitimate. Which variant is this?",
options: ["Spamming", "Whaling", "Spear phishing", "Smishing", "Pharming"],
answer: 2,
explain: "Spear phishing targets specific users with customized messages including names and personal detail.",
tags: ["phishing", "spear"]
},
{
type: "mcq",
q: "An attacker spends weeks crafting a message for a company's senior executives because the payoff could be large. Which variant is this?",
options: ["Smishing", "Pharming", "Whaling", "Spamming", "Watering hole attack"],
answer: 2,
explain: "Whaling is spear phishing aimed at big fish such as wealthy individuals or senior executives.",
tags: ["phishing", "whaling"]
},
{
type: "mcq",
q: "A recorded message claims to be from a bank, warns of a large charge, and asks the recipient to call a number where an automated system requests card data. Which variant is this?",
options: ["Dumpster diving", "Smishing", "Vishing", "Whaling", "Pharming"],
answer: 2,
explain: "Vishing (voice phishing) uses calls or recordings; the supplied number leads to harvesting of card, bank, or Social Security data.",
tags: ["phishing", "vishing"]
},
{
type: "mcq",
q: "A text message falsely claims a bank withdrawal occurred and urges an immediate call, where a recording asks for card information. Which variant is this?",
options: ["Vishing", "Pharming", "Smishing", "Whaling", "Pretexting"],
answer: 2,
explain: "Smishing uses fraudulent SMS texts, often pairing a scare with a callback number that captures data.",
tags: ["phishing", "smishing"]
},
{
type: "mcq",
q: "An attacker exploits electronic fund transfers by sending Finance a seemingly legitimate urgent payment request. Which attack is this?",
options: ["Shoulder surfing", "Google dorking", "Pharming", "Business email compromise", "Bitsquatting"],
answer: 3,
explain: "BEC exploits payments and transfers, relying on organizational size and complexity so recipients comply without verifying.",
tags: ["phishing", "bec"]
},
{
type: "match",
q: "Match each business email compromise attack to its scheme.",
pairs: [
{ item: "Bogus invoice", match: "Fake supplier demands immediate payment on an overdue account" },
{ item: "Executive fraud", match: "Fake executive orders Finance to wire funds secretly for an initiative" },
{ item: "Account compromise", match: "Hijacked Finance mailbox demands vendor payments for fictitious services" }
],
explain: "Bogus invoices fake suppliers, executive fraud fakes bosses, and account compromise hijacks real mailboxes.",
tags: ["phishing", "bec"]
},
{
type: "mcq",
q: "A Finance clerk gets an email from the CEO ordering an immediate secret wire for an unpublicized initiative. Which BEC type is this?",
options: ["Bogus invoice", "Account compromise", "Executive fraud", "Whaling", "Pharming"],
answer: 2,
explain: "Executive fraud impersonates an executive and pressures Finance into a secret immediate transfer.",
tags: ["phishing", "bec"]
},
{
type: "mcq",
q: "A person gets a message from a supposed distant relative overseas who lost a wallet and needs money. What does this show about BEC?",
options: ["It only targets banks", "It requires malware", "It is not limited to businesses", "It only uses phone calls", "It never involves money"],
answer: 2,
explain: "BEC-style fraud reaches individuals too, including stranded-relative pleas and fake charge-dispute callbacks.",
tags: ["phishing", "bec"]
},
{
type: "mcq",
q: "A fake order receipt for Norton 360 Protection offers a refund phone call to stop the subscription. What is the call's real purpose?",
options: ["To verify the invoice number", "To renew the subscription", "To process a genuine refund", "To get the victim on the phone and extract information", "To install antivirus remotely"],
answer: 3,
explain: "The fake $566.00 receipt and refund offer induce the recipient to call the attacker's number and disclose data.",
tags: ["phishing", "bec"]
},
{
type: "fill",
q: "The fake Norton 360 Protection receipt in the BEC example shows a total of ___ USD.",
answer: "$566.00",
accepts: ["566", "$566", "566.00"],
explain: "The example receipt lists $566.00 subtotal and total with $0.00 discount and callback +1 (877) 209-2392.",
tags: ["phishing", "bec"]
},
{
type: "mcq",
q: "How does spam differ from phishing?",
options: ["Spam targets executives while phishing targets everyone", "There is no difference", "Spam is always illegal while phishing is legal", "Spam sends unsolicited advertising while phishing deceptively harvests credentials", "Spam uses phone calls while phishing uses email"],
answer: 3,
explain: "Spamming sends unsolicited advertising; phishing falsely claims a legitimate source to trick users into actions.",
tags: ["phishing", "spam"]
},
{
type: "mcq",
q: "Why can spam be profitable despite tiny response rates?",
options: ["Each message costs almost nothing to send", "Victims always pay in cash", "ISPs subsidize spammers", "Responses are legally binding", "Spam filters increase open rates"],
answer: 0,
explain: "With near-zero sending cost, even a 0.1% response on millions of messages can clear $270,000 on a $50 product.",
tags: ["phishing", "spam"]
},
{
type: "mcq",
q: "In the third quarter of 2022, phishing attacks exceeded 1.2 million in a record quarter. Which sector drew 23 percent of those attacks?",
options: ["Healthcare", "Education", "Financial sector", "Manufacturing", "Government"],
answer: 2,
explain: "Financial-sector targets drew 23 percent of phishing attacks, while BEC reports rose 59 percent.",
tags: ["phishing", "statistics"]
},
{
type: "tf",
q: "A message is safe if its logos, colors, and wording look exactly like the real company's branding.",
answer: false,
explain: "Phishing messages and fake sites closely mimic legitimate branding, so appearance alone cannot rule out phishing.",
tags: ["phishing", "detection"]
},
{
type: "mcq",
q: "Browsers block known phishing sites, yet users must stay vigilant. Why?",
options: ["Block lists make phishing stronger", "Vigilance replaces all software", "Browsers never block any sites", "New phishing sites can appear faster than block lists update", "Phishing only arrives by phone"],
answer: 3,
explain: "New fraudulent sites emerge faster than browser lists update, so caution beyond appearance is required.",
tags: ["phishing", "detection"]
},
{
type: "mcq",
q: "An attacker poses as a help-desk technician, claims a network problem, and asks for login credentials. Which attack is this?",
options: ["Tokenization", "Masking", "Pretexting", "Impersonation", "Pharming"],
answer: 3,
explain: "Impersonation is masquerading as a real or fictitious character and playing that role toward a target.",
tags: ["impersonation", "definition"]
},
{
type: "mcq",
q: "An attacker impersonates IT support specifically to obtain private employee data. Which term applies?",
options: ["Smishing", "Segmentation", "Impersonation", "Pretexting", "Pharming"],
answer: 3,
explain: "Pretexting is impersonation used to obtain private information.",
tags: ["impersonation", "pretexting"]
},
{
type: "mcq",
q: "Why do attackers often impersonate authority figures such as managers?",
options: ["Authority figures are easier to reach", "Policies require obeying strangers", "Authority figures have no credentials", "People find it difficult to refuse requests from someone in power", "Managers never use email"],
answer: 3,
explain: "People may find refusing a person in power difficult, so attackers choose repair staff, IT, managers, or trusted third parties.",
tags: ["impersonation", "authority"]
},
{
type: "mcq",
q: "An email uses a large bank's name so the recipient instantly trusts a malicious link. Which technique is this?",
options: ["Shoulder surfing", "Masking", "Pretexting", "Brand impersonation", "Pharming"],
answer: 3,
explain: "Brand impersonation borrows a well-known product or service name to create recognition and trust.",
tags: ["impersonation", "brand"]
},
{
type: "match",
q: "Match each redirection technique to its method.",
pairs: [
{ item: "Typo squatting", match: "Registering misspelled domains like goggle.com to catch typing errors" },
{ item: "Cybersquatting", match: "Registering trademarked domains solely to sell them to the owner" },
{ item: "Bitsquatting", match: "Registering domains one bit-flip away, such as foo.gl for goo.gl" },
{ item: "Pharming", match: "Corrupting URL-to-IP conversion via malware or poisoned DNS" }
],
explain: "Typo squatting harvests typos, cybersquatting ransoms trademarks, bitsquatting exploits bit flips, and pharming reroutes resolution.",
tags: ["redirection"]
},
{
type: "mcq",
q: "A user typing a search engine's address lands on goggle.com, a look-alike ad page. Which technique caught them?",
options: ["Bitsquatting", "Pretexting", "Cybersquatting", "Typo squatting", "Pharming"],
answer: 3,
explain: "Typo squatting registers similarly spelled domains; one study found 13,857 mimicking domains in a month, about 450 per day.",
tags: ["redirection", "typo-squatting"]
},
{
type: "mcq",
q: "About how many look-alike domains did one system identify in a single month?",
options: ["450", "1,239", "13,857", "433", "1.2 million"],
answer: 2,
explain: "The system identified 13,857 domains mimicking real sites in a month, averaging about 450 per day.",
tags: ["redirection", "typo-squatting"]
},
{
type: "mcq",
q: "Someone registers a domain containing a company's trademark only to sell it back to that company. Which practice and law apply?",
options: ["Bitsquatting under Sarbox", "Pretexting under GLBA", "Typo squatting under the CAN-SPAM Act", "Cybersquatting under the Anti-Cybersquatting Consumer Protection Act of 1999", "Pharming under HIPAA"],
answer: 3,
explain: "Cybersquatting holds trademarked domains for ransom sale, outlawed by the 1999 Anti-Cybersquatting Consumer Protection Act.",
tags: ["redirection", "cybersquatting"]
},
{
type: "mcq",
q: "The domain foo.gl differs from goo.gl because g (01100111) becomes f (01100110). Which technique does this illustrate?",
options: ["Typo squatting", "Cybersquatting", "Bitsquatting", "Pharming", "Pretexting"],
answer: 2,
explain: "Bitsquatting registers names one bit apart, tied to possible RAM bit flips; aeazon.com and microsmft.com are further examples.",
tags: ["redirection", "bitsquatting"]
},
{
type: "mcq",
q: "A user's browser requests www.cengage.com but malware on the PC sends them to a fake site instead. Which technique is this?",
options: ["Bitsquatting", "Smishing", "Typo squatting", "Pharming", "Cybersquatting"],
answer: 3,
explain: "Pharming exploits URL-to-IP conversion through local malware or infected DNS, redirecting many users at once.",
tags: ["redirection", "pharming"]
},
{
type: "mcq",
q: "False information spreads online with no proof anyone meant to mislead. Which term applies?",
options: ["Pharming", "Tokenization", "Disinformation", "Misinformation", "Pretexting"],
answer: 3,
explain: "Misinformation is false or inaccurate information regardless of intent; disinformation requires knowing, intentional, malicious spread.",
tags: ["misinformation", "definition"]
},
{
type: "mcq",
q: "An attacker knowingly spreads false claims to cause harm. Which term applies?",
options: ["Malformation", "Misdirection", "Malinformation leak", "Misinformation", "Disinformation"],
answer: 4,
explain: "Disinformation is false information knowingly and intentionally spread with malicious intent.",
tags: ["disinformation", "definition"]
},
{
type: "mcq",
q: "An email pretending to be from IT warns of a deadly virus, tells recipients to delete files, and urges forwarding to everyone. Which attack is this?",
options: ["Google dorking", "Shoulder surfing", "Tokenization", "Watering hole attack", "Hoax as cyber-disinformation"],
answer: 4,
explain: "The hoax erases files or changes configurations that aid compromise, while forwarding spreads it; victims then call attacker-run support.",
tags: ["disinformation", "hoax"]
},
{
type: "tf",
q: "Hacktivists and nation-state actors only spread disinformation as part of cyberattacks.",
answer: false,
explain: "They often spread disinformation that is not part of any cyberattack.",
tags: ["disinformation", "actors"]
},
{
type: "mcq",
q: "Executives of a manufacturer all visit the same parts supplier site, which attackers infect with malware aimed at those executives. Which attack is this?",
options: ["Watering hole attack", "Spear phishing", "Dumpster diving", "Shoulder surfing", "Pharming"],
answer: 0,
explain: "A watering hole attack infects a website frequented by a small target group to reach their computers.",
tags: ["watering-hole", "definition"]
},
{
type: "match",
q: "Match each data-reconnaissance technique to its method.",
pairs: [
{ item: "Dumpster diving", match: "Searching trash for calendars, memos, org charts, and manuals" },
{ item: "Google dorking", match: "Using advanced search to find carelessly posted documents" },
{ item: "Shoulder surfing", match: "Watching keypad entries via hidden cameras or phones" }
],
explain: "Trash yields paperwork, dorking yields posted files, and surfing steals entered secrets without direct interaction.",
tags: ["reconnaissance"]
},
{
type: "mcq",
q: "A company discards old computers without wiping them and attackers recover sensitive files from the drives. Which technique is this closest to?",
options: ["Shoulder surfing", "Vishing", "Pharming", "Google dorking", "Dumpster diving"],
answer: 4,
explain: "Like trash diving, buying used business technology works when sensitive data was never scrubbed from the equipment.",
tags: ["reconnaissance", "dumpster-diving"]
},
{
type: "mcq",
q: "A hidden webcam records an employee typing a door access code. Which technique is this?",
options: ["Google dorking", "Dumpster diving", "Pretexting", "Shoulder surfing", "Bitsquatting"],
answer: 3,
explain: "Shoulder surfing observes secret entry such as keypad codes, using hidden webcams or smartphone cameras.",
tags: ["reconnaissance", "shoulder-surfing"]
},
{
type: "mcq",
q: "A student gets an unsolicited offer of a free scholarship requiring bank details upfront. What should this suggest?",
options: ["A university enrollment step", "A government grant process", "An employer background check", "A guaranteed legitimate award", "A targeted lure, since students face tailored scholarship, job, and loan offers"],
answer: 4,
explain: "Students face tailored lures: free scholarships, high-paying part-time jobs, cheap car loans, and low-interest credit cards.",
tags: ["reconnaissance", "targeting"]
},
{
type: "mcq",
q: "Which broad control category do fences, guards, sensors, and locks belong to?",
options: ["Managerial", "Operational", "Technical", "Physical", "Detective"],
answer: 3,
explain: "Physical controls limit an asset's exposure to danger and are often overlooked next to the other three categories.",
tags: ["physical", "categories"]
},
{
type: "tf",
q: "Stopping someone from physically reaching a web server can matter as much as blocking remote Internet access to it.",
answer: true,
explain: "Physical access defeats network defenses, so physical controls deserve equal weight.",
tags: ["physical", "importance"]
},
{
type: "mcq",
q: "Making a building look nondescript to hide its purpose is called industrial camouflage. How effective is it alone?",
options: ["Effective only at night", "Banned by regulation", "Effective against sensors only", "Fully effective by itself", "Rarely effective by itself"],
answer: 4,
explain: "Industrial camouflage is rarely effective by itself; perimeters need barriers, guards, sensors, buffers, and locks.",
tags: ["physical", "perimeter"]
},
{
type: "mcq",
q: "A new fence goes up around a secure site. What two companions does it need so the area can be monitored after dark?",
options: ["Restricted-area signage and lighting", "Loud music and bright paint", "Taller grass and trees", "Benches and trash cans", "Billboards and flags"],
answer: 0,
explain: "Fencing should be paired with restricted-area signage and lighting for after-dark monitoring; plain chain-link can be climbed or cut.",
tags: ["physical", "fencing"]
},
{
type: "match",
q: "Match each fence deterrent to its design.",
pairs: [
{ item: "Anticlimb paint", match: "Non-hardening gel coating above head height on poles and wall tops" },
{ item: "Anticlimb collar", match: "Spiked collar extending 3 feet out to guard climbable poles" },
{ item: "Roller barrier", match: "Independently rotating cups denying hand grip near schools" },
{ item: "Rotating spikes", match: "Tri-wing spiked collars for high-security walls and gates" }
],
explain: "Paint slickens, collars spike poles, rollers spin under hands, and rotating spikes guard high-security lines.",
tags: ["physical", "fencing"]
},
{
type: "mcq",
q: "Anticlimb paint is applied thickly above head height, at 8 feet or 2.4 meters. Why that height?",
options: ["It marks property lines legally", "It waterproofs the fence", "It attracts guard dogs", "It only works in daylight", "It keeps climbers from reaching grip points on poles, pipes, and railings"],
answer: 4,
explain: "The non-hardening gel coats poles, downpipes, wall tops, and railings where hands would grip.",
tags: ["physical", "fencing"]
},
{
type: "mcq",
q: "A pole-mounted camera sits beside a fence climbers could use as a ladder. Which deterrent best protects that pole?",
options: ["Anticlimb collar", "Roller barrier", "Barricade", "Waiting room", "Reception desk"],
answer: 0,
explain: "The spiked collar extends about 3 feet (1 meter) horizontally and shields equipment poles visually and physically.",
tags: ["physical", "fencing"]
},
{
type: "mcq",
q: "A school needs a fence-top deterrent that looks nonaggressive to the public. Which fits best?",
options: ["Barbed wire", "Electrified mesh", "Concrete wall", "Rotating spikes", "Roller barrier"],
answer: 4,
explain: "Roller barriers use independently rotating cups that deny grip and suit public grounds and schools.",
tags: ["physical", "fencing"]
},
{
type: "mcq",
q: "A city needs to stop a truck from ramming a secure entrance. Which device fits?",
options: ["Waiting room chair", "Roller barrier", "Reception desk", "Barricade", "Bollard"],
answer: 4,
explain: "A bollard is a short, sturdy vertical post that stops vehicles; a barricade merely directs crowds and can be climbed.",
tags: ["physical", "bollard"]
},
{
type: "multi",
q: "Which advantages do human security guards provide over passive barriers?",
options: ["Patrolling and monitoring restricted areas", "Distinguishing intruders from lost visitors", "Making rapid response decisions", "Ignoring all alarms after midnight", "Never requiring backup personnel"],
answer: [0, 1, 2],
explain: "Guards actively patrol, tell threats from harmless visitors, and decide fast; high-security posts still need multiple guards.",
tags: ["physical", "guards"]
},
{
type: "mcq",
q: "A vault room requires two guards present so one compromised guard cannot admit an attacker. What is this called?",
options: ["Two-person integrity/control", "Dual tokenization", "Split tunneling", "Twin masking", "Double buffering"],
answer: 0,
explain: "Two-person integrity/control places two guards so a single compromised one cannot open a locked door alone.",
tags: ["physical", "guards"]
},
{
type: "mcq",
q: "Cameras send video to a limited set of receivers for guards to watch. What is this system?",
options: ["Satellite radio", "Public livestream", "Video on demand", "Broadcast television", "Closed-circuit television (CCTV)"],
answer: 4,
explain: "CCTV feeds fixed or 360-degree dome cameras to limited receivers; high-end units record on motion and alert.",
tags: ["physical", "cctv"]
},
{
type: "mcq",
q: "A guard watches live cameras and intercepts an intruder immediately. The same cameras unwatched would only help after the fact. What distinction is this?",
options: ["Active monitoring prevents while recording only reviews", "CCTV never records anything", "Drones replace all guards", "Alarms are always false", "Lighting blinds all cameras"],
answer: 0,
explain: "Actively watched video enables immediate response (preventive); unmonitored footage only identifies culprits afterward.",
tags: ["physical", "cctv"]
},
{
type: "mcq",
q: "A sensor detects a physical property in its surroundings and responds to it. An AI camera spots a gun on campus, alerts, and locks doors. Which sensor role is shown?",
options: ["Detection plus automated response", "Video playback only", "Temperature logging only", "Lighting control only", "Sound recording only"],
answer: 0,
explain: "Sensors supplement guards by detecting conditions and generating alarms; AI can escalate from identification to lockdown.",
tags: ["physical", "sensors"]
},
{
type: "match",
q: "Match each sensor family to its security use.",
pairs: [
{ item: "Infrared", match: "Detects heat or reflected IR for motion detection" },
{ item: "Microwave", match: "Sweeps large areas like warehouses with radio waves" },
{ item: "Ultrasonic", match: "Measures proximity with sound waves near a door" },
{ item: "Pressure", match: "Identifies people or vehicles underground and their direction" }
],
explain: "IR senses heat, microwave covers halls, ultrasonic gauges closeness, and pressure reads buried tubes.",
tags: ["physical", "sensors"]
},
{
type: "mcq",
q: "Most television remotes send signals using which transmission method?",
options: ["Microwave bursts", "Ultrasonic chirps", "Infrared pulses", "Pressure waves", "Visible laser beams"],
answer: 2,
explain: "IR transmission pairs an emitter's intensity pulse with a detector's current; TV remotes are the classic example.",
tags: ["physical", "infrared"]
},
{
type: "mcq",
q: "A motion detector must sense body heat without emitting anything itself. Which sensor type fits?",
options: ["Microwave", "Pressure", "Ultrasonic", "Active IR", "Passive IR"],
answer: 4,
explain: "Passive IR detects radiation emitted by living beings; active IR emits LED light and reads reflections as a proximity sensor.",
tags: ["physical", "infrared"]
},
{
type: "fill",
q: "A passive infrared sensor can measure anything warmer than ___ kelvins.",
answer: "5",
accepts: ["five"],
explain: "Passive IR measures anything above 5 kelvins, equal to about -450 degrees Fahrenheit.",
tags: ["physical", "infrared"]
},
{
type: "mcq",
q: "A warehouse needs intruder detection across a wide open floor plus lights that dim with daylight. Which sensor covers both?",
options: ["Ultrasonic", "Pressure", "Active IR", "Passive IR", "Microwave"],
answer: 4,
explain: "Microwave sensors project 360-degree radio waves radar-style for large areas and can also sense daylight to dim lights.",
tags: ["physical", "microwave"]
},
{
type: "mcq",
q: "Humans hear roughly 16 to 20,000 Hz. Cats hear below that range and bats above it. What are those outer ranges called?",
options: ["Infrasound below and ultrasound above", "Ultrasound below and infrasound above", "Megahertz on both sides", "Decibels on both sides", "Pascal bands on both sides"],
answer: 0,
explain: "Cats hear infrasound under the audible band; bats use ultrasound above it; loudness itself is measured in decibels.",
tags: ["physical", "ultrasonic"]
},
{
type: "fill",
q: "Ultrasonic distance equals time divided by two, multiplied by 343, the speed of sound in meters per ___.",
answer: "second",
accepts: ["sec", "s"],
explain: "Distance = (Time / 2) x 343 m/s, where 343 is the speed of sound in meters per second.",
tags: ["physical", "ultrasonic"]
},
{
type: "mcq",
q: "A clinic uses sound-wave imaging to check internal organs and monitor pregnancies. Which technology is this?",
options: ["Passive IR scanning", "Pressure mapping", "Faraday shielding", "Microwave sensing", "Ultrasonic imaging"],
answer: 4,
explain: "Ultrasonic technology images organs, identifies tumors, and monitors babies in the womb.",
tags: ["physical", "ultrasonic"]
},
{
type: "mcq",
q: "Compared with infrared sensors, what environment favors ultrasonic proximity sensors?",
options: ["Air full of smoke, gas, or airborne particles", "Total vacuum", "Underwater only", "Inside a Faraday cage", "Inside concrete bunkers"],
answer: 0,
explain: "Ultrasonic sensors are less susceptible to interference from smoke, gas, and airborne particles than IR sensors.",
tags: ["physical", "ultrasonic"]
},
{
type: "mcq",
q: "Inaudible commands travel through a desk into a resting smartphone, causing it to intercept texts and place calls. Which attack is this?",
options: ["Ultrasonic cyberattack", "Pharming", "Bitsquatting", "Token theft", "Shoulder surfing"],
answer: 0,
explain: "Researchers sent ultrasonic waves through solid material to issue inaudible voice commands to a smartphone unnoticed.",
tags: ["physical", "ultrasonic"]
},
{
type: "mcq",
q: "Pressure is force per unit area. Which units match the scientific, U.S., and metric usages in that order?",
options: ["Pascal, pounds per square inch, kilograms per square centimeter", "Decibel, hertz, kelvin", "Volt, ampere, ohm", "Lux, lumen, candela", "Bit, byte, nibble"],
answer: 0,
explain: "The pascal equals one newton per square meter; the U.S. uses PSI and metric contexts use kg/cm2.",
tags: ["physical", "pressure"]
},
{
type: "mcq",
q: "Underground tubes in a U shape with a controller box sit 4 to 6 inches deep. A truck passes and the system reports its direction. Which sensor is this?",
options: ["Microwave", "Ultrasonic", "Passive IR", "Underground pressure sensor", "Active IR"],
answer: 3,
explain: "Buried pressure tubes convert changes to signals identifying pedestrians, cars, and trucks plus vehicle direction of travel.",
tags: ["physical", "pressure"]
},
{
type: "match",
q: "Match each security buffer to its arrangement.",
pairs: [
{ item: "Access control vestibule", match: "High security: two interlocking doors, only one open at a time" },
{ item: "Reception area", match: "Medium security: receptionist checks credentials past an initial entry" },
{ item: "Waiting room", match: "Low security: public-friendly two doors with a check-in window" }
],
explain: "Vestibules interlock, reception areas screen through staff, and waiting rooms admit the public with light checks.",
tags: ["physical", "buffers"]
},
{
type: "mcq",
q: "A cash-handling room admits staff through two doors where the second opens only after the first closes. Which buffer is this?",
options: ["Reception area", "Waiting room", "Access control vestibule", "Open lobby", "Glass partition"],
answer: 2,
explain: "The access control vestibule (mantrap) separates nonsecure from secure areas and is used for cash handling and labs.",
tags: ["physical", "vestibule"]
},
{
type: "tf",
q: "In an access control vestibule, both interlocking doors may be open at the same time during busy hours.",
answer: false,
explain: "Only one vestibule door can be open at a time; historically a fraudulent person could end up trapped inside.",
tags: ["physical", "vestibule"]
},
{
type: "mcq",
q: "A receptionist spots someone suspicious heading for the inner door. What should the receptionist do?",
options: ["Ignore it to avoid embarrassment", "Escort them into the secure area", "Hand over the visitor log", "Physically tackle the person", "Call for help and electronically lock out the person"],
answer: 4,
explain: "Receptionists should make visitors feel observed and call for help, not physically intercept threats; they can lock out suspects electronically.",
tags: ["physical", "reception"]
},
{
type: "mcq",
q: "A clinic redesigns its reception area. Which choice follows recommended reception-area precautions?",
options: ["Assign the receptionist unrelated clerical work", "Route all employees through reception", "Remove the visitor log for privacy", "Use the reception room as the mail-delivery point", "Anchor furniture so it cannot become a weapon"],
answer: 4,
explain: "Furniture and hangings should be anchored; the room should not double as mail point, entrance, or escape route, and logs stay.",
tags: ["physical", "reception"]
},
{
type: "mcq",
q: "A doctor's office checks patients in at a window before a nurse opens the inner door. Which buffer is this?",
options: ["Mantrap", "Vault", " Faraday cage", "Access control vestibule", "Waiting room"],
answer: 4,
explain: "Waiting rooms are public-friendly low-security buffers where a check-in window verifies identity before inner entry.",
tags: ["physical", "waiting-room"]
},
{
type: "match",
q: "Match each commercial door-lock category to its behavior.",
pairs: [
{ item: "Storeroom lock", match: "Outside always locked by key; inside lever always free" },
{ item: "Classroom lock", match: "Outside lockable or not; inside lever always free" },
{ item: "Store entry double-cylinder", match: "Keyed both sides; either key locks or unlocks both" },
{ item: "Communicating double-cylinder", match: "Keyed both sides; each key controls only its own knob" }
],
explain: "Storerooms lock out, classrooms flex outside, and the two double-cylinder types differ in whether one key moves both knobs.",
tags: ["physical", "locks"]
},
{
type: "mcq",
q: "An office door restricts one employee's code to business hours and records which code opened it and when. Which lock is this?",
options: ["Classroom lock", "Padlock", "Deadbolt", "Storeroom lock", "Electronic lock"],
answer: 4,
explain: "Electronic locks use button sequences, can time-restrict codes, and log openings by code.",
tags: ["physical", "locks"]
},
{
type: "mcq",
q: "A keypad design shows changing groups of digits on four circles instead of fixed buttons. What threat does this frustrate?",
options: ["Fingerprint smudges and shoulder surfing revealing fixed codes", "Power outages", "Rust on metal keys", "Lost master keys", "Forgotten combinations"],
answer: 0,
explain: "Because the digit-to-circle mapping changes, watching the same circle presses or reading smudges reveals less.",
tags: ["physical", "locks"]
},
{
type: "mcq",
q: "A testing lab lines its walls with grounded fine-mesh copper screening to contain electromagnetic fields. What is this?",
options: ["Protected distribution system", "Faraday cage", "Mantrap", "Token vault", "Bollard array"],
answer: 1,
explain: "A Faraday cage is a metallic enclosure blocking EM field entry or escape; devices also leak fields readable as EMI.",
tags: ["physical", "faraday"]
},
{
type: "mcq",
q: "Police bag seized phones at a crime scene in signal-blocking pouches. What are they preventing?",
options: ["Battery charging", "Remote wiping of evidence via inbound signals", "Screen scratches", "Overheating", "Alarm sounds"],
answer: 1,
explain: "Portable Faraday bags eliminate inbound and outbound signals so devices cannot be remotely wiped of evidence.",
tags: ["physical", "faraday"]
},
{
type: "match",
q: "Match each protected distribution system type to its traits.",
pairs: [
{ item: "Hardened carrier PDS", match: "Welded metallic conduit with regular visual inspections" },
{ item: "Alarmed carrier PDS", match: "Fiber sensing acoustic intrusion with continuous alarming" }
],
explain: "Hardened carriers seal and get inspected; alarmed carriers sense tampering, hide above ceilings, and skip welding.",
tags: ["physical", "pds"]
},
{
type: "mcq",
q: "Engineers run a hardened carrier PDS underground between two buildings. What must the specifications require?",
options: ["Burial 25 feet deep", "Fiber-only cables", "Concrete encasement", "Weekly inspections", "Glass conduit"],
answer: 2,
explain: "Underground hardened carriers must be encased in concrete with locked maintenance-hole covers; inspections are regular, not weekly.",
tags: ["physical", "pds"]
},
{
type: "mcq",
q: "A laptop's steel slot anchors it to a desk with a cable. Which hardware control is this?",
options: ["Cable lock", "Faraday bag", "Mantrap", "Bollard", "Token vault"],
answer: 0,
explain: "A cable lock fits the built-in security slot and tethers portable equipment to an immovable object.",
tags: ["physical", "hardware"]
},
{
type: "mcq",
q: "Laptops stored overnight in a wired cabinet keep charging and receiving updates. Which control is this?",
options: ["Cable lock", "Safe or vault", "Bollard", "Mantrap", "Reception area"],
answer: 1,
explain: "Safes and vaults hold one or many devices, some wired for power and networking; cubicle safes guard papers.",
tags: ["physical", "hardware"]
},
{
type: "mcq",
q: "Why group data into classifications instead of broad buckets like customer or financial data?",
options: ["Broad buckets are illegal", "Classifications group data with similar protection needs more precisely", "Classifications delete old data automatically", "Broad buckets cost more to store", "Classifications prevent all breaches"],
answer: 1,
explain: "Broad labels mix information of varying importance; classification groups data with similar protection needs.",
tags: ["data", "classification"]
},
{
type: "match",
q: "Match each data classification to its handling rule.",
pairs: [
{ item: "Confidential", match: "Highest sensitivity; only highest preapproved authentication" },
{ item: "Sensitive", match: "Catastrophic-harm data; restricted to approved business need" },
{ item: "Private", match: "Medium confidentiality; available on a need-to-know basis" },
{ item: "Restricted", match: "Not public; use caution before emailing" },
{ item: "Public", match: "No release risk; assumed when no other label applies" },
{ item: "Critical", match: "Availability-classified; rigorously protected for mission survival" }
],
explain: "Confidential tops sensitivity, sensitive risks catastrophe, private needs need-to-know, restricted avoids public, public is open, critical guards availability.",
tags: ["data", "classification"]
},
{
type: "mcq",
q: "A company's unreleased product specifications would devastate it if disclosed. Which classification fits?",
options: ["Public", "Sensitive", "Restricted", "Critical", "Unclassified"],
answer: 1,
explain: "Sensitive data could cause catastrophic harm if disclosed, such as technical specs for a new product.",
tags: ["data", "classification"]
},
{
type: "mcq",
q: "A hospital system is down and patient care halts. Which classification reflects this availability dependence?",
options: ["Private", "Restricted", "Public", "Sensitive", "Critical"],
answer: 4,
explain: "Critical data is classified by availability needs; unavailability would severely affect function and mission.",
tags: ["data", "classification"]
},
{
type: "mcq",
q: "An internal memo carries no classification label at all. How should it be treated?",
options: ["As confidential", "As public", "As critical", "As destroyed", "As encrypted"],
answer: 1,
explain: "Data is assumed public if no other label is attached; public data is intended for public consumption.",
tags: ["data", "classification"]
},
{
type: "multi",
q: "Which classification schemes do different entities use, showing labels vary?",
options: ["Three types: confidential, internal, public", "Four types: controlled unclassified, restricted, controlled, public", "Five levels: top secret through unclassified", "One universal mandatory scheme", "No labels at all"],
answer: [0, 1, 2],
explain: "There is no universal agreement: entities use three, four, five, or more labels with differing definitions.",
tags: ["data", "classification"]
},
{
type: "mcq",
q: "Which three labels form the U.S. government classification scheme currently in use?",
options: ["Confidential, internal, public", "Top secret, secret, confidential", "Secret, sensitive, unclassified", "SBU, restricted, controlled", "Public, private, critical"],
answer: 1,
explain: "Current government levels are top secret, secret, and confidential, based on national-security damage; they differ from the general table.",
tags: ["data", "government"]
},
{
type: "mcq",
q: "Hospital patient records fall under HIPAA, a 1996 law controlling who may see and use them. Which data type is this?",
options: ["Regulated data", "Public data", "Trade secret data", "Financial data", "Machine data"],
answer: 0,
explain: "Regulated data faces external rules on viewers and contexts; protected health information covers status, provision, and payment.",
tags: ["data", "regulated"]
},
{
type: "mcq",
q: "A company's inventions may be shielded by patents, trademarks, copyrights, or trade secrets. Which data type is this?",
options: ["Regulated data", "Financial data", "Legal information", "Intellectual property data", "Public data"],
answer: 3,
explain: "Intellectual property covers creativity's fruits; stolen research sold abroad can destroy development profits beyond legal reach.",
tags: ["data", "ip"]
},
{
type: "mcq",
q: "Which condition is NOT required to keep trade-secret protection?",
options: ["Economic value from not being generally known", "Value to others who cannot legitimately obtain it", "Reasonable efforts to keep it secret", "Registration with a government office", "A fixed 20-year protection term"],
answer: 4,
explain: "Trade secrets need value-from-secrecy, value-to-others, and secrecy efforts; duration is otherwise unlimited, unlike patents.",
tags: ["data", "trade-secret"]
},
{
type: "mcq",
q: "A patent expires after its limited term. What happens to the disclosed invention?",
options: ["It becomes a trade secret automatically", "Patent protection ends and the information is no longer protected by it", "It must be destroyed", "It transfers to the government", "It can never be used again"],
answer: 1,
explain: "Patents trade detailed disclosure for time-limited exclusion; expiry ends that protection and secrecy was never required.",
tags: ["data", "patent"]
},
{
type: "mcq",
q: "A company memo explains how courts generally handle contracts, without advising anyone on their own case. Which information type is this?",
options: ["Legal advice", "Legal information", "Financial information", "Trade secret", "Regulated data"],
answer: 1,
explain: "Legal information states neutral facts about law and process; legal advice guides specific rights under specific facts.",
tags: ["data", "legal"]
},
{
type: "mcq",
q: "Credit-card numbers, third-party credit ratings, financial statements, and payment histories are examples of which type?",
options: ["Legal information", "Financial information", "Human-readable data", "Regulated data", "Trade secrets"],
answer: 1,
explain: "Financial information covers enterprise monetary transactions in those four forms.",
tags: ["data", "financial"]
},
{
type: "mcq",
q: "JSON and XML are called non-human-readable (machine-readable) data. What qualification follows?",
options: ["No human can ever read them", "Trained people can interpret them", "They cannot be transmitted", "They are always encrypted", "They contain no structure"],
answer: 1,
explain: "Devices parse JSON and XML natively, but with training people can interpret the structured keys and values.",
tags: ["data", "formats"]
},
{
type: "multi",
q: "Which consequences can follow a data breach?",
options: ["Reputation damage with customer and stock losses", "Exposure of intellectual property", "Fines under privacy and data-protection rules", "Automatic immunity from future lawsuits", "Automatic improvement of security posture"],
answer: [0, 1, 2],
explain: "Breaches tarnish reputation (notification letters publicize further), expose IP, and trigger fines under HIPAA, Sarbox, GLBA, PCI DSS, and state laws.",
tags: ["data", "breach"]
},
{
type: "mcq",
q: "Under the GDPR's two-tier fine system, what is the second-tier maximum fine?",
options: ["Up to 10 million euros or 2 percent of worldwide revenue", "20 million euros or 4 percent of worldwide annual revenue", "A written warning only", "1 million euros flat", "Revocation of business license"],
answer: 1,
explain: "First tier reaches 10 million euros or 2 percent; second tier reaches 20 million euros or 4 percent of worldwide annual revenue.",
tags: ["data", "gdpr"]
},
{
type: "mcq",
q: "A hospital discovers a breach of 450 patient records in January 2025. By when must it report to the U.S. health secretary?",
options: ["Within 60 days of discovery", "By March 2026", "Never, since it is under 500", "Within one week", "By January 2026"],
answer: 1,
explain: "Breaches of 500 or more go to DHHS within 60 days; smaller ones by 60 days after the calendar year ends, so March 2026 here.",
tags: ["data", "hipaa"]
},
{
type: "match",
q: "Match each data state to its example.",
pairs: [
{ item: "Data in use", match: "A device printing a report right now" },
{ item: "Data in transit", match: "An email crossing the Internet" },
{ item: "Data at rest", match: "Files stored on electronic media" }
],
explain: "In use means processing, in transit means moving across networks, and at rest means stored on media.",
tags: ["data", "states"]
},
{
type: "mcq",
q: "An Internet address alone reveals no latitude and longitude, but combined with ISP customer records it can show city and state. Which technique is this?",
options: ["Geolocation", "GeoIP", "Data sovereignty", "Tokenization", "Segmentation"],
answer: 1,
explain: "GeoIP works from the IP address; general geolocation derives coordinates from various sources, and ISP records add locality.",
tags: ["data", "geoip"]
},
{
type: "mcq",
q: "Several countries require citizens' data to stay on servers inside their borders to block foreign-government misuse. Which concept is this?",
options: ["Data minimization", "Data sovereignty", "Tokenization", "GeoIP", "Data masking"],
answer: 1,
explain: "Data sovereignty imposes country-specific storage and processing rules; Russia, China, Germany, France, Indonesia, and Vietnam are named.",
tags: ["data", "sovereignty"]
},
{
type: "mcq",
q: "A form collects only the fields strictly needed for its task and the company rechecks collection periodically. Which method is this?",
options: ["Data masking", "Data minimization", "Tokenization", "Segmentation", "Data hoarding"],
answer: 1,
explain: "Minimization keeps collection adequate, relevant, and not excessive, reviewed periodically against its purpose.",
tags: ["data", "minimization"]
},
{
type: "mcq",
q: "A test database copies production data but replaces every name and Social Security number with unintelligible values that cannot be reversed. Which method is this?",
options: ["Tokenization", "Data masking", "Segmentation", "GeoIP", "Minimization"],
answer: 1,
explain: "Masking obfuscates sensitive elements in a copy so the original cannot be restored; it is one form of data sanitization.",
tags: ["data", "masking"]
},
{
type: "tf",
q: "Properly masked data can be unmasked back to the original values when needed.",
answer: false,
explain: "Proper masking cannot be reversed; when recovery is possible through a token vault, the method is tokenization (pseudo-anonymization).",
tags: ["data", "masking"]
},
{
type: "mcq",
q: "Account numbers are replaced with random strings mapped in a vault so the originals can be recovered later. Which method is this?",
options: ["Data masking", "Tokenization", "Segmentation", "Minimization", "Obfuscation-only masking"],
answer: 1,
explain: "Tokenization swaps sensitive values for tokens stored with originals in a token vault; recoverable tokenization is pseudo-anonymization.",
tags: ["data", "tokenization"]
},
{
type: "mcq",
q: "Hospital records may be opened only from computers on the hospital campus. Which restriction is this?",
options: ["Permission restriction", "Geographic restriction", "Token vault rule", "Minimization rule", "Sanitization rule"],
answer: 1,
explain: "Geographic restrictions limit access to specified locations, while permission restrictions limit to legitimate business need.",
tags: ["data", "restrictions"]
},
{
type: "mcq",
q: "Analysts tag the most sensitive records as the protect surface and ring each set with extra controls. Which method is this?",
options: ["Minimization", "Masking", "Segmentation", "Tokenization", "GeoIP"],
answer: 2,
explain: "Segmentation classifies, tags, and separates data so the protect surface gets layered protection if breached.",
tags: ["data", "segmentation"]
},
{
type: "mcq",
q: "In the 1970s, activists defeated a door lock, slid past a filing cabinet, and later propped a door open with a note. What takeaway do these incidents illustrate for defenders?",
options: ["Only technology upgrades matter", "Observation, weak barriers, and manipulation combined, so defenses must be considered together", "Locks alone stop all attacks", "Social engineering never works", "Physical security is obsolete"],
answer: 1,
explain: "The break-ins combined surveillance, barrier flaws, and people manipulation: all three control families protect CIA together.",
tags: ["trending-cyber", "takeaway"]
},
{
type: "tf",
q: "Data is assumed public if it carries no other classification label.",
answer: true,
explain: "Public data is intended for public consumption, and unlabeled data is assumed public under the general scheme.",
tags: ["data", "classification"]
}
]
});
