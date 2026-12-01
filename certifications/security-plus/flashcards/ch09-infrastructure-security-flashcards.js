window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 9: Infrastructure Security",
items: [
{
front: "Why does network security remain essential?",
back: "Applications often lack built-in security, USB drives bypass perimeters directly, and one penetrated network exposes hundreds or thousands of endpoints, servers, and storage.",
tags: ["security-plus", "infra", "concepts"]
},
{
front: "Nine mitigation principles?",
back: "Gap analysis, segmentation, isolation, least privilege, configuration enforcement, decommissioning, software removal, effective control selection, and secure device placement.",
tags: ["security-plus", "infra", "principles"]
},
{
front: "Layered security benefit?",
back: "Each added device and layer forces new attacker tools, knowledge, and skills while resisting a broader array of attacks.",
tags: ["security-plus", "infra", "principles"]
},
{
front: "Hardening targets and OSI PDU map?",
back: "Devices configured to resist attacks; bits at Physical, frames at Data Link, packets at Network, TCP segments and UDP datagrams at Transport, and data at Session, Presentation, and Application.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Legacy hub risk and niche?",
back: "Layer 1 multiport repeaters blindly regenerate every PDU to all ports, multiplying traffic and exposing all communications; retired except time-critical uses at 100-to-350 ns versus about 10,000 ns for switches.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Switch learning and security edge?",
back: "Layer 2 MAC-to-port table forwards only to the destination instead of everyone, so snoopers see just their own traffic; still needs port security and configuration hardening.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Port security modes?",
back: "Caps learned MACs per port with restrict ignoring extras, sticky recording up to a limit, and shutdown blocking the port, plus static tables and rogue-switch rejection.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Switch defense table?",
back: "Close overfull ports against MAC flooding, bind one port per MAC against spoofing, deploy ARP detection appliances against forged packets, and lock switches in rooms against rogue port taps.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Router ACL roles?",
back: "Line-rate permit-or-deny filters at interfaces; external ACLs block vulnerable protocols, unapproved nets, and spoofed ranges with frequent upkeep, while internal ACLs run less restrictive but more specific rules with outbound limits to valid local addresses.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Five server-hardening steps?",
back: "Patch immediately, monitor continuously, enforce least privilege, remove unneeded software, and lock servers away for approved staff.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Layer 4 vs Layer 7 load balancers?",
back: "Layer 4 spreads by IP, TCP, FTP, and UDP transport data while Layer 7 routes by HTTP application data; both hide error pages and server headers and blunt protocol attacks on single servers.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "NASA JPL Raspberry Pi lesson?",
back: "A 35-dollar unauthorized Pi exfiltrated 500 MB of Mars mission data past multiple appliances; strong hardware cannot stop reckless endpoints.",
tags: ["security-plus", "infra", "devices"]
},
{
front: "Firewall purpose and rule parameters?",
back: "Bidirectional packet inspection against rules to limit malware spread, matching source and destination addresses and ports, protocol, direction, priority, time, context, and action.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Port vs protocol filtering?",
back: "Restricting by TCP/IP port numbers or ranges versus by protocol such as TCP, UDP, either, ICMP, or IP.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Five firewall actions?",
back: "Allow passes matches and denies the rest, Bypass skips the firewall for trusted or media flows, Deny silently drops matches, Force Allow overrides other denies for essential services under inspection, and Log Only records where Bypass stays silent.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Old IF/ELSE rule order lesson?",
back: "Sequential processing let Rule 13 allow TCP before Rule 27 denied all TCP, so position decided fate; modern priorities resolve conflicts without order dependence.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Policy-based vs rule-based firewall?",
back: "Policy firewalls accept generic statements such as trusted-management traffic that translate into specific rules like 192.2.0.0/24 to TCP 22 and 192.2.100.0/24 to TCP 3389.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Content and URL filtering add-on?",
back: "HTTP monitoring with category assessments, approved or restricted URL lists, and configurable profiles such as parental controls with age selection.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Software vs hardware firewall trade?",
back: "Software runs on devices and falls with their malware while specialized hardware adds features at higher cost and effort on a smaller footprint.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Host vs appliance vs virtual firewall?",
back: "Host software guards one endpoint application-centrically, appliances guard whole networks as separate hardware, and virtual firewalls serve clouds where appliances cannot deploy.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Open-source firewall example and basis?",
back: "Freely available and increasingly accepted on secure foundations; pfSense shares OS lineage with commercial products versus exclusively owned proprietary firewalls.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Stateless Layer 3 vs stateful Layer 4?",
back: "Stateless judges each packet by rules alone and passes fitting unsolicited replies, while stateful adds connection state and drops externals the endpoint never requested.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Dedicated firewall vs network ACL?",
back: "Dedicated devices exist solely to permit or deny packets, while ACL functions embed into switches and routers; ACLs are a cross-device function, not a device, as with filesystem ACLs.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "WAF vs NGFW vs UTM vs Layer 7 vs NAT gateway?",
back: "WAFs inspect HTTP against XSS and SQL injection, NGFWs add app filtering with deep payload inspection plus URL and intrusion controls, UTMs bundle those with antispam, antiphishing, antispyware, encryption, and web filtering, Layer 7 inspects contents for malware, and NAT gateways alias private IPs to public ones while masking internals.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "UTM vs NGFW distinction?",
back: "A device performing services beyond an NGFW is often called a UTM.",
tags: ["security-plus", "infra", "firewalls"]
},
{
front: "Forward vs reverse proxy?",
back: "Forward proxies fetch for internal users through the proxy IP with caching, speed, bandwidth, management, and client-IP hiding gains; reverse proxies accept external requests and route them to the correct internal server.",
tags: ["security-plus", "infra", "proxies"]
},
{
front: "Honeypot deflect and discover?",
back: "Deflect wastes attacker time on decoys away from real servers while discover harvests techniques to test production defenses.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "SSH honeypot study figures?",
back: "Ten worldwide SSH honeypots drew first logins in 52 seconds, attacks every 15 seconds each after discovery, and over 5 million attempts in a month.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "Low vs high interaction honeypots?",
back: "Low interaction logs logins and source IPs from a bare prompt; high interaction lures with honeyfiles and fake telemetry revealing data exploitation.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "Honeynet vs honeytoken?",
back: "A honeynet is a vulnerable decoy network of one or more honeypots for studying attackers; a honeytoken is a fake record planted in live production such as a database to spot entry weaknesses or insiders.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "Honeypot isolation rule?",
back: "No connection may join the honeypot to production; cloud-provider hosting is the safer setup.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "DNS sinkhole mechanics and uses?",
back: "Rewrites requests to a firewall IP with Deny-all rules dropping every packet silently; sinks DDoS floods while passing legitimate traffic and lets police redirect C and C traffic for forensic examination.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "Machiavelli deception quote?",
back: "Never attempt by force what can be won by deception, from the Italian Renaissance diplomat called the father of modern political science.",
tags: ["security-plus", "infra", "deception"]
},
{
front: "IDS vs IPS?",
back: "Passive IDS detects on signature copies and alarms for human investigation; active IPS auto-blocks using signatures plus trend and behavior analysis.",
tags: ["security-plus", "infra", "ids-ips"]
},
{
front: "Inline vs passive connectivity?",
back: "Inline routes traffic through the device and can block but may disrupt service; passive taps a switch port for a copy that cannot block but may false-alarm.",
tags: ["security-plus", "infra", "ids-ips"]
},
{
front: "NIDS vs NIPS?",
back: "NIDS sensors on firewalls and routers gather entering and leaving traffic for a central analyzer, while NIPS sits inline on the firewall itself to block faster.",
tags: ["security-plus", "infra", "ids-ips"]
},
{
front: "Host vs network IDS vantage?",
back: "Host systems watch one endpoint while network sensors gather moving traffic for central analysis.",
tags: ["security-plus", "infra", "ids-ips"]
},
{
front: "Four web-filtering locations?",
back: "Browser extensions are easy but lightweight and unfit for enterprise, agents live on endpoints, centralized proxies funnel through forward or web-only appliances, and cloud services cover off-premises remote users.",
tags: ["security-plus", "infra", "web-filtering"]
},
{
front: "Web block-rule trio?",
back: "Over 1,000 content categories, URL-scanning databases led by free Google Safe Browsing, and web reputation scores weighing traffic, age, history, reputation, files, malice ties, popularity, owner, and lists.",
tags: ["security-plus", "infra", "web-filtering"]
},
{
front: "DNS vs web filtering scope?",
back: "DNS filtering blocks whole domains with one resolver refusal instead of per-page rules, so one example.com block covers its phishing, virus, and Trojan pages.",
tags: ["security-plus", "infra", "dns-filtering"]
},
{
front: "FIM purpose and PCI rule?",
back: "Baselines anchor files so monitors report what changed, when, how, who, and how to restore; PCI DSS 10.5.5 alerts on log-data changes but not new additions, amid noise from frequent benign changes.",
tags: ["security-plus", "infra", "fim"]
},
{
front: "EDR vs XDR?",
back: "EDR aggregates multi-computer endpoint events centrally for enterprise scope, while XDR correlates across appliances, servers, email, clouds, and endpoints with agents plus a cloud engine for fewer false positives and advanced threats.",
tags: ["security-plus", "infra", "xdr"]
},
{
front: "Reactive vs proactive security?",
back: "Appliances and software only block isolated attempts after they arrive, while zoned design builds protected foundations before attacks.",
tags: ["security-plus", "infra", "design"]
},
{
front: "Physical vs logical segmentation?",
back: "Physical breaks networks into gateway-controlled subnets fixed in topology and easy to administer, while logical builds virtual or addressed subnets without rewiring with flexible automated provisioning.",
tags: ["security-plus", "infra", "design"]
},
{
front: "VLAN grouping and tagging?",
back: "Scattered users join one logical broadcast group cutting traffic and confining sensitive flows; same-switch delivery is direct while cross-switch packets carry proprietary or IEEE 802.1Q tags forcing gateway inspection past firewalls and IDS.",
tags: ["security-plus", "infra", "design"]
},
{
front: "Subnets vs VLANs?",
back: "Subnets subdivide IP address classes while VLANs group devices logically by port or MAC rather than physically.",
tags: ["security-plus", "infra", "design"]
},
{
front: "Screened-subnet DMZ?",
back: "One three-interface firewall joining Internet, DMZ, and LAN concentrates risk, while external plus internal firewalls force two breaches before the LAN; consumer single-device DMZ settings forwarding all ports are not true DMZs.",
tags: ["security-plus", "infra", "dmz"]
},
{
front: "Jump server and SAW?",
back: "A minimally configured essential-protocols server bridges two zones under tight restriction with updates, program limits, MFA, blocked outbound, and user ACLs, reached from a dedicated clean workstation instead of infected daily computers.",
tags: ["security-plus", "infra", "dmz"]
},
{
front: "Intranet vs extranet vs guest?",
back: "Intranets stay private to approved internal users, extranets extend to authorized customers, vendors, and partners, and guest networks give open web access without touching the secure network.",
tags: ["security-plus", "infra", "dmz"]
},
{
front: "Zero trust core?",
back: "Assume breach by insiders with free lateral movement, eliminate implicit trust, and verify every request with Never trust, always verify; not built to make systems trusted.",
tags: ["security-plus", "infra", "zero-trust"]
},
{
front: "ZTA goal and mechanism?",
back: "Shrink threat scope through precise granular policy-driven authentication and authorization while preserving availability.",
tags: ["security-plus", "infra", "zero-trust"]
},
{
front: "ZTA request flow?",
back: "Subjects and systems in untrusted zones seek secured-zone resources; adaptive identity beyond passwords feeds the policy engine in the decision point, which instructs the enforcement point via automated templates across control-plane communication and data-plane transfer.",
tags: ["security-plus", "infra", "zero-trust"]
},
{
front: "Zero-trust scope and federal goal?",
back: "No difference exists between internal and external requests since every network is untrusted; a 2022 executive order set agency goals for fiscal 2024.",
tags: ["security-plus", "infra", "zero-trust"]
},
{
front: "Remote access requirements?",
back: "Secure connections with protocol selection and port selection, evolving from dial-up modems to direct Internet links.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "VPN types?",
back: "User-to-LAN remote access, multi-site site-to-site, and always-on persistent links, encrypting all endpoint-to-network data as if private.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "Software vs hardware VPN?",
back: "Software favors mobile flexibility while hardware secures site-to-site links with better performance, security, and flexibility.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "Full vs split tunnel?",
back: "Full sends everything to the concentrator while split routes only selected traffic securely and sends the rest direct, saving bandwidth and load.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "VPN protocol set and L2TP limit?",
back: "IPsec with stronger SSL or weaker TLS, bare L2TP paired with IPsec, clientless HTML5 with no installs, plus OpenVPN, SoftEther, WireGuard, SSTP, and IKEv2/IPsec.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "Protester VPN use?",
back: "Masking IPs against monitoring and location tracking amid blocked stores, throttled zones, and criminalization threats.",
tags: ["security-plus", "infra", "vpn"]
},
{
front: "NAC waiting-room logic?",
back: "Pre-connection posture checks deny, restrict, or quarantine deficient devices for remediation before normal access so sick machines cannot infect the network, including non-owned customer, visitor, and contractor systems.",
tags: ["security-plus", "infra", "nac"]
},
{
front: "NAC agent styles?",
back: "Permanent agents persist until uninstalled, dissolvable agents vanish after reporting, and Active Directory-embedded agentless checks scan domain joiners at login.",
tags: ["security-plus", "infra", "nac"]
},
{
front: "Five-step NAC loop?",
back: "System Health Agent self-checks, Statement of Health goes to the Health Registration Authority consulting antivirus and patch servers, approval earns a Health Certificate for server presentation and normal access, and failures divert to quarantine for fixes.",
tags: ["security-plus", "infra", "nac"]
},
{
front: "NAC redirection reuse?",
back: "ARP and DNS poisoning steer infected endpoints to quarantine, the same tricks attackers use offensively.",
tags: ["security-plus", "infra", "nac"]
},
{
front: "FBI 2022 ransomware picture?",
back: "Reported losses fell about 15 million dollars as refusals rose, yet aggression and hostile tactics grew with underreporting hiding true counts.",
tags: ["security-plus", "infra", "ransomware"]
},
{
front: "LVHN escalation details?",
back: "World-media threats plus full-power warnings, then three graphic cancer photos and seven personal documents after refusal on a radiation-oncology photo system.",
tags: ["security-plus", "infra", "ransomware"]
},
{
front: "MPS extortion details?",
back: "Data back to 1995 from 36,000-plus enrollees ransomed at 1 million for deletion or 50,000 per deadline day, then assault-allegation notes with names and a 50-minute review video after refusal.",
tags: ["security-plus", "infra", "ransomware"]
},
{
front: "Air-gap limits?",
back: "Parking-lot USB plants, pre-penetrated libraries including antivirus chains, bribed insiders, remote-work needs, and unclear data boundaries defeat separation alone.",
tags: ["security-plus", "infra", "ransomware"]
},
{
front: "GlassWire panes?",
back: "Scrolling events plus Apps, Traffic by type, Firewall pass-through, Usage of apps, hosts, and traffic, and Alerts for review.",
tags: ["security-plus", "infra", "tools"]
},
{
front: "Defender app-centric advantage and risk?",
back: "Per-application openings that close after use beat permanent ports, though installed apps may silently self-authorize.",
tags: ["security-plus", "infra", "tools"]
},
{
front: "Defender network profiles?",
back: "Domain for Windows domains, Private for work or home nets, and Public for hotspots, overlapping as laptops roam with first-connect prompts.",
tags: ["security-plus", "infra", "tools"]
},
{
front: "Defender port-project mismatch?",
back: "The open-port exercise actually builds an outbound block of TCP local port 80 for 192.168.0.0 through 192.168.0.255, so title and action disagree.",
tags: ["security-plus", "infra", "tools"]
},
{
front: "ProtonVPN features?",
back: "Quick Connect masking through Proton servers across three free countries, Kill Switch dropping traffic on tunnel loss, and Fastest or Random profiles with custom auto-profiles.",
tags: ["security-plus", "infra", "tools"]
}
]
});
