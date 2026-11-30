window.ReviewApp.content.register({
type: "flashcards",
cert: "network-plus",
chapter: "Chapter 9: Wide Area Network",
items: [
{
front: "What is a WAN?",
back: "A wide area network traverses a significant distance, connects geographically dispersed sites, and usually supports very high data throughput.",
tags: ["network-plus", "wan"]
},
{
front: "What are WAN sites and WAN links?",
back: "WAN sites (endpoints) are the geographic locations a WAN connects; a WAN link is the connection between one site and another.",
tags: ["network-plus", "wan-site", "wan-link"]
},
{
front: "Point-to-point vs multipoint WAN link?",
back: "Point-to-point connects one site to exactly one other site; multipoint connects one site to two or more other sites.",
tags: ["network-plus", "wan-link"]
},
{
front: "How do LANs and WANs differ at the OSI layers?",
back: "They share most Layer 3 and above protocols, but may differ at Layers 1 and 2 — for example, DSL transmits bits differently than Ethernet.",
tags: ["network-plus", "wan", "osi"]
},
{
front: "Who owns and operates WANs, and how do companies pay?",
back: "Telcos (telecommunications carriers) or NSPs (network service providers) own and operate WANs; companies lease connections, often paying by bandwidth used or reserved.",
tags: ["network-plus", "wan", "nsp"]
},
{
front: "What is an IX or IXP and why use one?",
back: "An Internet Exchange (point) lets companies connect directly to exchange traffic, cutting out middleman expenses of leased transit.",
tags: ["network-plus", "ix", "ixp"]
},
{
front: "Broadband vs DIA: shared vs dedicated?",
back: "Broadband shares cables and bandwidth among many customers; DIA (dedicated Internet access) reserves the cable or a capacity slice for a single customer.",
tags: ["network-plus", "broadband", "dia"]
},
{
front: "What performance guarantee separates DIA from broadband?",
back: "DIA carries an SLA (service-level agreement) with minimum uptime percentages and maximum recovery times; broadband is best effort with nothing guaranteed.",
tags: ["network-plus", "dia", "sla"]
},
{
front: "Symmetrical vs asymmetrical WAN service?",
back: "DIA is symmetrical (uploads about equal to downloads, good for online backups); broadband is asymmetrical (downloads faster than uploads).",
tags: ["network-plus", "dia", "broadband"]
},
{
front: "Which service includes static IP addresses for public servers?",
back: "DIA subscriptions typically include static IP addresses; broadband charges a premium for faster speeds and possible static IPs.",
tags: ["network-plus", "dia", "static-ip"]
},
{
front: "What is DSL and what does it run over?",
back: "Digital subscriber line (Bell Labs, mid-1990s) runs over the PSTN, also called POTS — landline telephone lines and carrier equipment carrying voice, video, or data over fiber or twisted-pair copper.",
tags: ["network-plus", "dsl", "pstn"]
},
{
front: "What does a DSL modem connect, and at which OSI layers does it work?",
back: "It joins the incoming telephone line to a computer or network device, operating at OSI Layers 1 and 2 without touching higher-layer protocols like IP.",
tags: ["network-plus", "dsl", "modem"]
},
{
front: "When is DSL the right WAN choice?",
back: "A rural office with telephone service but no cable plant can use DSL with no new wiring to the location.",
tags: ["network-plus", "dsl"]
},
{
front: "What standardizes cable broadband, and what are typical speeds?",
back: "CableLabs DOCSIS (Data Over Cable Service Interface Specifications); typically asymmetric around 70 Mbps down and 7 Mbps up.",
tags: ["network-plus", "docsis", "cable"]
},
{
front: "What does DOCSIS 4.0 promise?",
back: "Theoretically symmetric multi-gigabit speeds — up to 10 Gbps down and 6 Gbps up — rivaling fiber.",
tags: ["network-plus", "docsis"]
},
{
front: "What is the last mile, and what fixes it?",
back: "The final slow stretch of cabling to the premises; FTTC (fiber-to-the-curb) and FTTH (fiber-to-the-home) push fiber closer with symmetric speeds often reaching 1-2 Gbps, unaffected by distance from the ISP.",
tags: ["network-plus", "last-mile", "ftth"]
},
{
front: "What is a leased line?",
back: "Dedicated fiber bandwidth pooled exclusively for one customer — symmetric, SLA-backed, either point-to-point between two locations or a dedicated path to an ISP; each location needs its own line.",
tags: ["network-plus", "leased-line"]
},
{
front: "What is MPLS and when was it introduced?",
back: "Multiprotocol Label Switching (IETF, 1999) carries multiple Layer 3 protocols over connection-oriented Layer 2 protocols, letting each site use whatever access fits (DSL, fiber broadband, leased line) under central management.",
tags: ["network-plus", "mpls"]
},
{
front: "Why is MPLS more efficient per packet?",
back: "ISP routers forward on Layer 2 header information instead of re-examining Layer 3 routing for every packet, acting more like switches with lower latency.",
tags: ["network-plus", "mpls"]
},
{
front: "Compare the three cloud connectivity options.",
back: "Internet is cheapest with high unpredictable latency and HTTPS-only security; direct connection (Direct Connect, ExpressRoute) maximizes predictability and minimizes latency at a high price; VPN adds an encrypted tunnel over the Internet or a direct link.",
tags: ["network-plus", "cloud-connectivity", "vpn"]
},
{
front: "What are PoPs and colocation facilities in cloud connectivity?",
back: "Providers keep points of presence worldwide and rent space at shared colocation facilities, so one customer leased line to the facility can reach multiple clouds for multicloud or hybrid hosting.",
tags: ["network-plus", "pop", "colocation"]
},
{
front: "Site-to-site vs client-to-cloud VPN?",
back: "Site-to-site tunnels stay always on between locations; client-to-cloud tunnels are temporary, from one device into cloud resources.",
tags: ["network-plus", "vpn"]
},
{
front: "What is SD-WAN?",
back: "Software-defined wide area network: abstracted, centralized control of networking devices managing functions across diverse infrastructure from one controller.",
tags: ["network-plus", "sd-wan"]
},
{
front: "What does transport agnostic mean for SD-WAN?",
back: "The controller manages every site regardless of access type — broadband, leased line, MPLS, or cellular — simultaneously.",
tags: ["network-plus", "sd-wan"]
},
{
front: "What is application-aware routing (AAR)?",
back: "SD-WAN steers traffic using upper-OSI-layer header information, routing latency- and jitter-sensitive flows like voice and video around degradation, not just outages.",
tags: ["network-plus", "aar", "sd-wan"]
},
{
front: "What happens in SD-WAN when the MPLS path fails?",
back: "Active-active load balancing keeps all connections working, and automatic failover shifts traffic to surviving paths — for example, voice to broadband and laptop traffic to 5G.",
tags: ["network-plus", "sd-wan", "failover"]
},
{
front: "Intent-based management vs zero-touch provisioning?",
back: "Intent-based: the admin declares the desired effect in the GUI and the controller pushes every device change. Zero-touch: a branch employee plugs in an edge device that checks in remotely for home-office techs to finish configuring.",
tags: ["network-plus", "sd-wan", "zero-touch"]
},
{
front: "How does SD-WAN reduce cost?",
back: "It manages cheaper links (cable, DSL, fiber broadband, 5G) so well that expensive leased lines and MPLS connections can be trimmed, though rarely all replaced.",
tags: ["network-plus", "sd-wan"]
},
{
front: "What are wireless WANs used for?",
back: "Long-distance, high-throughput links beyond 802.11 range: city camera backbones, remote-classroom video, and rural patient monitors alerting distant doctors.",
tags: ["network-plus", "wireless-wan"]
},
{
front: "What are cells, cell sites, and handoffs?",
back: "Cells are coverage areas (about 1,000 feet to 12 miles across) each served by an antenna array plus base station; a handoff moves a client between cells, possibly changing frequency or carrier.",
tags: ["network-plus", "cellular", "handoff"]
},
{
front: "What are the MSC and backhaul in cellular networks?",
back: "Base stations feed a mobile switching center (MSC), which connects over backhaul links to the central office.",
tags: ["network-plus", "msc", "backhaul"]
},
{
front: "4G, LTE, and LTE-A speeds?",
back: "4G targets 100 Mbps minimum toward 1 Gbps; LTE means faster-than-3G-but-not-4G (around 100 down and 75 up); LTE-A nears true 4G and is sometimes misleadingly sold as 5G E.",
tags: ["network-plus", "4g", "lte"]
},
{
front: "5G speed targets and bands?",
back: "Minimum 1 Gbps up to 20 Gbps down and 10 Gbps up; low band (under 2 GHz), mid band (2-10 GHz), and high band or mmWave (20-100 GHz, very fast but short-range with poor obstacle penetration).",
tags: ["network-plus", "5g", "mmwave"]
},
{
front: "Why does 5G need many small antennas?",
back: "High-band coverage is short-range, so dense small cells in close proximity keep service strong and let each site serve more clients such as sensors and IoT devices.",
tags: ["network-plus", "5g"]
},
{
front: "Trace the satellite signal path: uplink, transponder, downlink.",
back: "An Earth station transmits the uplink to the satellite; its transponder retransmits it; Earth receivers pick up the downlink on unique FCC-assigned frequencies and orbit slots.",
tags: ["network-plus", "satellite", "transponder"]
},
{
front: "What equipment does a satellite Internet subscriber need?",
back: "A fixed dish (about 2 feet by 3 feet) with an unobstructed sky view for line-of-sight, plus a satellite modem connecting by Ethernet to the router or computer.",
tags: ["network-plus", "satellite"]
},
{
front: "Why is satellite usually the last-resort WAN?",
back: "Bandwidth is shared and typically asymmetrical (downlinks near 100 Mbps, much slower uplinks) with higher latency and jitter; use it only with few alternatives or existing gear.",
tags: ["network-plus", "satellite"]
},
{
front: "How does Starlink address satellite limits?",
back: "Thousands of low, interlinked satellites shorten paths and extend reach, repositionable for surge demand such as wildfire crews or war-torn Ukraine.",
tags: ["network-plus", "starlink", "satellite"]
},
{
front: "What does a router do?",
back: "Joins two or more networks and forwards packets along the best path — the most efficient route from available information — rerouting around failure or congestion.",
tags: ["network-plus", "router"]
},
{
front: "Name the four core router capabilities.",
back: "Connect dissimilar networks (LAN to WAN), interpret Layer 3 and often Layer 4 headers, determine the best path, and reroute around down or congested paths.",
tags: ["network-plus", "router"]
},
{
front: "Core vs edge vs exterior router?",
back: "Core (interior) routers talk only inside one autonomous system; edge (border) routers join the AS to an outside network; exterior routers sit outside the AS on the backbone.",
tags: ["network-plus", "router", "autonomous-system"]
},
{
front: "What is an autonomous system, trusted vs untrusted?",
back: "A group of networks under one organization on the same domain; inside is the trusted network, everything outside (such as an ISP link) is untrusted.",
tags: ["network-plus", "autonomous-system"]
},
{
front: "What is a routing table?",
back: "A database of host locations and the most efficient ways to reach them, mapping each destination to the router interface pointing at the best next hop.",
tags: ["network-plus", "routing-table"]
},
{
front: "What are AD, convergence time, and overhead?",
back: "Administrative distance rates a protocol's reliability (lower number wins, admin-overridable); convergence time is how fast routers agree on a new best path; overhead is the CPU and update-traffic burden.",
tags: ["network-plus", "administrative-distance", "convergence"]
},
{
front: "Which routes always win regardless of protocol?",
back: "Connected routes (AD 0) first, then static routes (AD 1) — both beat any dynamically learned route.",
tags: ["network-plus", "administrative-distance", "static-route"]
},
{
front: "What identifies RIP, and what are its limits?",
back: "Distance-vector protocol using hop count only with a 15-hop maximum; broadcasts full tables every 30 seconds with slow convergence — for small networks only.",
tags: ["network-plus", "rip"]
},
{
front: "How does RIPv2 improve on RIPv1?",
back: "Adds subnet masks (CIDR), authentication, and multicast updates instead of broadcasts; RIPng extends support to IPv6 — but the 15-hop cap remains.",
tags: ["network-plus", "ripv2"]
},
{
front: "What are OSPF's key traits?",
back: "Open link-state IGP using Dijkstra's algorithm on a full network map: no hop limit, fast convergence, loop prevention, multi-vendor support — at the cost of more memory and CPU.",
tags: ["network-plus", "ospf"]
},
{
front: "How does IS-IS differ from OSPF?",
back: "Also link-state with a similar best-path algorithm, but designed for core routers only, IPv6-friendly, and preferred by large ISPs for superior scalability.",
tags: ["network-plus", "is-is"]
},
{
front: "What is EIGRP?",
back: "Cisco's mid-1980s advanced distance-vector (hybrid) IGP: composite metric of bandwidth, delay, load, and reliability with fast convergence and low overhead; partially opened in 2013 but still Cisco-optimized.",
tags: ["network-plus", "eigrp"]
},
{
front: "What is BGP and why is it special?",
back: "Border Gateway Protocol — the only EGP in use and the protocol of the Internet, exchanging routes between autonomous systems over TCP with policy-driven path-vector decisions; the most complex protocol in the chapter.",
tags: ["network-plus", "bgp"]
},
{
front: "Rank these by AD: EIGRP, OSPF, IS-IS, RIP, eBGP, iBGP.",
back: "eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP/RIPv2 120, iBGP 200 — lower wins, and these values are Cisco-specific.",
tags: ["network-plus", "administrative-distance", "bgp"]
},
{
front: "IGP vs EGP?",
back: "IGPs run inside an autonomous system on core and edge routers (RIP, OSPF, IS-IS, EIGRP); EGPs run between autonomous systems on edge and exterior routers — only BGP today.",
tags: ["network-plus", "igp", "egp"]
},
{
front: "Distance-vector vs link-state vs hybrid?",
back: "Distance-vector swaps whole tables with neighbors (routing by rumor, slow convergence); link-state sends link updates only on change and maps the network independently (fast); hybrid EIGRP blends both.",
tags: ["network-plus", "distance-vector", "link-state"]
},
{
front: "What are routing loops, split horizon, and TTL's role?",
back: "Loops circulate packets forever after rapid topology changes; split horizon stops a router re-advertising a route back to its source, and a conservative TTL drops stray packets after enough hops.",
tags: ["network-plus", "routing-loop", "split-horizon"]
},
{
front: "What is a gateway of last resort and how is it set?",
back: "The path for packets matching no route; set with ip default-gateway (no routing), ip default-network, or ip route 0.0.0.0 0.0.0.0 (with routing).",
tags: ["network-plus", "gateway-of-last-resort"]
},
{
front: "Active-active vs active-passive redundancy?",
back: "Active-active runs all resources sharing load so survivors absorb failures (better performance); active-passive keeps backups on standby until the active resource fails.",
tags: ["network-plus", "redundancy"]
},
{
front: "What problem does an FHRP solve, and what is the VIP?",
back: "Hosts take only one default gateway, so a First Hop Redundancy Protocol on routers or Layer 3 switches offers one virtual IP (VIP) gateway backed by multiple routers with automatic failover.",
tags: ["network-plus", "fhrp", "vip"]
},
{
front: "VRRP vs HSRP vs GLBP?",
back: "VRRP is the open standard (vrrp command); HSRP is Cisco (standby command) with an active plus standby router; GLBP is Cisco (glbp command) with weighted load balancing across gateways — neither VRRP nor HSRP load-balances.",
tags: ["network-plus", "vrrp", "hsrp", "glbp"]
},
{
front: "Which commands show host routing tables on Windows, Linux, and Cisco?",
back: "route print on Windows, route on Linux/UNIX, and show ip route on Cisco devices.",
tags: ["network-plus", "route", "show-ip-route"]
},
{
front: "Decode show ip route codes C, S, R, B, D, O.",
back: "Connected, static, RIP, BGP, EIGRP, OSPF — the letter tells which protocol supplied each route.",
tags: ["network-plus", "show-ip-route"]
},
{
front: "What fields can an ACL filter on?",
back: "Network-layer protocol (IP, ICMP), transport protocol (TCP, UDP), source and destination IP addresses, and TCP/UDP port numbers.",
tags: ["network-plus", "acl"]
},
{
front: "What is the implicit deny?",
back: "Any packet matching no ACL statement is dropped — traffic not explicitly permitted is denied by default, so a deny-host rule needs a closing permit ip any any.",
tags: ["network-plus", "acl", "implicit-deny"]
},
{
front: "How are ACLs attached, and what is the performance cost?",
back: "One ACL per interface with separate inbound and outbound lists; every extra statement costs scan time and slows the router.",
tags: ["network-plus", "acl"]
},
{
front: "Write an access-list permitting HTTP from one host to another.",
back: "access-list 101 permit tcp host 2.2.2.2 host 3.3.3.3 eq www — eq pins the destination port, and www means port 80 (eq 443 would pin HTTPS).",
tags: ["network-plus", "access-list"]
},
{
front: "How do wildcard masks work?",
back: "Inverse of subnet masks: 0 means the bit must match, 1 means don't care — so 10.1.1.0 0.0.0.255 covers 10.1.1.0/24, and any equals 255.255.255.255.",
tags: ["network-plus", "wildcard-mask", "acl"]
},
{
front: "What is a proxy server and at which layer does it work?",
back: "An application-layer (Layer 7) intermediary that repackages flows under its own IP, hiding internal addresses; low-grade security alone, but it also caches sites for performance.",
tags: ["network-plus", "proxy"]
},
{
front: "Trace a workstation request through a proxy.",
back: "Workstation to proxy (login if required), proxy re-sources packets with its own IP, packet filter verifies the source, traffic leaves for the Internet.",
tags: ["network-plus", "proxy"]
},
{
front: "Network-based vs host-based firewall?",
back: "Network-based guards whole networks on dedicated appliances with complex rules; host-based guards only its own machine with precise per-device rules (for example, blocking port 22 the LAN allows).",
tags: ["network-plus", "firewall"]
},
{
front: "Packet-filtering vs stateful vs application-layer firewall?",
back: "Packet-filtering checks headers only; stateful tracks connection state; application-layer (NGFW) inspects payloads and can block content such as adult sites.",
tags: ["network-plus", "firewall", "stateful"]
},
{
front: "How are firewall rules applied, and what causes most firewall failures?",
back: "Top-down with first match winning, so order matters; misconfiguration is the top cause, fixed with exceptions (punching a hole) or redundant firewall pairs.",
tags: ["network-plus", "firewall", "firewall-rules"]
},
{
front: "ACL vs proxy vs firewall across OSI layers?",
back: "ACL filters IP/port/protocol at Layers 3-4 statelessly on router interfaces; proxy handles URLs/content at Layer 7 statefully; firewall spans Layers 3-7 statefully at the perimeter.",
tags: ["network-plus", "acl", "proxy", "firewall"]
},
{
front: "Security group vs NACL in AWS?",
back: "A security group is stateful and rings one EC2 interface like a host firewall; a NACL is stateless and filters a whole subnet like a network firewall.",
tags: ["network-plus", "security-group", "nacl"]
},
{
front: "What defaults do cloud security tools ship with?",
back: "Predictable closed-or-open starts: security groups allow-list (such as SSH/22 on Linux builds), Azure NSGs carry six undeletable rules overridable by priority, and S3 buckets deny Internet access until multiple confirmations open them.",
tags: ["network-plus", "cloud-security", "nsg"]
},
{
front: "Who owns what in the shared responsibility model?",
back: "Customers always own data; providers absorb more up the stack — IaaS leaves OS and up to the customer with physicality to the provider, PaaS splits identity/apps/network, SaaS leaves the customer data (plus shared endpoints/identity).",
tags: ["network-plus", "shared-responsibility"]
},
{
front: "Name five causes of Internet connectivity failure.",
back: "Interference, DNS issues, router misconfiguration, interface errors, and roaming misconfiguration.",
tags: ["network-plus", "troubleshooting"]
},
{
front: "How do you recognize interference, and how do you bypass an interface error?",
back: "Interference shows as intermittent faults across unrelated segments, wired or wireless; bypass a suspect interface by switching to another interface on the same device.",
tags: ["network-plus", "troubleshooting", "interference"]
},
{
front: "What fixes roaming and DNS failures?",
back: "Enable data roaming to join partner carriers (off by default over fees); point at working corporate, ISP, or public resolvers such as Google or Cloudflare DNS.",
tags: ["network-plus", "troubleshooting", "dns", "roaming"]
},
{
front: "Running config vs startup config?",
back: "Running-config lives in RAM and vanishes on reboot (show with show running-config); startup-config persists in NVRAM (copy running-config startup-config, then show startup-config).",
tags: ["network-plus", "running-config", "nvram"]
},
{
front: "How do you page through show command output?",
back: "Enter steps one line, Space steps one page, Tab or the down arrow exits.",
tags: ["network-plus", "show-commands"]
},
{
front: "What does the first line of show interface tell you?",
back: "Physical state then data-link state (FastEthernet0/0 is up, line protocol is up); administratively down means shutdown or lockdown — revive with no shutdown.",
tags: ["network-plus", "show-interface"]
},
{
front: "Runts, giants, and CRC errors?",
back: "Runts are undersized frames under 64 bytes (often collision-caused); giants exceed about 1518 bytes (usually misconfiguration); CRC errors signal in-transit corruption from cable or NIC faults. Ethernet MTU is 1500 bytes.",
tags: ["network-plus", "runts", "crc", "mtu"]
},
{
front: "show interface vs show ip interface vs show ip interface brief?",
back: "show interface reports Layers 1-2 per interface; show ip interface details Layer 3 settings; show ip interface brief lists every interface, address, and state compactly.",
tags: ["network-plus", "show-interface"]
},
{
front: "How do you fix a missing route or a routing loop?",
back: "Add a gateway of last resort (ip default-gateway, ip default-network, or ip route 0.0.0.0 0.0.0.0) and advertise connected networks; loops are contained with TTL caps, split horizon, and synchronized update timers.",
tags: ["network-plus", "troubleshooting", "routing-loop"]
},
{
front: "What is asymmetrical routing and when does it hurt?",
back: "Outbound and return traffic take different paths — normal with BGP, but it breaks NAT and stateful firewalls that must see both directions to approve flows.",
tags: ["network-plus", "asymmetrical-routing"]
},
{
front: "Which Cisco commands does Network+ require you to know?",
back: "show mac address-table, show route, show interface, show config, show arp, show vlan, and show power.",
tags: ["network-plus", "cisco-commands"]
}
]
});
