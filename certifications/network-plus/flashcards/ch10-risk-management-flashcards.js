window.ReviewApp.content.register({
type: "flashcards",
cert: "network-plus",
chapter: "Chapter 10: Risk Management",
items: [
{
front: "Vulnerability vs exploit?",
back: "A vulnerability is a weakness that could lead to compromise; an exploit is the act of taking advantage of that weakness (low fence vs climbing over it).",
tags: ["network-plus", "vulnerability", "exploit"]
},
{
front: "Threat vs risk?",
back: "A threat is anything that can cause harm; risk is the likelihood that a vulnerability will be exploited.",
tags: ["network-plus", "threat", "risk"]
},
{
front: "White hat hacker?",
back: "An IT security expert hired under a written contract to assess security and risks; also called an ethical hacker.",
tags: ["network-plus", "hacker", "white-hat"]
},
{
front: "Black hat hacker?",
back: "Uses hacking skills to bypass security to cause damage, steal data, or pursue personal gain, without concern for legal restrictions.",
tags: ["network-plus", "hacker", "black-hat"]
},
{
front: "Gray hat hacker?",
back: "Follows a personal code of ethics; may act illegally to educate or assist (e.g. demonstrating a weak Wi-Fi password), which remains prosecutable.",
tags: ["network-plus", "hacker", "gray-hat"]
},
{
front: "What is an evil twin attack?",
back: "A rogue wireless network using the same SSID (and possibly identical settings) as a legitimate network, exploiting openly broadcast SSIDs.",
tags: ["network-plus", "evil-twin", "wireless"]
},
{
front: "What is CVE, and who maintains it?",
back: "CVE (Common Vulnerabilities and Exposures) is a dictionary of publicly known vulnerabilities; tracked by MITRE and funded by the U.S. DHS. An entry is a standardized identifier, not full details.",
tags: ["network-plus", "cve", "vulnerability"]
},
{
front: "What is a zero-day exploit?",
back: "An attack exploiting a software vulnerability not yet public (or only just public), before the developer supplies a solution or users apply it.",
tags: ["network-plus", "zero-day", "exploit"]
},
{
front: "Patch Tuesday vs Exploit Wednesday?",
back: "Microsoft releases security updates on Patch Tuesday (second, sometimes fourth, Tuesday); attackers target still-unpatched machines the next day, called Exploit Wednesday.",
tags: ["network-plus", "patch", "zero-day"]
},
{
front: "What is phishing?",
back: "A communication that appears legitimate and requests access or authentication information, using urgency, authority cues, and specific credible details.",
tags: ["network-plus", "phishing", "social-engineering"]
},
{
front: "Two ways to spot phishing in a suspicious email?",
back: "A pointer target URL that does not match the legitimate organization, and fine print naming a different company than the message claims.",
tags: ["network-plus", "phishing"]
},
{
front: "What is a sandbox in phishing defense?",
back: "An isolated virtual computing environment for opening suspected content without exposing the OS, applications, or network, since some phishing code activates on open.",
tags: ["network-plus", "sandbox", "phishing"]
},
{
front: "Baiting?",
back: "Enticing victims with malware-infected files, free downloads, or apparently unguarded devices such as USB media.",
tags: ["network-plus", "baiting"]
},
{
front: "Quid pro quo attack?",
back: "A free gift or service offered in exchange for information or temporary access.",
tags: ["network-plus", "quid-pro-quo"]
},
{
front: "Dumpster diving?",
back: "Searching discarded papers or materials for useful information; even shredded scraps or nonsensitive facts can build credibility.",
tags: ["network-plus", "dumpster-diving"]
},
{
front: "Tailgating vs piggybacking?",
back: "Tailgating: following an authorized person into a secure area without their knowledge or cooperation. Piggybacking: using deception (e.g. asking to hold the door) to be let in.",
tags: ["network-plus", "tailgating", "piggybacking"]
},
{
front: "Shoulder surfing?",
back: "Secretly observing credential entry (password or PIN) for later use, concealing observation with physical cover such as shielding the keypad.",
tags: ["network-plus", "shoulder-surfing"]
},
{
front: "Four phases of the social engineering attack cycle?",
back: "1. Research (most important, most time). 2. Building trust. 3. Exploit (victim performs the requested action). 4. Exit (avoid evidence/suspicion, possibly repeat).",
tags: ["network-plus", "social-engineering", "attack-cycle"]
},
{
front: "Most important defense against social engineering?",
back: "Employee training with frequent reminders, current threat tips, measurable compliance/pass rates, plus practice runs and simulations.",
tags: ["network-plus", "social-engineering", "training"]
},
{
front: "What is an insider threat?",
back: "A trusted person (employee, former employee, contractor, associate) causing a security problem intentionally or unintentionally; dangerous because of existing knowledge of systems and practices.",
tags: ["network-plus", "insider-threat"]
},
{
front: "Principle of least privilege?",
back: "Give users only the privileges required to perform their assigned tasks.",
tags: ["network-plus", "least-privilege"]
},
{
front: "Four ways to reduce people risks?",
back: "Background checks where appropriate; least privilege; checks and balances (scheduled access, mandatory vacations, job rotations); DLP controls.",
tags: ["network-plus", "insider-threat", "dlp"]
},
{
front: "What is DLP, and which channels does it cover?",
back: "DLP (data loss prevention) identifies sensitive data and prevents copying/transmission via flash drives, email, or cloud storage.",
tags: ["network-plus", "dlp"]
},
{
front: "What defines a DoS attack?",
back: "An attack (or malfunctioning software) that prevents legitimate users from using normal network resources, commonly by flooding a system with requests.",
tags: ["network-plus", "dos"]
},
{
front: "DDoS: zombies, bot, bot herder, botnet?",
back: "DDoS traffic comes from many sources, typically compromised machines called zombies; a bot herder remotely controls many bots as a botnet (computers and IoT devices can be recruited).",
tags: ["network-plus", "ddos", "botnet"]
},
{
front: "DRDoS vs amplified DRDoS?",
back: "DRDoS bounces the attack off uninfected reflectors by spoofing the source IP so responses hit the target. Amplified DRDoS uses a small request causing a large response (DNS, NTP, ICMP, SNMP, LDAP).",
tags: ["network-plus", "drdos", "ddos"]
},
{
front: "PDoS vs friendly DoS?",
back: "PDoS (permanent DoS) damages firmware beyond repair, bricking the device (routers/switches typical). Friendly DoS is an unintentional surge (flash sale, major news) with no malice.",
tags: ["network-plus", "pdos", "dos"]
},
{
front: "On-path (MitM) attack?",
back: "Relies on intercepted transmissions; the attacker redirects or captures supposedly secure traffic (e.g. a rogue evil-twin AP between client and network).",
tags: ["network-plus", "on-path", "mitm"]
},
{
front: "Deauthentication attack?",
back: "Forged, unencrypted, easily spoofed deauth frames force Wi-Fi clients off the network (wireless DoS), enabling further info gathering or an on-path attack.",
tags: ["network-plus", "deauth", "wireless"]
},
{
front: "FTP bounce attack?",
back: "A client asks an FTP server to connect to an arbitrary host and port, enabling port scanning or malicious code delivery; modern servers restrict responses to the original client.",
tags: ["network-plus", "ftp", "ftp-bounce"]
},
{
front: "Insecure protocol replacements: Telnet, HTTP, FTP, SNMPv1/v2?",
back: "Telnet becomes SSH (or Telnet with IPsec); HTTP becomes HTTPS with SSL/TLS; FTP becomes SFTP; SNMPv1/v2 become SNMPv3.",
tags: ["network-plus", "telnet", "snmp", "hardening"]
},
{
front: "How does DNS poisoning (spoofing) redirect users?",
back: "Altering DNS records or a server cache so a hostname resolves to an attacker location such as a phishing site; shared caches spread a poisoned entry broadly.",
tags: ["network-plus", "dns-poisoning"]
},
{
front: "What is a back door, and why are legacy systems exposed?",
back: "A flaw or hidden access mechanism originally for developer use that enables unauthorized access; legacy systems are vulnerable when flaws are never removed via updates.",
tags: ["network-plus", "back-door"]
},
{
front: "Virus vs Trojan vs worm?",
back: "Virus: self-replicates via network, files, or media. Trojan: masquerades as useful software without replicating (not a virus). Worm: travels independently between systems and can carry viruses.",
tags: ["network-plus", "virus", "trojan", "worm"]
},
{
front: "Bot and C&C server?",
back: "A malicious bot is an automated process connecting to a C&C (command-and-control) server for control as part of a botnet: DDoS, content distribution, back doors; fast, distributed, surreptitious.",
tags: ["network-plus", "bot", "botnet"]
},
{
front: "Ransomware behavior and best defense?",
back: "Usually encrypts data (including backups, removable media, cloud), demands payment, may delete data over time, and may exfiltrate/threaten to publish; payment guarantees nothing. Best defense: regular manual backups kept disconnected between operations.",
tags: ["network-plus", "ransomware", "backup"]
},
{
front: "Four malware characteristics (+ logic bomb)?",
back: "Encryption (evades string signatures); stealth (disguises/replaces legitimate code, e.g. Natas); polymorphism (changes bytes/size/instructions each transfer); time dependence, e.g. a logic bomb activating on a date/condition (not always malicious).",
tags: ["network-plus", "malware", "polymorphism"]
},
{
front: "Security vs business risk assessment?",
back: "Security risk assessment evaluates network threats and vulnerabilities; business risk assessment evaluates the impact of threats on business processes (ordering, delivery, billing, manufacturing).",
tags: ["network-plus", "risk-assessment"]
},
{
front: "Vendor (third-party) risk assessment?",
back: "Evaluates supplier security/compliance risks (trustworthy? financially stable? compliant? adequate IT security?) before the relationship and periodically after, reviewed across departments; attackers can enter via a partner (e.g. HVAC vendor).",
tags: ["network-plus", "vendor-risk"]
},
{
front: "Posture vs threat assessment?",
back: "Posture assessment thoroughly examines every network aspect for existing compromise. Threat assessment identifies specific threats or risk factors.",
tags: ["network-plus", "posture-assessment", "threat-assessment"]
},
{
front: "Four assessment steps in order?",
back: "1. Identify threats and risk factors. 2. Determine harmed resources (people, equipment, data). 3. Develop response and interim risk-reduction plans. 4. Document findings and next steps.",
tags: ["network-plus", "risk-assessment"]
},
{
front: "Posture assessment frequency and who performs it?",
back: "At least annually, preferably quarterly, and after significant changes; in-house with skills/time, or a qualified consultant. An accredited-company assessment is a security (IT) audit, sometimes required by customers/regulators.",
tags: ["network-plus", "posture-assessment", "security-audit"]
},
{
front: "PCI DSS: what, who sets it, who enforces it?",
back: "Requirements for processing credit-card information; the Security Standards Council sets standards (stringency varies with annual transaction volume); card brands like Visa/MasterCard enforce compliance.",
tags: ["network-plus", "pci-dss"]
},
{
front: "GDPR: what and whose data?",
back: "EU regulation protecting personal information of people in the EU with breach-handling requirements; EU citizen data may need EU-based storage; can apply worldwide to handlers of EU citizen information.",
tags: ["network-plus", "gdpr"]
},
{
front: "Data residency vs sovereignty vs localization vs locality?",
back: "Residency: where data is stored. Sovereignty: laws applying by jurisdiction. Localization: must keep data within the boundaries where created. Locality: also used in CompTIA objectives.",
tags: ["network-plus", "data-residency", "data-sovereignty"]
},
{
front: "Vulnerability assessment vs penetration testing?",
back: "Vulnerability assessment identifies weaknesses without exploiting them (first step; internal staff often perform it). Pen testing uses hacking techniques to identify and then exploit them, from checking default HVAC credentials to full-scope assessment.",
tags: ["network-plus", "vulnerability-assessment", "pen-testing"]
},
{
front: "Authenticated vs unauthenticated vulnerability assessment?",
back: "Authenticated starts with trusted-user access; unauthenticated starts from the network perimeter.",
tags: ["network-plus", "vulnerability-assessment"]
},
{
front: "Pen-testing tools and purposes (7)?",
back: "Wireshark captures/analyzes traffic; Nmap scans networks/ports; SimplyEmail gathers email info online; Hashcat/John the Ripper crack passwords; Aircrack-ng monitors/manipulates wireless; Metasploit pairs scans with exploits; PowerShell scripts automate testing.",
tags: ["network-plus", "pen-testing", "tools"]
},
{
front: "Red team vs blue team vs purple team?",
back: "Red attacks (often hired externally, may use social engineering; emphasis on detection/response). Blue defends (often internal, possibly unwarned). Purple coordinates/collaborates attack and defense feedback.",
tags: ["network-plus", "red-team", "blue-team", "purple-team"]
},
{
front: "Nmap and Zenmap?",
back: "Nmap originated as a port scanner, useful on large networks (open port 23 suggests Telnet needing investigation). Zenmap is its graphical interface.",
tags: ["network-plus", "nmap"]
},
{
front: "Nessus?",
back: "Tenable's sophisticated vulnerability scanner: finds unencrypted sensitive data, runs on-network or off-site, with continuously updated vulnerability info.",
tags: ["network-plus", "nessus"]
},
{
front: "Metasploit scan capabilities?",
back: "Combines known scans and exploits to explore attack routes using HTTP, SMTP, SMB, Nmap, Telnet, FTP, and UDP probes; can expose issues like plaintext router admin credentials. Framework is open source.",
tags: ["network-plus", "metasploit"]
},
{
front: "What can intentional scanning discover (6)?",
back: "Every host; services/software/OS/app versions; device configurations; open, closed, and filtered ports; firewalls; unencrypted or poorly encrypted sensitive data. Reveals insecure ports, outdated software/firmware, permission and audit problems.",
tags: ["network-plus", "scanning", "nmap"]
},
{
front: "IDS: what and where (camera-monitor analogy)?",
back: "An IDS monitors traffic and alerts on suspicious activity like a camera monitor: detects and reports rather than blocking. Runs on workstations, servers, switches, routers, or firewalls.",
tags: ["network-plus", "ids"]
},
{
front: "IDS anomaly vs signature detection?",
back: "Anomaly (statistical): compares current behavior against a normal baseline. Signature: matches known attack patterns; requires maintaining useful signatures and retiring irrelevant ones.",
tags: ["network-plus", "ids", "anomaly", "signature"]
},
{
front: "HIDS and FIM?",
back: "HIDS (host-based IDS) protects a single host and can include FIM (file integrity monitoring): baseline a file checksum, recalculate periodically, mismatch means the file changed.",
tags: ["network-plus", "hids", "fim"]
},
{
front: "NIDS placement and traffic feed?",
back: "NIDS protects a whole network or portion, often at the edge, perimeter, or screened subnet (formerly DMZ); sits off to the side receiving duplicate packets. Detects patterns like DoS.",
tags: ["network-plus", "nids"]
},
{
front: "Port mirroring (SPAN) vs TAP?",
back: "SPAN configures a switch port to copy traffic to the monitor: cheap and easy but can miss packets (Cisco uses a monitoring-session config). A TAP captures all traffic between two devices for multiple monitoring systems: reliable but costs money and adds hardware.",
tags: ["network-plus", "span", "tap"]
},
{
front: "True/false positives and negatives?",
back: "True positive: real problem detected. False positive: reported problem is not real (excess overwhelms admins into ignoring alerts). True negative: normal correctly called normal. False negative: real problem missed. Customize, update, and reevaluate rules.",
tags: ["network-plus", "ids", "false-positive"]
},
{
front: "IDS/IPS vendors and open-source examples?",
back: "Vendors: Cisco, Juniper, Palo Alto. Open source: Suricata and Snort.",
tags: ["network-plus", "ids", "snort"]
},
{
front: "IPS, NIPS, HIPS, IDPS?",
back: "IPS operates inline to stop/block traffic (e.g. quarantine a malicious source while legit traffic continues). NIPS guards a network, HIPS guards a host; IDS plus IPS together is an IDPS approach.",
tags: ["network-plus", "ips", "nips", "hips"]
},
{
front: "Honeypot vs honeynet (+ examples)?",
back: "Honeypot: deliberately vulnerable decoy with false/enticing content drawing attackers from production; isolation essential; reveals behavior and new flaws; low maintenance, few false positives. Honeynet: network of multiple honeypots. Examples: KFSensor, Thinkst Canary, Honeyd.",
tags: ["network-plus", "honeypot", "honeynet"]
},
{
front: "What does device hardening involve?",
back: "Securing network devices against software and network attacks using multiple layers of device-specific and general techniques (patches, secure services, credentials, anti-malware, switch security, disposal).",
tags: ["network-plus", "hardening"]
},
{
front: "Update vs patch?",
back: "Updates to apps, OS, and firmware fix bugs, add features, and close gaps. Patches are generally smaller, more frequent, and often released specifically for security problems.",
tags: ["network-plus", "patch", "update"]
},
{
front: "Equifax 2017 breach: scope and causes?",
back: "About 143 million people (209,000 card numbers); an open-source web-server flaw whose patch was available the next day was never adequately applied, and an expired public-key certificate hid data removal from monitoring.",
tags: ["network-plus", "equifax", "patch"]
},
{
front: "Seven patch-management lifecycle steps?",
back: "1. Discovery (which patches apply). 2. Standardization (consistent versions). 3. Defense in depth. 4. Vulnerability reporting. 5. Implementation (validate, prioritize, test, apply; phased rollouts need change management). 6. Assessment (success, coverage, gaps). 7. Risk mitigation (extra layers when a patch breaks legacy systems).",
tags: ["network-plus", "patch", "lifecycle"]
},
{
front: "Firmware update guidance?",
back: "Opinions differ (never touch working firmware vs update regularly): research the change thoroughly, upgrade locally when possible, and be ready to troubleshoot.",
tags: ["network-plus", "firmware"]
},
{
front: "Which services should be disabled, and how to check on Linux?",
back: "Disable insecure unneeded services like Telnet and FTP; every open port/service is another intrusion path (daisy chain: entry, code execution, flood, root, lateral movement). Check with `sudo ss -tuln` filtering for ports 23/21.",
tags: ["network-plus", "telnet", "ftp", "hardening"]
},
{
front: "Port/service hardening table (SSH, NetBIOS, DNS, HTTPS)?",
back: "SSH 22: remote admin, close when unneeded (`sudo ufw deny 22/tcp`). NetBIOS 137-139: legacy, close (WannaCry link). DNS 53 and HTTPS 443 closable per guidance; check rules with `sudo ufw status`. Also: disable BT/Wi-Fi/NFC/IR, use SSH/SFTP, trim processes, software, segments, and ports.",
tags: ["network-plus", "ports", "ufw", "hardening"]
},
{
front: "Default credentials rule and scope?",
back: "Change defaults (admin, password, 1234) before anything else, store new ones securely, avoid predictable ones; applies to every device including HVAC chillers and security cameras.",
tags: ["network-plus", "credentials"]
},
{
front: "SSH keys for authentication?",
back: "`ssh-keygen` (or PuTTY Key Generator) creates an SSH key pair, more secure than passwords over long distances; keys do not remove the need to change default credentials.",
tags: ["network-plus", "ssh", "ssh-keygen"]
},
{
front: "Five privileged-account precautions?",
back: "Limited use (separate lower-privilege account); limited location (on-site when possible); limited duration (disable when unneeded); limited access (strong passwords, secure storage, MFA); limited privacy (log/monitor, preferably by someone else; Imperva, ManageEngine, Splunk).",
tags: ["network-plus", "privileged-access", "mfa"]
},
{
front: "Anti-malware placements and trade-offs?",
back: "Host-based: endpoints, gaps on servers/virtual. Server-based: server files, can slow network. Network-based: gateway defends Internet link, misses USB/laptop/phone malware. Cloud-based: scalable/cost-effective, adds traffic and gaps. Balance protection vs performance; layer defenses (Defender built in; Bitdefender, Kaspersky, Malwarebytes).",
tags: ["network-plus", "anti-malware"]
},
{
front: "Rogue DHCP server and DHCP snooping defense?",
back: "A rogue DHCP server hands out an attacker gateway/DNS. Snooping trusts only the legitimate server's port and rejects DHCP responses on untrusted client ports (`ip dhcp snooping` globally, `ip dhcp snooping trust` on the server interface). All ports untrusted by default.",
tags: ["network-plus", "rogue-dhcp", "dhcp-snooping"]
},
{
front: "`show ip dhcp snooping binding`: what does it show?",
back: "The MAC-to-IP bindings learned by DHCP snooping, with lease time, VLAN, and interface.",
tags: ["network-plus", "dhcp-snooping", "cisco"]
},
{
front: "DAI: what, and what does it need?",
back: "DAI (dynamic ARP inspection) validates incoming ARP source IP/MAC against the DHCP snooping binding database. Needed because ARP has no authentication, enabling spoofing/poisoning (DoS, on-path, MAC flooding; port security counters MAC flooding).",
tags: ["network-plus", "dai", "arp"]
},
{
front: "Secure asset disposal: responsibility and scope?",
back: "Organizations stay legally responsible after decommissioning. Scope: workstations, laptops, tablets, phones, printers, copiers, fax, scanners, servers, firewalls, routers, switches, flash media, tape, hard drives.",
tags: ["network-plus", "asset-disposal"]
},
{
front: "Disposal-service practices and chain of custody?",
back: "Service can sanitize/destroy, may insure; destroy hard drives before leaving when appropriate; inventory, tracking (GPS), secure transport, documented rules. For returns: chain of custody with date, time, sanitization method, disposition, resale valuation, and resold/recycled/destroyed status. Sanitize before disposal; require employees to return old devices.",
tags: ["network-plus", "asset-disposal", "chain-of-custody"]
},
{
front: "CEED: what and why?",
back: "CEED (Certificate of Electronic Equipment Destruction) documents destruction, giving legal protection and audit-trail support (e.g. if data is recovered from a discarded device).",
tags: ["network-plus", "ceed", "asset-disposal"]
},
{
front: "Remote wipe limitation for disposal?",
back: "Remote wipe/factory reset blocks normal access but may not stop specialized recovery techniques; sanitize equipment before disposal.",
tags: ["network-plus", "asset-disposal"]
},
{
front: "`username ... password` vs `username ... secret` on Cisco?",
back: "`password` stores the value in plaintext (`password 0 cengage` visible in running-config); `secret` stores a stronger hash. Similarly only the last enable setting (`enable password` vs `enable secret`) takes effect, and `service password-encryption` protects stored passwords (Type 5 = MD5, Type 7 = weak reversible).",
tags: ["network-plus", "cisco", "secret"]
},
{
front: "Key DHCP-snooping Cisco commands?",
back: "`ip dhcp snooping` and `ip dhcp snooping vlan 1` enable it globally/per-VLAN; `no ip dhcp snooping information option` drops unneeded Option 82; `ip dhcp snooping trust` marks the server interface; `show ip dhcp snooping binding` verifies learned entries; `copy run start` saves the config.",
tags: ["network-plus", "cisco", "dhcp-snooping"]
},
{
front: "Router hardening commands (hostname, user, login, enable)?",
back: "`hostname R3` renames; `username wrigley password cengage` plus `line console 0` and `login local` require local login; `enable secret comptia` beats `enable password`; `show running-config` / `do show ...` verify without leaving config mode.",
tags: ["network-plus", "cisco", "hardening"]
}
]
});
