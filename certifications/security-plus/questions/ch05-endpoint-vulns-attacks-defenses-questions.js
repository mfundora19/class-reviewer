window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 5: Endpoint Vulnerabilities, Attacks, and Defenses",
items: [
{
type: "mcq",
q: "Which term is the currently accepted name for any network-connected hardware device, from desktop computers to fitness trackers and drones?",
options: ["Client", "Mainframe", "Endpoint", "Host", "Workstation"],
answer: 2,
explain: "Endpoint is the current general term; host, client, and workstation are older or narrower usages.",
tags: ["endpoint", "terminology"]
},
{
type: "mcq",
q: "Which historical device term described specialized computers built for scientific or highly technical applications?",
options: ["Server farm", "Workstation", "Endpoint", "Botnet", "Hypervisor"],
answer: 1,
explain: "Workstation named the specialized scientific/technical computers; endpoint is the modern general term.",
tags: ["endpoint", "terminology"]
},
{
type: "mcq",
q: "Which definition best fits malware?",
options: ["A signed certificate binding identity to a key", "A firewall rule permitting outbound DNS", "A backup schedule for database dumps", "Software designed to interfere with normal functions and perform unwanted or harmful actions", "A log file recording only successful logins"],
answer: 3,
explain: "Malware is malicious software that disrupts normal operation or causes harm.",
tags: ["malware", "definition"]
},
{
type: "mcq",
q: "A threat actor holds a user's device hostage until a fee is paid. Which malware family does this primary action belong to?",
options: ["Masquerade", "Sidestep", "Launch", "Kidnap", "Eavesdrop"],
answer: 3,
explain: "Kidnap malware holds a device or data hostage for ransom.",
tags: ["malware", "classification"]
},
{
type: "mcq",
q: "A program secretly records a victim's activity without trying to capture keystrokes. Which malware family does this primary action belong to?",
options: ["Launch", "Kidnap", "Sidestep", "Masquerade", "Eavesdrop"],
answer: 4,
explain: "Eavesdropping malware secretly listens to or monitors its target.",
tags: ["malware", "classification"]
},
{
type: "mcq",
q: "A program pretends to be a harmless calendar while installing data-stealing code. Which malware family does this primary action belong to?",
options: ["Eavesdrop", "Masquerade", "Kidnap", "Sidestep", "Launch"],
answer: 1,
explain: "Masquerade malware pretends to be benign while hiding malicious intent.",
tags: ["malware", "classification"]
},
{
type: "mcq",
q: "Malicious code infects one computer so it can attack other computers. Which malware family does this primary action belong to?",
options: ["Launch", "Kidnap", "Masquerade", "Eavesdrop", "Sidestep"],
answer: 0,
explain: "Launch malware infects a computer to attack other computers.",
tags: ["malware", "classification"]
},
{
type: "mcq",
q: "Malicious code alters low-level OS behavior so scanners cannot see it. Which malware family does this primary action belong to?",
options: ["Sidestep", "Masquerade", "Launch", "Eavesdrop", "Kidnap"],
answer: 0,
explain: "Sidestep malware attempts to evade detection.",
tags: ["malware", "classification"]
},
{
type: "mcq",
q: "Which statement about ransomware and power cycling is accurate?",
options: ["Power cycling converts locking ransomware to blocking ransomware", "A brief power cycle decrypts all locked files", "Ransomware embeds itself so turning the device off and on does not clear it", "Blocking ransomware uninstalls itself after one reboot", "Locking ransomware requires a reboot to activate"],
answer: 2,
explain: "Ransomware persists through a power cycle; restarting does not remove it.",
tags: ["ransomware", "persistence"]
},
{
type: "mcq",
q: "A user's computer refuses to open files or launch a browser and shows a message imitating a law-enforcement agency demanding an immediate credit-card fine for pirated software. Which ransomware type is this?",
options: ["Blended ransomware", "Firmware ransomware", "Blocking ransomware", "Fileless ransomware", "Locking ransomware"],
answer: 2,
explain: "Blocking ransomware manipulates the OS to prevent normal use and imitates a reputable third party.",
tags: ["ransomware", "blocking"]
},
{
type: "mcq",
q: "A user's files will not open, and a message demands payment for a decryption key while warning the price rises every few hours and files will be deleted. Which ransomware type is this?",
options: ["Browser hijacker", "Tracking cookie", "Blocking ransomware", "Boot-sector adware", "Locking ransomware"],
answer: 4,
explain: "Locking ransomware encrypts files and pressures the victim with rising prices, deletions, and deadlines.",
tags: ["ransomware", "locking"]
},
{
type: "mcq",
q: "Why does locking ransomware typically leave the infected device functional instead of blocking all use?",
options: ["To avoid consuming any CPU resources", "To let the victim arrange payment more easily", "To prevent the OS from logging events", "To disable the network adapter", "To force an immediate reboot"],
answer: 1,
explain: "A working device lets the victim complete payment, unlike blocking ransomware that prevents normal use.",
tags: ["ransomware", "locking"]
},
{
type: "mcq",
q: "An attacker first copies accessible data, then encrypts local files, and threatens to publish the stolen data even if the victim restores from backup. Which variant is this?",
options: ["Appender infection", "Mismatch scan", "Wildcard scan", "Split infection", "Blended ransomware attack"],
answer: 4,
explain: "Blended ransomware combines data theft with file encryption plus a public-release threat.",
tags: ["ransomware", "blended"]
},
{
type: "mcq",
q: "In a reported extortion case, attackers demanded $50 million to avoid selling stolen data to the highest bidder. What does this illustrate?",
options: ["A DNS registration renewal", "A routine software licensing fee", "Post-theft extortion layered on a ransomware incident", "A bug-bounty payout to researchers", "A hardware warranty charge"],
answer: 2,
explain: "The $50 million demand threatened sale of stolen data unless an additional ransom was paid.",
tags: ["ransomware", "extortion"]
},
{
type: "mcq",
q: "About what share of organizations that paid a ransom later reported system issues or corrupted data from the decryption key?",
options: ["About 12 percent", "About 54 percent", "About 91 percent", "About 99 percent", "About 5 percent"],
answer: 1,
explain: "About 54 percent of payers reported problems or corrupted data after decryption.",
tags: ["ransomware", "recovery"]
},
{
type: "mcq",
q: "Which figure best matches the low barrier to entry cited for ransomware?",
options: ["A single fixed $500 global fee", "Free hardware shipped by vendors", "Tooling rentable for as little as $800 per month", "A mandatory $10 million startup payment", "A five-year government license"],
answer: 2,
explain: "Ransomware tooling can be rented from about $800 per month without advanced skill.",
tags: ["ransomware", "economics"]
},
{
type: "mcq",
q: "Which 2021 prevalence figures are cited for ransomware?",
options: ["One in ten organizations hit; one in fifty breaches", "Two of three organizations hit; ransomware in one of four breaches", "Every organization hit twice; all breaches involved ransom", "No successful attacks; zero breach involvement", "One in one hundred hit; one in twenty breaches"],
answer: 1,
explain: "In 2021 two of every three organizations suffered an attack and ransomware figured in one of four breaches.",
tags: ["ransomware", "prevalence"]
},
{
type: "mcq",
q: "Which organizational impacts are cited after ransomware attacks?",
options: ["No layoffs, resignations, or suspensions occurred", "Only printer supplies were affected", "Only personal phones lost signal briefly", "37 percent laid off staff, 35 percent lost senior managers, 33 percent suspended operations", "100 percent shut down permanently within a day"],
answer: 3,
explain: "Those three percentages describe layoffs, senior-manager resignations, and suspended operations.",
tags: ["ransomware", "impact"]
},
{
type: "mcq",
q: "How did the FBI's position on ransom payment change?",
options: ["It never addressed ransom payment", "From supporting all payments to banning backups", "From opposing payment under any circumstances to letting executives weigh all options when the business cannot function", "From silence to mandating immediate payment", "From investigating victims to selling decryption keys"],
answer: 2,
explain: "The FBI first opposed paying at all, then acknowledged executives may evaluate every option to protect stakeholders.",
tags: ["ransomware", "fbi"]
},
{
type: "mcq",
q: "A program captures every keystroke to harvest passwords and card numbers. Which malware is this?",
options: ["Keylogger", "HIDS agent", "Secure cookie", "Patch server", "Sandbox"],
answer: 0,
explain: "A keylogger silently captures and stores keystrokes for credential theft.",
tags: ["keylogger", "definition"]
},
{
type: "mcq",
q: "A concealed program records keystrokes, takes screenshots of the user's screen, and quietly activates the webcam. Which malware capability is described?",
options: ["OCSP stapling", "Disk defragmentation", "Hardware write-blocker", "Software keylogger extended capture", "HSTS enforcement"],
answer: 3,
explain: "Software keyloggers can exceed keystrokes with screenshots and webcam capture.",
tags: ["keylogger", "software"]
},
{
type: "mcq",
q: "How can a software keylogger typically return stolen data to its operator?",
options: ["Only by physical USB retrieval", "By sending it remotely through the victim's own Internet connection", "By printing it on the victim's printer", "By displaying it on the lock screen", "It cannot transmit data at all"],
answer: 1,
explain: "Remote software keyloggers routinely exfiltrate over the victim's Internet connection.",
tags: ["keylogger", "software"]
},
{
type: "mcq",
q: "On a locked-down library computer where software cannot be installed, an attacker inserts a small device between the keyboard connector and the USB port. Which malware is this?",
options: ["Worm", "Logic bomb", "Secure cookie", "Fileless virus", "Hardware keylogger"],
answer: 4,
explain: "A hardware keylogger sits inline with the keyboard connector and evades anti-malware scanning.",
tags: ["keylogger", "hardware"]
},
{
type: "mcq",
q: "What is the main operational drawback of a hardware keylogger for the attacker?",
options: ["It requires the victim's written permission", "It requires a satellite uplink", "The attacker must physically install and later retrieve it without being detected", "It only works when the computer is powered off", "It deletes itself after one keystroke"],
answer: 2,
explain: "Physical placement and later retrieval expose the attacker to detection.",
tags: ["keylogger", "hardware"]
},
{
type: "mcq",
q: "Monitoring software is installed without consent, uses existing programs and resources, and collects personal data, but makes no attempt to capture keyboard input. Which malware is this?",
options: ["Worm", "Keylogger", "Rootkit", "Bot", "Spyware"],
answer: 4,
explain: "Spyware monitors without consent but, unlike a keylogger, does not target keyboard input.",
tags: ["spyware", "definition"]
},
{
type: "multi",
q: "Which technologies are used by spyware? (Select all that apply.)",
options: ["Automatic download software that installs without interaction", "Passive tracking technologies gathering activity without installing software", "System-modifying software changing browser or system settings", "Tracking software monitoring behavior or gathering user information", "Code emulation in a virtual CPU and memory sandbox"],
answer: [0, 1, 2, 3],
explain: "The four spyware technologies are automatic downloads, passive tracking, system modification, and tracking; code emulation is an antivirus heuristic.",
tags: ["spyware", "technologies"]
},
{
type: "mcq",
q: "An executable appears to offer a harmless calendar but also installs code that scans for card numbers and transmits them to a remote system. Which malware is this?",
options: ["Secure cookie", "Sandbox", "Trojan", "Worm", "HIDS"],
answer: 2,
explain: "A Trojan masquerades as benign software while performing a malicious action.",
tags: ["trojan", "definition"]
},
{
type: "mcq",
q: "An attacker uses specially configured protocols to browse and copy files on a victim's computer, change settings, and pivot to other network machines. Which malware provides this access?",
options: ["Session cookie", "Remote access Trojan (RAT)", "HSTS header", "Mismatch scanner", "Voltage regulator"],
answer: 1,
explain: "A RAT gives unauthorized remote access with full interaction and lateral movement.",
tags: ["rat", "definition"]
},
{
type: "mcq",
q: "Malicious code becomes part of a file and first runs when that file is launched. Which virus type is this?",
options: ["Boot firmware", "Hypervisor image", "Partition table", "Fileless virus", "File-based virus"],
answer: 4,
explain: "A file-based virus attaches to a file and executes when the infected file runs.",
tags: ["virus", "file-based"]
},
{
type: "mcq",
q: "In a classic appender infection, what is the correct execution order?",
options: ["Code loads into RAM with no file change, then vanishes", "Payload runs, then jump is removed, then file is deleted", "Virus attaches to the file end, jump instruction is planted at the start, launch redirects to the appended code", "File is encrypted, then key is published, then backup runs", "Jump is planted, file is shredded, machine reboots"],
answer: 2,
explain: "The appender pattern is attach-to-end, jump-at-start, and redirect-on-launch.",
tags: ["virus", "appender"]
},
{
type: "mcq",
q: "After infecting a program, a virus deletes files on launch and then inserts its code into another file on the same computer. What does this sequence show?",
options: ["Replication happens before any payload", "The virus spreads across the network first", "The virus decrypts the disk first", "The virus patches the OS first", "Payload executes before local replication"],
answer: 4,
explain: "Each launch unloads the payload first, then the virus reproduces into another local file.",
tags: ["virus", "replication"]
},
{
type: "mcq",
q: "A virus relies on email attachments and USB drives to reach new machines. What does this show about its spread?",
options: ["It requires no carrier at all", "It spreads through power lines", "It self-spreads automatically over the network", "It needs a human carrier plus the infected file", "It spreads throughDNS zone transfers only"],
answer: 3,
explain: "A file-based virus needs the infected file and a human transporting it.",
tags: ["virus", "spread"]
},
{
type: "mcq",
q: "Which Windows file type is listed as capable of carrying a virus?",
options: [".txt read-only note", ".ps1 Windows PowerShell script", ".wav uncompressed audio", ".bmp bitmap image", ".csv plain data export"],
answer: 1,
explain: "Windows PowerShell scripts (.ps1) are among the listed infectable types, with eight others.",
tags: ["virus", "file-types"]
},
{
type: "mcq",
q: "A virus divides its code into parts placed at random positions in a program. Which evasion technique is this?",
options: ["Wildcard scanning", "Certificate pinning", "Disk mirroring", "Split infection", "Code emulation"],
answer: 3,
explain: "Split infections scatter malicious code to avoid detection.",
tags: ["virus", "evasion"]
},
{
type: "mcq",
q: "A virus changes its internal code to a predefined variant each time it runs. Which evasion technique is this?",
options: ["Defragmenting", "Mutation", "Sandboxing", "Patching", "Hashing"],
answer: 1,
explain: "Mutations switch among predefined internal code forms on execution.",
tags: ["virus", "evasion"]
},
{
type: "mcq",
q: "A virus checks for researcher-analysis files and deletes itself when it finds them. Which evasion technique is this?",
options: ["Appender infection", "Directory traversal", "OCSP stapling", "Key escrow", "Self-destruction"],
answer: 4,
explain: "Self-destruction assumes examination is underway and removes the virus.",
tags: ["virus", "evasion"]
},
{
type: "mcq",
q: "Malicious code loads directly into RAM through native OS services with no file attachment and launches automatically. Which virus type is this?",
options: ["Boot-sector virus", "Firmware rootkit", "File-based virus", "Macro paperweight", "Fileless virus"],
answer: 4,
explain: "A fileless virus uses LOLBins to load into RAM without infecting a file.",
tags: ["virus", "fileless"]
},
{
type: "mcq",
q: "Which service is a common Windows LOLBin abused by fileless viruses?",
options: ["PowerShell", "Postal delivery", "Paper shredder", "Parking meter", "Piano tuner"],
answer: 0,
explain: "PowerShell is a listed Windows LOLBin alongside WMI, .NET, and macros.",
tags: ["lolbins", "powershell"]
},
{
type: "mcq",
q: "Which standard provides management information about devices and is abused as a Windows LOLBin?",
options: ["Wired Monitor Interconnect", "Workstation Mail Index", "Wideband Music Interface", "Windows Management Instrumentation (WMI)", "Web Mapping Interface"],
answer: 3,
explain: "WMI is the Microsoft standard for accessing device-management information.",
tags: ["lolbins", "wmi"]
},
{
type: "mcq",
q: "A fileless attack abuses instruction groups stored in an Excel workbook to automate malicious tasks. Which LOLBin is this?",
options: ["Modem dial string", "Macro written in Visual Basic for Applications (VBA)", "Master boot record", "Memory-mapped I/O port", "Multimedia codec pack"],
answer: 1,
explain: "Macros, often VBA code in Office documents, are a listed LOLBin.",
tags: ["lolbins", "macro"]
},
{
type: "mcq",
q: "A LOLBin path ends in .DLL. Which category is it?",
options: ["Library", "Binary", "Firmware", "Archive", "Script"],
answer: 0,
explain: "LOLBin libraries use .DLL, binaries use .EXE, and scripts use .VBS.",
tags: ["lolbins", "categories"]
},
{
type: "mcq",
q: "About how many Windows LOLBins are estimated to be exploitable by a fileless virus?",
options: ["3", "1", "115", "12", "7"],
answer: 2,
explain: "One estimate cites 115 exploitable Windows LOLBins (185 on UNIX/Linux).",
tags: ["lolbins", "count"]
},
{
type: "mcq",
q: "Which advantage does a fileless virus hold over a file-based virus?",
options: ["It requires a specific stored file type and user double-click", "It cannot be detected by file-focused anti-malware tools and can launch automatically", "It only runs when printed on paper", "It needs a floppy disk to boot", "It stops working when loaded into RAM"],
answer: 1,
explain: "Fileless code needs no stored file, wields LOLBin authority, launches automatically, and evades file scanning.",
tags: ["virus", "fileless-advantage"]
},
{
type: "mcq",
q: "Malware enters through the network, exploits an application flaw, then immediately hunts for another machine with the same flaw. Which malware is this?",
options: ["Keylogger", "Logic bomb", "Backdoor", "Worm", "Trojan"],
answer: 3,
explain: "A worm self-replicates between computers over the network; it is sometimes called a network virus.",
tags: ["worm", "definition"]
},
{
type: "mcq",
q: "Which fact matches the early 1988 wide-scale worm incident?",
options: ["It was a paper manual misprint", "It spread only by USB drives between two labs", "It exploited email-relayed commands plus password guessing and hit about 6,000 machines", "It encrypted cloud backups for a $50 million ransom", "It was a browser cookie that expired in 10 days"],
answer: 2,
explain: "The 1988 worm used misconfigured email commands and a password payload against ~6,000 systems (~10 percent of the Internet).",
tags: ["worm", "history"]
},
{
type: "mcq",
q: "How does worm replication differ from file-based virus replication?",
options: ["A virus replicates on the host while a worm replicates itself between computers", "A worm needs a human USB carrier but a virus does not", "A virus spreads over the network but a worm cannot", "Neither replicates at all", "They are identical in every way"],
answer: 0,
explain: "Host-only replication defines the virus; network self-replication defines the worm.",
tags: ["worm", "replication"]
},
{
type: "mcq",
q: "Software arrives preinstalled on a new device without request, injects ads, changes the search engine, and adds useless toolbars. Which term fits?",
options: ["Cipher suite", "Patch manifest", "Bloatware", "Secure cookie", "HIDS agent"],
answer: 2,
explain: "Bloatware is unrequested software that may inject ads, alter settings, or expose vulnerabilities.",
tags: ["bloatware", "definition"]
},
{
type: "mcq",
q: "A lean phone build uses 256 MB while a vendor-loaded phone uses 60 GB before the user installs anything. What does this contrast illustrate?",
options: ["Preinstalled bloatware inflating storage use", "Faster CPUs shrinking storage", "Larger screens reducing memory", "Better batteries expanding storage", "Stronger passwords compressing data"],
answer: 0,
explain: "Preinstalled vendor software and resold space explain the footprint gap.",
tags: ["bloatware", "storage"]
},
{
type: "mcq",
q: "Hundreds of compromised computers receive target lists from a controller and attack on command while their owners notice nothing. Which structure is this?",
options: ["Certificate repository cluster", "Patch-distribution mirror", "DNS root-server anycast", "Botnet under a bot herder using command and control (C&C)", "OCSP responder farm"],
answer: 3,
explain: "Bots (zombies) form a botnet directed by a herder through C&C.",
tags: ["botnet", "definition"]
},
{
type: "mcq",
q: "Which channel can carry botnet command-and-control instructions?",
options: ["Sealed paper archives", "Coded attack commands posted on social-media sites", "Handwritten letters sent by postal mail only", "Unconnected standalone calculators", "Powered-off printers"],
answer: 1,
explain: "C&C can arrive via bot-site check-ins, blogs, or coded social-media posts.",
tags: ["botnet", "cc"]
},
{
type: "mcq",
q: "Code hidden in a legitimate program waits months, then erases data when a former employee's name leaves the roster. Which malware is this?",
options: ["Secure cookie", "Session cookie", "HSTS header", "Wildcard scan", "Logic bomb"],
answer: 4,
explain: "A logic bomb stays dormant until a specified logical event triggers it.",
tags: ["logic-bomb", "definition"]
},
{
type: "mcq",
q: "Which case matches a reported logic-bomb incident?",
options: ["A password expiring after 40 days", "A scanner expiring after 10 days", "A script set to destroy 4,000+ servers 90 days after termination", "A cookie expiring after one website visit", "A patch installing within five weeks"],
answer: 2,
explain: "The reported case targeted thousands of servers on a 90-day post-termination timer.",
tags: ["logic-bomb", "case"]
},
{
type: "mcq",
q: "Malware reaches into lower OS layers so neither the OS nor scanners can see it or its companions. Which malware is this?",
options: ["Rootkit", "Session cookie", "HSTS header", "Patch manifest", "URL extension"],
answer: 0,
explain: "A rootkit hides by altering lower layers or using undocumented functions.",
tags: ["rootkit", "definition"]
},
{
type: "mcq",
q: "A developer leaves a maintenance hook in a finished product so support can skip logins, and attackers later abuse it. Which term fits?",
options: ["Honeypot", "Air gap", "Failover link", "Backdoor", "Sandbox"],
answer: 3,
explain: "A backdoor bypasses normal protections and can let an attacker return later.",
tags: ["backdoor", "definition"]
},
{
type: "mcq",
q: "An analyst sees signs that an attack is currently underway rather than evidence of a past breach. Which indicator class is this?",
options: ["Target of evaluation", "Indicator of attack (IoA)", "Indicator of compromise (IoC)", "Certificate signing request", "Cipher suite"],
answer: 1,
explain: "IoA means an attack is underway; IoC means one already occurred.",
tags: ["ioa", "definition"]
},
{
type: "match",
q: "Match each malware family to its primary action.",
pairs: [
{ item: "Kidnap", match: "Hold a device or data hostage for ransom" },
{ item: "Eavesdrop", match: "Secretly monitor or listen to a target" },
{ item: "Masquerade", match: "Pose as benign software while hiding intent" },
{ item: "Launch", match: "Infect a computer to attack other computers" }
],
answer: undefined,
explain: "The chapter groups malware into kidnap, eavesdrop, masquerade, launch, and sidestep by primary action.",
tags: ["malware", "families"]
},
{
type: "match",
q: "Match each launch-category malware to its behavior.",
pairs: [
{ item: "File-based virus", match: "Becomes part of a file and replicates on the host" },
{ item: "Fileless virus", match: "Loads into RAM through LOLBins without a file" },
{ item: "Worm", match: "Self-replicates between computers over the network" },
{ item: "Bot", match: "Remotely controlled infected computer (zombie)" }
],
answer: undefined,
explain: "File-based viruses stay local, fileless viruses live in RAM, worms spread host-to-host, and bots obey a herder.",
tags: ["malware", "launch"]
},
{
type: "match",
q: "Match each sidestep malware to its method.",
pairs: [
{ item: "Logic bomb", match: "Dormant code triggered by a logical event" },
{ item: "Rootkit", match: "Hides via lower OS layers or undocumented functions" },
{ item: "Backdoor", match: "Bypasses normal security for later return" }
],
answer: undefined,
explain: "Sidestep malware evades detection through dormancy, concealment, or bypass access.",
tags: ["malware", "sidestep"]
},
{
type: "match",
q: "Match each ransomware concept to its description.",
pairs: [
{ item: "Blocking ransomware", match: "Manipulates the OS to prevent normal use" },
{ item: "Locking ransomware", match: "Encrypts files and demands a decryption key" },
{ item: "Blended ransomware", match: "Steals data, then encrypts and threatens release" }
],
answer: undefined,
explain: "Blocking denies use, locking encrypts data, and blended attacks add theft plus extortion.",
tags: ["ransomware", "types"]
},
{
type: "mcq",
q: "An account becomes inaccessible by normal login and the owner suspects an attacker seized it. Which IoA is this?",
options: ["Account lockout", "Published evidence", "Out-of-cycle logging", "Secure cookie", "Concurrent session usage"],
answer: 0,
explain: "Account lockout can indicate an attacker took over the account and locked out the legitimate user.",
tags: ["ioa", "account-lockout"]
},
{
type: "mcq",
q: "A legitimate user and an unknown party appear logged into the same account at once. Which IoA is this?",
options: ["Resource inaccessibility", "HSTS enforcement", "Blocked content", "Missing logs", "Concurrent session usage"],
answer: 4,
explain: "Concurrent session usage means both the user and an attacker hold the account simultaneously.",
tags: ["ioa", "sessions"]
},
{
type: "mcq",
q: "An email is checked from New York and a file downloads from Los Angeles five minutes later. Which IoA is this?",
options: ["Impossible travel", "System-modifying software", "Wildcard scanning", "Sandbox escape", "Patch reception"],
answer: 0,
explain: "Geographically impossible access in a short window defines impossible travel.",
tags: ["ioa", "impossible-travel"]
},
{
type: "mcq",
q: "Memory and processing capacity suddenly drain across an endpoint fleet. Which IoA is this?",
options: ["First-party cookie", "CRL distribution", "Code signing", "Resource consumption", "Secure cookie"],
answer: 3,
explain: "Sudden depletion of memory or processing signals resource consumption.",
tags: ["ioa", "resources"]
},
{
type: "mcq",
q: "Log records describe events that never actually occurred on the system. Which IoA is this?",
options: ["Concurrent sessions", "Missing logs", "Out-of-cycle logging", "Blocked content", "Impossible travel"],
answer: 2,
explain: "Out-of-cycle logging means log records do not correspond to real events.",
tags: ["ioa", "logging"]
},
{
type: "mcq",
q: "Log files that should exist have mysteriously vanished during a suspected incident. Which IoA is this?",
options: ["Missing logs", "Resource consumption", "Secure cookie", "Session cookie", "Published evidence"],
answer: 0,
explain: "Deleted log files during an incident indicate missing logs as an ongoing-attack sign.",
tags: ["ioa", "logging"]
},
{
type: "mcq",
q: "An attacker gains the rights of a different user account at a similar privilege level. Which escalation is this?",
options: ["Replay attack", "Buffer overflow", "Vertical privilege escalation", "Horizontal privilege escalation", "Directory traversal"],
answer: 3,
explain: "Horizontal escalation takes over a peer-level account; vertical escalation raises the level.",
tags: ["privilege-escalation", "horizontal"]
},
{
type: "mcq",
q: "An attacker raises a low-privilege foothold into administrative control. Which escalation is this?",
options: ["Horizontal privilege escalation", "Vertical privilege escalation", "Cross-site scripting", "Server-side forgery", "Race condition"],
answer: 1,
explain: "Increasing the privilege level is vertical privilege escalation.",
tags: ["privilege-escalation", "vertical"]
},
{
type: "mcq",
q: "In one cited year, what share of Microsoft vulnerabilities resulted in vertical privilege escalation?",
options: ["44 percent", "74 percent", "94 percent", "4 percent", "14 percent"],
answer: 0,
explain: "The chapter cites 44 percent of Microsoft vulnerabilities causing vertical escalation that year.",
tags: ["privilege-escalation", "statistic"]
},
{
type: "mcq",
q: "A process stores input past a fixed-length RAM buffer and overwrites the return address with attacker-code location. Which attack is this?",
options: ["SSRF attack", "Buffer overflow attack", "Replay attack", "Directory traversal", "CSRF attack"],
answer: 1,
explain: "Writing beyond the buffer into adjacent memory, including the return address, defines a buffer overflow.",
tags: ["buffer-overflow", "definition"]
},
{
type: "mcq",
q: "Why is a buffer overflow also called a memory injection?",
options: ["It injects ink into a printer", "It injects fuel into an engine", "It injects light into fiber", "It injects sound into speakers", "It injects data or code into RAM"],
answer: 4,
explain: "The overflow introduces attacker-controlled data into RAM, hence injection or memory injection.",
tags: ["buffer-overflow", "injection"]
},
{
type: "mcq",
q: "Overlong input crashes an application onto an underlying OS prompt, handing the attacker system access. Which flaw is this?",
options: ["Wildcard scanning", "Certificate pinning", "Improper exception and error handling", "Secure cookie handling", "OCSP stapling"],
answer: 2,
explain: "Failing to trap runtime errors can expose the underlying system after unexpected input.",
tags: ["error-handling", "exception"]
},
{
type: "mcq",
q: "A program dereferences a pointer holding NULL where valid data was expected and crashes. Which flaw is this?",
options: ["NULL pointer/object dereference", "HSTS downgrade", "CSP bypass", "Sandbox escape", "CRL refresh"],
answer: 0,
explain: "NULL dereferences from simple omissions typically crash or exit the program.",
tags: ["null-pointer", "definition"]
},
{
type: "mcq",
q: "Thread 1 stores value A, Thread 2 overwrites it with Z, and Thread 1 reads back Z. Which flaw is this?",
options: ["Replay attack", "Buffer overflow", "SQL injection", "Race condition", "Directory traversal"],
answer: 3,
explain: "Two threads colliding on shared state with unintended results is a race condition.",
tags: ["race-condition", "definition"]
},
{
type: "mcq",
q: "A shared file is checked as safe, then an attacker swaps it before the program uses it. Which race type is this?",
options: ["DNS zone transfer", "Time of check (TOC) to time of use (TOU)", "Power-on self-test", "Boot-sector verification", "Certificate transparency log"],
answer: 1,
explain: "Changing the resource between check and use is the TOC-to-TOU (TOCK-too) race.",
tags: ["race-condition", "toc-tou"]
},
{
type: "mcq",
q: "A lab submits a product plus its documentation for security evaluation. Which term names this evaluation subject?",
options: ["Command and control", "Secure cookie", "Wildcard scan", "Sandbox image", "Target of evaluation (TOE)"],
answer: 4,
explain: "A TOE is the system, product, and documentation under evaluation.",
tags: ["toe", "definition"]
},
{
type: "mcq",
q: "Traffic flows from a browser to a web server to application servers to internal database servers. What does this describe?",
options: ["A radio broadcast tower", "A water-pipe network", "A typical web-application infrastructure chain", "A USB charging cable", "A paper filing system"],
answer: 2,
explain: "Client, web server, application servers, and database servers form the multi-point web stack.",
tags: ["web-attacks", "infrastructure"]
},
{
type: "mcq",
q: "An attacker escapes the permitted web-server top directory into restricted folders to read confidential files. Which attack is this?",
options: ["Directory traversal", "Buffer overflow", "Replay attack", "Logic bomb", "Worm spread"],
answer: 0,
explain: "Moving from the root directory into restricted directories is directory traversal.",
tags: ["directory-traversal", "definition"]
},
{
type: "mcq",
q: "A bookmark site reflects unsanitized visitor text into a thank-you page, and a victim's browser runs an attacker's script from it. Which attack is this?",
options: ["Buffer overflow", "NULL dereference", "Race condition", "Cross-site scripting (XSS)", "Server-side request forgery"],
answer: 3,
explain: "XSS exploits unsanitized input reflected into a response that executes in another browser.",
tags: ["xss", "definition"]
},
{
type: "mcq",
q: "In which environment does a cross-site scripting payload execute?",
options: ["The cooling fan controller", "The victim's browser (client side) using JavaScript", "The database engine using SQL", "The printer firmware", "The power supply unit"],
answer: 1,
explain: "XSS is a client-side attack running JavaScript in the victim browser.",
tags: ["xss", "client-side"]
},
{
type: "multi",
q: "Which statements about testing an email-reset form with braden.thomas@fakemail.com' are supported? (Select all that apply.)",
options: ["Email Address Unknown suggests the input is being filtered", "Server Failure may mean the quote broke a SQL statement via unfiltered passthrough", "whatever' or 'a'='a can make the WHERE clause always true", "A stray quote always proves the server runs Linux", "Filtered input guarantees the database is encrypted at rest"],
answer: [0, 1, 2],
explain: "The probe distinguishes filtered from unfiltered input, and the OR variant matches every address record.",
tags: ["sqli", "probe"]
},
{
type: "mcq",
q: "An attacker submits whatever' AND 1=(SELECT COUNT(*) FROM tabname); -- against a login form. What is the likely goal?",
options: ["Bake a birthday cake", "Tune a guitar", "Water office plants", "Rotate tires", "Discover the table name"],
answer: 4,
explain: "That crafted statement is listed as a table-name discovery probe.",
tags: ["sqli", "statements"]
},
{
type: "mcq",
q: "An attacker submits whatever'; DROP TABLE members; -- against a form. What is the likely goal?",
options: ["Restart the printer", "Calibrate a monitor", "Erase the database table", "Compress image files", "Update a cookie recipe"],
answer: 2,
explain: "The DROP statement is listed as erasing the members table.",
tags: ["sqli", "statements"]
},
{
type: "mcq",
q: "An attacker submits a crafted UPDATE statement that reroutes a victim's password-reset email to an attacker-controlled address. What is the likely goal?",
options: ["Redirect password-reset mail to the attacker", "Improve email spelling", "Upgrade the mail server hardware", "Delete the web browser", "Install a printer driver"],
answer: 0,
explain: "The UPDATE statement reroutes the victim's password mail to the attacker address.",
tags: ["sqli", "statements"]
},
{
type: "mcq",
q: "A logged-in banking user clicks a mailed link that silently submits a fund transfer with the victim's credentials. Which attack is this?",
options: ["Buffer overflow", "Replay attack", "Worm infection", "Cross-site request forgery (CSRF)", "Server-side request forgery"],
answer: 3,
explain: "CSRF forges a request that rides the victim's authenticated session and privileges.",
tags: ["csrf", "definition"]
},
{
type: "mcq",
q: "An attacker edits a target URL so a web application pulls internal data or accepts untrusted input from another server. Which attack is this?",
options: ["Split infection", "Server-side request forgery (SSRF)", "Cross-site scripting", "Logic bomb", "Hardware keylogger"],
answer: 1,
explain: "SSRF exploits server-to-server trust by manipulating the requested URL.",
tags: ["ssrf", "definition"]
},
{
type: "mcq",
q: "An attacker intercepts a login exchange and retransmits edited copies later to impersonate the user to an authentication server. Which attack is this?",
options: ["Directory traversal", "Bloatware install", "Wildcard scan", "Sandbox run", "Replay attack"],
answer: 4,
explain: "Copying and retransmitting communications to impersonate the user is a replay attack.",
tags: ["replay", "definition"]
},
{
type: "mcq",
q: "Software scans files when opened, created, or closed, then cleans, quarantines, or deletes infections. Which defense is this?",
options: ["Botnet", "Honeypot", "Antivirus (AV)", "Secure cookie", "Sandbox"],
answer: 2,
explain: "Antivirus examines files, monitors activity, and remediates infections; logs aid review.",
tags: ["antivirus", "definition"]
},
{
type: "mcq",
q: "A scanner matches files against known virus patterns but ignores defined byte ranges instead of demanding exact matches. Which technique is this?",
options: ["Mismatch scanning", "Wildcard scanning", "Code emulation", "Directory traversal", "Key escrow"],
answer: 1,
explain: "Wildcard scanning skips defined byte counts or ranges; mismatch scanning permits set byte variances anywhere.",
tags: ["antivirus", "wildcard"]
},
{
type: "mcq",
q: "Suspicious code is executed in a virtual CPU and memory environment while the real CPU runs nothing malicious. Which heuristic technique is this?",
options: ["CRL publishing", "OCSP stapling", "Cookie baking", "Code emulation", "String scanning"],
answer: 3,
explain: "Code emulation observes behavior inside a virtual environment before judging the code.",
tags: ["antivirus", "emulation"]
},
{
type: "mcq",
q: "A scanner flags one-way-ticket, no-luggage, nervous behavior rather than matching a photo. Which analysis style does this analogy describe?",
options: ["Literary analysis", "Static analysis", "Dynamic (heuristic) analysis", "Seismic analysis", "Chemical analysis"],
answer: 2,
explain: "Judging characteristics instead of exact signatures is dynamic/heuristic analysis.",
tags: ["antivirus", "heuristics"]
},
{
type: "mcq",
q: "Why must signature databases be updated continuously?",
options: ["Updates make screens brighter", "Updates shorten passwords", "Updates disable all logging", "Updates remove the need for backups", "Old signatures miss new viruses and permit infection"],
answer: 4,
explain: "Vendors must extract new signatures and push them; stale databases leave gaps.",
tags: ["antivirus", "signatures"]
},
{
type: "mcq",
q: "Which protocol limitation do URL extensions, hidden form fields, and cookies all work around?",
options: ["DNS has no records", "TCP lacks ports", "HTTP is stateless and forgets ended sessions", "HTTPS is too fast", "FTP lacks filenames"],
answer: 2,
explain: "Stateless HTTP forgets sessions, so state must ride URLs, hidden fields, or cookies.",
tags: ["http", "stateless"]
},
{
type: "mcq",
q: "A site stores a user's rental itinerary and visited pages for later visits, but cannot read unrelated private local data. Which mechanism is this?",
options: ["Cookie", "Worm", "Rootkit", "Botnet", "Sandbox"],
answer: 0,
explain: "Cookies persist user-specific data while remaining unable to reach unrelated private files.",
tags: ["cookies", "definition"]
},
{
type: "mcq",
q: "A cookie is placed by an advertising site rather than the visited site to record preferences. Which type is this?",
options: ["Secure cookie", "Third-party cookie", "HTTP header", "First-party cookie", "Session cookie"],
answer: 1,
explain: "Third-party cookies come from another (often advertising) site; first-party cookies come from the visited site.",
tags: ["cookies", "third-party"]
},
{
type: "mcq",
q: "A cookie lives only in RAM for the duration of one website visit. Which type is this?",
options: ["Persistent firmware", "Session cookie", "First-party cookie", "Third-party cookie", "Secure cookie"],
answer: 1,
explain: "Session cookies reside in RAM and expire with the visit.",
tags: ["cookies", "session"]
},
{
type: "mcq",
q: "How is a secure cookie transmitted?",
options: ["Only over plaintext HTTP", "Only by USB drive", "Only by printed letter", "Only by voice call", "Only with an encrypted HTTPS request to the server"],
answer: 4,
explain: "A secure cookie travels solely inside an encrypted HTTPS request to block interception.",
tags: ["cookies", "secure"]
},
{
type: "mcq",
q: "A response header forces the browser onto HTTPS instead of HTTP. Which header is this?",
options: ["X-XSS", "Server-Timing", "HTTP Strict Transport Security (HSTS)", "X-Frame-Options", "Content Security Policy"],
answer: 2,
explain: "HSTS mandates the more secure HTTPS channel to defeat interception.",
tags: ["http-headers", "hsts"]
},
{
type: "mcq",
q: "A response header restricts which resources a page may load to resist injection. Which header is this?",
options: ["Content Security Policy (CSP)", "HSTS", "X-Frame-Options", "X-XSS", "User-Agent"],
answer: 0,
explain: "CSP limits loadable resources and protects against injection attacks.",
tags: ["http-headers", "csp"]
},
{
type: "mcq",
q: "An agent on an endpoint watches system calls, file access, and host I/O, then flags evidence of intrusion without stopping it. Which system is this?",
options: ["Endpoint detection and response", "Secure cookie", "Sandbox", "Host intrusion detection system (HIDS)", "Host intrusion prevention system"],
answer: 3,
explain: "HIDS detects and reports; HIPS adds blocking and EDR adds multi-endpoint analytics.",
tags: ["hids", "definition"]
},
{
type: "multi",
q: "A HIDS agent reports suspicious activity. Which areas does a HIDS typically monitor? (Select all that apply.)",
options: ["System calls requesting OS services", "File-system access for legitimate versus malicious opens", "Host input/output communications", "Encrypted HTTPS cookie contents on unrelated sites", "Vendor billing records for software licenses"],
answer: [0, 1, 2],
explain: "HIDS watches system calls, file-system access, and host I/O for malicious behavior.",
tags: ["hids", "monitoring"]
},
{
type: "mcq",
q: "A monitor blocks an attempt to kill security processes and asks the user what to do next. Which system is this?",
options: ["Hidden form field", "Host intrusion prevention system (HIPS)", "Host intrusion detection system", "Secure cookie", "URL extension"],
answer: 1,
explain: "HIPS both detects and attempts to stop malicious activity, alerting the user for a decision.",
tags: ["hips", "definition"]
},
{
type: "mcq",
q: "Events from many endpoints land in one database where analysts compare them to behavioral baselines to judge whether an attack is widespread. Which tool is this?",
options: ["Session cookie", "Wildcard scanner", "Sandbox image", "Patch manifest", "Endpoint detection and response (EDR)"],
answer: 4,
explain: "EDR aggregates multi-endpoint data with deeper analytics beyond single-host HIDS/HIPS.",
tags: ["edr", "definition"]
},
{
type: "mcq",
q: "Which OS code-size comparison is accurate?",
options: ["macOS has fewer lines than MS-DOS", "All operating systems have identical line counts", "MS-DOS 1.0 had 4,000 lines; Windows 11 exceeds 50 million", "MS-DOS had more lines than Windows 11", "Debian has 40 lines total"],
answer: 2,
explain: "MS-DOS 1.0 had 4,000 lines versus 50M+ (Windows 11), 68M (Debian), and 86M (macOS).",
tags: ["patching", "code-size"]
},
{
type: "mcq",
q: "Why is prompt patching called the most important device defense?",
options: ["Attackers reverse-engineer patches and strike slow adopters", "Patches make screens larger", "Patches replace all backups", "Patches remove the need for passwords", "Patches disable all networks"],
answer: 0,
explain: "Threat actors craft attacks from each patch's disclosed flaw, targeting unpatched machines.",
tags: ["patching", "promptness"]
},
{
type: "multi",
q: "Which benefits do internal automated patch-management servers provide? (Select all that apply.)",
options: ["Endpoint downloads come from a local server instead of the vendor site", "Admins can approve, decline, force deadlines, and report per-machine needs", "Detection-only approval previews which machines need an update", "Every endpoint must still connect directly to the vendor", "Patches are never tested before deployment"],
answer: [0, 1, 2],
explain: "Local distribution saves bandwidth, centralizes control and reporting, and supports detection-only previews.",
tags: ["patching", "distribution"]
},
{
type: "mcq",
q: "How long can Windows 11 updates typically be delayed before they install?",
options: ["From one to five years", "They can never be delayed", "They install only by postal mail", "From one to five weeks", "From one to five minutes"],
answer: 3,
explain: "Windows 11 permits roughly 1-5 week delays plus restart and delivery options.",
tags: ["patching", "reception"]
},
{
type: "mcq",
q: "Only pre-approved applications may run on a server, a control its defenders call a top priority. Which control is this?",
options: ["Sandbox printing", "Application allow listing", "Deny listing everything", "Wildcard scanning", "Cookie tracking"],
answer: 1,
explain: "Allow listing approves specific apps in advance; anything unapproved cannot run.",
tags: ["hardening", "allow-list"]
},
{
type: "mcq",
q: "A Windows feature lets only trusted executables, scripts, and DLLs modify Documents, Pictures, Videos, Music, and Favorites. Which feature is this?",
options: ["Concurrent session usage", "Impossible travel", "Out-of-cycle logging", "URL extension", "Controlled folder access"],
answer: 4,
explain: "Controlled folder access is application-allow-list ransomware protection for default protected folders.",
tags: ["hardening", "controlled-folder"]
},
{
type: "mcq",
q: "A suspicious download runs in an isolated container whose contents vanish when it closes, leaving the OS untouched. Which control is this?",
options: ["Backdoor", "Rootkit", "Sandbox", "Worm", "Botnet"],
answer: 2,
explain: "A sandbox isolates execution from the OS and discards its contents on close.",
tags: ["sandbox", "definition"]
},
{
type: "mcq",
q: "A downloaded portable scanner runs only when manually launched and expires after 10 days. Which tool is this?",
options: ["Microsoft Safety Scanner (MSERT.exe)", "Windows Sandbox", "VirusTotal", "ConfigureDefender", "Refog keylogger"],
answer: 0,
explain: "MSERT is a portable on-demand scanner whose download expires after 10 days.",
tags: ["tools", "msert"]
},
{
type: "mcq",
q: "A website combines 70 antivirus scanners with URL and domain blocklists to give a second opinion on a file. Which service is this?",
options: ["MSERT.exe", "ConfigureDefender", "Windows Security", "VirusTotal", "Windows Sandbox"],
answer: 3,
explain: "VirusTotal aggregates dozens of scanners plus blocklisting services for file and URL checks.",
tags: ["tools", "virustotal"]
},
{
type: "tf",
q: "Blocking ransomware encrypts files while locking ransomware only blocks normal OS use.",
answer: false,
explain: "The roles are reversed: blocking ransomware blocks use while locking ransomware encrypts files.",
tags: ["ransomware", "distinction"]
},
{
type: "tf",
q: "A file-based virus replicates on its host but needs a human to carry infected files to other computers.",
answer: true,
explain: "Host replication plus human transport (email, USB) defines file-based virus spread.",
tags: ["virus", "spread"]
},
{
type: "tf",
q: "A worm and a file-based virus spread in exactly the same way.",
answer: false,
explain: "A worm self-replicates between computers; a virus relies on human-carried files.",
tags: ["worm", "distinction"]
},
{
type: "tf",
q: "A HIDS blocks malicious activity while a HIPS only detects it.",
answer: false,
explain: "HIDS detects; HIPS detects and attempts to block by rule.",
tags: ["hids", "hips"]
},
{
type: "tf",
q: "A secure cookie is sent only with an encrypted HTTPS request.",
answer: true,
explain: "HTTPS-only transmission protects the cookie from interception.",
tags: ["cookies", "secure"]
},
{
type: "fill",
q: "What three-letter malware provides unauthorized remote access through specially configured protocols?",
answer: "RAT",
accepts: ["Remote access Trojan"],
explain: "A remote access Trojan (RAT) opens the victim machine to full remote control.",
tags: ["rat", "acronym"]
},
{
type: "fill",
q: "What native OS services does a fileless virus abuse to load into RAM?",
answer: "LOLBins",
accepts: ["Living-off-the-land binaries", "Living off the land binaries"],
explain: "Living-off-the-land binaries (LOLBins) give fileless malware trusted native execution.",
tags: ["lolbins", "definition"]
},
{
type: "fill",
q: "How many Windows LOLBins are estimated to be exploitable by a fileless virus?",
answer: "115",
accepts: ["115 LOLBins"],
explain: "The estimate cites 115 Windows LOLBins (185 on UNIX/Linux).",
tags: ["lolbins", "count"]
},
{
type: "fill",
q: "A forged request abuses an authenticated browser session to act with the victim's privileges. Name this client-side forgery.",
answer: "CSRF",
accepts: ["Cross-site request forgery", "Cross site request forgery"],
explain: "CSRF inherits the victim's identity and privileges through the browser.",
tags: ["csrf", "acronym"]
},
{
type: "fill",
q: "How many days does a downloaded Microsoft Safety Scanner remain valid?",
answer: "10",
accepts: ["10 days"],
explain: "A downloaded MSERT copy expires after 10 days and should be refreshed per scan.",
tags: ["tools", "msert"]
},
{
type: "match",
q: "Match each IoA to its description.",
pairs: [
{ item: "Blocked content", match: "Data is no longer accessible" },
{ item: "Resource inaccessibility", match: "Large-scale attack blocks system resources" },
{ item: "Published/documented", match: "External-source evidence of a current attack" },
{ item: "Impossible travel", match: "Geographically impossible access in a short window" }
],
answer: undefined,
explain: "Each pairing comes from the chapter's IoA table definitions.",
tags: ["ioa", "indicators"]
},
{
type: "match",
q: "Match each web attack to its mechanism.",
pairs: [
{ item: "XSS", match: "Unsanitized input executes a script in another browser" },
{ item: "SQLi", match: "Malicious SQL extracts or modifies database data" },
{ item: "CSRF", match: "Forged request uses the victim's authenticated privileges" },
{ item: "SSRF", match: "Modified URL abuses server-to-server trust" }
],
answer: undefined,
explain: "XSS hits the client, SQLi hits the database, CSRF rides the user session, and SSRF rides server trust.",
tags: ["web-attacks", "mechanisms"]
},
{
type: "match",
q: "Match each defensive tool to its role.",
pairs: [
{ item: "HIDS", match: "Detects endpoint intrusions via agents" },
{ item: "HIPS", match: "Blocks malicious endpoint activity by rule" },
{ item: "EDR", match: "Aggregates multi-endpoint data with deeper analytics" },
{ item: "Antivirus", match: "Scans files and cleans, quarantines, or deletes" }
],
answer: undefined,
explain: "Detection, blocking, aggregation, and file remediation form the endpoint-monitoring ladder.",
tags: ["defense", "monitoring"]
},
{
type: "match",
q: "Match each HTTP response header to its protection.",
pairs: [
{ item: "HSTS", match: "Forces HTTPS to encrypt transmissions" },
{ item: "CSP", match: "Restricts loadable resources against injection" },
{ item: "X-XSS", match: "Blocks a page carrying an apparent XSS attack" },
{ item: "X-Frame-Options", match: "Prevents overlaying attacker content" }
],
answer: undefined,
explain: "Each header-to-protection pairing comes from the chapter's header table.",
tags: ["http-headers", "protection"]
},
]
});
