window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 9: Infrastructure Security",
items: [
{
type: "mcq",
q: "Why does network security remain critical even though perimeter moats failed?",
options: ["USB drives cannot carry malware", "Endpoints need no protection", "Perimeters always hold", "Applications often lack built-in security, USB drives bypass perimeters directly, and one penetrated network exposes hundreds or thousands of endpoints, servers, and storage", "Networks never face attacks"],
answer: 3,
explain: "Bypass paths plus lateral scale keep network defense essential despite porous borders.",
tags: ["infra", "concepts"]
},
{
type: "mcq",
q: "Which mitigation principles protect infrastructure?",
options: ["Gap analysis against recommended controls, segmentation into monitored subnets, isolation of attack surfaces, least privilege, configuration enforcement, decommissioning, software removal, effective control selection, and secure device placement", "Attack encouragement", "Default credentials everywhere", "Open access for all", "Never updating anything"],
answer: 0,
explain: "Compare, divide, isolate, minimize, enforce, retire, remove, choose, and place form the principle set.",
tags: ["infra", "principles"]
},
{
type: "mcq",
q: "What is layered security using common devices plus security hardware?",
options: ["Attackers need fewer skills", "Only one attack type matters", "Each added device and layer forces attackers to bring new tools, knowledge, and skills per layer while resisting a broader attack array", "One device stops everything", "Layers weaken defense"],
answer: 2,
explain: "Compounding barriers raise attacker cost and coverage together.",
tags: ["infra", "principles"]
},
{
type: "mcq",
q: "What are hardening targets and how are devices classified by OSI?",
options: ["Devices with no configuration", "All devices work at Layer 7", "PDUs never differ", "Classification is impossible", "Devices whose protections are configured to resist attacks; PDUs map as bits at Physical, frames at Data Link, packets at Network, TCP segments and UDP datagrams at Transport, and data at Session, Presentation, and Application"],
answer: 4,
explain: "Hardened configuration plus layer-to-unit mapping organizes device defense.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "Why are legacy hubs a security risk and where do they survive?",
options: ["Hubs beat switches on security", "Layer 1 multiport repeaters blindly regenerate every PDU to all ports, multiplying traffic and exposing all communications to any sniffer, so enterprises retired them; they persist only in time-critical uses with 100-to-350 ns delays versus about 10,000 ns for switches", "Hubs read destinations carefully", "Hubs reduce traffic", "Hubs encrypt everything"],
answer: 1,
explain: "Blind broadcast plus nanosecond speed explains both retirement and niche survival.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How does a switch beat a hub, and what hardening does it need?",
options: ["Switches need no hardening", "Hubs outperform switches", "MAC tables do not exist", "The Layer 2 device learns MAC-to-port bindings and forwards only to the destination instead of everyone, so snoopers see just their own traffic; it still needs hardening such as port security and configuration defenses", "Switches broadcast everything"],
answer: 3,
explain: "Selective forwarding plus explicit hardening separates switches from hubs.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How does port security stop MAC flooding and rogue switches?",
options: ["It caps learned MACs per port so tables never overwhelm, with restrict mode ignoring extras, sticky mode recording up to a limit, and shutdown mode blocking the port, plus static tables and rejection of unapproved personal switches", "It allows unlimited MACs", "It disables all ports", "It welcomes rogue switches", "It removes all limits"],
answer: 0,
explain: "Per-port MAC budgets with three violation responses contain floods and freeloaders.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "Which switch defenses match MAC flooding, spoofing, ARP poisoning, and port mirroring?",
options: ["Switches need no rooms", "Spoofing needs no binding", "Close ports with excess MACs against flooding, assign one port per MAC against spoofing, deploy ARP detection appliances against forged ARP, and lock switches in rooms against rogue port taps", "No defenses exist", "All attacks are unstoppable"],
answer: 2,
explain: "Port capping, single binding, ARP appliances, and physical locks cover the four vectors.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How do router ACLs protect at interfaces, and how do external and internal uses differ?",
options: ["ACLs slow all traffic badly", "External routers allow everything", "Internal ACLs are always stricter", "Spoofing cannot be filtered", "Permit-or-deny filters inspect passing data at router speed without extra-device delay; external ACLs block vulnerable protocols, unapproved nets, and spoofed ranges with frequent monitoring, while internal ACLs run less restrictive but more specific permit and deny rules plus outbound limits to valid local addresses"],
answer: 4,
explain: "Line-rate filtering splits into broad external blocks and precise internal rules.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "Which five server-hardening steps apply?",
options: ["Place servers in public halls", "Patch vulnerabilities immediately, monitor continuously, enforce least privilege on programs and configs, remove unneeded software vectors, and lock servers away for approved staff", "Never patch anything", "Allow everyone full access", "Keep unused software"],
answer: 1,
explain: "Patch, watch, minimize, remove, and lock form the server baseline.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How do Layer 4 and Layer 7 load balancers differ, and what security value do they add?",
options: ["Balancers add no security", "Error pages always help attackers", "Headers can never be hidden", "Layer 4 spreads by IP, TCP, FTP, and UDP transport data while Layer 7 routes by HTTP application data; sitting between routers and servers they spot protocol attacks on single servers and strip error pages and server headers that aid attackers", "Both use identical data"],
answer: 3,
explain: "Transport-versus-application distribution plus header hygiene hides and shields backends.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "What did the NASA JPL Raspberry Pi incident prove about hardware?",
options: ["Strong appliances cannot stop reckless endpoints: a 35-dollar unauthorized Pi exfiltrated 500 MB of Mars mission data past multiple security devices", "Hardware stops all users", "Small devices cannot join networks", "Reports are never written", "Authorization is automatic"],
answer: 0,
explain: "A cheap rogue endpoint bypassed layered investment from the inside.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "What does a firewall actually do, and what are its rule parameters?",
options: ["Rules use no parameters", "Context never matters", "It bidirectionally inspects packets against rules to limit malware spread, matching source and destination addresses, source and destination ports, protocol, direction, priority, time, context such as on-site versus remote laptops, and action", "It forms an impenetrable barrier", "It inspects one direction only"],
answer: 2,
explain: "Criteria-driven inspection, not magic walls, with ten match dimensions.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "What are firewall port filtering and protocol filtering?",
options: ["Filtering by username only", "Filtering by file size only", "No filtering exists", "All packets always pass", "Restricting packets by source or destination TCP/IP port numbers or ranges, and by protocol such as TCP, UDP, either, ICMP, or IP"],
answer: 4,
explain: "Port and protocol match fields gate traffic classes.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Which firewall rule action implicitly denies everything else?",
options: ["Deny", "Allow", "Force Allow", "Force Deny", "Bypass"],
answer: 1,
explain: "Allow passes only matching traffic such as ARP while denying the rest unless explicitly permitted.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do the five firewall actions compare?",
options: ["Bypass always logs", "Deny replies to senders", "Force Allow skips all inspection", "Allow passes matching traffic, Bypass skips the firewall for trusted or media-heavy flows, Deny silently drops matches, Force Allow overrides other denies for essential services under other inspections, and Log Only records without acting where Bypass stays silent", "All five block everything"],
answer: 3,
explain: "Pass, skip, drop, override, and observe cover the action space.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Why did rule order matter in older IF/ELSE firewalls, and what changed?",
options: ["Sequential processing let Rule 13 allow a TCP connection before Rule 27 denied all TCP, so position decided fate; modern firewalls add priorities resolving conflicts without order dependence", "Order never mattered", "Old firewalls used priorities", "Modern firewalls removed rules", "Conflicts cannot occur"],
answer: 0,
explain: "First-match processing made sequence fateful until priority fields arrived.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "A buyer wants generic statements instead of specific firewall rules. Which type fits?",
options: ["Proprietary firewall", "Stateless firewall", "Policy-based firewall", "Content/URL filtering firewall", "Hardware firewall"],
answer: 2,
explain: "Policy statements such as trusted-management traffic translate into specific port and subnet rules.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "What can content and URL filtering add to packet filtering?",
options: ["No website awareness", "Only port numbers", "Unchangeable profiles", "No URL lists", "HTTP website monitoring with category assessments, approved or restricted URL lists, and configurable profiles such as parental controls with age selection"],
answer: 4,
explain: "Category plus list filtering extends firewalls up to browsing policy.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do software, hardware, host, appliance, and virtual firewalls compare?",
options: ["Clouds need no firewalls", "Software runs on devices and falls with their malware while specialized hardware adds features at higher cost and effort on a smaller footprint; host software guards one endpoint application-centrically, appliances guard whole networks, and virtual firewalls serve clouds where appliances cannot deploy", "All forms are identical", "Software is immune to malware", "Hardware has larger footprints"],
answer: 1,
explain: "Location, scope, and footprint trade cost against resilience and reach.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "What is a virtual firewall?",
options: ["A firewall in a sandbox", "A LAN appliance firewall", "A firewall on a home router", "A firewall that runs in the cloud", "A firewall in an OS inside an appliance"],
answer: 3,
explain: "Virtual firewalls suit public clouds where physical appliances cannot go.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do open-source and proprietary firewalls compare, with which example?",
options: ["Open source is free and increasingly accepted on secure foundations such as pfSense sharing OS lineage with commercial products, while proprietary firewalls carry exclusive ownership rights", "Open source is always insecure", "Proprietary means free", "pfSense is proprietary", "Foundations never matter"],
answer: 0,
explain: "Licensing and lineage separate the two without deciding quality alone.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do stateless Layer 3 and stateful Layer 4 firewalls differ?",
options: ["Stateless works at Layer 7", "Stateful allows all replies", "Stateless judges each packet by rules alone, even passing rule-fitting unsolicited external replies, while stateful adds connection state and drops responses the internal endpoint never requested", "Both track state", "Neither uses rules"],
answer: 2,
explain: "Rule-only versus rule-plus-state decides unsolicited-reply fate.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Logs show drops of incoming packets the internal endpoint never requested. Which firewall is it?",
options: ["Connection-aware firewall", "Proxy firewall", "Packet-filtering firewall", "Screening router", "Stateful packet filtering"],
answer: 4,
explain: "State checks reject unsolicited externals that stateless rules would pass.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do dedicated firewalls and network ACLs differ?",
options: ["Filesystem ACLs do not exist", "Dedicated firewalls exist solely to permit or deny packets, while ACL packet-filtering functions embed into switches and routers to approve network entry; ACLs are a cross-device function, not a device, as with filesystem ACLs", "ACLs are dedicated devices", "Firewalls cannot filter", "Switches cannot carry ACLs"],
answer: 1,
explain: "Purpose-built versus embedded filtering with function-not-device identity.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Which firewall allows the most advanced traffic filtering?",
options: ["Layer 5 firewall", "Layer 6 firewall", "Layer 3 firewall", "Layer 7 firewall", "Layer 4 firewall"],
answer: 3,
explain: "Layer 7 inspection of packet contents for malware outranks Layer 3 addresses and Layer 4 state.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do WAF, NGFW, UTM, and NAT gateway specialize?",
options: ["WAFs inspect HTTP apps against XSS and SQL injection, NGFWs add application filtering with deep payload inspection plus URL filtering and intrusion prevention, UTMs bundle filtering with antispam, antiphishing, antispyware, encryption, intrusion, and web controls, and NAT gateways alias private IPs to public ones while masking internals", "They are all identical", "UTM does less than NGFW", "WAFs ignore HTTP", "NAT exposes internals"],
answer: 0,
explain: "App, next-gen, unified, and translation roles stack from narrow to broad.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Which appliance combines the most security functions?",
options: ["NGFW", "IDS", "UTM", "NAT", "WAF"],
answer: 2,
explain: "Unified threat management bundles packet filtering with spam, phishing, spyware, encryption, intrusion, and web controls.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How do forward and reverse proxies split duties and what does forwarding gain?",
options: ["Both serve external users", "Forwarding exposes client IPs", "Caching slows everything", "Reverse proxies serve internal users", "Forward proxies fetch for internal users through their own IP with cache hits for speed and bandwidth savings plus site blocking and client-IP hiding; reverse proxies accept external requests and route them to the correct internal server behind one visible address"],
answer: 4,
explain: "Outbound-substitute versus inbound-router with cache, control, and concealment benefits.",
tags: ["infra", "proxies"]
},
{
type: "mcq",
q: "Which device routes external requests to the correct internal server?",
options: ["Transparent proxy server", "Reverse proxy server", "Forward proxy server", "Lateral proxy server", "Neutral proxy server"],
answer: 1,
explain: "Reverse proxies front internal farms; forward proxies serve internal users outward.",
tags: ["infra", "proxies"]
},
{
type: "mcq",
q: "Which device intercepts internal user requests and processes them for the users?",
options: ["Reverse proxy server", "Host detection server", "Mail relay server", "Forward proxy server", "Intrusion prevention device"],
answer: 3,
explain: "Forward interception with proxy-IP fetching defines the role.",
tags: ["infra", "proxies"]
},
{
type: "mcq",
q: "What are honeypot deflect and discover goals, and what did the SSH study find?",
options: ["Deflect wastes attacker time on decoys away from real servers while discover harvests techniques to test production defenses; 10 global SSH honeypots drew first logins in 52 seconds, attacks every 15 seconds each, and over 5 million attempts in a month", "Honeypots attract no one", "Techniques are never shared", "Decoys protect nothing", "Studies never run"],
answer: 0,
explain: "Distraction plus intelligence validated by rapid worldwide probing.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "How do low and high interaction honeypots plus honeynets and honeytokens differ?",
options: ["Honeyfiles are real data", "Honeynets contain no honeypots", "Low interaction logs logins and source IPs from a bare prompt, high interaction lures with honeyfiles and fake telemetry, honeynets network decoys for study, and honeytokens plant fake records in live production such as databases to spot insider or entry weaknesses", "All four are identical", "Honeytokens avoid production"],
answer: 2,
explain: "Depth, scope, and placement separate the four lures.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "Which lure lives in live production systems?",
options: ["Honeyhome", "Honeypot", "Honeynet", "Honeywall", "Honeytoken"],
answer: 4,
explain: "Fake database records hunt insiders in place; pots and nets stay decoys.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "What isolation rule guards honeypots, and what is safer?",
options: ["Attackers cannot pivot", "No connection may join honeypot to production; cloud-provider hosting is the safer setup", "Direct production links are fine", "Isolation is unnecessary", "Cloud hosting is riskier"],
answer: 1,
explain: "Decoy value never justifies production bridging.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "How does a DNS sinkhole stop DDoS and aid police?",
options: ["It replies helpfully", "Legitimate traffic is blocked", "Packets are never saved", "It rewrites requests to a firewall IP whose Deny-all rules drop every packet with no reply, so mitigation services sink floods while passing legitimate traffic and officers redirect C and C traffic for saved-packet forensics", "It amplifies attacks"],
answer: 3,
explain: "Bottomless-pit redirection converts floods into evidence.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "Which mitigation should a DDoS planner consider?",
options: ["DNS sinkhole", "DDoS Prevention System (DPS)", "MAC pit", "IP denier", "Flood wall"],
answer: 0,
explain: "Sinkholes steer floods away while legitimate traffic passes.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "How do IDS and IPS differ in attribute, method, and placement?",
options: ["Both need signatures", "Placement never matters", "Passive IDS detects and alarms on signature copies for humans to investigate, while active IPS auto-blocks using signatures plus trend and behavior analysis; inline placement carries traffic and can block for IPS, passive switch-port taps only copy for IDS with false-alarm risk and service-disruption risk respectively", "IDS blocks automatically", "IPS only alarms"],
answer: 2,
explain: "Detect-versus-prevent with copy-versus-carry connectivity decides response.",
tags: ["infra", "ids-ips"]
},
{
type: "mcq",
q: "How do NIDS and NIPS differ in location and response?",
options: ["Both sit in the same spot", "NIDS blocks inline", "NIPS only reports centrally", "Sensors never exist", "NIDS sensors on firewalls and routers gather entering and leaving traffic for a central analyzer, while NIPS sits inline on the firewall itself to block faster with host-like stopping"],
answer: 4,
explain: "Central analysis versus on-firewall action is the network pair split.",
tags: ["infra", "ids-ips"]
},
{
type: "mcq",
q: "Three claims are made: segmentation splits nets for monitoring and security; rule-based firewalls beat policy-based on flexibility; forward proxies serve internal users. Which claim is wrong?",
options: ["None of the claims is wrong", "The firewall claim is wrong, because policy-based firewalls translate generic statements into rules and are more flexible", "The segmentation claim is wrong", "The proxy claim is wrong", "All three claims are wrong"],
answer: 1,
explain: "Segmentation and forward-proxy definitions hold; flexibility order reverses.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Which is NOT infrastructure security hardware for networks?",
options: ["Proxy server", "NGFW", "WAF", "Switch", "IPS"],
answer: 3,
explain: "IPS, proxies, and NGFWs are specialized appliances; switches are common devices with security features.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "Which is NOT a common network device with configurable protection?",
options: ["Endpoint", "Router", "Switch", "Server", "Hub"],
answer: 0,
explain: "Switches, routers, servers, and load balancers are the listed common devices.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How do browser, agent, centralized proxy, and cloud web-filtering locations compare?",
options: ["Proxies cannot filter", "Cloud ignores remote users", "Browser extensions are easy but lightweight and unfit for enterprise, agents live on endpoints, centralized proxies funnel requests through forward or web-only appliances, and cloud services cover off-premises remote users", "Browser add-ons suit enterprises best", "Endpoints never host agents"],
answer: 2,
explain: "Placement trades ease against robustness and reach.",
tags: ["infra", "web-filtering"]
},
{
type: "mcq",
q: "Which is NOT a web-filtering scan type to document?",
options: ["Cloud scanning", "Agent-based scanning", "Browser scanning", "Centralized proxy scanning", "Decentralized proxy scanning"],
answer: 4,
explain: "Browser, agent-based, centralized proxy, and cloud are the four documented methods.",
tags: ["infra", "web-filtering"]
},
{
type: "mcq",
q: "How do content categorization, URL scanning, and reputation scores build block rules?",
options: ["Block rules never use scores", "Over 1,000 categories such as Education and Adult gate whole classes, vendor or in-house URL databases led by free Google Safe Browsing block known bad pages, and web reputation scores weigh traffic, age, history, reputation, files, malice ties, popularity, owner, and lists", "One category exists", "Safe Browsing charges fees", "Reputation ignores history"],
answer: 1,
explain: "Class, known-bad, and trust-score signals combine into blocks.",
tags: ["infra", "web-filtering"]
},
{
type: "mcq",
q: "Which is NOT used to create a web-filtering block rule?",
options: ["URL scanning", "Content categorization", "Safe Browsing lookups", "DNS polling", "Reputation score"],
answer: 3,
explain: "Categories, URL databases, and reputation scores build rules; DNS polling is not a method.",
tags: ["infra", "web-filtering"]
},
{
type: "mcq",
q: "How does DNS filtering differ from web filtering?",
options: ["It blocks whole domains with one resolver refusal instead of per-page rules, so example.com with phishing, virus, and Trojan pages falls at once when the resolver will not resolve it", "It filters per page only", "Resolvers always resolve", "Domains cannot be blocked", "It needs three rules per domain"],
answer: 0,
explain: "Domain-level refusal beats page-by-page blocking for sprawling malicious hosts.",
tags: ["infra", "dns-filtering"]
},
{
type: "mcq",
q: "How does file integrity monitoring work and what limits it?",
options: ["Additions always alert", "Noise never occurs", "Baselines anchor files so monitors report what changed, when, how, who, and how to restore unauthorized edits, aiding PCI DSS log-change rules where additions pass silently, but frequent benign changes create noisy low-insight alerts", "It prevents all changes", "Baselines never exist"],
answer: 2,
explain: "Change forensics plus compliance value tempered by volume without context.",
tags: ["infra", "fim"]
},
{
type: "mcq",
q: "Which is NOT software-based infrastructure protection?",
options: ["DNS filtering", "Web filtering", "FIM", "XDR", "RDR"],
answer: 4,
explain: "DNS and web filtering, FIM, and XDR are the software protections; RDR is not one.",
tags: ["infra", "software"]
},
{
type: "mcq",
q: "What advantage does XDR hold over EDR?",
options: ["XDR watches a single endpoint only", "XDR collects and correlates data across various network appliances", "XDR is faster than EDR", "XDR agents are much smaller", "XDR needs no user input"],
answer: 1,
explain: "Multi-source correlation across appliances, servers, email, clouds, and endpoints beats endpoint-only aggregation with fewer false positives on advanced threats.",
tags: ["infra", "xdr"]
},
{
type: "mcq",
q: "Three claims are made: web filtering spans four scan locations; DNS filtering blocks whole domains; EDR outperforms XDR. Which claim is wrong?",
options: ["The DNS claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The EDR claim is wrong, because XDR extends EDR across appliances, servers, email, clouds, and endpoints", "The web-filtering claim is wrong"],
answer: 3,
explain: "Four scan sites and domain-level blocks hold; robustness order reverses.",
tags: ["infra", "xdr"]
},
{
type: "mcq",
q: "Why is secure design proactive while appliances and software stay reactive?",
options: ["Design builds zoned foundations with access levels before attacks, while devices only block isolated attempts after they arrive", "Design reacts faster", "Appliances prevent all design flaws", "Software needs no design", "Zones weaken security"],
answer: 0,
explain: "Foundation-first zoning outranks attempt-by-attempt blocking.",
tags: ["infra", "design"]
},
{
type: "mcq",
q: "How do physical and logical segmentation differ?",
options: ["Logical needs new cables", "Gateways never control traffic", "Physical breaks networks into gateway-controlled subnets fixed in topology and easy to administer, while logical builds virtual or addressed subnets without rewiring, gaining flexibility with automated provisioning", "Both require rewiring", "Physical is more flexible"],
answer: 2,
explain: "Fixed-appliance versus virtual-address subnetting trades simplicity for agility.",
tags: ["infra", "design"]
},
{
type: "mcq",
q: "How do VLANs group scattered users and handle cross-switch traffic?",
options: ["VLANs need physical moves", "Tags never exist", "Gateways are bypassed", "Traffic always increases", "Accounting members on different workgroup switches join one logical broadcast group that cuts traffic and confines sensitive flows, with same-switch delivery direct and cross-switch tagging via proprietary or IEEE 802.1Q fields forcing inter-VLAN gateway inspection past firewalls and IDS"],
answer: 4,
explain: "Logical grouping plus tagged routing keeps inspection in the path.",
tags: ["infra", "design"]
},
{
type: "mcq",
q: "How does screened-subnet DMZ design remove single points of failure?",
options: ["Two firewalls weaken defense", "One three-interface firewall joining Internet, DMZ, and LAN concentrates risk, while external plus internal firewalls force two breaches before the LAN with web and email served from the middle; consumer single-device DMZ settings that forward all ports are not true DMZs", "One firewall is safest", "DMZs hold vault data", "Consumer DMZ equals enterprise DMZ"],
answer: 1,
explain: "Dual-firewall separation trades one box for breach-depth.",
tags: ["infra", "dmz"]
},
{
type: "mcq",
q: "Which DMZ statement is NOT true?",
options: ["It typically holds email or web servers", "It adds security depth", "It separates public servers from the LAN", "It contains servers used only by trusted internal users", "It can use one or two firewalls"],
answer: 3,
explain: "DMZs expose selected services to untrusted outsiders while shielding the LAN.",
tags: ["infra", "dmz"]
},
{
type: "mcq",
q: "How does a jump server plus a secure admin workstation protect DMZ administration?",
options: ["A minimally configured physical or virtual server with only essential protocols and ports bridges two zones under tight restriction, hardened by updates, program limits, MFA logins, blocked outbound paths, and user ACLs, with admins reaching it from a dedicated workstation instead of infected daily computers", "Admins connect directly from any computer", "Jump servers run all services", "Outbound access stays wide open", "MFA is forbidden"],
answer: 0,
explain: "Minimal restricted bridging plus clean admin origins contains management paths.",
tags: ["infra", "dmz"]
},
{
type: "mcq",
q: "How do intranet, extranet, and guest networks differ as security zones?",
options: ["Extranets exclude partners", "Intranets face the Internet", "Intranets stay private to approved internal users against external attackers, extranets extend to authorized customers, vendors, and partners more safely than public sites, and guest networks give open web access without touching the secure network", "All three are fully public", "Guests join the secure LAN"],
answer: 2,
explain: "Closed, partner-extended, and open zones tier access risk.",
tags: ["infra", "dmz"]
},
{
type: "mcq",
q: "What is zero trust and what false assumption does it kill?",
options: ["Trust everyone inside", "Perimeters guarantee safety", "Verification is unnecessary", "Trust is always earned", "A strategy eliminating implicit trust because insiders may already be compromised and lateral movement is free; it verifies every request with the motto Never trust, always verify instead of trying to make systems trusted"],
answer: 4,
explain: "Assume-breach plus always-verify replaces inside-equals-safe thinking.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "Which statement about zero trust is NOT true?",
options: ["It verifies every access request", "Zero trust is designed to make a system trusted", "It assumes networks are already infiltrated", "Its motto is Never trust, always verify", "Implicit trust is a vulnerability"],
answer: 1,
explain: "Zero trust eliminates trust through verification; trusted-system building is the opposite claim.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "What does a zero-trust architecture minimize and through what precision?",
options: ["Availability is sacrificed", "Policies stay coarse", "Assets face more threats", "Threat scope against assets shrinks through precise granular policy-driven access control focused on authentication and authorization while preserving availability", "It maximizes implicit trust"],
answer: 3,
explain: "Granular auth decisions cut reachable attack surface.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "Who are subjects and systems, and which zones do they cross?",
options: ["Users and devices request resources from an untrusted zone while assets wait in a secured zone that needs approval", "Everyone starts trusted", "Resources need no approval", "Zones do not exist", "Devices cannot request"],
answer: 0,
explain: "Untrusted requesters versus approval-gated resources frames every decision.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "What feeds adaptive identity and how do PDP, PEP, and planes execute?",
options: ["Planes never separate", "Automation is banned", "Role, location, requested resources, and baseline-deviating behavior beyond passwords feed identity; the policy engine inside the decision point feeds the enforcement point via automated templates, with the control plane carrying communication and the data plane carrying approved resources", "Passwords alone decide everything", "PEP feeds the PDP"],
answer: 2,
explain: "Rich identity plus engine-decides, point-enforces with split planes runs zero trust.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "Three claims are made: separation can be physical or logical; VLANs group scattered users across switches; the PEP feeds the PDP. Which claim is wrong?",
options: ["The separation claim is wrong", "The VLAN claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The PEP claim is wrong, because the policy engine in the PDP feeds the PEP that decides access"],
answer: 4,
explain: "Segmentation options and VLAN grouping hold; decision input flows engine-to-enforcer.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "Does zero trust distinguish inside from outside requests, and what US goal applied?",
options: ["Controls apply externally only", "No difference exists between internal and external requests since every network is untrusted and controls deploy accordingly; a 2022 executive order set agency zero-trust goals for fiscal 2024", "Inside requests skip verification", "Perimeters decide trust", "No government goals exist"],
answer: 1,
explain: "Uniform distrust plus federal deadlines drives deployment.",
tags: ["infra", "zero-trust"]
},
{
type: "mcq",
q: "What does remote access require beyond a transport?",
options: ["Random protocols always", "All ports stay closed", "Dial-up never existed", "A secure connection with protocol selection for the best networking protocol and port selection opening the right device ports, evolving from dial-up modems to direct Internet links", "No security choices"],
answer: 3,
explain: "Transport plus tuned protocol and port choices enables safe remote reach.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "What does a VPN encrypt and which three deployment types exist?",
options: ["All data between remote endpoint and network as if private, via user-to-LAN remote access, multi-site site-to-site, and always-on persistent links", "Only documents and files", "No encryption at all", "Only passwords", "Only one type exists"],
answer: 0,
explain: "Full-stream protection across user, site, and persistent models defines VPNs.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "How do software and hardware VPNs differ in placement?",
options: ["Performance never differs", "Placement never matters", "Software VPNs favor mobile flexibility in traffic handling while hardware VPNs secure site-to-site links with better performance, security, and flexibility", "Hardware suits phones best", "Software never flexes"],
answer: 2,
explain: "Mobile software agility versus appliance site-link strength splits roles.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "An organizer must preserve VPN bandwidth. Which tunnel fits, and how do tunnels differ?",
options: ["Full tunnel saves bandwidth", "Split routes everything", "Concentrators never load", "Direct traffic is always safer", "Split tunnel routing only selected traffic securely while the rest goes direct, saving bandwidth and concentrator load, versus full tunnel sending everything to the concentrator"],
answer: 4,
explain: "Selective protection economizes capacity while full coverage maximizes it.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "Which VPN statement is NOT true?",
options: ["Split tunnels route only some traffic", "A full tunnel routes only some traffic over the secure VPN", "It encrypts all endpoint-to-network data", "Remote access VPNs link users to LANs", "Many protocols are available"],
answer: 1,
explain: "Full tunnels carry all traffic; partial routing defines split tunnels.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "Which VPN protocols suit which needs, and what limits L2TP?",
options: ["TLS beats SSL always", "Clientless needs installs", "Only one protocol exists", "IPsec with stronger SSL or weaker TLS secures traffic, L2TP alone offers no encryption or protection so it pairs with IPsec, HTML5 gives clientless endpoint access with no installs, plus OpenVPN, SoftEther, WireGuard, SSTP, and IKEv2/IPsec options", "L2TP encrypts fully alone"],
answer: 3,
explain: "Encryption-capable versus bare-tunnel versus install-free choices match use cases.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "How have protesters used VPNs under state Internet controls?",
options: ["Masking IP addresses against monitoring and location tracking amid blocked app stores, throttled mobile zones, and criminalization threats including execution calls for VPN sellers", "VPNs reveal locations", "States never restrict Internet", "Protesters avoid VPNs", "App stores stay open"],
answer: 0,
explain: "Address masking counters blackouts and surveillance pressure.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "How does NAC gate devices like a doctor waiting room gates patients?",
options: ["Quarantine never exists", "Remediation is impossible", "It checks endpoint state before connection, denying, restricting, or quarantining deficient devices for remediation before normal access so sick machines cannot infect the network", "All devices connect freely", "No checks ever run"],
answer: 2,
explain: "Pre-entry triage plus cure-then-admit protects the healthy population.",
tags: ["infra", "nac"]
},
{
type: "mcq",
q: "How does NAC cover devices the organization does not own?",
options: ["Guests are always blocked", "Contractors bypass checks", "Visitors join freely", "Posture never matters", "Customer, visitor, and contractor systems gain access without compromising security through posture-checked onboarding"],
answer: 4,
explain: "Outside endpoints earn scoped entry on verified health.",
tags: ["infra", "nac"]
},
{
type: "mcq",
q: "How do permanent, dissolvable, and agentless NAC checks compare?",
options: ["Extra software is always required", "Permanent agents persist until uninstalled, dissolvable agents vanish after reporting, and Active Directory-embedded agentless NAC scans domain joiners at login with no extra software", "Agents never report", "Dissolvable agents persist forever", "AD cannot scan"],
answer: 1,
explain: "Persist, evaporate, or borrow-the-directory covers collection styles.",
tags: ["infra", "nac"]
},
{
type: "mcq",
q: "What is the five-step NAC approval loop?",
options: ["Quarantine grants full access", "Servers never verify", "HRA ignores policy", "Client self-checks with a System Health Agent, sends a Statement of Health to the Health Registration Authority that consults antivirus and patch servers, earns a Health Certificate when approved for server presentation and normal access, or diverts to quarantine for fixes", "Certificates precede checks"],
answer: 3,
explain: "Assess, attest, authorize, present, or remediate closes the health loop.",
tags: ["infra", "nac"]
},
{
type: "mcq",
q: "Which attack techniques double as NAC redirection tools?",
options: ["ARP poisoning and DNS poisoning steer infected endpoints off production onto quarantine, the same tricks threat actors use offensively", "Redirection never uses poisoning", "Attackers never touch NAC", "Quarantine needs no steering", "Only firewalls redirect"],
answer: 0,
explain: "Defensive quarantine borrows offensive misdirection mechanics.",
tags: ["infra", "nac"]
},
{
type: "mcq",
q: "Three claims are made: VPNs encrypt only files; L2TP pairs with IPsec; NAC pre-checks endpoints. Which claim is wrong?",
options: ["All three claims are wrong", "None of the claims is wrong", "The VPN claim is wrong, because VPNs encrypt all endpoint-to-network data, not selected documents", "The L2TP claim is wrong", "The NAC claim is wrong"],
answer: 2,
explain: "Full-stream encryption plus bare-tunnel pairing and pre-access checks all hold.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "What did FBI ransomware reporting show for 2022?",
options: ["Losses soared with no refusals", "Refusals ended ransomware", "All attacks are reported", "Tactics stayed gentle", "Reported losses fell about 15 million dollars as more victims refused ransoms, yet refusal-driven aggression and hostile tactics rose instead of attacks fading, with underreporting obscuring true counts"],
answer: 4,
explain: "Defiance cut payouts but intensified extortion cruelty.",
tags: ["infra", "ransomware"]
},
{
type: "mcq",
q: "How did attackers escalate the Lehigh Valley Health Network refusal?",
options: ["Helping restore systems free", "Threatening world-media publicity and full-power release, then publishing three graphic cancer-patient photos and seven personal documents after ransom refusal on a radiation-oncology photo system", "Quietly deleting the data", "Apologizing and leaving", "Reducing the demand to zero"],
answer: 1,
explain: "Intimate-image publication weaponized shame after defiance.",
tags: ["infra", "ransomware"]
},
{
type: "mcq",
q: "How did the Minneapolis Public Schools extortion unfold?",
options: ["No deadline extensions were sold", "Leaks never happened", "Old records stayed safe", "Exfiltrating and encrypting staff, student, and parent data back to 1995 from 36,000-plus enrollees, demanding 1 million dollars for deletion or 50,000 per deadline day, then leaking assault-allegation notes with student names and a 50-minute data-review video after refusal", "Attackers targeted no children"],
answer: 3,
explain: "Kidnapper-style itemized cruelty pressured a school district.",
tags: ["infra", "ransomware"]
},
{
type: "mcq",
q: "Why do air gaps alone fail against ransomware?",
options: ["Physical separation still falls to parking-lot USB plants, pre-penetrated libraries including antivirus supply chains, and bribed insiders, while remote and hybrid work plus unclear data boundaries make separation impractical", "Air gaps stop every vector", "USB drops never work", "Supply chains are immune", "Insiders always refuse bribes"],
answer: 0,
explain: "Social, supply, insider, and workflow gaps surround the physical moat.",
tags: ["infra", "ransomware"]
},
{
type: "mcq",
q: "What does GlassWire show as a firewall plus SIEM product?",
options: ["Usage is hidden", "Alerts never appear", "Scrolling events plus Apps, Traffic by type, Firewall pass-through, Usage of apps, hosts, and traffic, and Alerts for review after installing the setup executable", "No event data", "Firewall rules only"],
answer: 2,
explain: "App, traffic, firewall, usage, and alert panes visualize endpoint security.",
tags: ["infra", "tools"]
},
{
type: "mcq",
q: "Why is application-centric host firewalling safer than open ports?",
options: ["Open ports beat app rules", "Ports never close", "Self-authorization never happens", "Lists stay short", "Windows Defender opens a path per specific application only while it runs and then closes it, unlike permanently exposed ports, though installed apps may silently self-authorize and surprise reviewers"],
answer: 4,
explain: "Just-in-time app openings shrink exposure despite stealthy self-grants.",
tags: ["infra", "tools"]
},
{
type: "mcq",
q: "Which Windows Firewall profiles cover domain, home, and public Wi-Fi?",
options: ["No prompts ever appear", "Domain for Windows domains, Private for work or home nets, and Public for hotspots, with multiple profiles active as a laptop roams and first-connect prompts choosing public or private", "One profile fits all", "Public means trusted", "Profiles never overlap"],
answer: 1,
explain: "Location-aware profiles follow the machine across networks.",
tags: ["infra", "tools"]
},
{
type: "mcq",
q: "What rule did the Defender port project actually build despite its open-port title?",
options: ["A rule opening everything", "No addresses were scoped", "UDP was selected", "An outbound custom rule blocking TCP local port 80 for 192.168.0.0 through 192.168.0.255, so title and Block action mismatch and settings need verification", "An inbound allow for all ports"],
answer: 3,
explain: "Verify-before-trust applies to lab instructions as well as traffic.",
tags: ["infra", "tools"]
},
{
type: "mcq",
q: "What do ProtonVPN Quick Connect, Kill Switch, and profiles do?",
options: ["Quick Connect routes through a Proton server to mask data, Kill Switch drops traffic if the tunnel falls, and Fastest or Random profiles with custom auto-profiles pick servers across three free countries", "VPNs expose data", "Kill Switch connects attackers", "Profiles never exist", "Free tiers cover all countries"],
answer: 0,
explain: "One-tap routing plus fail-closed switching and server profiles simplify privacy.",
tags: ["infra", "tools"]
},
{
type: "mcq",
q: "How does NAT gateway aliasing protect cloud services?",
options: ["Return traffic is dropped", "Masking never helps", "It swaps private sender IPs for alias public IPs on exit and reverses the mapping on return, masking internal addresses while translating for public use", "It publishes private IPs", "Mappings are never kept"],
answer: 2,
explain: "Substitute-and-remember translation hides topology at the border.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "How does a policy statement become rules in the management-traffic example?",
options: ["Policies never translate", "Ports stay unspecified", "Subnets are ignored", "Statements self-enforce", "Allowing management from trusted nets translates into 192.2.0.0/24 to TCP 22 plus 192.2.100.0/24 to TCP 3389"],
answer: 4,
explain: "Generic intent compiles into concrete address-port rules.",
tags: ["infra", "firewalls"]
},
{
type: "mcq",
q: "Which deception maxim is quoted, and from whom?",
options: ["No quote is given", "Never attempt by force what can be won by deception, from Niccolo Machiavelli, the Italian Renaissance diplomat called the father of modern political science", "Attack loudly always, from Machiavelli", "Deception never works, from Plato", "Force beats trickery, from Caesar"],
answer: 1,
explain: "Classic statecraft frames network misdirection doctrine.",
tags: ["infra", "deception"]
},
{
type: "mcq",
q: "How does EDR differ from single-endpoint monitoring?",
options: ["No central database exists", "Spread is invisible", "Responses stay local", "It aggregates multi-computer endpoint events into a central database for enterprise-wide scope, revealing spread and higher-level response needs beyond one machine", "It watches one endpoint only"],
answer: 3,
explain: "Cross-endpoint aggregation lifts visibility from host to enterprise.",
tags: ["infra", "xdr"]
},
{
type: "mcq",
q: "How do VLAN tagging and server separation aid inspection?",
options: ["Proprietary or vendor-neutral IEEE 802.1Q tags mark cross-switch VLAN packets, and servers in separate VLANs must cross the default gateway for inter-VLAN routing where firewalls and IDS inspect", "Tags never exist", "Servers bypass gateways", "Inspection is impossible", "Proprietary standards are banned"],
answer: 0,
explain: "Tagged separation forces server-to-server flows through checkpoints.",
tags: ["infra", "design"]
},
{
type: "mcq",
q: "How do host and network IDS differ in vantage?",
options: ["NIDS ignores firewalls", "Central analysis never happens", "Host systems watch one endpoint like software agents while network sensors on firewalls and routers gather moving traffic for central analysis", "Both watch identical scopes", "Hosts see network-wide traffic"],
answer: 2,
explain: "Endpoint depth versus wire breadth splits detection placement.",
tags: ["infra", "ids-ips"]
},
{
type: "multi",
q: "Which mitigation principles are listed? (Select all that apply.)",
options: ["Segmentation into monitored subnets", "Isolation of attack surfaces", "Least privilege for work needs", "Unlimited access for everyone", "Gap analysis against recommended controls"],
answer: [0, 1, 2, 4],
explain: "Compare, divide, isolate, and minimize are listed; open access contradicts them.",
tags: ["infra", "principles"]
},
{
type: "multi",
q: "Which firewall rule parameters are listed? (Select all that apply.)",
options: ["Favorite color", "Source and destination addresses", "Source and destination ports", "Protocol such as TCP or ICMP", "Direction and priority"],
answer: [1, 2, 3, 4],
explain: "Addresses, ports, protocols, direction, and priority gate packets.",
tags: ["infra", "firewalls"]
},
{
type: "multi",
q: "Which UTM functions are listed? (Select all that apply.)",
options: ["Encryption and web filtering", "Coffee brewing", "Screen cleaning", "Packet filtering with intrusion protection", "Antispam, antiphishing, and antispyware"],
answer: [0, 3, 4],
explain: "Filtering, triple-anti malware, encryption, and web controls bundle the UTM.",
tags: ["infra", "firewalls"]
},
{
type: "multi",
q: "Which web reputation score factors are listed? (Select all that apply.)",
options: ["URL category, age, and history", "Domain reputation and owner", "Presence of downloads or code", "Block or allow list status", "Keyboard brand"],
answer: [0, 1, 2, 3],
explain: "Category, history, reputation, payloads, and list status shape the score.",
tags: ["infra", "web-filtering"]
},
{
type: "multi",
q: "Which jump-server hardening steps are listed? (Select all that apply.)",
options: ["Restrict outbound and specific users via ACLs", "Install every available service", "Update all software regularly", "Limit runnable programs", "Require MFA logins"],
answer: [0, 2, 3, 4],
explain: "Patch, minimize, authenticate, and confine harden the bridge host.",
tags: ["infra", "dmz"]
},
{
type: "tf",
q: "A hub forwards each received frame only to its destination port.",
answer: false,
explain: "Hubs repeat to every port; selective forwarding is a switch behavior.",
tags: ["infra", "devices"]
},
{
type: "tf",
q: "A policy-based firewall accepts more generic statements than a rule-based firewall.",
answer: true,
explain: "Generic policies translate into specific rules for flexibility.",
tags: ["infra", "firewalls"]
},
{
type: "tf",
q: "An IPS is a passive device that only alarms without blocking.",
answer: false,
explain: "IPS is active and blocks; passivity describes IDS alarming.",
tags: ["infra", "ids-ips"]
},
{
type: "tf",
q: "DNS filtering blocks entire domains while web filtering can block single pages.",
answer: true,
explain: "Resolver refusal covers the domain; page rules target URLs.",
tags: ["infra", "dns-filtering"]
},
{
type: "tf",
q: "XDR narrows EDR by watching fewer sources.",
answer: false,
explain: "XDR widens EDR across appliances, servers, email, clouds, and endpoints.",
tags: ["infra", "xdr"]
},
{
type: "tf",
q: "A screened subnet needs two separate firewalls.",
answer: true,
explain: "External plus internal firewalls force two breaches before the LAN.",
tags: ["infra", "dmz"]
},
{
type: "fill",
q: "How many nanoseconds of delay does a switch add per frame, versus 100 to 350 for a hub?",
answer: "10000",
accepts: ["10,000", "10000 ns"],
explain: "Unhurried buffering costs switches about 10,000 ns against hub immediacy.",
tags: ["infra", "devices"]
},
{
type: "fill",
q: "Which firewall action silently drops matching packets with no return message?",
answer: "Deny",
explain: "Deny blocks explicitly while Allow covers the permitted remainder.",
tags: ["infra", "firewalls"]
},
{
type: "fill",
q: "Which proxy type accepts external requests and routes them to internal servers?",
answer: "reverse",
accepts: ["reverse proxy"],
explain: "Reverse proxies front internal farms behind one visible address.",
tags: ["infra", "proxies"]
},
{
type: "fill",
q: "Which VLAN tagging standard is vendor-neutral?",
answer: "802.1Q",
accepts: ["IEEE 802.1Q"],
explain: "IEEE 802.1Q tags cross-switch VLAN packets openly.",
tags: ["infra", "design"]
},
{
type: "fill",
q: "Which NAC server enforces policy and issues Health Certificates?",
answer: "HRA",
accepts: ["Health Registration Authority"],
explain: "The Health Registration Authority approves clients or quarantines them.",
tags: ["infra", "nac"]
},
{
type: "match",
q: "Match each common device to its layer and role.",
pairs: [
{ item: "Hub", match: "Layer 1 repeater to all ports" },
{ item: "Switch", match: "Layer 2 MAC learning forwarder" },
{ item: "Router", match: "Layer 3 cross-network forwarder" },
{ item: "Load balancer", match: "Work distributor across servers" }
],
explain: "Physical repeat, link learn, network route, and distribute cover the set.",
tags: ["infra", "devices"]
},
{
type: "match",
q: "Match each firewall type to its trait.",
pairs: [
{ item: "Stateless", match: "Rules only at Layer 3" },
{ item: "Stateful", match: "Rules plus state at Layer 4" },
{ item: "Layer 7", match: "Content inspection for malware" },
{ item: "WAF", match: "HTTP app attacks like XSS" },
{ item: "NGFW", match: "Apps plus DPI plus IPS" }
],
explain: "Rule scope, state, content, app, and unified depth order the types.",
tags: ["infra", "firewalls"]
},
{
type: "match",
q: "Match each deception lure to its placement.",
pairs: [
{ item: "Low-interaction honeypot", match: "Bare login prompt decoy" },
{ item: "High-interaction honeypot", match: "Honeyfiles with fake telemetry" },
{ item: "Honeynet", match: "Vulnerable decoy network" },
{ item: "Honeytoken", match: "Fake record in live production" }
],
explain: "Prompt, files, network, and live-record depth separate the lures.",
tags: ["infra", "deception"]
},
{
type: "match",
q: "Match each IDS/IPS placement to its behavior.",
pairs: [
{ item: "Inline IPS", match: "Carries traffic and blocks" },
{ item: "Passive IDS", match: "Copies traffic and alarms" },
{ item: "NIDS", match: "Sensors report centrally" },
{ item: "NIPS", match: "Sits inline on the firewall" }
],
explain: "Carry, copy, centralize, and embed define the deployments.",
tags: ["infra", "ids-ips"]
},
{
type: "match",
q: "Match each web protection to its scope.",
pairs: [
{ item: "Browser scanning", match: "Lightweight extensions" },
{ item: "Agent-based", match: "Endpoint-resident software" },
{ item: "Centralized proxy", match: "Funnel through an appliance" },
{ item: "Cloud scanning", match: "Cover remote users" },
{ item: "DNS filtering", match: "Block whole domains" }
],
explain: "Extension, endpoint, funnel, cloud, and domain refusal span the methods.",
tags: ["infra", "web-filtering"]
},
{
type: "match",
q: "Match each DMZ element to its role.",
pairs: [
{ item: "Screened subnet", match: "Two firewalls around the DMZ" },
{ item: "Jump server", match: "Restricted admin bridge" },
{ item: "SAW", match: "Dedicated clean admin origin" },
{ item: "Guest network", match: "Open web without secure LAN" }
],
explain: "Double walls, minimal bridge, clean origin, and open zone layer access.",
tags: ["infra", "dmz"]
},
{
type: "match",
q: "Match each zero-trust element to its job.",
pairs: [
{ item: "Adaptive identity", match: "Verifies beyond passwords" },
{ item: "Policy engine", match: "Feeds the enforcement point" },
{ item: "Control plane", match: "Carries communication" },
{ item: "Data plane", match: "Transfers approved resources" }
],
explain: "Verify, decide, communicate, and deliver stage the access flow.",
tags: ["infra", "zero-trust"]
},
{
type: "match",
q: "Match each VPN or NAC element to its meaning.",
pairs: [
{ item: "Full tunnel", match: "All traffic via VPN" },
{ item: "Split tunnel", match: "Selected traffic via VPN" },
{ item: "L2TP", match: "Bare tunnel paired with IPsec" },
{ item: "Health Certificate", match: "NAC approval credential" },
{ item: "Quarantine network", match: "Remediation holding area" }
],
explain: "All, some, bare-plus-paired, approved, and held cover access control.",
tags: ["infra", "vpn"]
},
{
type: "mcq",
q: "What does PCI DSS Requirement 10.5.5 demand of file integrity monitors?",
options: ["Alerts on every new entry", "No monitoring of logs", "Only manual log reviews", "Log-monitoring software that alerts on changes to existing log data while staying silent on newly added data, one of at least four FIM-related requirements", "Deletion of all logs"],
answer: 4,
explain: "Change detection guards log history without flagging normal growth.",
tags: ["infra", "fim"]
},
{
type: "mcq",
q: "What speed advantage do router ACLs hold over separate security devices?",
options: ["Separate devices never slow traffic", "Speed never matters", "ACLs cannot filter", "Filtering at the router's own higher speed with no extra-device delay, unlike deeper but slower dedicated inspection that routes traffic aside", "Router ACLs always inspect deeper"],
answer: 1,
explain: "Line-rate permit-or-deny trades depth for pace.",
tags: ["infra", "devices"]
},
{
type: "mcq",
q: "How do external antispoofing ACLs handle untrusted ranges?",
options: ["Ranges never change", "Monitoring is unnecessary", "Internal ACLs do the blocking", "They designate restricted IP ranges covering known unused and untrusted addresses for blocking, with frequent monitoring because denied ranges change often", "They allow all spoofed sources"],
answer: 3,
explain: "Deny-by-range with upkeep counters source forgery at the edge.",
tags: ["infra", "devices"]
}
]
});
