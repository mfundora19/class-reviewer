window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 8: Infrastructure Threats and Security Monitoring",
items: [
{
type: "mcq",
q: "What is an on-path attack and what two advantages does it give?",
options: ["An attack that cannot modify anything", "An attack requiring physical mail delivery", "An attack that deletes both endpoints", "A threat actor sits between two communicating parties so data reaches the attacker first, operating undetected while free to eavesdrop or modify messages before forwarding", "An attack that only works with both targets watching"],
answer: 3,
explain: "Invisible positioning plus intercept-or-alter flexibility defines on-path attacks.",
tags: ["network-attacks", "on-path"]
},
{
type: "mcq",
q: "How does a man-in-the-middle (MITM) attack work, including the Alice, Bob, and Eve pattern?",
options: ["Eve splits one client-server TCP connection into client-to-Eve and Eve-to-server links, passes her own public keys such as WXYZ for Alice's ABCD, and passively reads or actively impersonates either side undetected", "Eve only watches without any interception", "Alice and Bob always detect Eve instantly", "No connections are ever split", "Keys are never exchanged"],
answer: 0,
explain: "Connection splitting plus key substitution enables silent eavesdropping or impersonation.",
tags: ["network-attacks", "mitm"]
},
{
type: "mcq",
q: "What two challenges must a MITM attacker solve involving traffic and encryption?",
options: ["Certificates cannot be faked", "Headers cannot be altered", "Intercepting traffic by splitting the TCP connection and spoofing approved headers or redirecting URLs, and defeating encryption with a fake certificate that tricks the victim computer into trusting a compromised application", "Challenges never exist for attackers", "Traffic cannot be intercepted"],
answer: 2,
explain: "Redirection plus false-certificate trust breaks both path and confidentiality.",
tags: ["network-attacks", "mitm"]
},
{
type: "mcq",
q: "How can security staff detect a likely successful MITM attack?",
options: ["By ignoring all login failures", "By disabling all monitoring", "By trusting every certificate blindly", "By deleting all logs", "By watching for its result: data theft through employee impersonation, such as failed logins followed by successful logins during sensitive-resource access"],
answer: 4,
explain: "Fail-then-succeed access patterns reveal impersonation that interception itself hides.",
tags: ["network-attacks", "mitm"]
},
{
type: "mcq",
q: "How does a session replay attack differ from a MITM attack?",
options: ["Session IDs are never used", "A MITM alters and forwards a transmission immediately, while a replay copies a legitimate transmission such as a session ID and reuses it later to impersonate the user", "Both alter and forward instantly", "Replay never copies anything", "MITM never forwards"],
answer: 1,
explain: "Immediate alteration versus delayed reuse separates the two interception styles.",
tags: ["network-attacks", "replay"]
},
{
type: "mcq",
q: "What is a session ID and how is it built and carried?",
options: ["A 4-digit number that never changes", "A value with no variables", "A plaintext username", "A unique server-assigned number for one visit, usually active while the browser stays open, built at 128-plus bits from date, time, IP, email, username, role, language, account state, and timeouts, hashed with SHA-256, and carried in URLs, hidden form fields, or cookies", "A browser-assigned permanent password"],
answer: 3,
explain: "Server-side issuance, rich entropy, strong hashing, and three transport spots define session IDs.",
tags: ["network-attacks", "replay"]
},
{
type: "mcq",
q: "Three claims are made: on-path attacks can run undetected; the browser assigns each visit's session ID; MITB strikes between browser and computer security mechanisms. Which claim is wrong?",
options: ["The session-ID claim is wrong, because the web server, not the browser, assigns the ID for the visit", "The on-path claim is wrong", "The MITB claim is wrong", "All three claims are wrong", "None of the claims is wrong"],
answer: 0,
explain: "Undetected interception and browser-versus-computer targeting are correct; issuance belongs to the server.",
tags: ["network-attacks", "replay"]
},
{
type: "mcq",
q: "Which attack intercepts communication between a web browser and the underlying operating system?",
options: ["MTTR", "MITC", "MITB", "MITM", "MRTR"],
answer: 2,
explain: "Man-in-the-browser operates between the browser and the computer underneath, not between two endpoints.",
tags: ["network-attacks", "mitb"]
},
{
type: "mcq",
q: "How does a man-in-the-browser (MITB) attack steal without tripping alarms?",
options: ["It attacks the network cable directly", "It never touches the browser", "It targets every site at once visibly", "It lives in the firewall", "A Trojan browser extension activates at launch, waits for a targeted banking login, captures and edits submitted form data, then rewrites the returned receipt to match what the user typed"],
answer: 4,
explain: "Selective in-browser capture plus receipt forgery keeps the fraud invisible.",
tags: ["network-attacks", "mitb"]
},
{
type: "mcq",
q: "Which three MITB advantages help it evade detection?",
options: ["It disables itself on banking sites", "Trojan extensions look useful while hiding malware, dormancy lasts months until a targeted site appears, and browser-only residence eludes standard antimalware", "It attacks loudly every day", "It targets all sites simultaneously", "It installs outside the browser visibly"],
answer: 1,
explain: "Useful cover, patience, and browser confinement combine for stealth.",
tags: ["network-attacks", "mitb"]
},
{
type: "mcq",
q: "Why is DNS a frequent target and what are its two attack goals?",
options: ["Redirection is impossible", "Reputation scores do not exist", "Attackers ignore DNS entirely", "DNS connects users to resources, so substituting addresses enables URL redirection to look-alike credential-harvesting sites and domain-reputation attacks that sink a competitor's score and sales", "DNS is never used by anyone"],
answer: 3,
explain: "Name-resolution trust makes silent redirection and reputation sabotage profitable.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "What naming history led from ARPANet to DNS?",
options: ["The 1969 four-site 50 Kbps ARPANet used numeric addresses, early-1970s per-computer host tables diverged, a master download table followed, and TCP/IP expanded tables into hierarchical DNS name-to-number matching", "Names always existed with no history", "IP addresses were never used", "Tables were never created", "DNS predates all networks"],
answer: 0,
explain: "Scaling from four hosts forced shared naming from local tables to hierarchy.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "Where do host files live and how does TCP/IP use them?",
options: ["External DNS is never queried", "Only Windows has host files", "In /etc on UNIX, Linux, and macOS and in Windows System32 drivers etc; TCP/IP checks the local file first and queries external DNS only on a miss", "Host files do not exist", "TCP/IP never checks locally"],
answer: 2,
explain: "Local-first resolution preserves the early host-table behavior before DNS lookup.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "How does DNS hijacking work?",
options: ["It infects external DNS servers directly", "It never touches local files", "It requires no entries at all", "It only affects backbone routers", "The attacker edits a device's local host file or adds one entry pointing at an attacker DNS server whose malicious mappings redirect every request, persisting unnoticed because users ignore host files"],
answer: 4,
explain: "Local redirection, single rogue-server entry, and user unawareness sustain hijacks.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "How does DNS poisoning differ, including the evil.net zone-transfer trick?",
options: ["Other servers never receive the data", "Poisoning infects an external DNS server so all its users redirect: the attacker asks it to resolve www.evil.net, the attacker-controlled ns.evil.net answers with a zone transfer of fraudulent records, and the server stores, serves, and spreads them after failing to validate authority", "Poisoning edits one local file only", "No zone transfer is involved", "Validation always succeeds"],
answer: 1,
explain: "Protocol-trust exploitation turns one server into a fraud distributor.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "An analyst must protect DNS at two locations. Which pair is correct?",
options: ["Reply referrer and domain buffer", "Web browser and browser add-on", "Mail queue and print spooler", "Local host file and external DNS server", "Web server buffer and host DNS server"],
answer: 3,
explain: "Hijacking strikes the local file and poisoning strikes the external server.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "Which DNS attack impacts only a single user or device?",
options: ["DNS hijack attack", "DNS poisoning attack", "DNS overflow attack", "DNS resource attack", "DNS amplification attack"],
answer: 0,
explain: "Hijacking rewrites one local host file, while poisoning a server redirects everyone using it.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "How do denial of service and distributed denial of service attacks compare?",
options: ["Legitimate traffic always survives", "Only web servers are targets", "A DoS floods one system with bogus requests until legitimate ones fail, while a DDoS fans the torrent across hundreds, thousands, or millions of sources against servers, networks, clouds, and even power grids", "DoS uses millions of sources and DDoS uses one", "Neither sends bogus requests"],
answer: 2,
explain: "Source count separates the single-origin flood from the distributed torrent.",
tags: ["network-attacks", "ddos"]
},
{
type: "mcq",
q: "Which attack uses the fewest computers to launch?",
options: ["DDoS", "DoSS", "DooS", "Botnet flood", "DoS"],
answer: 4,
explain: "Single-source DoS needs the fewest machines; DDoS marshals up to millions.",
tags: ["network-attacks", "ddos"]
},
{
type: "mcq",
q: "What scale can compromised-device DDoS reach, including the 2016 record?",
options: ["Only one country is ever involved", "One million IoT devices such as baby monitors and garage-door openers could push 4 Tbps, equal to 800,000 HD movies at once; the first massive 2016 strike used 145,607 IoT devices and DVRs for 1.1 Tbps against French hosting, later eclipsed by 3.47 Tbps from over 10,000 sources in at least 10 countries", "DDoS never exceeds dial-up speed", "IoT devices cannot participate", "Records never change"],
answer: 1,
explain: "Unwitting endpoints aggregate into terabit floods that keep growing.",
tags: ["network-attacks", "ddos"]
},
{
type: "mcq",
q: "How do reflection and amplification attacks multiply traffic?",
options: ["NTP cannot be abused", "Memcached reduces payloads", "Amplification is impossible", "Attackers bounce requests off misconfigured services that return far larger payloads: NTP clock sync yields a 206-fold gain turning 1 gigabyte into over 206 gigabytes, and Memcached caching amplifies 51,000 times", "Reflection shrinks all traffic"],
answer: 3,
explain: "Protocol generosity converts modest input into victim-crushing output.",
tags: ["network-attacks", "ddos"]
},
{
type: "mcq",
q: "What does the DDoS service economy look like?",
options: ["Rentable botnets let anyone strike cheaply, such as a home-router botnet delivering a 300-gigabit takedown for 20 dollars; targets include election result sites, and of almost 7 million yearly attacks nearly 90 percent come from gamers retaliating after losses", "DDoS requires nation-state budgets", "Services are never sold", "Gamers never attack", "Election sites are never targeted"],
answer: 0,
explain: "Low prices plus grievance motives democratize terabit-scale disruption.",
tags: ["network-attacks", "ddos"]
},
{
type: "mcq",
q: "Why is PowerShell attractive to attackers despite being a legitimate tool?",
options: ["It is always blocked as untrusted", "It stores everything on disk visibly", "Its .NET integration and trusted status let injected code run in other processes without touching disk, bypass protections, dodge antimalware configuration, and escape scrutiny; these are features, not vulnerabilities, from its 2016 open-source cross-platform release with cmdlets, providers, and an embeddable API", "PowerShell is malware by design", "It cannot run across networks"],
answer: 2,
explain: "Administrative power plus default trust creates living-off-the-land opportunity.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "Which PowerShell statement is NOT a reason attackers use it?",
options: ["It leaves virtually no hard-drive evidence", "It can evade antimalware detection", "Most applications flag it as trusted", "It injects code into processes without touching disk", "It can be invoked prior to system boot"],
answer: 4,
explain: "Diskless execution, detection evasion, and trusted status are listed; pre-boot invocation is not.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "How is VBA abused through macros?",
options: ["OLE does not exist", "Event-driven VBA in Office, AutoCAD, CorelDraw, and LibreOffice drives toolbars, menus, forms, and OLE automation such as Word reports from Excel data, while document-stored macros auto-launch on open and cause 98 percent of Office-targeted threats", "VBA cannot automate anything", "Macros never auto-launch", "Office macros are extinct"],
answer: 1,
explain: "Document-embedded automation turns routine files into compromise vectors.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "What macro defenses should organizations apply?",
options: ["Trust every document automatically", "Let users bypass all controls", "Never use Group Policy", "Disable macros suite-wide without a business need, allow only trusted-publisher-signed macros when required, and disable trusted documents and locations plus Trust Center bypasses through Group Policy", "Enable all macros everywhere"],
answer: 3,
explain: "Default-deny plus signed-only exceptions with bypass removal contains macro risk.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "Which application language is used to write macros?",
options: ["VBA", "PowerShell", "Python", "Bash", "C#"],
answer: 0,
explain: "Visual Basic for Applications macros live inside host documents and auto-launch.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "What is Python's background and which practices keep its code safer?",
options: ["No libraries exist", "Old versions are safest", "A late-1980s Dutch Christmas-vacation project with concise multi-platform object-oriented syntax and a large standard library of reusable routines; safety means latest versions, vulnerability awareness, careful string formatting, and vetted libraries", "A 2020 hardware chip", "Deliberately verbose single-platform code"],
answer: 2,
explain: "Brevity plus library reuse demands currency and vetting discipline.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "A Python developer asks which practice should NOT be used. Which is correct?",
options: ["Use the latest version of Python", "Use caution when formatting strings", "Download only vetted libraries", "Stay current on Python vulnerabilities", "Only use compiled and not interpreted Python code"],
answer: 4,
explain: "Currency, string-format care, and vetted libraries are listed; compiled-only Python is not.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "What is Bash and how has it been exploited?",
options: ["An SSH replacement", "The Linux and UNIX command-language interpreter whose scripts run interpreted without compiling; one flaw let attackers attach a malicious executable to a variable executed at Bash invocation", "A Windows registry editor", "A compiled binary language", "A macOS foundation layer"],
answer: 1,
explain: "Shell interpretation power makes variable-handling flaws remotely reachable.",
tags: ["network-attacks", "malicious-code"]
},
{
type: "mcq",
q: "Why is OSI Layer 2 a frequent target?",
options: ["Layer 2 does nothing important", "Compromises cannot spread upward", "The model has only three layers", "The 1978 ISO model revised in 1983 compartmentalizes seven cooperating layers so a Data Link compromise with framing, physical addressing, and error handling silently spreads upward through Network, Transport, Session, Presentation, and Application traffic", "Layers always alert each other"],
answer: 3,
explain: "Blind inter-layer trust turns a Data Link foothold into full-communication compromise.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "How does ARP resolve addresses and where does it store results?",
options: ["A device knowing only the IP broadcasts who-has-it to all Ethernet stations, the owner returns its burned-in NIC MAC, and every hearer caches the IP-to-MAC pairing in a software ARP cache for reuse", "MACs are never requested", "Replies go to one device only", "Nothing is ever cached", "IP addresses never change"],
answer: 0,
explain: "Broadcast query, unicast answer, and promiscuous caching enable efficient but trusting resolution.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "What is the result of an ARP poisoning attack?",
options: ["An internal DNS must replace external DNS", "The switch CAM table is exhausted", "The ARP cache is compromised", "Users cannot reach any DNS server", "MAC addresses are physically altered"],
answer: 2,
explain: "Spoofed replies rewrite cached IP-to-MAC mappings so traffic points at the attacker.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "Why does ARP poisoning succeed?",
options: ["ARP uses strong certificates", "Caches reject all updates", "Switches block all spoofing", "MACs change every second", "No authentication verifies ARP requests and replies"],
answer: 4,
explain: "Unauthenticated trust in mapping claims is the protocol's core weakness.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "How does a switch learn and forward, and what table does it keep?",
options: ["It works at Layer 7 only", "Operating at Layer 2, it watches each packet's MAC and ingress port, records the pairing in a MAC address table, and forwards later packets only to the learned port", "It broadcasts everything always", "It routes by IP address", "It keeps no tables"],
answer: 1,
explain: "Observation-based learning enables efficient unicast forwarding until tables are abused.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "How does MAC cloning redirect traffic?",
options: ["It adds firewall rules", "It upgrades the switch", "It changes IP addresses", "The attacker learns a valid connected MAC, spoofs it on their own device, and sends a packet so the switch rebinds the target MAC to the attacker port and delivers the victim's packets to the attacker", "It encrypts all traffic"],
answer: 3,
explain: "Table rebinding through impersonation hijacks the victim's delivery path.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "A switch suddenly broadcasts all packets everywhere after its MAC table filled. Which attack is reported?",
options: ["MAC flooding attack", "MAC spoofing attack", "MAC cloning attack", "MAC overflow attack", "ARP poisoning attack"],
answer: 0,
explain: "Spoofed-source floods exhaust CAM so fail-open switches broadcast to all ports.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "How does MAC flooding force fail-open exposure?",
options: ["Broadcast never happens", "Adjacent switches are immune", "Spoofed sources each appearing as a new endpoint consume all content addressable memory, and a full table pushes the switch into fail-open broadcast that an attacker's sniffer on any port can capture, later spreading to adjacent switches", "Flooding encrypts the table", "CAM is unlimited"],
answer: 2,
explain: "Memory exhaustion converts selective forwarding into hub-like exposure.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "Which failure modes describe shut-down, stay-open, protected, and recovering devices?",
options: ["All four mean permanent destruction", "Fail open is the most secure", "Failover deletes all data", "Fail safe removes redundancy", "Fail closed shuts down for security over access, fail open keeps operating for access over security, fail safe adds a bypass switch protecting other components, and failover restores function through redundancy"],
answer: 4,
explain: "Security-versus-availability priorities plus protection and recovery paths define the four modes.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "How does a credential relay attack work?",
options: ["It floods MAC tables", "The attacker lures a user on Device A into authenticating to a bogus machine-in-the-middle, captures the password digest in transit, and replays it to a valid Device B server that grants access", "It cracks hashes offline", "It sprays passwords widely", "It poisons DNS records"],
answer: 1,
explain: "Digest interception plus live relay converts one deception into server access.",
tags: ["network-attacks", "relay"]
},
{
type: "mcq",
q: "What does the PCspooF spacecraft attack demonstrate?",
options: ["Critical messages tolerate long delays", "Single networks add weight", "PCspooF improves synchronization", "A single-plane noncritical device injecting program control frames into time-triggered Ethernet can break sync for up to a second and drop 10-plus critical 40-to-50 ms avionics messages, swinging a docking Orion 115 meters off course; TTE also serves helicopters, industry, and wind turbines", "Spacecraft networks cannot fail"],
answer: 3,
explain: "Mixed-criticality schedule trust makes one plane's forgery mission-threatening across industries.",
tags: ["network-attacks", "tte"]
},
{
type: "mcq",
q: "What two benefits does time-triggered Ethernet provide when unattacked?",
options: ["Predetermined-schedule synchronization cutting latency to hundreds of microseconds, and multi-plane replication with simultaneous forwarding for fault tolerance", "Slower delivery and single points of failure", "No synchronization at all", "Extra weight and power use", "Manual message timing only"],
answer: 0,
explain: "Tight schedules plus usually three-plane redundancy carry mixed-critical traffic.",
tags: ["network-attacks", "tte"]
},
{
type: "mcq",
q: "Which monitoring methodology looks for statistical deviations from a baseline?",
options: ["Heuristic monitoring", "Forensic monitoring", "Anomaly monitoring", "Behavioral monitoring", "Signature-based monitoring"],
answer: 2,
explain: "Anomaly methods compile a secure baseline of normal activity and alarm on significant deviation.",
tags: ["monitoring", "methodologies"]
},
{
type: "mcq",
q: "How do anomaly baselines stay useful?",
options: ["By never changing once written", "By deleting old data yearly", "By ignoring behavior changes", "By skipping deployment", "By being established through creation, deployed through distribution, and maintained through timely updates as normal behavior shifts"],
answer: 4,
explain: "Create, distribute, and refresh keeps statistical comparison valid.",
tags: ["monitoring", "methodologies"]
},
{
type: "mcq",
q: "Three claims are made: anomaly monitoring matches known signatures; flow analysis alerts past baselines; SIEM consolidates real-time monitoring with analysis and reporting. Which claim is wrong?",
options: ["None of the claims is wrong", "The anomaly claim is wrong, because signature matching describes signature-based monitoring while anomaly work detects baseline deviations", "The flow-analysis claim is wrong", "The SIEM claim is wrong", "All three claims are wrong"],
answer: 1,
explain: "Deviations versus patterns separate the first two methods; SIEM consolidation is correct.",
tags: ["monitoring", "methodologies"]
},
{
type: "mcq",
q: "Why must signature databases stay current, and what advantage does behavioral monitoring keep instead?",
options: ["Behavioral methods need signature files", "Baselines are mandatory for behavior", "Users never decide anything", "Signature matching needs fresh patterns like antivirus, while behavioral user behavior analytics judges live process actions against normal behavior so no signatures or statistical baselines are prerequisite and novel attacks stop faster with user allow-or-block decisions", "Signatures never need updates"],
answer: 3,
explain: "Pattern currency versus live-behavior judgment trades preparation for immediacy.",
tags: ["monitoring", "methodologies"]
},
{
type: "mcq",
q: "When does each methodology catch a port-scanning application?",
options: ["Anomaly only with a prior scanning baseline, signature only with a prior scanning signature, behavioral only when the action differs from peers, but heuristic always because any multi-port scan triggers its experience-based algorithm", "All four always catch it", "None ever catches it", "Only anomaly always catches it", "Heuristic never catches it"],
answer: 0,
explain: "Prior knowledge gates the first three while harmful-if-executed logic frees the fourth.",
tags: ["monitoring", "methodologies"]
},
{
type: "mcq",
q: "What six activities make up security monitoring and alerting?",
options: ["Alerts without tuning", "No archiving ever", "Continuous automated scanning for attack evidence, reporting documentation, quarantine isolation of compromised systems, alerting operators to meaningful events, alert tuning against false positives, and archiving historical records", "Scanning only", "Reporting without data"],
answer: 2,
explain: "Search, document, isolate, notify, refine, and retain form the monitoring loop.",
tags: ["monitoring", "activities"]
},
{
type: "mcq",
q: "How does packet analysis help security and which tools do what?",
options: ["One packet always suffices", "Payloads are never examined", "Beacons cannot be found", "Tcpreplay only captures", "Examining headers plus payloads across hundreds or thousands of packets reveals DNS anomalies, odd domains and endpoints, and C and C beacons; Wireshark gives GUI capture, Tcpdump gives UNIX and Linux command-line output, and Tcpreplay edits and replays packets"],
answer: 4,
explain: "Multi-packet reassembly plus three complementary tools covers troubleshooting and threat hunting.",
tags: ["monitoring", "packet-tools"]
},
{
type: "mcq",
q: "A Linux web server has no GUI and minimal software. Which packet tool fits?",
options: ["Wireshark", "Tcpdump", "Ethereal", "Network General", "Sniffer"],
answer: 1,
explain: "Tcpdump is the command-line analyzer for UNIX and Linux; Wireshark needs a GUI.",
tags: ["monitoring", "packet-tools"]
},
{
type: "mcq",
q: "Which tool edits packets and replays them onto the network?",
options: ["Wireshark", "Packetdump", "Nmap", "Tcpreplay", "Tcpdump"],
answer: 3,
explain: "Tcpreplay modifies captures and observes their live behavior on replay.",
tags: ["monitoring", "packet-tools"]
},
{
type: "mcq",
q: "An analyst hunts regular beacons to an attacker command-and-control server. Which analysis applies?",
options: ["Packet analysis", "Traffic analysis", "Port analysis", "Probe analysis", "Flow analysis"],
answer: 0,
explain: "Packet reassembly exposes periodic C and C connections among DNS and domain anomalies.",
tags: ["monitoring", "packet-tools"]
},
{
type: "mcq",
q: "Why is flow analysis faster than packet analysis, and what security extras does it add?",
options: ["It cannot decrypt anything", "It hides device identities", "It watches device traffic against baselines like a water utility flagging abnormal intake, needs no per-device agents so attackers cannot disable collection via TAP or SPAN, applies deep packet inspection metadata with decryption, and names devices, apps, protocols, and data accessed", "It reads every payload slowly", "It requires agents everywhere"],
answer: 2,
explain: "Baseline alerting plus agentless deep inspection trades raw depth for speed and coverage.",
tags: ["monitoring", "flow"]
},
{
type: "mcq",
q: "How does flow analysis catch ransomware?",
options: ["By reading email attachments", "By checking passwords", "By scanning fingerprints", "By blocking all backups", "By spotting data exfiltration spikes and simultaneous multi-file renames in real time"],
answer: 4,
explain: "Exfiltration plus mass-rename patterns are hallmark ransomware signals.",
tags: ["monitoring", "flow"]
},
{
type: "mcq",
q: "How do NetFlow, sFlow, and IPFIX differ?",
options: ["IPFIX removes SNMP data", "NetFlow samples Cisco router sessions entering or exiting interfaces with ICMP Echo, sFlow statistically samples packets instead of full flows, and IPFIX extends NetFlow-style export by embedding SNMP data to avoid separate queries", "All three are identical", "NetFlow works on all vendors", "sFlow captures everything fully"],
answer: 1,
explain: "Session versus statistical versus SNMP-enriched collection separates the three sources.",
tags: ["monitoring", "flow"]
},
{
type: "mcq",
q: "How does data loss prevention protect critical data?",
options: ["Rules are never maintained", "Machine learning is forbidden", "Only file names matter", "As rights management it watches who uses data and how, inspects content in approved context of requester, location, timing, and destination, matches leaked snippets to protected documents by index, and enforces admin rules on SSNs, source code, word sequences, and file sizes through block, redirect, quarantine, or supervisor alert", "DLP never blocks anything"],
answer: 3,
explain: "Ownership authority plus inspection, fingerprinting, and rule actions stops restricted export.",
tags: ["monitoring", "dlp"]
},
{
type: "mcq",
q: "What is an SNMP trap and which devices use SNMP?",
options: ["A special agent-to-manager PDU sent unsolicited about critical events, after managers normally query agents to get or set variables; SNMP runs on switches, routers, access points, printers, copiers, fax machines, and UPS units", "A manager request sent hourly only", "A trap that never uses PDUs", "SNMP works on no devices", "Traps need manager polling first"],
answer: 0,
explain: "Unsolicited critical-event push reverses the normal query direction across broad hardware.",
tags: ["monitoring", "snmp"]
},
{
type: "mcq",
q: "What does an SNMP trap do differently from normal SNMP?",
options: ["SNMP traps need authentication while SNMP needs none", "SNMP traps poll agents continuously", "SNMP traps can send unsolicited messages", "SNMP traps do not use PDU", "SNMP traps respond only hourly"],
answer: 2,
explain: "Agent-initiated trap PDUs report critical events without waiting for a manager query.",
tags: ["monitoring", "snmp"]
},
{
type: "mcq",
q: "How do Syslog and log aggregation centralize monitoring?",
options: ["Each device keeps a unique unreadable format", "Logs are never centralized", "Windows supports Syslog natively", "Agents send nothing", "Syslog gives network devices a standard message format for a logging server via agents under many conditions, and aggregation merges those disparate logs into one searchable entity; it runs natively on UNIX, Linux, and macOS while Windows needs third-party tools"],
answer: 4,
explain: "Standard formatting plus consolidation turns scattered events into analyzable evidence.",
tags: ["monitoring", "logging"]
},
{
type: "mcq",
q: "What is SCAP and what does it produce?",
options: ["An email filter", "A collection of community open security standards hosted in online repositories that serves as benchmarks; compliant apps check vulnerabilities and misconfigurations, report an overall posture score, and interoperate with standardized results for compliance and automation", "A proprietary firewall", "A password manager", "A single antivirus signature"],
answer: 1,
explain: "Shared benchmarks plus standard scanners yield comparable posture scores.",
tags: ["monitoring", "scap"]
},
{
type: "mcq",
q: "An analyst must compare organizational security against open standards. Which fits?",
options: ["SOAR", "SPF", "SIEM", "SCAP", "NFLOW"],
answer: 3,
explain: "SCAP benchmarks assess systems; NetFlow samples traffic, SOAR automates response, and SPF authenticates mail.",
tags: ["monitoring", "scap"]
},
{
type: "mcq",
q: "What feeds a SIEM and what does the product consolidate?",
options: ["Standard packet captures plus log collections from many devices with local aggregation; the product unites real-time monitoring and security-information management with event analysis and reporting as a device, software, or service", "Only firewall blinking lights", "No data input at all", "Only email subjects", "Only DNS queries"],
answer: 0,
explain: "Packets plus logs in, correlated security picture out.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "How do SIEM aggregation and correlation work together?",
options: ["Both work on single devices only", "Neither uses multiple sources", "Aggregation merges network devices, servers, and applications into one attack picture, then correlation hunts shared traits such as multiple strikes from one source", "Aggregation deletes all data", "Correlation ignores common traits"],
answer: 2,
explain: "Combine-then-connect turns scattered alerts into sourced campaigns.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "Which SIEM trigger example shows automated alerting?",
options: ["Alert on every single packet", "Never alert on drops", "Alert only once per year", "Alert on successful logins only", "Alert when a firewall, router, or switch logs 40 or more drop or reject events from one source IP within 30 seconds"],
answer: 4,
explain: "Threshold plus window on one source flags meaningful floods for humans.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "What do SIEM time synchronization, event duplication, and log retention do?",
options: ["Compliance needs nothing", "Synchronization orders wide-ranging alerts in sequence, duplication filtering merges multi-device reports of one event into a single alarm, and retained logs support future analysis and compliance proof", "Time is ignored", "Duplicates multiply alarms", "Logs are deleted instantly"],
answer: 1,
explain: "Order, deduplicate, and preserve makes alert streams trustworthy and auditable.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "How does SIEM user behavior analysis catch account takeover?",
options: ["Lateral movement is always normal", "Alerts never fire", "Only passwords matter", "A sudden odd pattern such as lateral movement between assets triggers an investigation alert", "It ignores all behavior"],
answer: 3,
explain: "Behavioral deviation beyond static rules exposes compromised credentials.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "How is SIEM sentiment analysis used for security and business?",
options: ["It classifies positive, negative, and neutral emotions in text to profile attacker forum posts for goals and predictive warnings, while businesses mine chats and social posts for product sentiment", "It reads packet headers only", "It never examines text", "Emotions cannot be classified", "Forums are never monitored"],
answer: 0,
explain: "Attitude mining turns chatter into intent forecasts and customer insight alike.",
tags: ["monitoring", "siem"]
},
{
type: "mcq",
q: "How does SOAR go beyond SIEM?",
options: ["SIEM automates everything already", "Both do nothing", "Both handle huge warning volumes, but SOAR adds deeper gathering and analytics that automate incident responses instead of only generating more team-overwhelming alerts", "SOAR generates more alerts only", "SOAR removes all analytics"],
answer: 2,
explain: "Orchestration plus automation converts alert floods into executed playbooks.",
tags: ["monitoring", "soar"]
},
{
type: "mcq",
q: "How do mail user agents and mail transfer agents divide email work?",
options: ["MUAs route backbone traffic", "MTAs display inboxes", "Both do the same job", "Neither handles messages", "An MUA such as Thunderbird, Gmail, or Outlook reads and sends from the endpoint, while MTAs accept messages and route them toward recipients"],
answer: 4,
explain: "Endpoint composition versus network relay separates the two roles.",
tags: ["email", "concepts"]
},
{
type: "mcq",
q: "How do SMTP, POP3, IMAP, and webmail relate?",
options: ["Protocols never interoperate", "SMTP sends to the mail server, POP3 downloads from it with per-endpoint copies, IMAP leaves mail server-side for consistent multi-endpoint folders, and webmail such as Gmail acts as the MUA with no endpoint SMTP or IMAP setup", "SMTP downloads and POP3 sends", "IMAP deletes everything everywhere", "Webmail needs full client configuration"],
answer: 1,
explain: "Send, download, leave-on-server, and browser-as-client trace email evolution.",
tags: ["email", "concepts"]
},
{
type: "mcq",
q: "What early political use introduced email to the public, and at what cost?",
options: ["Messages were always free", "Carter campaigned in the 1800s", "No speeches were ever sent", "Former President Jimmy Carter used a basic email system charging 4 dollars per message for 1976 campaign coordination and speeches", "Email was never used politically"],
answer: 3,
explain: "Paid campaign messaging previewed mainstream email adoption.",
tags: ["email", "concepts"]
},
{
type: "mcq",
q: "How is email header information ordered along delivery?",
options: ["Each MTA prepends its own data to the top, so the final destination MTA appears first and reading downward reaches the sender MTA, alongside sender, recipient, route, and authentication details", "Headers append to the bottom", "Only one MTA ever appears", "Order is random", "Headers carry no routing"],
answer: 0,
explain: "Top-first stacking makes the last handler the first entry.",
tags: ["email", "headers"]
},
{
type: "mcq",
q: "An email header shows SPF SoftFail from 161.6.94.39, DKIM fail on body hash, and DMARC none. What does this mean?",
options: ["Headers prove full trust", "No authentication was attempted", "The sender IP is not an authorized sender for the domain, the body content failed integrity verification, and no DMARC policy governs the failure", "All three checks passed strongly", "The message is definitely legitimate"],
answer: 2,
explain: "Unauthorized source plus altered body plus absent policy equals untrustworthy mail.",
tags: ["email", "headers"]
},
{
type: "mcq",
q: "Which email header statement is NOT correct?",
options: ["MTAs add information to the header in transit", "Headers hold sender, recipient, route, and authentication details", "Each MTA adds its data to the top", "Headers may include Office 365 analysis codes", "Email headers are encrypted to prevent someone from altering the contents"],
answer: 4,
explain: "Headers record handling openly; any MTA along the path can alter content or headers, so encryption-at-rest is not their property.",
tags: ["email", "headers"]
},
{
type: "mcq",
q: "How do malicious payloads and invoice scams work?",
options: ["Payloads need no files", "The message itself carries an attack such as a payment-demanding overdue-invoice attachment that victims hastily pay", "Attachments are always safe", "Invoices never deceive", "Haste never matters"],
answer: 1,
explain: "Urgency plus weaponized attachment converts inbox into payout.",
tags: ["email", "threats"]
},
{
type: "mcq",
q: "Why are embedded email links dangerous?",
options: ["HTML mail cannot contain links", "Users always verify URLs", "Links never deceive", "HTML display text such as your-bank.com can mask a hyperlink to steal-your-money.net", "Displayed and actual destinations always match"],
answer: 3,
explain: "Rendered text trust hides the true destination.",
tags: ["email", "threats"]
},
{
type: "mcq",
q: "How does executive impersonation via compromised email work?",
options: ["The attacker sends as the executive with attacker-site links or attachments plus urgent subjects like immediate-attention demands to force hasty opens", "Compromised accounts cannot send mail", "Urgent subjects never appear", "Attachments are never included", "Victims always verify first"],
answer: 0,
explain: "Authority plus urgency plus payload defeats skepticism.",
tags: ["email", "threats"]
},
{
type: "mcq",
q: "Which forwarding statement is NOT correct?",
options: ["Unauthorized readers may see forwarded mail", "Attackers may rewrite forwarding rules to their accounts", "Corporations routinely allow employees to forward emails", "Users auto-forward for better filtering or easier access", "Forwarded mail may vanish from evidence retention"],
answer: 2,
explain: "Convenience, reputation damage, evidence loss, and exposure are risks, not endorsed routine practice.",
tags: ["email", "threats"]
},
{
type: "mcq",
q: "What did the CISA cloud-services analysis find about forwarding rules?",
options: ["Forwarding rules are never abused", "Attackers cannot modify rules", "Personal accounts are always safe", "CISA never studied email", "Threat actors harvest data through user work-to-personal forwarding rules, once hijacking an existing rule to redirect all mail to an attacker account"],
answer: 4,
explain: "Convenience rules become persistent exfiltration channels when rewritten.",
tags: ["email", "threats"]
},
{
type: "mcq",
q: "Which email threats map to which mitigations, and what has almost none?",
options: ["Impersonation is easily blocked", "Spam and phishing filters block phishing, endpoint antimalware softens executed payloads, and better behavior avoids links and forwarding, while compromised-account impersonation has virtually no defense", "Filters stop everything", "Antimalware is useless", "Behavior never matters"],
answer: 1,
explain: "Layered controls cover most vectors except trusted-account abuse.",
tags: ["email", "defenses"]
},
{
type: "mcq",
q: "How does MTA-to-MTA TLS and STARTTLS protect and fail to protect mail?",
options: ["Ports are irrelevant", "MTAs cannot alter anything", "Transit needs no protection", "TLS over port 993 and STARTTLS over port 143 encrypt transit between relays, but any of three handling MTAs can still alter content or headers since the MTAs themselves are unprotected", "Encryption covers endpoints fully"],
answer: 3,
explain: "Hop encryption without handler trust leaves content mutable in flight.",
tags: ["email", "defenses"]
},
{
type: "mcq",
q: "How does SPF authorize senders?",
options: ["The domain owner publishes a DNS TXT record naming allowed MTAs such as Outlook and PHPhosted, so receivers can spot spoofed From domains and keep valid mail out of spam; unknown senders draw SoftFail caution rather than automatic rejection, though SPF data itself is unprotected after generation", "SPF validates message bodies", "SPF needs no DNS records", "SPF blocks everything", "SPF encrypts all headers"],
answer: 0,
explain: "Authorized-server lists plus cautious failure handling cut spoofing and false spam.",
tags: ["email", "spf"]
},
{
type: "mcq",
q: "How does DKIM prove integrity and authenticity?",
options: ["DKIM guarantees trustworthiness", "Intermediaries never break signatures", "The owner signs header and body hashes with a private server key into a DKIM-Signature, receivers fetch the public key from the selector._domainkey TXT record, and a match yields dkim=pass; like a notary seal it proves the content is unaltered but not that the domain is trustworthy, and footers from mailing lists break the hash into false fails", "DKIM checks sending servers only", "No keys are involved"],
answer: 2,
explain: "Asymmetric content sealing separates what-was-signed from who-to-trust.",
tags: ["email", "dkim"]
},
{
type: "mcq",
q: "Which email defense validates message content with a digital signature?",
options: ["SPF", "DMARC", "It depends on payload encryption", "PGP", "DKIM"],
answer: 4,
explain: "DKIM signs content; SPF authorizes servers and DMARC sets policy on both.",
tags: ["email", "dkim"]
},
{
type: "mcq",
q: "How does DMARC unite SPF and DKIM through policy, alignment, and reporting?",
options: ["Reject is the weakest policy", "Its _dmarc TXT record sets p=none to monitor, quarantine to junk, or reject to refuse failures, demands SPF or DKIM pass plus alignment with the visible From domain, and collects rua aggregate XML plus ruf forensic failure reports", "DMARC is another signature algorithm", "Alignment is never required", "No reports are ever sent"],
answer: 1,
explain: "Judge-plus-messenger logic stops authorized-server spoofs of the visible sender.",
tags: ["email", "dmarc"]
},
{
type: "mcq",
q: "An attacker passes SPF with an authorized server while spoofing the visible From address. What stops this?",
options: ["DKIM absence", "More open relays", "Disabling all policies", "DMARC alignment requiring the passing domain to match the visible From domain", "SPF alone"],
answer: 3,
explain: "Envelope-versus-visible matching closes the authorized-spoof gap.",
tags: ["email", "dmarc"]
},
{
type: "mcq",
q: "How does a secure email gateway work and how is it deployed?",
options: ["All inbound mail reroutes to the SEG proxy that inspects and deletes malice while forwarding clean mail to the corporate server, deployed by pointing the DNS MX record at the gateway", "SEGs never filter anything", "Mail bypasses the gateway", "MX records stay unchanged", "Corporate servers receive everything raw"],
answer: 0,
explain: "Proxy-before-server inspection centralizes inbound email defense.",
tags: ["email", "seg"]
},
{
type: "mcq",
q: "Which is NOT a secure email gateway limitation?",
options: ["Revealing protections", "Automatic user training", "Slow processing speed", "Single-layer security", "Multiple root domains"],
answer: 2,
explain: "Disabling provider defenses, MX-exposed tailoring, and Gmail or Office 365 root-domain bypass are listed; speed is not.",
tags: ["email", "seg"]
},
{
type: "mcq",
q: "How can attackers bypass an SEG through root domains?",
options: ["SEGs cannot be bypassed", "Root domains do not exist", "Google manages nothing", "MX records are irrelevant", "By mailing Gmail or Office 365 root domains managed by Google or Microsoft instead of the SEG-pointed MX, slipping past gateway inspection"],
answer: 4,
explain: "Alternate provider-managed entry points dodge the single proxy.",
tags: ["email", "seg"]
},
{
type: "mcq",
q: "Why do some governments use DNS hijacking?",
options: ["To publish open data", "To block citizens from reading unfavorable Internet content", "To speed up browsing", "To improve DNS accuracy", "To reduce hosting costs"],
answer: 1,
explain: "Local redirection doubles as a censorship instrument.",
tags: ["network-attacks", "dns"]
},
{
type: "mcq",
q: "What do the arp, ipconfig, and ping commands do in ARP investigation?",
options: ["They crack passwords", "They scan fingerprints", "They sign certificates", "arp -a displays the IP-to-MAC table, ipconfig reveals addresses and the gateway, ping contacts a target to create an entry, arp -s adds a mapping, and arp -d deletes one or all entries", "They configure email servers"],
answer: 3,
explain: "View, identify, stimulate, add, and clear covers ARP table handling.",
tags: ["network-attacks", "tools"]
},
{
type: "mcq",
q: "What do Technitium MAC Address Changer and MonkeyLearn demonstrate?",
options: ["Technitium views and randomizes NIC MACs with vendor prefixes for cloning study, while MonkeyLearn classifies text sentiment such as sunshine-is-positive to profile attacker mindset and forecast attacks", "Both crack passwords", "Both capture packets", "Neither runs on Windows", "Both manage email"],
answer: 0,
explain: "Spoofing ease plus emotion mining spans the module's lab tools.",
tags: ["monitoring", "tools"]
},
{
type: "multi",
q: "Which monitoring activities are listed? (Select all that apply.)",
options: ["Alert tuning against false positives", "Deleting all historical records", "Scanning for attack evidence", "Reporting documentation", "Quarantining compromised systems"],
answer: [0, 2, 3, 4],
explain: "Scanning, reporting, quarantine, and tuning are listed; archiving retains records instead of deleting them.",
tags: ["monitoring", "activities"]
},
{
type: "multi",
q: "Which SIEM features are listed? (Select all that apply.)",
options: ["Correlation by common traits", "Automated alerting triggers", "Time synchronization of events", "Ignoring all event duplicates", "Aggregation across sources"],
answer: [0, 1, 2, 4],
explain: "Aggregation, correlation, alerting, and time ordering are listed; duplication is filtered, not ignored.",
tags: ["monitoring", "siem"]
},
{
type: "multi",
q: "Which email threats are described? (Select all that apply.)",
options: ["Mandatory unencrypted headers", "Malicious payload attachments", "Deceptive embedded links", "Compromised-account impersonation", "Risky corporate-to-personal forwarding"],
answer: [1, 2, 3, 4],
explain: "Payloads, links, impersonation, and forwarding are the four threat vectors.",
tags: ["email", "threats"]
},
{
type: "multi",
q: "Which DLP rule targets are listed? (Select all that apply.)",
options: ["Sequential words leaking reports", "Maximum file sizes and types", "Employee eye color", "Social Security and credit card numbers", "Software source-code lines"],
answer: [0, 1, 3, 4],
explain: "Numbers, code, sequences, and size or type bounds scope DLP rules.",
tags: ["monitoring", "dlp"]
},
{
type: "multi",
q: "Which flow-analysis security extras beyond classic traffic study are listed? (Select all that apply.)",
options: ["Agentless collection without per-device agents", "Deep packet inspection metadata with decryption", "Richer device, app, protocol, and access detail", "Ransomware exfiltration and rename detection", "Mandatory agent installation everywhere"],
answer: [0, 1, 2, 3],
explain: "Agentless capture, DPI, richer inventory, and ransomware signals extend classic flow work.",
tags: ["monitoring", "flow"]
},
{
type: "tf",
q: "A session ID is assigned by the web server for the duration of a visit.",
answer: true,
explain: "Server-issued IDs usually persist while the browser stays open.",
tags: ["network-attacks", "replay"]
},
{
type: "tf",
q: "Anomaly monitoring compares activity against predefined attack signatures.",
answer: false,
explain: "Signature comparison is signature-based monitoring; anomaly work detects baseline deviations.",
tags: ["monitoring", "methodologies"]
},
{
type: "tf",
q: "A MITB attack operates between the two endpoints of a connection.",
answer: false,
explain: "MITB sits between the browser and the underlying computer, unlike endpoint-to-endpoint MITM.",
tags: ["network-attacks", "mitb"]
},
{
type: "tf",
q: "DNS hijacking of a local host file affects only that device or user.",
answer: true,
explain: "Local-file edits redirect one machine, unlike server poisoning that hits all users.",
tags: ["network-attacks", "dns"]
},
{
type: "tf",
q: "A CAM-exhausted switch in fail-open mode broadcasts frames to all ports.",
answer: true,
explain: "Full tables force access-prioritized broadcast that sniffers can capture.",
tags: ["network-attacks", "layer2"]
},
{
type: "tf",
q: "DMARC is a new cryptographic authentication method replacing SPF and DKIM.",
answer: false,
explain: "DMARC is a policy and reporting layer over SPF and DKIM, not a new authenticator.",
tags: ["email", "dmarc"]
},
{
type: "fill",
q: "How many bits long is a typical session ID at minimum?",
answer: "128",
accepts: ["128 bits"],
explain: "Complex server-built IDs run at least 128 bits, hashed with SHA-256.",
tags: ["network-attacks", "replay"]
},
{
type: "fill",
q: "Which secure hash function is named for hashing session IDs?",
answer: "SHA-256",
explain: "SHA-256 digests the date, address, role, and timeout variables behind IDs.",
tags: ["network-attacks", "replay"]
},
{
type: "fill",
q: "What memory holds a switch MAC address table that flooding exhausts?",
answer: "CAM",
accepts: ["content addressable memory"],
explain: "Content addressable memory fills with spoofed sources until fail-open broadcast.",
tags: ["network-attacks", "layer2"]
},
{
type: "fill",
q: "Over which port does STARTTLS protect MTA-to-MTA email transit?",
answer: "143",
explain: "STARTTLS on 143 and TLS on 993 encrypt relay hops but not the handlers.",
tags: ["email", "defenses"]
},
{
type: "fill",
q: "Which monitoring activity isolates compromised systems?",
answer: "quarantine",
explain: "Quarantine separates affected systems during the monitoring loop.",
tags: ["monitoring", "activities"]
},
{
type: "match",
q: "Match each interception attack to its mechanism.",
pairs: [
{ item: "MITM", match: "Alters and forwards between two parties" },
{ item: "Session replay", match: "Copies a session ID for later reuse" },
{ item: "MITB", match: "Manipulates between browser and computer" },
{ item: "Credential relay", match: "Relays a captured digest to a server" }
],
explain: "Timing, position, and reuse separate the four interception styles.",
tags: ["network-attacks", "on-path"]
},
{
type: "match",
q: "Match each DNS attack to its target and scope.",
pairs: [
{ item: "DNS hijacking", match: "Local host file of one device" },
{ item: "DNS poisoning", match: "External server serving all users" }
],
explain: "Local-file versus server infection decides single versus mass impact.",
tags: ["network-attacks", "dns"]
},
{
type: "match",
q: "Match each monitoring methodology to its comparison logic.",
pairs: [
{ item: "Anomaly", match: "Statistics versus a secure baseline" },
{ item: "Signature-based", match: "Activity versus known patterns" },
{ item: "Behavioral", match: "Processes versus normal behavior" },
{ item: "Heuristic", match: "Execution versus harm algorithm" }
],
explain: "Baseline, pattern, norm, and experience anchor the four methods.",
tags: ["monitoring", "methodologies"]
},
{
type: "match",
q: "Match each capture or flow tool to its function.",
pairs: [
{ item: "Wireshark", match: "GUI packet capture and analysis" },
{ item: "Tcpdump", match: "Command-line packet display" },
{ item: "Tcpreplay", match: "Edits and replays packets" },
{ item: "NetFlow", match: "Cisco session sampling" },
{ item: "IPFIX", match: "Flow export with SNMP data" }
],
explain: "Interface, editing, vendor sampling, and enriched export cover the toolset.",
tags: ["monitoring", "tools"]
},
{
type: "match",
q: "Match each email component or protocol to its role.",
pairs: [
{ item: "MUA", match: "Reads and sends from the endpoint" },
{ item: "MTA", match: "Accepts and routes toward recipients" },
{ item: "SMTP", match: "Sends mail to the server" },
{ item: "IMAP", match: "Leaves mail server-side for many endpoints" }
],
explain: "Endpoint, relay, send, and server-side access divide the mail path.",
tags: ["email", "concepts"]
},
{
type: "match",
q: "Match each email defense to its mechanism.",
pairs: [
{ item: "SPF", match: "Names authorized sending servers" },
{ item: "DKIM", match: "Signs content with a key pair" },
{ item: "DMARC", match: "Policies failures and reports them" },
{ item: "SEG", match: "Proxies and filters inbound mail" }
],
explain: "Authorize, sign, judge, and proxy layer the defenses.",
tags: ["email", "defenses"]
},
{
type: "match",
q: "Match each failure mode to its behavior.",
pairs: [
{ item: "Fail closed", match: "Shuts down for security" },
{ item: "Fail open", match: "Stays operating for access" },
{ item: "Fail safe", match: "Protects others via bypass switch" },
{ item: "Failover", match: "Recovers through redundancy" }
],
explain: "Security, access, protection, and recovery priorities define the modes.",
tags: ["network-attacks", "layer2"]
},
{
type: "match",
q: "Match each monitoring activity to its purpose.",
pairs: [
{ item: "Scanning", match: "Ongoing automated attack search" },
{ item: "Reporting", match: "Documents monitoring results" },
{ item: "Quarantine", match: "Isolates compromised systems" },
{ item: "Alert tuning", match: "Removes false positives" },
{ item: "Archiving", match: "Retains historical records" }
],
explain: "Search, document, isolate, refine, and retain complete the loop.",
tags: ["monitoring", "activities"]
},
{
type: "mcq",
q: "How are frame, packet, datagram, segment, PDU, and SDU used, and which term does Security+ prefer generically?",
options: ["Ethernet frames serve Layer 2, IP packets or datagrams serve Layer 3, and segments serve Layer 4, with usage inconsistent across exams, so packet is the generic term", "All six mean exactly the same at every layer", "Frames serve Layer 7 only", "Segments never exist", "Only datagrams are ever used"],
answer: 2,
explain: "Layer-to-unit mapping holds loosely while packet covers all units generically.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "What happens to neighboring switches during a MAC flooding attack?",
options: ["Flooding repairs neighbor tables", "Only routers are affected", "Switches merge into one device", "Exhausting one switch CAM ultimately fills adjacent switches CAM tables too", "Neighbors stay unaffected forever"],
answer: 4,
explain: "Broadcast propagation spreads table exhaustion switch to switch.",
tags: ["network-attacks", "layer2"]
},
{
type: "mcq",
q: "Which non-monitoring application can also supply valuation information during monitoring?",
options: ["A wallpaper gallery", "A calculator", "A clock widget", "Antivirus software that discovers malware", "A music player"],
answer: 1,
explain: "Security-adjacent tools double as valuation sources beyond dedicated monitors.",
tags: ["monitoring", "tools"]
},
{
type: "mcq",
q: "Why is DLP rule maintenance hard, and what increasingly helps?",
options: ["New employees need no coverage", "Machine learning is banned", "One rule covers everything forever", "Rules must be continually created and maintained as staff, contractors, customers, and data sets change, with machine learning increasingly generating and adjusting protection criteria", "Rules never change"],
answer: 3,
explain: "Organizational churn forces adaptive rule upkeep that ML now assists.",
tags: ["monitoring", "dlp"]
}
]
});
