window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 8: Infrastructure Threats and Security Monitoring",
items: [
{
front: "On-path attack and its two advantages?",
back: "A threat actor between two communicating parties receives data first; it runs undetected and allows eavesdropping or message modification before forwarding.",
tags: ["security-plus", "network-attacks", "on-path"]
},
{
front: "MITM attack pattern?",
back: "Eve splits one client-server TCP connection into two, substitutes her public key for Alice's, and silently reads or impersonates either side.",
tags: ["security-plus", "network-attacks", "mitm"]
},
{
front: "Two MITM challenges?",
back: "Intercepting traffic by splitting TCP and spoofing headers or redirecting URLs, and defeating encryption with a fake certificate the victim trusts.",
tags: ["security-plus", "network-attacks", "mitm"]
},
{
front: "MITM detection focus?",
back: "Watch the result, employee impersonation for data theft, such as failed logins followed by successful ones on sensitive resources.",
tags: ["security-plus", "network-attacks", "mitm"]
},
{
front: "MITM vs session replay?",
back: "MITM alters and forwards immediately; replay copies a legitimate transmission such as a session ID and reuses it later to impersonate.",
tags: ["security-plus", "network-attacks", "replay"]
},
{
front: "Session ID essentials?",
back: "A server-assigned number per visit, active while the browser stays open, built at 128-plus bits from date, IP, email, role, language, state, and timeouts, hashed with SHA-256, and carried in URLs, hidden fields, or cookies.",
tags: ["security-plus", "network-attacks", "replay"]
},
{
front: "Session ID theft routes?",
back: "Network attacks such as MITM impersonation and endpoint attacks such as cross-site scripting, Trojans, and malicious JavaScript.",
tags: ["security-plus", "network-attacks", "replay"]
},
{
front: "MITB attack flow?",
back: "A Trojan browser extension activates at launch, waits for a targeted banking login, captures and edits submitted form data, then rewrites the receipt to match what the user typed.",
tags: ["security-plus", "network-attacks", "mitb"]
},
{
front: "Three MITB stealth advantages?",
back: "Useful-looking Trojan extensions, months of dormancy until a targeted site appears, and browser-only residence eluding standard antimalware.",
tags: ["security-plus", "network-attacks", "mitb"]
},
{
front: "Two DNS attack goals?",
back: "URL redirection to look-alike credential-harvesting sites and domain-reputation attacks sinking a competitor's score and sales.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "ARPANet to DNS naming path?",
back: "The 1969 four-site 50 Kbps ARPANet used numeric addresses, early-1970s per-computer host tables diverged, a master download table followed, and TCP/IP grew hierarchy into DNS name-to-number matching.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "Host file locations and lookup order?",
back: "In /etc on UNIX, Linux, and macOS and in Windows System32 drivers etc; TCP/IP checks the local file first and queries external DNS only on a miss.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "DNS hijacking mechanism?",
back: "Editing a device's local host file or adding one entry pointing at an attacker DNS server whose mappings redirect every request, unnoticed because users ignore host files.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "DNS poisoning mechanism?",
back: "Tricking a valid server into accepting a fraudulent zone transfer from attacker ns.evil.net after a www.evil.net query, so it stores, serves, and spreads the fraud to all its users.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "Hijacking vs poisoning scope?",
back: "Hijacking rewrites one local file for a single device; poisoning infects an external server redirecting everyone using it.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "Government DNS hijacking use?",
back: "Blocking citizens from unfavorable Internet content.",
tags: ["security-plus", "network-attacks", "dns"]
},
{
front: "DoS vs DDoS?",
back: "DoS floods one system with bogus requests until legitimate ones fail; DDoS fans the torrent across hundreds, thousands, or millions of sources against servers, networks, clouds, and power grids.",
tags: ["security-plus", "network-attacks", "ddos"]
},
{
front: "Compromised-device DDoS scale?",
back: "One million IoT devices such as baby monitors and garage-door openers can push 4 Tbps, equal to 800,000 HD movies; the first massive 2016 strike used 145,607 devices and DVRs for 1.1 Tbps, later eclipsed by 3.47 Tbps from over 10,000 sources in at least 10 countries.",
tags: ["security-plus", "network-attacks", "ddos"]
},
{
front: "NTP vs Memcached amplification?",
back: "NTP clock-sync abuse yields a 206-fold gain turning 1 gigabyte into over 206 gigabytes; Memcached caching amplifies 51,000 times.",
tags: ["security-plus", "network-attacks", "ddos"]
},
{
front: "DDoS service economy facts?",
back: "Rentable botnets strike cheaply such as a home-router botnet's 300-gigabit takedown for 20 dollars; targets include election result sites, and of almost 7 million yearly attacks nearly 90 percent come from retaliating gamers.",
tags: ["security-plus", "network-attacks", "ddos"]
},
{
front: "Why do attackers love PowerShell?",
back: "Its .NET integration and trusted status let injected code run in other processes without touching disk, bypass protections, dodge antimalware, and escape scrutiny; these are features from its 2016 open-source cross-platform release with cmdlets, providers, and an embeddable API.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "PowerShell building blocks?",
back: "Cmdlets as specialized .NET operation classes, providers exposing repositories such as the file system and registry, custom cmdlet creation, and an API embedding the runtime locally or remotely.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "VBA macro abuse?",
back: "Event-driven VBA in Office, AutoCAD, CorelDraw, and LibreOffice drives interface controls and OLE automation such as Word reports from Excel data, while document-stored macros auto-launch and cause 98 percent of Office-targeted threats.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "Macro defense trio?",
back: "Disable macros suite-wide without a business need, allow only trusted-publisher-signed macros when required, and disable trusted documents and locations with Trust Center bypasses through Group Policy.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "Python background and safe practices?",
back: "A late-1980s Dutch Christmas-vacation project with concise multi-platform object-oriented syntax and a large reusable standard library; safety means latest versions, vulnerability awareness, careful string formatting, and vetted libraries.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "Library in Python terms?",
back: "A collection of functions and methods performing actions so the programmer avoids writing the code.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "Bash definition and exploit?",
back: "The Linux and UNIX command-language interpreter running scripts interpreted without compiling; one flaw let attackers attach a malicious executable to a variable executed at Bash invocation.",
tags: ["security-plus", "network-attacks", "malicious-code"]
},
{
front: "Why is OSI Layer 2 a prime target?",
back: "The 1978 ISO model revised in 1983 compartmentalizes seven cooperating layers, so a Data Link compromise in framing, addressing, and error handling silently spreads upward through every higher layer.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "OSI unit terminology and generic term?",
back: "Ethernet frames at Layer 2, IP packets or datagrams at Layer 3, and segments at Layer 4, inconsistently across exams, so packet is the generic Security+ term with PDU and SDU as formal units.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "ARP resolution flow?",
back: "A device knowing only the IP broadcasts who-has-it to all Ethernet stations, the owner returns its burned-in NIC MAC, and every hearer caches the IP-to-MAC pairing for reuse.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "Why does ARP poisoning work?",
back: "No authentication verifies ARP requests and replies, so spoofed mappings rewrite the software ARP cache.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "Switch learning and MAC table?",
back: "Operating at Layer 2, the switch watches each packet's MAC and ingress port, records the pairing in its MAC address table, and forwards later packets only to the learned port.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "MAC cloning attack?",
back: "Learning a valid connected MAC, spoofing it on the attacker device, and sending a packet so the switch rebinds the target MAC to the attacker port and delivers victim traffic to the attacker.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "MAC flooding and fail-open capture?",
back: "Spoofed sources each posing as a new endpoint consume all content addressable memory, and a full table pushes the switch into fail-open broadcast that a sniffer on any port captures, later spreading to adjacent switches.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "Four failure modes?",
back: "Fail closed shuts down for security over access, fail open keeps operating for access over security, fail safe adds a bypass switch protecting other components, and failover restores function through redundancy.",
tags: ["security-plus", "network-attacks", "layer2"]
},
{
front: "Credential relay attack?",
back: "Luring a user on Device A into authenticating to a bogus machine-in-the-middle, capturing the password digest in transit, and replaying it to a valid Device B server for access.",
tags: ["security-plus", "network-attacks", "relay"]
},
{
front: "PCspooF spacecraft impact?",
back: "A single-plane noncritical device injecting program control frames into time-triggered Ethernet breaks sync up to a second and drops 10-plus critical 40-to-50 ms avionics messages, swinging a docking Orion 115 meters off course.",
tags: ["security-plus", "network-attacks", "tte"]
},
{
front: "TTE benefits and reach?",
back: "Schedule synchronization cutting latency to hundreds of microseconds plus multi-plane replication with simultaneous forwarding; used in spacecraft, helicopter controls, industrial systems, and wind turbines.",
tags: ["security-plus", "network-attacks", "tte"]
},
{
front: "Four monitoring methodologies?",
back: "Anomaly detects statistical deviations from a secure baseline, signature matches known patterns, behavioral judges live process actions against normal behavior as user behavior analytics, and heuristic applies experience-based harm algorithms.",
tags: ["security-plus", "monitoring", "methodologies"]
},
{
front: "Baseline lifecycle trio?",
back: "Establish by creating, deploy by distributing, and maintain by timely updating as normal behavior shifts.",
tags: ["security-plus", "monitoring", "methodologies"]
},
{
front: "Port-scan trap per methodology?",
back: "Anomaly only with a prior scanning baseline, signature only with a prior scanning signature, behavioral only when the action differs from peers, but heuristic always on any multi-port scan.",
tags: ["security-plus", "monitoring", "methodologies"]
},
{
front: "Six monitoring activities?",
back: "Continuous automated scanning, reporting documentation, quarantine isolation, operator alerting, alert tuning against false positives, and archiving records.",
tags: ["security-plus", "monitoring", "activities"]
},
{
front: "Packet analysis security uses and tools?",
back: "Header-plus-payload reassembly across hundreds or thousands of packets reveals DNS anomalies, odd domains and endpoints, and C and C beacons; Wireshark is GUI, Tcpdump is UNIX and Linux command-line, and Tcpreplay edits and replays.",
tags: ["security-plus", "monitoring", "packet-tools"]
},
{
front: "Packet analysis troubleshooting uses?",
back: "Loss and retransmission graphs for connectivity, full FTP session and email reads at the Application Layer, and DHCP broadcast, offer, request, and acknowledgment inspection.",
tags: ["security-plus", "monitoring", "packet-tools"]
},
{
front: "Flow analysis security edge?",
back: "Baseline alerting like a water utility flagging abnormal intake, agentless TAP or SPAN collection attackers cannot disable, deep packet inspection metadata with decryption, and device, app, protocol, and access inventory.",
tags: ["security-plus", "monitoring", "flow"]
},
{
front: "Flow ransomware signals?",
back: "Exfiltration spikes plus simultaneous multi-file renames in real time.",
tags: ["security-plus", "monitoring", "flow"]
},
{
front: "NetFlow vs sFlow vs IPFIX?",
back: "NetFlow samples Cisco router sessions entering or exiting interfaces with ICMP Echo, sFlow statistically samples packets instead of full flows, and IPFIX extends NetFlow-style export by embedding SNMP data.",
tags: ["security-plus", "monitoring", "flow"]
},
{
front: "DLP as rights management?",
back: "Identifying critical data, watching who uses it and how, and blocking restricted export under the data owner's authority.",
tags: ["security-plus", "monitoring", "dlp"]
},
{
front: "Content inspection vs index matching?",
back: "Inspection judges a transaction in approved context of requester, location, timing, and destination; index matching fingerprints protected documents so even leaked snippets are recognized.",
tags: ["security-plus", "monitoring", "dlp"]
},
{
front: "DLP rule targets and actions?",
back: "Social Security and card numbers, source-code lines, sequential report words, and size or type bounds; violations report to the server for blocking, redirection for review, quarantine, or supervisor alerts.",
tags: ["security-plus", "monitoring", "dlp"]
},
{
front: "DLP maintenance challenge and ML help?",
back: "Rules need continual creation as staff, contractors, customers, and data sets change; machine learning increasingly generates and adjusts criteria.",
tags: ["security-plus", "monitoring", "dlp"]
},
{
front: "SNMP trap vs normal query?",
back: "Managers normally query agents with request PDUs to get or set variables; a trap is a special agent-to-manager PDU sent unsolicited about critical events on switches, routers, access points, printers, copiers, fax machines, and UPS units.",
tags: ["security-plus", "monitoring", "snmp"]
},
{
front: "Syslog and log aggregation?",
back: "Syslog standardizes device messages for a logging server via agents, native on UNIX, Linux, and macOS with third-party help on Windows; aggregation merges disparate logs into one searchable entity.",
tags: ["security-plus", "monitoring", "logging"]
},
{
front: "SCAP in one sentence?",
back: "Community open security standards in online repositories serving as benchmarks for automated vulnerability management and compliance with scored, interoperable scanner results.",
tags: ["security-plus", "monitoring", "scap"]
},
{
front: "SIEM inputs and form factors?",
back: "Standard packet captures plus log collections with local aggregation, delivered as a device, software, or third-party service consolidating real-time monitoring with analysis and reporting.",
tags: ["security-plus", "monitoring", "siem"]
},
{
front: "SIEM feature set?",
back: "Aggregation across sources, correlation by common traits, automated alerting triggers such as 40 drops from one IP in 30 seconds, time synchronization ordering, duplication filtering into single alarms, and retained compliance logs.",
tags: ["security-plus", "monitoring", "siem"]
},
{
front: "SIEM behavior and sentiment analytics?",
back: "User behavior analysis flags odd account acts such as lateral movement, while sentiment analysis classifies positive, negative, and neutral text to profile attacker forums for goals and predictive warnings.",
tags: ["security-plus", "monitoring", "siem"]
},
{
front: "SOAR vs SIEM?",
back: "Both face huge alert volumes, but SOAR adds deeper gathering and analytics that automate incident responses instead of only generating alerts.",
tags: ["security-plus", "monitoring", "soar"]
},
{
front: "Non-monitoring valuation source?",
back: "Antivirus software discovering malware can also provide monitoring valuation information.",
tags: ["security-plus", "monitoring", "tools"]
},
{
front: "MUA vs MTA?",
back: "A mail user agent such as Thunderbird, Gmail, or Outlook reads and sends from the endpoint; mail transfer agents accept messages and route them toward recipients.",
tags: ["security-plus", "email", "concepts"]
},
{
front: "SMTP, POP3, IMAP, webmail split?",
back: "SMTP sends to the server, POP3 downloads from it, IMAP leaves mail server-side for consistent multi-endpoint folders, and webmail acts as the MUA with no endpoint protocol setup.",
tags: ["security-plus", "email", "concepts"]
},
{
front: "Email header ordering rule?",
back: "Each MTA prepends its data to the top, so the destination MTA appears first above sender, recipient, route, and authentication details.",
tags: ["security-plus", "email", "headers"]
},
{
front: "Office 365 analysis codes?",
back: "BULK bulk, DIMP domain impersonation, GIMP mailbox intelligence impersonation, HPHISH high-confidence phishing, HSPM high-confidence spam, MALW malware, PHSH phishing, SPM spam, SPOOF spoofing, UIMP user impersonation, AMP anti-malware, SAP safe attachments, and OSPM outbound spam.",
tags: ["security-plus", "email", "headers"]
},
{
front: "SPF SoftFail, DKIM fail, DMARC none reading?",
back: "The sender IP is unauthorized for the domain, the body hash failed integrity, and no DMARC policy governs the failure.",
tags: ["security-plus", "email", "headers"]
},
{
front: "Four email threats?",
back: "Malicious payload attachments such as urgent invoice scams, deceptive embedded links with mismatched display and destination, compromised-account executive impersonation, and risky work-to-personal auto-forwarding.",
tags: ["security-plus", "email", "threats"]
},
{
front: "Forwarding risks and CISA finding?",
back: "Exposure outside corporate control, reputation damage from flagged personal copies, and evidence loss; CISA found actors harvesting cloud mail by hijacking user forwarding rules to attacker accounts.",
tags: ["security-plus", "email", "threats"]
},
{
front: "Threat-to-mitigation mapping and gap?",
back: "Filters block phishing, antimalware softens executed payloads, and behavior avoids links and forwarding, while compromised-account impersonation has virtually no defense.",
tags: ["security-plus", "email", "defenses"]
},
{
front: "MTA-to-MTA TLS limits?",
back: "TLS over port 993 and STARTTLS over port 143 encrypt relay transit only; any handling MTA can still alter content or headers.",
tags: ["security-plus", "email", "defenses"]
},
{
front: "SPF mechanism and record?",
back: "DNS TXT records name authorized sending MTAs such as Outlook and PHPhosted to prove From domains and avoid spam folders; unknown senders draw SoftFail caution, and generated SPF data itself is unprotected.",
tags: ["security-plus", "email", "spf"]
},
{
front: "DKIM mechanism and limits?",
back: "A private server key signs header and body hashes into a DKIM-Signature verified against the selector._domainkey TXT public key for dkim=pass; the notary seal proves unaltered content but not trustworthiness, and legitimate footers break hashes into false fails.",
tags: ["security-plus", "email", "dkim"]
},
{
front: "DMARC policy, alignment, reporting?",
back: "A _dmarc TXT record sets p=none to monitor, quarantine to junk, or reject to refuse; it demands SPF or DKIM pass plus alignment with the visible From domain, and gathers rua aggregate XML plus ruf forensic reports.",
tags: ["security-plus", "email", "dmarc"]
},
{
front: "SPF and DKIM as DMARC tests?",
back: "SPF and DKIM are the security tests while DMARC is the judge deciding failures under policy and the messenger returning reports.",
tags: ["security-plus", "email", "dmarc"]
},
{
front: "SEG deployment and limits?",
back: "All inbound mail reroutes to the proxy for inspection with clean mail forwarded onward, deployed via the DNS MX record; limits are single-layer security from disabled provider defenses, MX-exposed tailoring, and Gmail or Office 365 root-domain bypass.",
tags: ["security-plus", "email", "seg"]
},
{
front: "ARP and network lab commands?",
back: "arp -a views the table, ipconfig reveals addresses and gateway, ping stimulates entries, arp -s adds mappings, arp -d clears one or all, hosts edited in Notepad as admin, and Technitium randomizes MACs by vendor.",
tags: ["security-plus", "network-attacks", "tools"]
},
{
front: "MonkeyLearn lab purpose?",
back: "Classifying text sentiment such as sunshine-is-positive to profile attacker mindset and forecast attacks.",
tags: ["security-plus", "monitoring", "tools"]
},
{
front: "Jimmy Carter email fact?",
back: "A basic 4-dollar-per-message system coordinated his 1976 presidential campaign, first introducing email to the public politically.",
tags: ["security-plus", "email", "history"]
}
]
});
