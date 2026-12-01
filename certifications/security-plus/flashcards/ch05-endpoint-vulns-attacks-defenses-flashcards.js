window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 5: Endpoint Vulnerabilities, Attacks, and Defenses",
items: [
{
front: "Endpoint in one sentence?",
back: "Any current network-connected device, from desktops to phones, wearables, sensors, telematics units, and drones.",
tags: ["security-plus", "endpoint"]
},
{
front: "Host vs client vs workstation vs endpoint?",
back: "Host is any early-TCP/IP communicating device; client requests from servers; workstation is a specialized technical computer; endpoint is the current general term.",
tags: ["security-plus", "endpoint"]
},
{
front: "Malware in one sentence?",
back: "Software designed to interfere with normal computer functions and perform unwanted or harmful actions.",
tags: ["security-plus", "malware"]
},
{
front: "Five malware families by primary action?",
back: "Kidnap (hostage), eavesdrop (monitor), masquerade (deceive), launch (attack others), sidestep (evade detection).",
tags: ["security-plus", "malware"]
},
{
front: "Ransomware in one sentence?",
back: "Malware that extorts money to restore normal device use or data access; a power cycle does not clear it.",
tags: ["security-plus", "ransomware"]
},
{
front: "Kidnapping vs abduction vs hostage-taking?",
back: "Kidnapping seizes a person for ransom; abduction takes without a ransom motive; hostage-taking forces a government to meet conditions.",
tags: ["security-plus", "ransomware"]
},
{
front: "Blocking ransomware behavior?",
back: "Manipulates the OS to block normal use and shows fake law-enforcement fines or vendor license and hard-drive warnings to collect payment.",
tags: ["security-plus", "ransomware"]
},
{
front: "Locking ransomware behavior?",
back: "Leaves the device usable but encrypts some or all files, then demands a decryption key with rising prices, deletions, and deadlines.",
tags: ["security-plus", "ransomware"]
},
{
front: "Typical individual ransom amount?",
back: "About $500; enterprise ransoms reach tens or hundreds of millions of dollars.",
tags: ["security-plus", "ransomware"]
},
{
front: "Which storage can locking ransomware reach?",
back: "Secondary drives, USB drives, NAS devices, network servers, and cloud repositories connected to the host.",
tags: ["security-plus", "ransomware"]
},
{
front: "Blended ransomware attack flow?",
back: "Steal accessible data first, encrypt local files second, then threaten public release even if the victim restores without paying.",
tags: ["security-plus", "ransomware"]
},
{
front: "Reported $50 million ransomware extortion?",
back: "Attackers threatened to sell stolen data to the highest bidder unless an additional ransom was paid.",
tags: ["security-plus", "ransomware"]
},
{
front: "Post-payment decryption problem rate?",
back: "About 54 percent of payers reported system issues or corrupted data after using the delivered key.",
tags: ["security-plus", "ransomware"]
},
{
front: "Three reasons ransomware is especially serious?",
back: "Low barrier ($800/month tooling), pervasive attacks (two of three organizations hit; one of four breaches), high impact (layoffs, resignations, suspensions).",
tags: ["security-plus", "ransomware"]
},
{
front: "Ransomware organizational impact numbers?",
back: "About 37 percent laid off employees, 35 percent lost senior managers, and 33 percent suspended operations.",
tags: ["security-plus", "ransomware"]
},
{
front: "FBI stance on ransom payment?",
back: "Originally opposed paying under any circumstances; later softened to let executives weigh all options when the business cannot function.",
tags: ["security-plus", "ransomware"]
},
{
front: "Keylogger in one sentence?",
back: "A software program or small hardware device that silently captures and stores each keystroke.",
tags: ["security-plus", "keylogger"]
},
{
front: "Software keylogger capabilities?",
back: "Concealed remote install, keystroke capture, screenshots, social and browsing logs, webcam activation, and exfiltration over the victim connection.",
tags: ["security-plus", "keylogger"]
},
{
front: "Hardware keylogger placement and drawback?",
back: "Inserted between the keyboard connector and USB port, invisible to anti-malware; requires physical install and later retrieval.",
tags: ["security-plus", "keylogger"]
},
{
front: "Spyware vs keylogger?",
back: "Spyware secretly monitors and collects personal information without consent, but unlike a keylogger it does not target keyboard input.",
tags: ["security-plus", "spyware"]
},
{
front: "Four spyware technology types?",
back: "Automatic download software, passive tracking technologies, system-modifying software, and tracking software.",
tags: ["security-plus", "spyware"]
},
{
front: "Trojan in one sentence?",
back: "An executable that masquerades as benign software while also performing a malicious action.",
tags: ["security-plus", "trojan"]
},
{
front: "RAT in one sentence?",
back: "A Trojan variant giving unauthorized remote access through specially configured protocols for monitoring, changes, file theft, and pivoting.",
tags: ["security-plus", "rat"]
},
{
front: "File-based virus in one sentence?",
back: "Malicious code that becomes part of a file, replicates on the host, and relies on a human to carry it elsewhere.",
tags: ["security-plus", "virus"]
},
{
front: "Three-step appender infection?",
back: "Attach to the file end, plant a jump instruction at the start, redirect execution to the appended virus code on launch.",
tags: ["security-plus", "virus"]
},
{
front: "Virus payload-then-replicate order?",
back: "On launch the payload runs first (delete, block, steal, crash, disable security), then the virus copies itself into another local file.",
tags: ["security-plus", "virus"]
},
{
front: "Nine infectable Windows file types?",
back: ".docx/.xlsx, .exe, .msi, .msp, .scr, .cpl, .msc, .wsf, and .ps1.",
tags: ["security-plus", "virus"]
},
{
front: "Split infection vs mutation vs self-destruction?",
back: "Split scatters code randomly; mutation switches internal variants each run; self-destruction quits when researcher files appear.",
tags: ["security-plus", "virus"]
},
{
front: "Fileless virus in one sentence?",
back: "Malware that skips files, abuses native LOLBin services, and loads directly into RAM for automatic execution.",
tags: ["security-plus", "fileless"]
},
{
front: "Four common Windows LOLBins?",
back: "PowerShell, Windows Management Instrumentation (WMI), .NET Framework, and VBA macros in Office documents.",
tags: ["security-plus", "lolbins"]
},
{
front: "LOLBin binary vs library vs script?",
back: "Binaries end in .EXE, libraries in .DLL, and scripts in .VBS.",
tags: ["security-plus", "lolbins"]
},
{
front: "Exploitable LOLBin counts?",
back: "About 115 on Windows and 185 on UNIX/Linux systems.",
tags: ["security-plus", "lolbins"]
},
{
front: "Four fileless-virus advantages?",
back: "No stored file needed, extensive LOLBin authority, automatic launch, and invisibility to file-focused anti-malware tools.",
tags: ["security-plus", "fileless"]
},
{
front: "Worm in one sentence?",
back: "Malware that automatically self-replicates between computers by exploiting network-reachable vulnerabilities.",
tags: ["security-plus", "worm"]
},
{
front: "Virus vs worm replication?",
back: "A virus replicates on the host and needs human transport; a worm replicates itself across networked computers.",
tags: ["security-plus", "worm"]
},
{
front: "1988 wide-scale worm facts?",
back: "Exploited email-relayed commands plus password guessing; hit about 6,000 machines, ~10 percent of the Internet.",
tags: ["security-plus", "worm"]
},
{
front: "Bloatware in one sentence?",
back: "Software installed without user request that may bundle malware, expose flaws, or hijack browsing.",
tags: ["security-plus", "bloatware"]
},
{
front: "Bloatware storage contrast?",
back: "A lean Android build used 256 MB for OS plus apps, while a vendor-loaded phone consumed 60 GB before user installs.",
tags: ["security-plus", "bloatware"]
},
{
front: "Bot vs zombie vs botnet vs herder?",
back: "An infected remotely controlled computer is a bot (zombie); many form a botnet under a bot herder's command-and-control orders.",
tags: ["security-plus", "botnet"]
},
{
front: "Three C&C delivery paths?",
back: "Bot-site check-ins, blog commands, and coded social-media attack posts.",
tags: ["security-plus", "botnet"]
},
{
front: "Logic bomb in one sentence?",
back: "Code hidden in a legitimate program that stays dormant until a logical event triggers data destruction or damage.",
tags: ["security-plus", "logic-bomb"]
},
{
front: "Logic-bomb case numbers?",
back: "A script planted to destroy 4,000+ servers 90 days after the employee's termination.",
tags: ["security-plus", "logic-bomb"]
},
{
front: "Rootkit in one sentence?",
back: "Malware reaching lower OS layers or undocumented functions to hide itself and companion malware from scanners.",
tags: ["security-plus", "rootkit"]
},
{
front: "Backdoor in one sentence?",
back: "Access that circumvents normal security, letting an attacker return without repeated authentication.",
tags: ["security-plus", "backdoor"]
},
{
front: "IoA vs IoC?",
back: "An indicator of attack shows an attack currently underway; an indicator of compromise proves one already happened.",
tags: ["security-plus", "ioa"]
},
{
front: "Nine IoAs?",
back: "Account lockout, concurrent sessions, blocked content, impossible travel, resource consumption, resource inaccessibility, out-of-cycle logging, published evidence, missing logs.",
tags: ["security-plus", "ioa"]
},
{
front: "Impossible travel example?",
back: "New York email access followed by Los Angeles file access five minutes later.",
tags: ["security-plus", "ioa"]
},
{
front: "Horizontal vs vertical privilege escalation?",
back: "Horizontal takes another same-level account's rights; vertical raises the attacker's privilege level.",
tags: ["security-plus", "privilege-escalation"]
},
{
front: "Vertical-escalation Microsoft statistic?",
back: "In one year 44 percent of Microsoft vulnerabilities produced vertical privilege escalation.",
tags: ["security-plus", "privilege-escalation"]
},
{
front: "Buffer overflow in one sentence?",
back: "A process writes past a fixed-length RAM buffer, overwriting adjacent memory and often the return address.",
tags: ["security-plus", "buffer-overflow"]
},
{
front: "Buffer overflow is also called?",
back: "An injection or memory injection because it introduces data into RAM.",
tags: ["security-plus", "buffer-overflow"]
},
{
front: "Improper exception handling risk?",
back: "Untrapped runtime errors can crash to an OS prompt and expose the underlying system, e.g. after overlong input.",
tags: ["security-plus", "error-handling"]
},
{
front: "NULL pointer dereference result?",
back: "Dereferencing a NULL pointer where valid data was expected typically crashes or exits the program.",
tags: ["security-plus", "null-pointer"]
},
{
front: "Race condition in one sentence?",
back: "Two concurrent threads access shared state with unintended results, e.g. Thread 1 stores A, Thread 2 writes Z, Thread 1 reads Z.",
tags: ["security-plus", "race-condition"]
},
{
front: "TOC-to-TOU race?",
back: "A resource checked at time-of-check changes before time-of-use (TOCK-too); TOCCTOU is the common typo.",
tags: ["security-plus", "race-condition"]
},
{
front: "Target of evaluation (TOE)?",
back: "The system, product, and documentation under security evaluation.",
tags: ["security-plus", "toe"]
},
{
front: "Web application chain?",
back: "Client browser to web server to application servers to internal database servers over HTTP.",
tags: ["security-plus", "web-attacks"]
},
{
front: "Directory traversal in one sentence?",
back: "Escaping the permitted root directory into restricted directories to read files or run server commands.",
tags: ["security-plus", "directory-traversal"]
},
{
front: "XSS in one sentence?",
back: "Unsanitized user input reflected in a response executes a malicious script in another user's browser.",
tags: ["security-plus", "xss"]
},
{
front: "XSS vs SQL injection location?",
back: "XSS strikes the client browser with JavaScript; SQL injection strikes the server database with SQL.",
tags: ["security-plus", "xss"]
},
{
front: "SQLi quote-probe signals?",
back: "A fictitious address with a quote returning Email Address Unknown suggests filtering; Server Failure suggests unfiltered database passthrough.",
tags: ["security-plus", "sqli"]
},
{
front: "whatever' or 'a'='a logic?",
back: "'a'='a' is always true, so the OR makes the WHERE clause match every address record.",
tags: ["security-plus", "sqli"]
},
{
front: "Five SQLi statement outcomes?",
back: "Enumerate fields, discover table, find named users, DROP a table, UPDATE mail routing to the attacker.",
tags: ["security-plus", "sqli"]
},
{
front: "CSRF in one sentence?",
back: "A forged page inherits an authenticated browser's identity and performs unwanted actions with its privileges.",
tags: ["security-plus", "csrf"]
},
{
front: "SSRF in one sentence?",
back: "A modified URL abuses server-to-server trust to extract data or inject untrusted input through the web server.",
tags: ["security-plus", "ssrf"]
},
{
front: "CSRF vs SSRF target?",
back: "CSRF targets the user for actions under their identity; SSRF targets the web server for data access or injection.",
tags: ["security-plus", "csrf"]
},
{
front: "Replay attack in one sentence?",
back: "Copied legitimate traffic is retransmitted later, often against an authentication server, to impersonate the user.",
tags: ["security-plus", "replay"]
},
{
front: "Antivirus actions and scan timing?",
back: "Examines files, monitors activity, and cleans, quarantines, or deletes; scans on open, create, or close; logs aid review.",
tags: ["security-plus", "antivirus"]
},
{
front: "Signature-based (static) monitoring?",
back: "String scanning against known virus patterns, with wildcard skips and mismatch tolerances; needs current signature updates.",
tags: ["security-plus", "antivirus"]
},
{
front: "Heuristic (dynamic) monitoring?",
back: "Flags virus-like behavior instead of exact matches; code emulation runs suspects in virtual CPU/memory.",
tags: ["security-plus", "antivirus"]
},
{
front: "HTTP stateless limitation?",
back: "HTTP forgets interrupted or ended sessions, unlike a stateful protocol that remembers browser-server activity.",
tags: ["security-plus", "http"]
},
{
front: "Three HTTP state workarounds?",
back: "URL extensions, hidden form fields, and cookies stored on the user's computer.",
tags: ["security-plus", "cookies"]
},
{
front: "First vs third-party vs session cookie?",
back: "First-party comes from the visited site; third-party from another (often ad) site; session lives in RAM for one visit.",
tags: ["security-plus", "cookies"]
},
{
front: "Secure cookie rule?",
back: "Sent only with an encrypted HTTPS request so it cannot be intercepted in transit.",
tags: ["security-plus", "cookies"]
},
{
front: "HSTS vs CSP vs X-XSS vs X-Frame-Options?",
back: "HSTS forces HTTPS; CSP restricts loadable resources against injection; X-XSS blocks apparent XSS pages; X-Frame-Options blocks overlay tricks.",
tags: ["security-plus", "http-headers"]
},
{
front: "HIDS role and three monitored areas?",
back: "Agent-based detection of endpoint intrusions via system calls, file-system access, and host input/output.",
tags: ["security-plus", "hids"]
},
{
front: "HIPS vs HIDS?",
back: "HIPS adds rule-based blocking of acts like program control, termination, or driver installs and alerts the user for a decision.",
tags: ["security-plus", "hips"]
},
{
front: "EDR advantage?",
back: "Aggregates multi-endpoint data centrally, compares behavior to baselines, and investigates whether an attack is widespread.",
tags: ["security-plus", "edr"]
},
{
front: "OS code-size markers?",
back: "Windows 11 over 50M lines, Debian 68M, macOS 86M, versus 4,000 in MS-DOS 1.0.",
tags: ["security-plus", "patching"]
},
{
front: "Why patch promptly?",
back: "Attackers reverse-engineer each released patch and strike users who delay; automatic prompt install is the top defense.",
tags: ["security-plus", "patching"]
},
{
front: "Automated patch-distribution benefits?",
back: "Local downloads save bandwidth, admins approve/decline, force deadlines, report per-machine needs, and preview with detection-only approval.",
tags: ["security-plus", "patching"]
},
{
front: "Windows 11 and macOS reception options?",
back: "Windows 11 permits roughly 1–5 week delays plus restart windows and delivery tuning; macOS notifies with install-or-remind-tomorrow.",
tags: ["security-plus", "patching"]
},
{
front: "Application allow list vs deny list?",
back: "Allow listing runs only pre-approved apps; a deny list blocks only listed apps. NSA TAO leadership calls allow listing a top server defense.",
tags: ["security-plus", "hardening"]
},
{
front: "Windows controlled folder access?",
back: "Ransomware protection letting only trusted executables, scripts, and DLLs change protected Documents, Pictures, Videos, Music, and Favorites folders.",
tags: ["security-plus", "hardening"]
},
{
front: "Sandbox in one sentence?",
back: "An isolated container where an app runs invisibly to the OS and other apps, with contents discarded on close.",
tags: ["security-plus", "sandbox"]
},
{
front: "MSERT Safety Scanner expiry?",
back: "A downloaded portable scanner works when manually launched but expires after 10 days.",
tags: ["security-plus", "tools"]
},
{
front: "VirusTotal in one sentence?",
back: "An online file/URL service combining 70 antivirus scanners with URL and domain blocklists for a second opinion.",
tags: ["security-plus", "tools"]
}
]
});
