window.ReviewApp.content.register({
type: "questions",
cert: "network-plus",
chapter: "Chapter 10: Risk Management",
items: [
{
type: "mcq",
q: "Which statement correctly distinguishes a vulnerability from an exploit?",
options: ["An exploit is a weakness that could lead to compromised information", "A vulnerability is the act of taking advantage of a weakness", "A vulnerability is the likelihood that an attack will succeed", "A threat is a weakness in a system, process, or architecture", "A vulnerability is a weakness, and an exploit takes advantage of it"],
answer: 4,
explain: "A vulnerability is the weakness itself (the low fence); an exploit is the act of taking advantage of that weakness (climbing over the fence).",
tags: ["vulnerability", "exploit"]
},
{
type: "mcq",
q: "How does the material distinguish a threat from a risk?",
options: ["A threat is anything that can cause harm, and risk is the likelihood a vulnerability will be exploited", "A threat is the likelihood of exploitation, and risk is anything harmful", "Threats concern people while risks concern technology", "A threat is a weakness, and risk is taking advantage of it", "Threat and risk mean the same thing in risk assessment"],
answer: 0,
explain: "A threat is anything that can cause harm; risk is the likelihood that a vulnerability will actually be exploited.",
tags: ["threat", "risk"]
},
{
type: "mcq",
q: "Which description matches a white hat hacker?",
options: ["A hacker who bypasses security to steal data for personal gain", "A hacker who follows a personal code and may act illegally to educate others", "An attacker who uses only malware with no knowledge of system internals", "An IT security expert hired under a written contract to assess security and risks", "A former employee who abuses residual access to brag to friends"],
answer: 3,
explain: "A white hat (ethical hacker) is hired by an organization to assess security and risks, with work scoped by a written contract, laws, and restrictions.",
tags: ["hacker", "white-hat"]
},
{
type: "mcq",
q: "Which description matches a black hat hacker?",
options: ["A security expert hired under contract to test defenses", "A hacker who follows a personal code of ethics to educate organizations", "A researcher who reports weak Wi-Fi passwords anonymously", "An auditor who reviews compliance with payment-card standards", "A hacker who bypasses security to cause damage, steal data, or pursue personal gain"],
answer: 4,
explain: "A black hat uses hacking skills to bypass security with intent to cause damage, steal data, compromise privacy, or pursue personal gain, without concern for legal restrictions.",
tags: ["hacker", "black-hat"]
},
{
type: "mcq",
q: "A person discovers a weak Wi-Fi password, uses it to demonstrate the weakness, then reports the problem to the owner. What kind of hacker is this?",
options: ["White hat hacker", "Black hat hacker", "Gray hat hacker", "Bot herder", "Insider threat"],
answer: 2,
explain: "A gray hat follows a personal code of ethics and may engage in illegal activity to educate or assist; the activity remains prosecutable, so gray hats may act anonymously.",
tags: ["hacker", "gray-hat"]
},
{
type: "match",
q: "Match each hacker category to its characteristic.",
pairs: [
{ item: "White hat hacker", match: "Hired expert assessing security under a written contract" },
{ item: "Black hat hacker", match: "Bypasses security to cause damage or steal data for gain" },
{ item: "Gray hat hacker", match: "May act illegally under a personal code to educate or assist" }
],
explain: "White hats are contracted ethical hackers, black hats pursue damage or gain without legal concern, and gray hats mix unauthorized activity with an intent to help.",
tags: ["hacker"]
},
{
type: "mcq",
q: "What is an evil twin wireless attack?",
options: ["A flood of SYN requests from many infected zombies", "A rogue DHCP server handing out an attacker gateway", "A back door left in legacy firmware by the developer", "A forged deauthentication frame forcing clients offline", "A rogue access point using the same SSID as a legitimate network"],
answer: 4,
explain: "An evil twin uses the same SSID (and possibly identical settings) as a legitimate network, exploiting openly broadcast SSIDs that clients scan for.",
tags: ["evil-twin", "wireless"]
},
{
type: "mcq",
q: "What is the CVE project?",
options: ["A tool that captures and analyzes network traffic", "A dictionary of publicly known vulnerabilities tracked by MITRE", "A regulation protecting personal information of EU citizens", "A standard for destroying electronic equipment", "A protocol for secure remote administration"],
answer: 1,
explain: "CVE (Common Vulnerabilities and Exposures) is a freely accessible dictionary of publicly known vulnerabilities, tracked by MITRE and funded by the U.S. Department of Homeland Security; an entry provides a standardized identifier, not full details.",
tags: ["cve", "vulnerability"]
},
{
type: "tf",
q: "A zero-day exploit takes advantage of a software vulnerability before the developer has supplied a solution.",
answer: true,
explain: "Zero-day attacks target vulnerabilities not yet public (or only very recently public), so the attacker strikes before a fix exists or is applied.",
tags: ["zero-day", "exploit"]
},
{
type: "mcq",
q: "What are Patch Tuesday and Exploit Wednesday?",
options: ["Phases of the social engineering attack cycle", "Red-team and blue-team exercise days", "Firmware update opinions debated by administrators", "Microsoft releases security updates on Patch Tuesday, and attackers target still-unpatched machines the next day", "The two days each month when backups are disconnected"],
answer: 3,
explain: "Microsoft releases security updates on the second (and some months fourth) Tuesday; attackers identify newly disclosed flaws and hit unpatched machines the day after, informally called Exploit Wednesday.",
tags: ["patch", "zero-day"]
},
{
type: "mcq",
q: "Which elements make a phishing message persuasive?",
options: ["A sense of urgency, authority cues such as a familiar logo, and specific credible details", "Plaintext administrative credentials in the message body", "A valid SPF record and an encrypted attachment", "A honeypot link and a mirrored switch port", "A signed certificate and a trusted DHCP server"],
answer: 0,
explain: "Phishing creates urgency, invokes authority through familiar logos or formats, and establishes credibility with specific details while requesting access or authentication information.",
tags: ["phishing", "social-engineering"]
},
{
type: "mcq",
q: "A closer inspection of a suspicious email can expose phishing when what is found?",
options: ["The message was sent during business hours", "The email passed through a VPN tunnel", "The message contains no attachments at all", "The sender used a strong password", "The pointer target URL does not match the legitimate organization"],
answer: 4,
explain: "Hovering or inspecting links can reveal a pointer target URL that does not match the legitimate organization, and fine print may name a different company than the message claims.",
tags: ["phishing", "social-engineering"]
},
{
type: "mcq",
q: "How should a security professional open suspected phishing content?",
options: ["Directly on the mail server to preserve headers", "On a production workstation with anti-malware disabled", "By forwarding it to every employee as a warning", "Inside a sandbox that isolates the code from systems and networks", "By replying to confirm the sender identity"],
answer: 3,
explain: "Some phishing content activates simply by opening the message or attachment, so professionals use a sandbox: an isolated virtual environment that runs code without exposing the OS, applications, or network.",
tags: ["sandbox", "phishing"]
},
{
type: "tf",
q: "Baiting uses enticing files, downloads, or apparently unguarded USB media to trick a victim into infection.",
answer: true,
explain: "Baiting lures victims with malware-infected files, free downloads, or seemingly abandoned devices such as USB media.",
tags: ["baiting", "social-engineering"]
},
{
type: "mcq",
q: "An attacker offers a free gift or service in exchange for information or temporary access. Which attack is this?",
options: ["Dumpster diving", "Quid pro quo", "Tailgating", "Deauthentication", "DNS poisoning"],
answer: 1,
explain: "Quid pro quo exchanges a free gift or service for information or temporary access.",
tags: ["quid-pro-quo", "social-engineering"]
},
{
type: "mcq",
q: "An attacker searches discarded papers and shredded material to gather facts that build credibility for a later approach. Which attack is this?",
options: ["Shoulder surfing", "Piggybacking", "Baiting", "Dumpster diving", "Pharming"],
answer: 3,
explain: "Dumpster diving searches discarded materials for useful information; even low-quality shreds or apparently nonsensitive facts can build credibility.",
tags: ["dumpster-diving", "social-engineering"]
},
{
type: "multi",
q: "Which scenarios involve physically following someone into a secure area?",
options: ["Tailgating without the authorized person's knowledge", "Phishing with a familiar logo", "Piggybacking through deception such as asking to hold the door", "DNS poisoning of a shared cache", "Shoulder surfing a PIN at an ATM"],
answer: [0, 2],
explain: "Tailgating follows an authorized person without their knowledge or cooperation, while piggybacking uses deception to get an employee to allow entry; phishing, DNS poisoning, and shoulder surfing do not involve physical entry.",
tags: ["tailgating", "piggybacking"]
},
{
type: "mcq",
q: "What is shoulder surfing, and how is it concealed?",
options: ["Following an employee through a secure door without permission", "Offering gifts in exchange for temporary access", "Searching trash for information used to build credibility", "Spoofing unencrypted Wi-Fi management frames", "Observing credential entry and reusing it later, concealing the observation with physical cover such as shielding the keypad"],
answer: 4,
explain: "Shoulder surfing secretly observes credentials during entry for later use, using physical cover like shielding the keypad to hide the observation.",
tags: ["shoulder-surfing", "social-engineering"]
},
{
type: "match",
q: "Match each phase of the social engineering attack cycle to what happens in it.",
pairs: [
{ item: "Phase 1: Research", match: "Gather information to make later interaction credible" },
{ item: "Phase 2: Building trust", match: "Use gathered information to establish a believable relationship" },
{ item: "Phase 3: Exploit", match: "Victim performs the requested action giving access or information" },
{ item: "Phase 4: Exit", match: "Avoid evidence or suspicion, possibly repeating the cycle" }
],
explain: "Research (longest, most important) enables trust-building, which enables the exploit, followed by a clean exit that may lead back into the cycle for deeper access.",
tags: ["social-engineering", "attack-cycle"]
},
{
type: "mcq",
q: "Which phase of the social engineering attack cycle is described as the most important and often the most time-consuming?",
options: ["Exit", "Reporting", "Exploit", "Building trust", "Research"],
answer: 4,
explain: "Phase 1 (Research) is the most important phase and often takes the most time, since the attacker needs information that makes later interaction credible.",
tags: ["social-engineering", "attack-cycle"]
},
{
type: "mcq",
q: "During Phase 4 of a social engineering attack, what is the attacker trying to do?",
options: ["Gather background information on the victim", "Establish a believable relationship with the victim", "Get the victim to perform the requested action", "Avoid evidence or suspicion, possibly to repeat the cycle", "Report the weakness to the organization"],
answer: 3,
explain: "Phase 4 (Exit) is intended to avoid evidence or suspicion; the attacker may then repeat the cycle to gain deeper access.",
tags: ["social-engineering", "attack-cycle"]
},
{
type: "mcq",
q: "What is the most important defense against social engineering?",
options: ["Port mirroring on every switch", "Employee training with frequent reminders and measurable compliance", "Disabling all USB ports in the building", "Requiring biometric locks on every door", "Encrypting all malware signatures"],
answer: 1,
explain: "Employee training is the most important defense, reinforced by frequent reminders and current threat tips, with scheduled training measured for compliance and pass rates.",
tags: ["social-engineering", "training"]
},
{
type: "tf",
q: "A gray hat hacker always works under a written contract with the organization being tested.",
answer: false,
explain: "The written contract describes white hat work; gray hats may engage in illegal activity under a personal code and may operate anonymously since it remains prosecutable.",
tags: ["hacker", "gray-hat"]
},
{
type: "tf",
q: "Building trust is Phase 1 of the social engineering attack cycle.",
answer: false,
explain: "Phase 1 is Research; building trust is Phase 2, using the information research gathered.",
tags: ["social-engineering", "attack-cycle"]
},
{
type: "mcq",
q: "A former employee uses still-active credentials to access old company servers and brag to friends. What is this?",
options: ["A vulnerability assessment", "A friendly DoS condition", "An approved penetration test", "A back door in legacy firmware", "An insider threat"],
answer: 4,
explain: "An insider threat is a trusted person (employee, former employee, contractor, or associate) causing a security problem intentionally or unintentionally; former employees with residual access and system knowledge fit exactly.",
tags: ["insider-threat"]
},
{
type: "mcq",
q: "Why is an insider especially dangerous to an organization?",
options: ["Insiders control all firewall rules by default", "Insiders can bypass every IDS signature", "Insiders already know the organization's systems, procedures, and security practices", "Insiders are always working with external bot herders", "Insiders cannot be monitored by any tool"],
answer: 2,
explain: "The insider's existing knowledge of systems, procedures, and security practices makes the threat especially dangerous.",
tags: ["insider-threat"]
},
{
type: "mcq",
q: "What does the principle of least privilege require?",
options: ["Users receive only the access needed for their role", "Privileged accounts are never monitored", "Every user receives administrative access for convenience", "Passwords are shared within each department", "All ports remain open for troubleshooting"],
answer: 0,
explain: "Least privilege means giving users only the privileges required to perform their assigned tasks, a frequent Network+ exam point.",
tags: ["least-privilege"]
},
{
type: "multi",
q: "Which practices help reduce people risks?",
options: ["Performing background checks where appropriate", "Applying the principle of least privilege", "Pressuring employees to bypass access policies for visitors", "Establishing checks and balances such as mandatory vacations and job rotations", "Using DLP controls to block sensitive data exfiltration"],
answer: [0, 1, 3, 4],
explain: "Background checks, least privilege, checks and balances (scheduled access, mandatory vacations, job rotations), and DLP all reduce people risks; management should support, not pressure, employees who enforce access boundaries.",
tags: ["insider-threat", "least-privilege", "dlp"]
},
{
type: "mcq",
q: "Through which channels can DLP controls prevent sensitive data from leaving?",
options: ["Only through printed paper memos", "Flash drives, email, or cloud storage", "Only through encrypted VPN tunnels", "Only through social media posts", "Only through DNS queries"],
answer: 1,
explain: "DLP (data loss prevention) identifies sensitive data and prevents copying or transmission through channels such as flash drives, email, or cloud storage.",
tags: ["dlp"]
},
{
type: "fill",
q: "What is the manipulation of social relationships to gain access called?",
answer: "social engineering",
explain: "Social engineering manipulates social relationships to gain access, and human error, ignorance, and omission account for more than half of breaches by some estimates.",
tags: ["social-engineering"]
},
{
type: "fill",
q: "What legitimate-looking communication requests access or authentication information from the victim?",
answer: "phishing",
explain: "Phishing appears legitimate and requests access or authentication information, using urgency, authority cues, and specific details.",
tags: ["phishing"]
},
{
type: "fill",
q: "What is a trusted person who causes a security problem intentionally or unintentionally called?",
answer: "insider threat",
explain: "An insider threat is a trusted person (employee, former employee, contractor, or associate) causing harm intentionally or unintentionally.",
tags: ["insider-threat"]
},
{
type: "match",
q: "Match each social engineering attack to its method.",
pairs: [
{ item: "Baiting", match: "Enticing files, downloads, or unguarded USB media" },
{ item: "Quid pro quo", match: "Free gift or service for information or access" },
{ item: "Dumpster diving", match: "Searching discarded materials for useful information" },
{ item: "Tailgating", match: "Following an authorized person in without their knowledge" },
{ item: "Shoulder surfing", match: "Secretly observing credential entry for later use" }
],
explain: "Each attack manipulates people rather than technology: baiting lures, quid pro quo trades, dumpster diving scavenges, tailgating follows, and shoulder surfing observes.",
tags: ["social-engineering"]
},
{
type: "mcq",
q: "What is a DoS attack?",
options: ["An isolated virtual environment for running suspicious code", "A deliberately vulnerable decoy system", "A checksum comparison that detects changed files", "An attack or condition that prevents legitimate users from using normal resources", "An assessment that examines every aspect of the network"],
answer: 3,
explain: "A DoS (denial-of-service) attack prevents legitimate users from using normal network resources, commonly by flooding a system with requests, though malfunctioning software can also cause it.",
tags: ["dos"]
},
{
type: "mcq",
q: "What distinguishes a DDoS attack from a simple DoS attack?",
options: ["DDoS encrypts data and demands payment", "DDoS traffic comes from many sources such as compromised zombies", "DDoS alters DNS records to redirect users", "DDoS observes credential entry for later reuse", "DDoS searches discarded materials for information"],
answer: 1,
explain: "A DDoS (distributed DoS) floods the target from many sources, typically compromised machines called zombies; a bot herder can remotely control many bots as a botnet or zombie army.",
tags: ["ddos", "botnet"]
},
{
type: "mcq",
q: "In a DRDoS attack, what role do reflectors play?",
options: ["They encrypt malware so signatures cannot identify it", "They establish a baseline checksum for monitored files", "They trust only the legitimate DHCP-server interface", "Uninfected computers receive spoofed requests and send responses to the victim", "They quarantine malicious sources while traffic continues"],
answer: 3,
explain: "A DRDoS (distributed reflection DoS) bounces the attack off uninfected reflectors: the attacker spoofs the source IP so reflectors direct their responses at the target.",
tags: ["drdos", "ddos"]
},
{
type: "mcq",
q: "What makes a DRDoS attack an amplified attack?",
options: ["The attacker uses many passwords against one account", "The malware changes its bytes on every transfer", "A small request causes a large response toward the target", "The attack encrypts backups as well as live data", "Responses from trusted ports are automatically allowed"],
answer: 2,
explain: "In an amplified DRDoS, a small request triggers a large response, multiplying traffic toward the victim; protocols involved include DNS, NTP, ICMP, SNMP, and LDAP.",
tags: ["drdos", "amplified"]
},
{
type: "multi",
q: "Which statements about DoS variants are true?",
options: ["A PDoS damages firmware beyond repair, effectively bricking the device", "A friendly DoS is always a deliberate criminal attack", "DRDoS responses come from infected zombies", "A friendly DoS is an unintentional surge such as traffic from a flash sale", "Amplified attacks use a large request to cause a small response"],
answer: [0, 3],
explain: "PDoS (permanent DoS) bricks devices such as routers and switches, while friendly DoS is nonmalicious overload from events like flash sales or major news; DRDoS uses uninfected reflectors, and amplification means a small request causes a large response.",
tags: ["dos", "pdos"]
},
{
type: "mcq",
q: "Which devices are typical targets of a PDoS attack?",
options: ["Routers and switches, whose firmware is damaged beyond repair", "Printers and copiers awaiting secure disposal", "Honeypots containing false sensitive content", "TAP devices feeding monitoring systems", "Sandbox virtual machines"],
answer: 0,
explain: "A PDoS (permanent DoS) damages firmware beyond repair, effectively bricking the device; routers and switches are typical targets.",
tags: ["pdos", "dos"]
},
{
type: "mcq",
q: "A major news event drives a sudden traffic surge that overwhelms a site with no malicious intent. What is this?",
options: ["An amplified DRDoS attack", "A PDoS attack", "A friendly DoS condition", "A logic bomb", "An on-path attack"],
answer: 2,
explain: "Friendly DoS is an unintentional, nonmalicious denial of service caused by a sudden traffic surge such as a flash sale or major news event.",
tags: ["dos", "friendly-dos"]
},
{
type: "mcq",
q: "An evil twin places a rogue access point between a client and the legitimate network to intercept traffic. What kind of attack does this enable?",
options: ["A friendly DoS surge", "A back door in the access point firmware", "DNS poisoning of the shared cache", "An on-path (man-in-the-middle) attack", "A PDoS bricking attack"],
answer: 3,
explain: "An on-path (MitM) attack relies on intercepted transmissions; a rogue AP between client and network lets the attacker redirect or capture traffic, steal passwords, or present a fraudulent site.",
tags: ["on-path", "mitm", "evil-twin"]
},
{
type: "mcq",
q: "A gamer is repeatedly bumped off Wi-Fi and must reconnect, over and over. What attack is most likely?",
options: ["FTP bounce", "DDoS flood", "Deauthentication attack", "Tailgating", "Dumpster diving"],
answer: 2,
explain: "Forged deauthentication frames repeatedly force Wi-Fi clients off the network, creating a wireless denial of service; deauth frames are unencrypted and easily spoofed.",
tags: ["deauth", "wireless"]
},
{
type: "tf",
q: "Deauthentication frames are unencrypted and can be easily spoofed.",
answer: true,
explain: "Deauthentication exists for valid reasons, but the frames are unencrypted and easily spoofed, so an attacker can forge them to a client, AP, or broadcast destination.",
tags: ["deauth", "wireless"]
},
{
type: "mcq",
q: "Beyond denial of service, what can a deauthentication attack enable?",
options: ["Faster roaming between access points", "Stronger WPA3 encryption negotiation", "Automatic firmware patching of clients", "Additional information gathering or an on-path attack", "Legal protection through a CEED"],
answer: 3,
explain: "Forcing clients off with forged deauth frames creates a Wi-Fi DoS and can also enable further information gathering or an on-path attack once clients reconnect.",
tags: ["deauth", "on-path"]
},
{
type: "mcq",
q: "What is an FTP bounce attack?",
options: ["A client asks an FTP server to connect to an arbitrary host and port for scanning or delivering malicious code", "A flood of SYN requests from many compromised zombies", "A forged deauthentication frame that bumps clients off Wi-Fi", "An expired certificate that hides data removal from monitoring", "A mirrored switch port that copies traffic to an IDS"],
answer: 0,
explain: "In an FTP bounce, a client asks an FTP server to connect to an arbitrary host and port, enabling port scanning or transmission of malicious code; modern FTP servers restrict responses to the original client.",
tags: ["ftp", "ftp-bounce"]
},
{
type: "mcq",
q: "Telnet is insecure for remote administration. What should replace it?",
options: ["FTP with anonymous login", "SNMPv1 with community strings", "HTTP without encryption", "DNS with larger cache timeouts", "SSH, or Telnet with IPsec where applicable"],
answer: 4,
explain: "Telnet is an insecure remote administration protocol; SSH is the secure replacement, and Telnet can also be used with IPsec where applicable.",
tags: ["telnet", "ssh"]
},
{
type: "mcq",
q: "An assessment finds SNMPv1 in use on network devices. What is the recommended action?",
options: ["Keep SNMPv1 because it provides the strongest security", "Disable DNS on the devices instead", "Replace Telnet with FTP on the same devices", "Upgrade to SNMPv3, which provides stronger security", "Move the devices into a honeynet"],
answer: 3,
explain: "SNMPv1 and SNMPv2 provide older, weaker security; SNMPv3 is the secure variant to use instead.",
tags: ["snmp"]
},
{
type: "mcq",
q: "What is DNS poisoning (spoofing)?",
options: ["Flooding a web server with SYN requests from zombies", "Altering DNS records or cache so a hostname resolves to an attacker location", "Encrypting DNS traffic with a logic bomb", "Bricking a router by damaging its firmware", "Copying switch traffic to a monitoring port"],
answer: 1,
explain: "DNS poisoning alters DNS records or a server cache so a hostname resolves to an attacker-controlled location such as a phishing site; when caches are shared, a poisoned entry can spread broadly.",
tags: ["dns-poisoning"]
},
{
type: "mcq",
q: "Why are legacy systems especially exposed to back doors?",
options: ["Legacy systems cannot be added to a honeynet", "Back doors are flaws or hidden access originally for developers that were never removed through updates", "Legacy systems reject all security patches automatically", "Back doors only exist in wireless protocols", "Legacy hardware cannot run a sandbox"],
answer: 1,
explain: "A back door is a security flaw or hidden access mechanism originally intended for developer use; legacy systems are especially vulnerable when such flaws are not removed or corrected through updates.",
tags: ["back-door"]
},
{
type: "fill",
q: "What is a collection of compromised systems controlled through bots, typically from a command-and-control server?",
answer: "botnet",
explain: "A botnet (zombie army) is a collection of compromised systems or devices controlled through bots from a C&C server, often used in DDoS attacks.",
tags: ["botnet", "bot"]
},
{
type: "mcq",
q: "Which malware self-replicates and can piggyback on files or external media?",
options: ["A Trojan horse", "A logic bomb", "A virus", "A back door", "A honeypot"],
answer: 2,
explain: "A virus self-replicates and can infect a system through the network or by piggybacking on files or external media; it can damage systems or simply annoy users.",
tags: ["virus", "malware"]
},
{
type: "mcq",
q: "How does a Trojan horse differ from a virus?",
options: ["A Trojan replicates faster than any virus", "A Trojan only infects network printers", "A Trojan travels independently between networks", "A Trojan encrypts backups before locking live data", "A Trojan masquerades as useful software and does not replicate"],
answer: 4,
explain: "A Trojan masquerades as useful software but performs harmful actions; unlike a virus, it does not replicate, so it is not a virus.",
tags: ["trojan", "malware"]
},
{
type: "mcq",
q: "Which malware travels independently between computers and networks and can carry viruses?",
options: ["A worm", "A logic bomb", "A sandbox signature", "A firewall rule", "A honeypot"],
answer: 0,
explain: "A worm is independent malware that travels between computers and networks through any file-transfer mechanism and can carry viruses with it.",
tags: ["worm", "malware"]
},
{
type: "mcq",
q: "Malicious bots connect to a C&C server so they can be controlled as part of what?",
options: ["A honeynet of decoy systems", "A screened subnet behind two firewalls", "A botnet used for DDoS, spam, and back doors", "A sandbox for analyzing phishing links", "A SPAN port on a switch"],
answer: 2,
explain: "Malicious bots connect to a C&C (command-and-control) server and can be controlled as part of a botnet to damage files, distribute content, join DDoS attacks, and create back doors.",
tags: ["bot", "botnet", "c&c"]
},
{
type: "mcq",
q: "Ransomware has encrypted a company's data including backups. What is the most dependable defense described in the material?",
options: ["Paying the ransom immediately to restore operations", "Regular manual backups kept disconnected between backup operations", "Running the malware inside a honeypot", "Disabling DHCP snooping on all switches", "Reversing Type 7 password strings"],
answer: 1,
explain: "Regular manual backups that remain disconnected between backup operations are the most dependable defense; payment does not guarantee restoration, and ransomware may also exfiltrate data or threaten to publish it.",
tags: ["ransomware", "backup"]
},
{
type: "multi",
q: "Which statements about ransomware are supported by the material?",
options: ["It usually encrypts data, potentially including backups and cloud data", "Payment guarantees full data restoration", "It may exfiltrate data and threaten to publish it", "Victims should keep backups connected at all times", "Data may be deleted over time as pressure"],
answer: [0, 2, 4],
explain: "Ransomware usually encrypts data including backups, removable media, and cloud data, may delete it over time, and may exfiltrate and threaten to publish it; payment does not guarantee restoration, and backups should stay disconnected.",
tags: ["ransomware"]
},
{
type: "mcq",
q: "Malware changes its bytes, size, or instructions on each transfer. Which characteristic is this?",
options: ["Stealth", "Encryption", "Polymorphism", "Time dependence", "File integrity"],
answer: 2,
explain: "Polymorphism changes the malware's bytes, size, or instructions on each transfer; Natas combines polymorphism with stealth, which disguises malware or replaces legitimate code.",
tags: ["polymorphism", "malware"]
},
{
type: "tf",
q: "Encryption is the malware characteristic that disguises malware by replacing legitimate code.",
answer: false,
explain: "That describes stealth; encryption means malware code is encrypted so simple string-based signatures cannot easily identify it.",
tags: ["malware", "stealth", "encryption"]
},
{
type: "mcq",
q: "A date-triggered flaw similar to the Year 2000 problem best illustrates which malware characteristic?",
options: ["Polymorphism", "Stealth", "Encryption", "Time dependence, such as a logic bomb", "Amplification"],
answer: 3,
explain: "Time dependence means malware activates only on a particular date or condition; a logic bomb is the example, though logic bombs are not always malicious.",
tags: ["logic-bomb", "malware"]
},
{
type: "match",
q: "Match each malware type to its characteristic behavior.",
pairs: [
{ item: "Virus", match: "Self-replicates via network, files, or external media" },
{ item: "Trojan horse", match: "Masquerades as useful software without replicating" },
{ item: "Worm", match: "Travels independently between computers and networks" },
{ item: "Bot", match: "Connects to a C&C server for remote control" },
{ item: "Ransomware", match: "Locks or encrypts data and demands payment" }
],
explain: "Viruses replicate, Trojans pose without replicating, worms roam independently, bots obey a C&C server, and ransomware locks data for payment.",
tags: ["malware"]
},
{
type: "fill",
q: "What malware locks data or a system and presents a demand for payment?",
answer: "ransomware",
explain: "Ransomware locks data or a system (usually by encrypting it) and presents a demand for payment, with data sometimes deleted over time.",
tags: ["ransomware"]
},
{
type: "mcq",
q: "How does a security risk assessment differ from a business risk assessment?",
options: ["A security assessment reviews vendors, while a business assessment reviews posture", "A security assessment evaluates network threats and vulnerabilities, while a business assessment evaluates the impact of threats on business processes", "A security assessment requires regulators, while a business assessment is always internal", "A security assessment examines compromises, while a business assessment scans ports", "They are identical processes with different names"],
answer: 1,
explain: "A security risk assessment evaluates the threats and vulnerabilities of a network; a business risk assessment evaluates the impact of potential threats on business processes such as ordering, delivery, and billing.",
tags: ["risk-assessment"]
},
{
type: "mcq",
q: "When should vendor (third-party) risk assessment occur, and who should review it?",
options: ["Only after a breach, reviewed by one isolated group", "Only for vendors handling paper records, reviewed by finance", "Only during penetration tests, reviewed by the red team", "Before the relationship and periodically after, reviewed across departments", "Never, because partners cannot introduce risk"],
answer: 3,
explain: "Vendor assessment should occur before the relationship is established and periodically afterward (perhaps annually), reviewed across departments rather than one isolated group, since an attacker can reach an organization through a partner such as a compromised HVAC vendor.",
tags: ["vendor-risk"]
},
{
type: "mcq",
q: "A team thoroughly examines every aspect of the network to determine whether it has already been compromised. Which assessment is this?",
options: ["Vendor risk assessment", "Vulnerability scan", "Business process assessment", "Compliance audit", "Posture assessment"],
answer: 4,
explain: "A posture assessment thoroughly examines each aspect of the network to determine whether it has been compromised; a threat assessment instead identifies specific threats or risk factors.",
tags: ["posture-assessment"]
},
{
type: "match",
q: "Match each assessment type to what it evaluates.",
pairs: [
{ item: "Security risk assessment", match: "Threats and vulnerabilities of a network" },
{ item: "Business risk assessment", match: "Impact of threats on business processes" },
{ item: "Vendor risk assessment", match: "Security and compliance risks from suppliers" },
{ item: "Posture assessment", match: "Whether the network has been compromised" },
{ item: "Threat assessment", match: "Specific threats or risk factors" }
],
explain: "Each assessment answers a different question: security looks at weaknesses, business at process impact, vendor at suppliers, posture at existing compromise, and threat at specific dangers.",
tags: ["risk-assessment"]
},
{
type: "mcq",
q: "What is the first step of the assessment sequence?",
options: ["Document findings and next steps", "Determine which resources could be harmed", "Identify threats and risk factors", "Develop response and interim risk-reduction plans", "Run a penetration test"],
answer: 2,
explain: "Assessment begins by identifying threats and risk factors, then determining affected resources, developing response plans, and documenting findings and next steps.",
tags: ["risk-assessment"]
},
{
type: "mcq",
q: "How often should a posture assessment be performed?",
options: ["Only once, when the network is built", "Every five years regardless of changes", "Only after a data breach is confirmed", "At least annually, preferably quarterly, and after significant changes", "Only when regulators demand an audit"],
answer: 3,
explain: "A posture assessment should be performed at least annually, preferably quarterly, and after significant network changes.",
tags: ["posture-assessment"]
},
{
type: "mcq",
q: "What is a security audit (IT audit)?",
options: ["A scan that discovers every host on the network", "An assessment performed by an accredited company, sometimes required by customers or regulators", "A red-team exercise with no warning to defenders", "A disconnected manual backup of all data", "A firewall rule that permits all traffic"],
answer: 1,
explain: "An assessment performed by an accredited company is a security (IT) audit; some customers or regulators require one, and organizations may otherwise assess in-house with the right skills and time.",
tags: ["security-audit"]
},
{
type: "mcq",
q: "Who establishes PCI DSS stringency levels and who enforces compliance?",
options: ["The Security Standards Council sets standards varying with annual transaction volume; card brands such as Visa and MasterCard enforce them", "MITRE sets them and Tenable enforces them", "The EU sets them and local police enforce them", "CompTIA sets them and employers enforce them", "The HVAC vendor sets them and auditors enforce them"],
answer: 0,
explain: "PCI DSS defines requirements for processing credit-card information; the Security Standards Council establishes the standards with stringency varying by annual transaction volume, and card brands such as Visa and MasterCard enforce compliance.",
tags: ["pci-dss", "compliance"]
},
{
type: "mcq",
q: "What does the GDPR establish?",
options: ["Port-scan legality for internal employees", "Password-encryption defaults for routers", "Protections for personal information of people in the EU, including breach-handling requirements", "Firmware update schedules for switches", "Backup retention periods for HVAC vendors"],
answer: 2,
explain: "The GDPR (General Data Protection Regulation) protects personal information of people in the EU and specifies breach-handling requirements; data about EU citizens may need EU-based storage, and GDPR can apply worldwide to handlers of EU citizen information.",
tags: ["gdpr", "compliance"]
},
{
type: "mcq",
q: "An organization must keep data within the same geopolitical boundaries where it was created and follow local laws there. Which terms apply?",
options: ["Data localization for the boundary rule and data sovereignty for the applicable laws", "Data sovereignty only", "Data residency only", "Data locality for the laws and data residency for the boundary", "Posture assessment and threat assessment"],
answer: 0,
explain: "Data localization requires keeping data within the geopolitical boundaries where it was created, data residency is where data is stored, and data sovereignty covers the laws applying by jurisdiction (objectives also use data locality).",
tags: ["data-residency", "data-sovereignty", "gdpr"]
},
{
type: "multi",
q: "Which questions belong in a vendor (third-party) risk assessment?",
options: ["Is the vendor trustworthy?", "Is the vendor financially stable?", "Does the vendor offer the lowest price?", "Does it comply with required standards and maintain adequate IT security?", "Does the vendor use our logo?"],
answer: [0, 1, 3],
explain: "Vendor assessment asks about trustworthiness, financial stability, standards compliance, and IT security posture; price and logo use are not security criteria.",
tags: ["vendor-risk"]
},
{
type: "tf",
q: "A vulnerability assessment identifies vulnerabilities without exploiting them.",
answer: true,
explain: "Vulnerability assessment finds weaknesses without exploitation and is the first step in broader security testing; penetration testing then attempts to exploit them.",
tags: ["vulnerability-assessment"]
},
{
type: "mcq",
q: "How do authenticated and unauthenticated vulnerability assessments differ?",
options: ["Authenticated assessments are illegal, unauthenticated ones are legal", "Authenticated assessments start with trusted-user access, while unauthenticated assessments start from the network perimeter", "Authenticated assessments exploit flaws, unauthenticated ones never scan", "Authenticated assessments use Nmap, unauthenticated ones use Nessus", "They differ only in which report template is used"],
answer: 1,
explain: "An authenticated vulnerability assessment starts with the same access level as a trusted user; an unauthenticated assessment starts from the network perimeter.",
tags: ["vulnerability-assessment"]
},
{
type: "mcq",
q: "How does penetration testing relate to vulnerability assessment?",
options: ["Pen testing replaces assessment and never scans first", "Pen testing is identical to a compliance audit", "Pen testing only reviews paper policies", "Pen testing uses hacking techniques to identify vulnerabilities and then attempts to exploit them, starting from assessment", "Pen testing can only be performed by internal employees"],
answer: 3,
explain: "Pen testing starts with vulnerability assessment and proceeds into exploitation, ranging from checking default HVAC credentials to full-scope professional security assessment.",
tags: ["pen-testing"]
},
{
type: "match",
q: "Match each penetration-testing tool to its stated purpose.",
pairs: [
{ item: "Wireshark", match: "Captures and analyzes network traffic" },
{ item: "Nmap", match: "Performs network and port scanning" },
{ item: "Hashcat / John the Ripper", match: "Password cracking" },
{ item: "Aircrack-ng", match: "Monitors and manipulates wireless networks" },
{ item: "Metasploit", match: "Researches vulnerabilities and combines scans with exploits" }
],
explain: "Each tool has a distinct role: Wireshark captures traffic, Nmap scans networks and ports, Hashcat/John crack passwords, Aircrack-ng targets wireless, and Metasploit pairs scans with exploits.",
tags: ["pen-testing", "tools"]
},
{
type: "mcq",
q: "A scan finds port 23 open on a host. What does this most likely indicate?",
options: ["Telnet may be available and should be investigated", "The host is running a honeypot with certainty", "The host is fully patched against all threats", "DNS poisoning is in progress", "The DHCP snooping binding is corrupt"],
answer: 0,
explain: "Nmap originated as a port scanner; discovering open port 23 can indicate Telnet is available and may need investigation since Telnet is insecure.",
tags: ["nmap", "telnet"]
},
{
type: "mcq",
q: "Which group coordinates collaboration and feedback between attackers and defenders, rather than testing staff under realistic surprise?",
options: ["Red team", "Blue team", "Purple team", "Botnet herders", "Internal auditors"],
answer: 2,
explain: "A purple team coordinates collaboration and feedback between attack and defense (or combines both functions), giving insight into technology and paths but less information about staff performance under surprise; the red team attacks, often hired externally, while the internal blue team defends, possibly unwarned.",
tags: ["red-team", "blue-team", "purple-team"]
},
{
type: "tf",
q: "In a red team-blue team exercise, the blue team is often internal and may receive no warning that a test is underway.",
answer: true,
explain: "The red team is often hired from outside while the blue team is internal and may get no warning; the emphasis is on detection and response, and the red team may use social engineering.",
tags: ["red-team", "blue-team"]
},
{
type: "multi",
q: "What can an intentional network scan discover?",
options: ["Every host on the network", "Services, software, OS, and application versions", "Open, closed, and filtered ports", "The plaintext of all encrypted traffic", "Sensitive data that is unencrypted or poorly encrypted"],
answer: [0, 1, 2, 4],
explain: "Scans reveal hosts, services and versions, device configurations, port states, firewalls, and poorly protected sensitive data; they cannot decrypt properly encrypted traffic, but they expose insecure ports, outdated software, and audit problems.",
tags: ["scanning", "nmap"]
},
{
type: "mcq",
q: "Which scanning tool is developed by Tenable with continuously updated vulnerability information?",
options: ["SimplyEmail", "Zenmap", "PowerShell", "Aircrack-ng", "Nessus"],
answer: 4,
explain: "Nessus, developed by Tenable, performs sophisticated vulnerability scans, can identify unencrypted sensitive data, operates on the network or off-site, and is continuously updated.",
tags: ["nessus", "scanning"]
},
{
type: "mcq",
q: "A Metasploit-oriented scan reveals router administrator credentials stored in plaintext. What does this demonstrate?",
options: ["Metasploit only scans for open Wi-Fi networks", "PowerShell cannot automate security testing", "Plaintext credentials are secure on internal routers", "Nessus cannot operate off-site", "Metasploit combines scans and exploits to expose attack routes including plaintext credentials"],
answer: 4,
explain: "Metasploit combines known scans and exploits to explore attack routes; a scan using HTTP, SMTP, SMB, Nmap, Telnet, FTP, and UDP probes can reveal problems such as plaintext router administrator credentials.",
tags: ["metasploit", "scanning"]
},
{
type: "mcq",
q: "An IDS is compared to an internal camera monitor. What does the analogy mean?",
options: ["It physically records everyone entering the building", "It blocks attacks inline before they enter", "It detects and reports suspicious activity rather than directly blocking it", "It encrypts all monitored traffic", "It replaces the firewall entirely"],
answer: 2,
explain: "An IDS monitors network traffic and alerts on suspicious activity; like a camera monitor it detects and reports rather than directly blocking, and it can run on workstations, servers, switches, routers, or firewalls.",
tags: ["ids"]
},
{
type: "mcq",
q: "How do the two IDS detection methods differ?",
options: ["Anomaly detection compares current behavior against a normal baseline, while signature-based detection looks for known attack patterns", "Both methods require a TAP device to function", "Anomaly detection uses known attack patterns, signature detection uses baselines", "Signature detection needs no updates, anomaly detection needs hourly ones", "Anomaly detection blocks traffic, signature detection only logs"],
answer: 0,
explain: "Statistical anomaly detection compares current behavior with a normal baseline and alerts on deviations; signature-based detection matches known suspicious patterns, requiring useful signatures to be maintained and irrelevant ones retired.",
tags: ["ids", "anomaly", "signature"]
},
{
type: "mcq",
q: "FIM establishes a baseline checksum for a file and periodically recalculates it. What does a mismatch indicate, and where does FIM run?",
options: ["The baseline is normal, and FIM runs on a TAP", "The network is compromised, and FIM runs on the edge router", "A signature needs updating, and FIM runs in the cloud", "The file changed, and FIM runs as part of a HIDS protecting a single host", "The switch port is mirrored, and FIM runs on the NIDS"],
answer: 3,
explain: "FIM (file integrity monitoring) is part of a HIDS (host-based IDS) protecting one host: a checksum mismatch against the baseline means the file changed.",
tags: ["fim", "hids"]
},
{
type: "mcq",
q: "Where is a NIDS typically placed, and how does it receive traffic?",
options: ["On a single laptop, scanning local files", "Inline between keyboard and PC", "At the network edge, perimeter, or screened subnet, receiving duplicate packets off to the side", "Inside the DHCP pool configuration", "On the Internet backbone as an exterior router"],
answer: 2,
explain: "A NIDS (network-based IDS) protects a whole network or portion, often at the edge, perimeter, or screened subnet (formerly DMZ), positioned off to the side to receive duplicate packets, and it can detect patterns such as DoS.",
tags: ["nids"]
},
{
type: "mcq",
q: "How do port mirroring (SPAN) and a TAP differ for feeding a NIDS?",
options: ["SPAN is a physical device in the cable, TAP is a switch software feature", "Port mirroring copies some switch traffic and can miss packets, while a TAP captures all traffic between two devices", "TAPs only work on wireless traffic, SPAN only on fiber", "SPAN encrypts the copy, TAP sends plaintext", "They are identical technologies with different vendors"],
answer: 1,
explain: "Port mirroring (SPAN) configures a switch port to send a copy of traffic to the monitor, cheap and easy but able to miss packets; a TAP (test access point) sits between two devices capturing everything, more reliable at the cost of money and a physical device.",
tags: ["span", "tap", "nids"]
},
{
type: "match",
q: "Match each IDS detection result to its meaning.",
pairs: [
{ item: "True positive", match: "A real malicious or abnormal condition is detected" },
{ item: "False positive", match: "A problem is reported that is not actually a problem" },
{ item: "True negative", match: "Normal activity is correctly identified as normal" },
{ item: "False negative", match: "A real problem is missed" }
],
explain: "True results are correct calls and false results are mistakes in either direction; rules should be customized, updated, and reevaluated to keep both error types down.",
tags: ["ids", "false-positive"]
},
{
type: "mcq",
q: "Why are excessive false positives dangerous?",
options: ["They overwhelm administrators, who may start ignoring alerts", "They brick routers beyond repair", "They encrypt the IDS baseline", "They disable DHCP snooping", "They publish sensitive data to customers"],
answer: 0,
explain: "Excessive false positives overwhelm administrators and can lead them to ignore alerts, letting real attacks slip through unnoticed.",
tags: ["false-positive", "ids"]
},
{
type: "fill",
q: "What deliberately vulnerable decoy system contains false or enticingly named sensitive content to attract attackers?",
answer: "honeypot",
explain: "A honeypot is a deliberately vulnerable decoy with false or enticingly named content that draws attackers away from production systems; isolation is essential since it is designed to be vulnerable.",
tags: ["honeypot"]
},
{
type: "mcq",
q: "What is a honeynet?",
options: ["A single host protected by FIM checksums", "A mirrored switch port feeding one IDS", "A backup disconnected between operations", "A network containing multiple honeypots", "An encrypted tunnel between two sites"],
answer: 3,
explain: "A honeynet is a network containing multiple honeypots; both reveal attacker behavior and new vulnerabilities, with examples including KFSensor, Thinkst Canary, and Honeyd.",
tags: ["honeynet", "honeypot"]
},
{
type: "mcq",
q: "Unlike an IDS, what can an IPS do with malicious traffic?",
options: ["Only log it for later review", "Only alert the management computer", "Stop or block it inline, such as quarantining a malicious source while legitimate traffic continues", "Only mirror it to another port", "Only encrypt it before forwarding"],
answer: 2,
explain: "An IPS (intrusion prevention system) operates inline, so it can stop or block traffic, for example quarantining a malicious source while legitimate traffic continues.",
tags: ["ips"]
},
{
type: "mcq",
q: "How do NIPS, HIPS, and IDPS relate?",
options: ["IDPS means using IDS and IPS together, with NIPS guarding a network and HIPS guarding a specific host", "NIPS and HIPS are both passive camera monitors", "NIPS protects one host, HIPS protects the whole network", "HIPS replaces the firewall, NIPS replaces the router", "IDPS is a type of honeypot"],
answer: 0,
explain: "A NIPS (network-based IPS) protects a network while a HIPS (host-based IPS) protects a specific host; using IDS and IPS together is an IDPS approach.",
tags: ["nips", "hips", "idps"]
},
{
type: "mcq",
q: "Which IDS/IPS technologies are open-source?",
options: ["Cisco, Juniper, and Palo Alto", "Suricata and Snort", "KFSensor and Honeyd", "Tenable and MITRE", "Imperva and ManageEngine"],
answer: 1,
explain: "IDS/IPS vendors include Cisco, Juniper, and Palo Alto; open-source examples are Suricata and Snort.",
tags: ["ids", "ips", "snort"]
},
{
type: "mcq",
q: "What is device hardening?",
options: ["Encrypting ransomware so it cannot execute", "Removing all passwords from network devices", "Placing every device inside a honeynet", "Securing devices against software and network attacks with multiple layers of device-specific and general techniques", "Auditing vendors once every five years"],
answer: 3,
explain: "Device hardening secures network devices against software and network attacks; effective hardening uses multiple layers and combines device-specific and general techniques.",
tags: ["hardening"]
},
{
type: "mcq",
q: "What made the 2017 Equifax breach possible?",
options: ["A zero-day with no available patch", "A web-server vulnerability whose patch had been available since the next day was never adequately applied, exposing about 143 million people", "A honeypot that attracted the attackers", "A TAP device that missed all packets", "A purple-team exercise gone wrong"],
answer: 1,
explain: "The breach affected about 143 million people including 209,000 credit-card numbers; a patch for the open-source web-server flaw had been available the next day but was not applied (adequately), and an expired public-key certificate further hid data removal from monitoring.",
tags: ["equifax", "patch"]
},
{
type: "mcq",
q: "In the Equifax incident, what role did an expired public-key certificate play?",
options: ["It encrypted the stolen credit-card numbers", "It backed up the disconnected manual copies", "It triggered the patch-management lifecycle", "It quarantined the malicious source", "It prevented complete internal monitoring, letting attackers remove data unnoticed"],
answer: 4,
explain: "An expired public-key certificate prevented complete internal monitoring, allowing attackers to remove substantial amounts of data without being noticed.",
tags: ["equifax", "certificate"]
},
{
type: "tf",
q: "Patches are generally smaller and more frequent than updates, and are often released specifically to address security problems.",
answer: true,
explain: "Updates to applications, operating systems, and firmware can fix bugs, add features, and close gaps; patches are generally smaller, more frequent, and often security-focused.",
tags: ["patch", "update"]
},
{
type: "match",
q: "Match each patch-management lifecycle step to its focus.",
pairs: [
{ item: "Discovery", match: "Know the network and decide which patches apply" },
{ item: "Standardization", match: "Keep OS and application versions consistent" },
{ item: "Implementation", match: "Validate, prioritize, test, and apply patches" },
{ item: "Assessment", match: "Evaluate patch success, coverage, and gaps" },
{ item: "Risk mitigation", match: "Add protective layers when a patch is incompatible" }
],
explain: "The lifecycle runs discovery, standardization, defense in depth, vulnerability reporting, implementation, assessment, and risk mitigation, with phased rollouts handled through change management.",
tags: ["patch", "lifecycle"]
},
{
type: "mcq",
q: "What guidance does the material give for routine firmware updates?",
options: ["Never update firmware under any circumstance", "Research the change thoroughly, upgrade locally when possible, and be ready to troubleshoot", "Always update remotely during business hours", "Firmware updates never introduce problems", "Only update firmware after a breach"],
answer: 1,
explain: "Opinions differ (if it ain't broke don't fix it versus regular updates), so research the change thoroughly, upgrade locally when possible, and be prepared to troubleshoot if problems arise.",
tags: ["firmware", "patch"]
},
{
type: "mcq",
q: "A Linux check `sudo ss -tuln | grep \"(23|21)\"` looks for which insecure services?",
options: ["DNS and HTTPS", "SNMPv3 and SSH", "NetBIOS and SMB", "NTP and LDAP", "Telnet and FTP, which should be disabled when not needed"],
answer: 4,
explain: "Insecure services such as Telnet (23) and FTP (21) should be disabled when not needed, since every open port or enabled service is another potential intrusion path.",
tags: ["telnet", "ftp", "hardening"]
},
{
type: "mcq",
q: "Why is one unnecessary open port dangerous?",
options: ["It directly bricks the device firmware", "It disables the IDS baseline", "It can start a daisy chain: entry, code execution, traffic flood, root access, then access to other systems", "It encrypts all backups automatically", "It creates a honeynet"],
answer: 2,
explain: "A compromise can cascade as a daisy chain: one open port gives first entry, leading to code execution, a traffic flood, root access, and then access to other systems.",
tags: ["hardening", "ports"]
},
{
type: "mcq",
q: "Which hardening step reduces wireless exposure on a device?",
options: ["Disabling Bluetooth, Wi-Fi, NFC, or infrared when not required", "Removing unused network segments only", "Enabling every startup process", "Opening ports 137-139 for legacy software", "Sharing one admin password"],
answer: 0,
explain: "Hardening guidelines include disabling unneeded radios (Bluetooth, Wi-Fi, NFC, infrared), preferring SSH/SFTP, starting only needed processes, removing unneeded software and segments, and closing unused ports.",
tags: ["hardening"]
},
{
type: "mcq",
q: "A port scan shows ports 22, 53, 139, and 443 open. Which one is legacy-only and should be closed?",
options: ["22", "53", "139", "443", "All four must stay open"],
answer: 2,
explain: "Ports 137-139 are legacy NetBIOS service ports that should be closed when not required; they have been associated with legacy malware such as WannaCry, while 22 (SSH), 53 (DNS), and 443 (HTTPS) serve current purposes.",
tags: ["netbios", "ports", "hardening"]
},
{
type: "mcq",
q: "An admin runs `sudo ufw status | grep '22'` on Ubuntu. What is being checked?",
options: ["Whether Telnet is listening on port 23", "The existing firewall rule for SSH port 22", "The DHCP snooping binding table", "The IDS signature version", "The FIM checksum baseline"],
answer: 1,
explain: "The material gives `sudo ufw deny 22/tcp` for closing SSH and `sudo ufw status | grep '22'` for checking that rule; similar deny rules cover NetBIOS, DNS, and HTTPS ports.",
tags: ["ufw", "ssh", "firewall"]
},
{
type: "mcq",
q: "Which credentials practice applies to every device, including HVAC chillers and security cameras?",
options: ["Keep the factory defaults for easy recovery", "Use one shared password across all devices", "Change default credentials such as admin, password, and 1234 before anything else", "Disable all authentication to simplify access", "Store passwords in the running configuration only"],
answer: 2,
explain: "Defaults like admin, password, admin, and 1234 are insecure; change them before doing anything else, store the new credentials securely, and avoid common or predictable ones on every device.",
tags: ["credentials", "hardening"]
},
{
type: "mcq",
q: "What does `ssh-keygen` do, and does it remove the need to change defaults?",
options: ["It scans for open ports; yes, keys replace all hardening", "It generates an SSH key pair for authentication more secure than passwords over distance; no, default credentials must still be changed", "It encrypts stored router passwords; yes", "It creates a honeypot user; no", "It disables Telnet; yes"],
answer: 1,
explain: "The `ssh-keygen` command (or PuTTY Key Generator) creates an SSH key pair for authentication that is more secure than passwords over long distances, but using keys does not eliminate the need to change default authentication credentials.",
tags: ["ssh", "ssh-keygen", "credentials"]
},
{
type: "multi",
q: "Which privileged-account precautions are recommended?",
options: ["Use a separate lower-privilege account for routine work", "Restrict privileged access to on-site use when possible", "Keep privileged accounts enabled permanently for convenience", "Disable privileged accounts when elevated access is no longer needed", "Log and monitor privileged actions with stringent passwords and MFA"],
answer: [0, 1, 3, 4],
explain: "Limit use (separate account), location (on-site when possible), duration (disable when unneeded), access (strong passwords, secure storage, MFA), and privacy (log and monitor, preferably by someone else, with tools like Imperva, ManageEngine, and Splunk).",
tags: ["privileged-access", "least-privilege", "mfa"]
},
{
type: "mcq",
q: "Which tools can monitor privileged actions?",
options: ["Wireshark, Nmap, and Zenmap", "KFSensor, Thinkst Canary, and Honeyd", "Imperva, ManageEngine, and Splunk", "Hashcat, John the Ripper, and Aircrack-ng", "Suricata and Snort only"],
answer: 2,
explain: "Privileged actions should be logged and monitored, preferably by someone other than the account owner, using tools such as Imperva, ManageEngine, and Splunk.",
tags: ["privileged-access", "monitoring"]
},
{
type: "match",
q: "Match each anti-malware placement to its trade-off from the material.",
pairs: [
{ item: "Host-based", match: "Protects endpoints but leaves coverage gaps on servers and virtual systems" },
{ item: "Server-based", match: "Protects server files but can slow network activity" },
{ item: "Network-based", match: "Defends the Internet connection but misses USB, laptop, or smartphone malware" },
{ item: "Cloud-based", match: "Scalable and cost-effective but adds traffic and coverage gaps" }
],
explain: "Protection and performance must be balanced: no single placement covers everything, so layered hardening beats relying on one product or placement (Microsoft Defender is built in; Bitdefender, Kaspersky, and Malwarebytes are third-party examples).",
tags: ["anti-malware"]
},
{
type: "mcq",
q: "What danger does a rogue DHCP server create?",
options: ["It bricks switch firmware beyond repair", "It encrypts the DHCP binding database", "It mirrors all switch traffic to attackers", "It provides clients with an attacker-controlled default gateway or DNS server", "It disables all wireless radios"],
answer: 3,
explain: "A rogue DHCP server can supply clients with an attacker-controlled default gateway or DNS server, redirecting their traffic.",
tags: ["rogue-dhcp", "dhcp-snooping"]
},
{
type: "mcq",
q: "How does DHCP snooping stop rogue DHCP servers?",
options: ["It encrypts all DHCP traffic with IPsec", "It trusts the port connected to the legitimate DHCP server and rejects DHCP responses arriving on untrusted client ports", "It mirrors DHCP traffic to a honeypot", "It disables every switch port by default forever", "It requires a CEED for each DHCP lease"],
answer: 1,
explain: "DHCP snooping distinguishes trusted DHCP-server interfaces from untrusted client interfaces (enabled globally with `ip dhcp snooping`); the switch builds an IP-to-MAC binding database and rejects server responses on untrusted ports.",
tags: ["dhcp-snooping"]
},
{
type: "mcq",
q: "An admin runs `show ip dhcp snooping binding`. What is displayed?",
options: ["The running configuration with plaintext passwords", "The IDS baseline and anomaly thresholds", "The MAC-to-IP bindings learned by DHCP snooping, with lease time, VLAN, and interface", "All open TCP and UDP ports", "The FIM checksum mismatches"],
answer: 2,
explain: "The command shows the learned MAC-to-IP bindings including lease time, VLAN, and interface; all ports are untrusted by default until the legitimate server interface is marked with `ip dhcp snooping trust`.",
tags: ["dhcp-snooping", "cisco"]
},
{
type: "mcq",
q: "How does DAI use the DHCP snooping binding database?",
options: ["It mirrors all ARP traffic to a NIDS", "It encrypts ARP replies with Type 7 encryption", "It disconnects manual backups between operations", "It compares incoming ARP source IP and MAC information against the bindings to validate ARP", "It quarantines the DHCP server"],
answer: 3,
explain: "DAI (dynamic ARP inspection) compares the source IP and source MAC in incoming ARP traffic with the DHCP snooping binding database, so DAI works with DHCP snooping to validate ARP information.",
tags: ["dai", "arp", "dhcp-snooping"]
},
{
type: "mcq",
q: "What makes ARP vulnerable to spoofing and poisoning?",
options: ["ARP passwords are stored in plaintext", "ARP performs no authentication", "ARP messages cannot cross switches", "ARP tables are encrypted with weak Type 7", "ARP requires a CEED for each entry"],
answer: 1,
explain: "ARP provides no authentication, making it vulnerable to spoofing and poisoning that can redirect traffic or disrupt communication, supporting DoS, on-path attacks, and MAC flooding (reduced by port security).",
tags: ["arp", "spoofing"]
},
{
type: "mcq",
q: "Which control reduces or eliminates MAC flooding?",
options: ["Vulnerability reporting", "Data localization", "Service password-encryption", "Port security", "Purple teaming"],
answer: 3,
explain: "Port security can reduce or eliminate MAC flooding, one of the attacks enabled by ARP weaknesses alongside DoS and on-path attacks.",
tags: ["port-security", "arp"]
},
{
type: "mcq",
q: "After decommissioning, who remains legally responsible for protecting data on a device?",
options: ["Nobody, once the device is powered off", "The disposal-service insurer automatically", "The organization that owned the device", "The manufacturer of the hard drive", "The DHCP server administrator"],
answer: 2,
explain: "Organizations remain legally responsible for protecting data even after a device is decommissioned; assets needing secure disposal include workstations, phones, printers, copiers, switches, firewalls, flash media, tape, and hard drives.",
tags: ["asset-disposal"]
},
{
type: "mcq",
q: "What legal protection can a CEED provide?",
options: ["It documents destruction to provide legal protection and support an audit trail", "It replaces the need for backups", "It guarantees attackers cannot recover data", "It encrypts data on decommissioned drives", "It certifies the vendor is financially stable"],
answer: 0,
explain: "A CEED (Certificate of Electronic Equipment Destruction) documents proper destruction, providing legal protection and audit support; disposal records should also capture date, time, method, disposition, resale valuation, and whether equipment was resold, recycled, or destroyed.",
tags: ["ceed", "asset-disposal"]
},
{
type: "mcq",
q: "What should a disposal service provide, and what must the organization track?",
options: ["Free resale of all equipment with no records", "Sanitization or destruction with possible insurance, plus inventory, secure transport, chain of custody, and disposal rules", "Remote wipes only, with no documentation", "Immediate resale without sanitization", "Destruction of paperwork only"],
answer: 1,
explain: "A disposal service can sanitize or destroy equipment and may provide insurance; hard drives should be destroyed before leaving when appropriate, with inventory, GPS tracking where used, secure transportation, documented rules, and chain of custody for returned equipment.",
tags: ["asset-disposal", "chain-of-custody"]
},
{
type: "mcq",
q: "Why is a remote wipe or factory reset insufficient for secure disposal?",
options: ["It bricks the device beyond repair", "It disables DHCP snooping bindings", "It violates PCI DSS enforcement rules", "It makes data inaccessible by normal methods but may not prevent recovery through specialized techniques", "It alerts the bot herder"],
answer: 3,
explain: "A remote wipe or factory reset blocks normal access but may not stop specialized recovery, so equipment must be sanitized before disposal and employees must return old devices to IT.",
tags: ["asset-disposal"]
},
{
type: "mcq",
q: "Two router accounts use the same password `cengage`, one created with `username wrigley password cengage` and one with `username maya secret cengage`. How do they differ in the configuration?",
options: ["Both appear identically in plaintext", "The secret version is stored more securely than the plaintext password version", "The password version is encrypted with MD5", "Neither can be used for console login", "Both require a CEED to delete"],
answer: 1,
explain: "`show running-config` reveals `username wrigley password 0 cengage` in plaintext (the 0 denotes unencrypted), while the secret version stores a more secure hash; similarly only the last enable setting takes effect and `service password-encryption` protects stored passwords.",
tags: ["cisco", "credentials", "secret"]
},
{
type: "mcq",
q: "What does `service password-encryption` do on a Cisco device?",
options: ["It disables all console passwords", "It creates a honeypot user account", "It mirrors configuration changes to a NIDS", "It applies encryption to passwords stored in the configuration", "It enables DHCP snooping globally"],
answer: 3,
explain: "`service password-encryption` encrypts passwords stored in the configuration; secret values remain stronger, with a leading 5 indicating MD5 hashing and 7 indicating weak reversible Type 7 encryption (reversible with a Type 7 reverser, unlike Type 5).",
tags: ["cisco", "password-encryption"]
},
{
type: "match",
q: "Match each Cisco IOS command to its purpose.",
pairs: [
{ item: "`ip dhcp snooping`", match: "Enable DHCP snooping globally" },
{ item: "`ip dhcp snooping trust`", match: "Mark the legitimate DHCP-server interface as trusted" },
{ item: "`show ip dhcp snooping binding`", match: "Display the learned IP-to-MAC binding database" },
{ item: "`copy run start`", match: "Save the running configuration as the startup configuration" },
{ item: "`service password-encryption`", match: "Encrypt passwords stored in the configuration" }
],
explain: "Snooping commands control trusted versus untrusted DHCP ports, the binding command verifies learned entries, `copy run start` preserves the configuration across reboots, and password-encryption protects stored secrets.",
tags: ["cisco", "dhcp-snooping"]
},
{
type: "fill",
q: "What switch feature validates incoming ARP source IP and MAC information against the DHCP snooping binding database?",
answer: "DAI",
accepts: ["dynamic ARP inspection", "Dynamic ARP Inspection"],
explain: "DAI (dynamic ARP inspection) validates ARP information against DHCP snooping bindings, countering spoofing and poisoning made possible because ARP performs no authentication.",
tags: ["dai", "arp"]
}
]
});
