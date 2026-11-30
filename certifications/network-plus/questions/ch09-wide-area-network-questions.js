window.ReviewApp.content.register({
type: "questions",
cert: "network-plus",
chapter: "Chapter 9: Wide Area Network",
items: [
{
type: "mcq",
q: "Which description matches a WAN?",
options: ["A network with no routers or modems", "A network using only Bluetooth between peripherals", "A network joining devices on a single desk", "A network limited to one room of connected PCs", "A network spanning a significant distance with very high throughput"],
answer: 4,
explain: "WANs cross significant distances (offices, cities, regions) and usually carry very high throughput between dispersed sites.",
tags: ["wan"]
},
{
type: "mcq",
q: "What is the difference between a WAN site and a WAN link?",
options: ["A site is public and a link is private", "A site is a cable and a link is a protocol", "A site is a router and a link is a switch", "A site is a location and a link is the connection between sites", "A site is wireless and a link is wired"],
answer: 3,
explain: "Endpoints (geographic locations) are sites; each connection joining one site to another is a link.",
tags: ["wan-site", "wan-link"]
},
{
type: "mcq",
q: "A headquarters connects to two branch offices over one shared connection. What link type is this?",
options: ["Point-to-point", "Multipoint", "Loopback", "Trunk", "Crossover"],
answer: 1,
explain: "One site reaching two or more other sites over shared connectivity is multipoint; one-to-one is point-to-point.",
tags: ["wan-link"]
},
{
type: "mcq",
q: "At which OSI layers do LANs and WANs most likely differ?",
options: ["Layer 3 only", "Layer 4 only", "Layer 7 only", "Layers 1 and 2", "Layers 5 and 6 only"],
answer: 3,
explain: "Both share most Layer 3 and above protocols, but access methods, topologies, and media differ — DSL transmits bits differently than Ethernet.",
tags: ["wan", "osi"]
},
{
type: "mcq",
q: "Who usually owns and operates WAN infrastructure?",
options: ["Telcos or NSPs such as ATandT, Verizon, Spectrum, and Comcast", "Printer manufacturers", "DNS root operators", "Homeowners collectively", "The customer company exclusively"],
answer: 0,
explain: "Unlike LANs, WANs are usually carrier-owned; companies lease capacity, often paying by bandwidth used or reserved.",
tags: ["wan", "nsp"]
},
{
type: "mcq",
q: "Why would a company connect directly to an IX or IXP?",
options: ["To avoid using any routers", "To eliminate IP addresses", "To disable all firewalls", "To get free telephone service", "To cut out middleman transit expenses"],
answer: 4,
explain: "An Internet Exchange (point) allows direct traffic exchange instead of paying transit through intermediaries.",
tags: ["ix", "ixp"]
},
{
type: "mcq",
q: "Which statement describes broadband service?",
options: ["It never uses fiber of any kind", "Cables and bandwidth are shared between multiple customers", "Uptime is guaranteed by an SLA", "Upload and download speeds are always equal", "Bandwidth is reserved for one customer by contract"],
answer: 1,
explain: "Broadband is shared infrastructure with best-effort delivery; reservation, guarantees, and symmetry describe DIA.",
tags: ["broadband"]
},
{
type: "mcq",
q: "Which statement describes DIA service?",
options: ["Dedicated capacity for one customer with an SLA guarantee", "Free service for residential users", "No static IP addresses under any plan", "Shared cables with best-effort delivery", "Faster downloads but much slower uploads always"],
answer: 0,
explain: "Dedicated Internet Access reserves capacity for a single customer and backs uptime and recovery times with a service-level agreement.",
tags: ["dia", "sla"]
},
{
type: "mcq",
q: "A business backs up large datasets online nightly. Which service property matters most?",
options: ["Dynamic-only addressing", "No SLA so costs stay low", "Asymmetrical speeds with fast downloads only", "Symmetrical speeds so uploads match downloads", "Shared bandwidth with neighbors"],
answer: 3,
explain: "DIA symmetry keeps uploads as fast as downloads, which bulk online backup depends on.",
tags: ["dia"]
},
{
type: "mcq",
q: "Which company needs DIA rather than residential broadband?",
options: ["A phone booth with no computers", "A household streaming video occasionally", "A student browsing the web", "A firm hosting public-facing servers needing guaranteed uptime and static IPs", "A cabin with no power"],
answer: 3,
explain: "Public servers and uptime guarantees (SLA plus static IPs) are the DIA use case; casual use fits broadband.",
tags: ["dia"]
},
{
type: "mcq",
q: "DSL operates over which network?",
options: ["Coaxial TV wiring", "Satellite downlinks", "Infrared links", "The PSTN (POTS) landline telephone network", "Bluetooth piconets"],
answer: 3,
explain: "DSL rides the public switched telephone network — landline lines and carrier equipment carrying voice, video, or data.",
tags: ["dsl", "pstn"]
},
{
type: "mcq",
q: "At which OSI layers does a DSL modem operate?",
options: ["Layers 1 and 2", "Layer 7 only", "Layer 5 only", "Layers 3 and 4", "Layers 2 and 7"],
answer: 0,
explain: "Like cable modems, DSL modems modulate/demodulate at Layers 1-2 and do not manipulate higher-layer protocols like IP.",
tags: ["dsl", "modem"]
},
{
type: "mcq",
q: "Which body standardizes cable broadband, and under what suite?",
options: ["IEEE, with 802.11", "IETF, with MPLS", "FCC, with BGP", "ISO, with IS-IS", "CableLabs, with DOCSIS"],
answer: 4,
explain: "CableLabs produces DOCSIS (Data Over Cable Service Interface Specifications) for cable Internet.",
tags: ["docsis"]
},
{
type: "mcq",
q: "What speeds does DOCSIS 4.0 theoretically support?",
options: ["Up to 10 Gbps down and 6 Gbps up, symmetric multi-gigabit", "Up to 56 Kbps dial-up", "Up to 70 Mbps down and 7 Mbps up only", "No defined speeds at all", "Up to 1 Mbps both ways"],
answer: 0,
explain: "DOCSIS 4.0 reaches theoretical symmetric multi-gigabit rates rivaling fiber, far above legacy ~70/7 asymmetry.",
tags: ["docsis"]
},
{
type: "mcq",
q: "What is the last mile?",
options: ["A marathon cable race", "The first router on the Internet backbone", "The final stretch of cabling to the premises that limits speed", "The longest transoceanic fiber", "A satellite orbit slot"],
answer: 2,
explain: "Most backbone distance already runs on fiber; the slow segment is the last stretch into the building.",
tags: ["last-mile"]
},
{
type: "mcq",
q: "What do FTTC and FTTH offer where available?",
options: ["Symmetric speeds often reaching 1-2 Gbps, unaffected by ISP distance", "Wireless-only connectivity", "Speeds that fall with distance from the ISP", "Dial-up speeds over new wiring", "Asymmetric 70/7 speeds only"],
answer: 0,
explain: "Fiber to the curb/home delivers symmetric gigabit-class speeds, and fiber reach removes the distance penalty.",
tags: ["ftth", "fiber"]
},
{
type: "mcq",
q: "Which is true of a leased line?",
options: ["Bandwidth is shared with neighbors on best effort", "Speeds are always asymmetric by design", "Bandwidth is pooled exclusively for one customer with symmetrical speeds and an SLA", "Each region shares a single line", "No performance guarantee is possible"],
answer: 0,
explain: "Leased lines dedicate fiber capacity to one customer — symmetric and SLA-backed — with each location needing its own line.",
tags: ["leased-line"]
},
{
type: "mcq",
q: "MPLS was introduced by whom and when?",
options: ["ISO in 1988", "Bell Labs in 1995", "IETF in 1999", "IEEE in 2016", "CableLabs in 2008"],
answer: 2,
explain: "The IETF introduced Multiprotocol Label Switching in 1999 for carrying Layer 3 protocols over connection-oriented Layer 2.",
tags: ["mpls"]
},
{
type: "mcq",
q: "A retailer runs DSL at its warehouse, fiber broadband at storefronts, and a leased line at HQ under one managed WAN. Which technology enables this mix?",
options: ["NFC", "MPLS", "DOCSIS", "Bluetooth", "POTS"],
answer: 1,
explain: "MPLS centrally manages mixed access types per site across the ISP domain.",
tags: ["mpls"]
},
{
type: "mcq",
q: "Why does MPLS lower per-packet latency?",
options: ["Packets skip all routers entirely", "Routers forward on Layer 2 headers instead of re-examining Layer 3 routing", "Encryption is removed from every packet", "Bandwidth becomes infinite", "Protocols stop converging"],
answer: 1,
explain: "Forwarding by Layer 2 header information lets ISP routers act more like switches with less processing per packet.",
tags: ["mpls"]
},
{
type: "match",
q: "Match each cloud connectivity option to its profile.",
pairs: [
{ item: "Internet", match: "Cheapest, public, unpredictable latency, HTTPS-level security" },
{ item: "Direct connection", match: "Leased line to a PoP, predictable and low-latency, high price" },
{ item: "VPN", match: "Encrypted tunnel, always-on site-to-site or temporary client-to-cloud" },
],
explain: "Internet is cheap and public, direct links buy predictability, and VPNs add encryption over either underlay.",
tags: ["cloud-connectivity"]
},
{
type: "mcq",
q: "Which are examples of direct cloud connections?",
options: ["VRRP and HSRP", "RIP and RIPv2", "DOCSIS and POTS", "Amazon Direct Connect and Microsoft Azure ExpressRoute", "LTE and LTE-A"],
answer: 3,
explain: "Direct Connect and ExpressRoute are dedicated private paths from customer premises to provider PoPs.",
tags: ["direct-connect", "expressroute"]
},
{
type: "mcq",
q: "What is a PoP in cloud connectivity?",
options: ["A routing loop timer", "A subnet mask value", "A provider point of presence reached by leased line, often via a shared colocation", "A firewall rule number", "A DNS record type"],
answer: 2,
explain: "Providers keep PoPs worldwide and rent colocation space, so one customer line can reach multiple clouds.",
tags: ["pop", "colocation"]
},
{
type: "mcq",
q: "During migration a team tunnels each office to the cloud over existing Internet links, then later leases a private line to a PoP. What sequence is this?",
options: ["VPN first, then direct connection", "Direct connection first, then VPN", "Leased line first, then dial-up", "MPLS first, then infrared", "Satellite first, then Bluetooth"],
answer: 0,
explain: "The chapter example starts with per-site VPNs over existing Internet, then graduates to a private direct connection near completion.",
tags: ["cloud-connectivity", "vpn"]
},
{
type: "mcq",
q: "What does transport agnostic mean for SD-WAN?",
options: ["The controller manages any mix of broadband, leased line, MPLS, and cellular links", "Only MPLS links are supported", "Only wireless links are supported", "Each site needs identical hardware", "No controller is used"],
answer: 0,
explain: "Transport independence lets one SD-WAN controller manage heterogeneous underlays at every site.",
tags: ["sd-wan"]
},
{
type: "mcq",
q: "Voice traffic is routed around a degraded but working path while bulk traffic stays. Which SD-WAN feature is this?",
options: ["Application-aware routing (AAR)", "Intent-based management", "Wildcard masking", "Split horizon", "Zero-touch provisioning"],
answer: 0,
explain: "AAR steers by upper-layer header needs, protecting latency/jitter-sensitive flows from degradation, not just outages.",
tags: ["aar", "sd-wan"]
},
{
type: "mcq",
q: "An SD-WAN branch has MPLS, broadband, and 5G links all carrying traffic when MPLS drops and flows shift. What is this?",
options: ["Active-passive backup with manual switchover", "Single-homed best effort", "Active-active load balancing with automatic failover", "Static route pinning", "Dial-on-demand routing"],
answer: 2,
explain: "All connections stay active sharing load by priority, and survivors absorb failed paths automatically.",
tags: ["sd-wan", "failover"]
},
{
type: "mcq",
q: "An admin types limit this app to 5 Mbps in the controller GUI and every device reconfigures. What is this?",
options: ["Intent-based management", "Implicit deny", "Route poisoning", "Split horizon", "Zero-touch provisioning"],
answer: 0,
explain: "Declaring the desired effect and letting the controller implement it everywhere is intent-based management.",
tags: ["sd-wan"]
},
{
type: "mcq",
q: "A branch employee plugs in an SD-WAN edge box with no config and home-office techs finish deployment remotely. What is this?",
options: ["TFTP ROM replacement", "Dial-up bootstrapping", "Zero-touch provisioning", "Manual per-device CLI staging", "On-site controller installation"],
answer: 2,
explain: "The device checks in with the remote controller on power-up so experts complete deployment centrally.",
tags: ["sd-wan", "zero-touch"]
},
{
type: "mcq",
q: "How does SD-WAN most often affect leased-line and MPLS spending?",
options: ["Doubles it for redundancy", "Eliminates all WAN costs", "Reduces it by managing cheaper links well, though rarely replacing all of it", "Bans broadband entirely", "Requires identical MPLS everywhere"],
answer: 2,
explain: "Cheaper underlays become viable under SD-WAN management, trimming but seldom fully removing premium services.",
tags: ["sd-wan"]
},
{
type: "mcq",
q: "Which example needs a wireless WAN rather than a WLAN?",
options: ["Desktops in one classroom", "Printers in a single suite", "Laptops sharing files in one office", "Phones on one floor of a building", "Rural patient monitors relaying vitals hundreds of miles to doctors"],
answer: 4,
explain: "Long-distance, high-throughput telemetry beyond 802.11 range (about a quarter mile) is the wireless-WAN case.",
tags: ["wireless-wan"]
},
{
type: "mcq",
q: "What are cells and cell sites?",
options: ["SIM cards and phone cases", "DNS zones and records", "Coverage areas each served by an antenna array plus base station", "Fiber strands and connectors", "Satellite orbits and dishes"],
answer: 2,
explain: "Each cell (about 1,000 feet to 12 miles across) is served by its antenna array and base station, together a cell site.",
tags: ["cellular"]
},
{
type: "mcq",
q: "What is a cellular handoff?",
options: ["Ending a phone call", "Turning off data roaming", "Installing a new tower", "Moving a client between cells, possibly changing frequency or carrier", "Paying a roaming bill"],
answer: 3,
explain: "Crossing coverage borders re-associates the device to a new antenna, normally without user awareness.",
tags: ["cellular", "handoff"]
},
{
type: "mcq",
q: "In cellular architecture, what connects base stations toward the central office?",
options: ["A Bluetooth piconet", "A USB hub", "An MSC (mobile switching center) reached over backhaul links", "A satellite transponder", "A DSL modem bank"],
answer: 2,
explain: "Base stations feed the MSC, which links by backhaul to the central office.",
tags: ["msc", "backhaul"]
},
{
type: "mcq",
q: "Which statement about LTE is correct?",
options: ["LTE forbids data traffic", "LTE uses only satellite links", "LTE operates at 20-100 GHz only", "LTE is true 5G service", "LTE means faster than 3G but not really 4G, around 100 down and 75 up"],
answer: 4,
explain: "LTE is a marketing term for pre-4G speeds; LTE-A more nearly meets true 4G.",
tags: ["lte"]
},
{
type: "mcq",
q: "What are the 5G theoretical speed targets?",
options: ["100 Kbps both ways", "56 Kbps down only", "1 Mbps symmetric exactly", "1 Gbps minimum, up to 20 Gbps down and 10 Gbps up", "10 Mbps with no minimum"],
answer: 3,
explain: "5G targets a 1 Gbps floor with very high ceilings, though real speeds vary greatly.",
tags: ["5g"]
},
{
type: "match",
q: "Match each 5G band to its character.",
pairs: [
{ item: "Low band", match: "Under 2 GHz, same as 4G with moderately improved speeds" },
{ item: "Mid band", match: "2-10 GHz with wide channels plus stacked low-band channels" },
{ item: "High band (mmWave)", match: "20-100 GHz, very fast but short-range with poor obstacle penetration" },
],
explain: "Low reuses 4G spectrum, mid adds wide channels, and mmWave trades range for extreme speed.",
tags: ["5g", "mmwave"]
},
{
type: "mcq",
q: "Why must carriers install many small 5G antennas close together?",
options: ["Antennas need shade from the sun", "Regulations ban large towers everywhere", "High-band signals are short-range so dense cells keep coverage strong", "Phones cannot use low bands", "Backhaul is wireless-only"],
answer: 2,
explain: "mmWave range and penetration limits demand dense small cells for reliable coverage.",
tags: ["5g"]
},
{
type: "mcq",
q: "Which 5G fact is a common exam trap?",
options: ["5G replaced all fiber in 2019", "5G only works indoors", "5G is unrelated to the 5-GHz Wi-Fi band", "5G has no speed minimum", "5G uses one channel worldwide"],
answer: 2,
explain: "The generation number and the Wi-Fi band number are unrelated coincidences.",
tags: ["5g"]
},
{
type: "mcq",
q: "In satellite communication, what does the transponder do?",
options: ["Powers the ground station", "Assigns IP addresses to dishes", "Digs the uplink cable trench", "Encrypts DNS queries only", "Receives the uplink and retransmits it as a downlink"],
answer: 4,
explain: "Earth transmits up, the satellite transponder retransmits, and receivers pick up the downlink.",
tags: ["satellite", "transponder"]
},
{
type: "mcq",
q: "Who assigns satellite frequencies and orbit slots?",
options: ["CableLabs", "The MSC", "The IETF", "Carrier pigeons", "The FCC"],
answer: 4,
explain: "Each satellite's downlink frequencies and orbit location are FCC-assigned and regulated.",
tags: ["satellite", "fcc"]
},
{
type: "mcq",
q: "What must each satellite Internet subscriber have?",
options: ["Only a smartphone with Wi-Fi", "A dial-up modem", "A fixed dish with an unobstructed sky view plus a satellite modem", "A leased fiber line", "A Bluetooth headset"],
answer: 2,
explain: "Line-of-sight from about a 2-by-3-foot dish plus a modem with an Ethernet handoff to the router or PC.",
tags: ["satellite"]
},
{
type: "mcq",
q: "Why is satellite usually the last-resort WAN?",
options: ["It needs no equipment", "Shared asymmetrical bandwidth with higher latency and jitter", "It is always the fastest option", "It has zero latency", "It works without line of sight"],
answer: 1,
explain: "Downlinks near 100 Mbps with much slower uplinks, shared capacity, and latency/jitter relegate it to few-alternative sites.",
tags: ["satellite"]
},
{
type: "mcq",
q: "How does Starlink counter classic satellite limits?",
options: ["Banning all dishes", "Thousands of low interlinked satellites, repositionable for surge demand", "Copper uplink cables to space", "One giant geostationary satellite", "Lower frequencies than AM radio"],
answer: 1,
explain: "Proximity shortens paths, interlinks extend reach, and repositioning covers emergencies like wildfires or Ukraine.",
tags: ["starlink", "satellite"]
},
{
type: "multi",
q: "Which capabilities do ALL routers share?",
options: [
"Determine the best path for data",
"Interpret Layer 3 and often Layer 4 header information",
"Terminate all fiber connections on Earth",
"Connect dissimilar networks such as LAN and WAN",
"Reroute around down or congested paths",
],
answer: [0, 1, 3, 4],
explain: "Connect, interpret, best-path, and reroute are universal; the last option is not a router function.",
tags: ["router"]
},
{
type: "mcq",
q: "An engineer places a router between two private LANs inside one company domain. What type is it?",
options: ["Satellite modem", "Edge router", "Proxy server", "Core (interior) router", "Exterior router"],
answer: 3,
explain: "Inside one autonomous system talking only to same-AS routers is the core/interior role.",
tags: ["router"]
},
{
type: "mcq",
q: "A router joins a business LAN to its ISP. What type is it, and what trust boundary does it cross?",
options: ["Exterior router with no role", "Core router staying trusted", "Edge router crossing trusted to untrusted", "Switch with no routing", "Hub with no intelligence"],
answer: 2,
explain: "The business-to-ISP box is an edge (border) router leaving the trusted AS for an untrusted outside network.",
tags: ["router", "autonomous-system"]
},
{
type: "mcq",
q: "What is an autonomous system (AS)?",
options: ["A satellite constellation", "A single computer with two NICs", "A firewall rule list", "A DNS zone file", "Networks under one organization, often one domain, operating as a trusted unit"],
answer: 4,
explain: "An AS groups same-organization networks; core routers communicate only within it.",
tags: ["autonomous-system"]
},
{
type: "mcq",
q: "What is a routing table?",
options: ["A database of host locations and the most efficient next hops per interface", "A firewall exception form", "A satellite channel guide", "A DNS cache only", "A list of employee phone numbers"],
answer: 0,
explain: "Each router interface points at networks, and the table picks the interface toward the best next hop.",
tags: ["routing-table"]
},
{
type: "mcq",
q: "A router learns two paths to one destination, one via OSPF and one via RIP. Which factor decides first?",
options: ["Administrative distance, with the lower value winning", "Highest overhead wins", "Random selection", "Alphabetical protocol name", "Slowest convergence wins"],
answer: 0,
explain: "AD rates protocol reliability; OSPF 110 beats RIP 120 before metrics are even compared.",
tags: ["administrative-distance"]
},
{
type: "mcq",
q: "What does convergence time measure?",
options: ["How long cables take to install", "How long DHCP leases last", "How fast printers warm up", "How fast users type passwords", "How fast routers agree on a new best path after a change or outage"],
answer: 4,
explain: "Efficient protocols propagate topology changes quickly; distance-vector protocols converge slowly.",
tags: ["convergence"]
},
{
type: "mcq",
q: "What is routing-protocol overhead?",
options: ["The number of users online", "The height of cell towers", "The weight of fiber cables", "The price of the router hardware", "The CPU and update-traffic burden a protocol places on the network"],
answer: 4,
explain: "Processing power per router plus how much and how often routers exchange information.",
tags: ["routing-protocol"]
},
{
type: "mcq",
q: "A packet arrives and the router picks among already-learned routes to forward it. Which interaction is this?",
options: ["Modulating a DSL signal", "Building the routing table via a protocol", "Assigning an IP by DHCP", "Converging the physical topology", "Choosing from the routing table to forward a message"],
answer: 4,
explain: "Protocols build the table; forwarding chooses from it per packet — the exam tests both directions.",
tags: ["routing-table"]
},
{
type: "mcq",
q: "Which routing protocol is identified by a 15-hop limit?",
options: ["EIGRP", "IS-IS", "RIP and RIPv2", "OSPF", "BGP"],
answer: 2,
explain: "The 15-hop cap (16 means unreachable) is the RIP-family signature that keeps loops from running forever.",
tags: ["rip"]
},
{
type: "mcq",
q: "How often does RIPv1 broadcast its routing table?",
options: ["Only when asked by DNS", "Only once at boot", "Every 30 days", "Every 30 seconds whether or not anything changed", "Never, it uses multicast always"],
answer: 3,
explain: "Periodic full-table broadcasts create excessive overhead and slow convergence.",
tags: ["rip"]
},
{
type: "mcq",
q: "Which RIPv2 improvements over RIPv1 matter for modern networks?",
options: ["TCP-based sessions", "Policy routing by AS path", "A 100-hop limit", "Subnet masks (CIDR), authentication, and multicast updates", "Optical-only transport"],
answer: 3,
explain: "RIPv2 supports classless addressing and security with less broadcast chatter, but keeps the 15-hop cap.",
tags: ["ripv2"]
},
{
type: "mcq",
q: "Which protocol should connect IPv6 networks in a RIP-style design?",
options: ["RIPng", "RIPv1", "APIPA", "POTS", "DOCSIS"],
answer: 0,
explain: "RIP next generation extends RIP support to IPv6.",
tags: ["ripv2"]
},
{
type: "mcq",
q: "OSPF uses which algorithm and which data?",
options: ["Hop count only", "Signal strength only", "AS-path policies only", "Dijkstra shortest-path on a full database of router links", "Random next-hop choice"],
answer: 3,
explain: "Link-state OSPF maps the whole network and computes efficient paths, recalculating fast on link failure.",
tags: ["ospf"]
},
{
type: "mcq",
q: "A multi-vendor enterprise needs a scalable IGP with no hop limit that coexists with RIP. Which fits?",
options: ["RIPv1", "POTS", "DOCSIS", "OSPF", "MPLS alone"],
answer: 3,
explain: "OSPF is open-standard, multi-vendor, limit-free, and can run alongside RIP during migration.",
tags: ["ospf"]
},
{
type: "mcq",
q: "An ISP backbone needs a very scalable link-state protocol for core routers that adapts easily to IPv6. Which fits?",
options: ["RIPv2", "IS-IS", "HSRP", "DOCSIS", "POTS"],
answer: 1,
explain: "IS-IS runs on core routers, scales beyond OSPF in provider networks, and was never tied to IPv4.",
tags: ["is-is"]
},
{
type: "mcq",
q: "A Cisco-only LAN wants fast convergence with low CPU and a composite metric of bandwidth, delay, load, and reliability. Which fits?",
options: ["BGP", "EIGRP", "RIPv1", "DOCSIS", "POTS"],
answer: 1,
explain: "EIGRP blends distance-vector with link-state traits, is lighter than OSPF, and prefers Cisco environments.",
tags: ["eigrp"]
},
{
type: "mcq",
q: "When was EIGRP partly opened, and what is its status?",
options: ["Merged into DOCSIS 4.0", "Replaced by RIP in 1999", "Parts released in 2013, still Cisco-optimized with few other vendors adopting", "Proprietary forever with no docs", "Fully open since 1988 with universal support"],
answer: 2,
explain: "The 2013 partial release allowed other vendors in, but EIGRP remains Cisco-tuned.",
tags: ["eigrp"]
},
{
type: "mcq",
q: "Which protocol runs between your edge router and your ISP edge router across the Internet?",
options: ["OSPF", "IS-IS", "EIGRP", "BGP", "RIPv2"],
answer: 3,
explain: "Only BGP (the EGP) exchanges routes between autonomous systems; the rest are interior.",
tags: ["bgp"]
},
{
type: "mcq",
q: "BGP makes decisions based on what?",
options: ["Path attributes, policies, and AS-path", "Cable lengths", "Signal bars on phones", "Hop count only, max 15", "Printer queue depth"],
answer: 0,
explain: "Path-vector BGP rides TCP sessions and applies policy (for example, avoiding a router or preferring a route).",
tags: ["bgp"]
},
{
type: "mcq",
q: "A route learned from eBGP (AD 20) and one from EIGRP (AD 90) cover the same destination. Which wins?",
options: ["The eBGP route, because 20 is lower than 90", "The RIP route as tiebreak", "Neither; the packet is dropped", "The EIGRP route, because interior beats exterior", "Both are used simultaneously always"],
answer: 0,
explain: "Lower AD always wins: connected 0, static 1, eBGP 20, EIGRP 90, OSPF 110, IS-IS 115, RIP 120, iBGP 200.",
tags: ["administrative-distance", "bgp"]
},
{
type: "mcq",
q: "Why is iBGP (AD 200) the least preferred of all listed protocols?",
options: ["It is the fastest protocol", "It replaces static routes", "It has no configuration", "It only runs on switches", "Its high distance keeps interior routers from preferring redistributed exterior routes"],
answer: 4,
explain: "The 200 value makes internally-heard BGP the last choice behind every IGP and eBGP.",
tags: ["bgp", "administrative-distance"]
},
{
type: "mcq",
q: "The AD values in the chapter table (EIGRP 90, OSPF 110) apply to which vendors?",
options: ["Only satellites", "All vendors identically forever", "Only home routers", "Cisco specifically; others use similar concepts with possibly different defaults", "No vendors at all"],
answer: 3,
explain: "AD numbers are Cisco-specific; Juniper, Huawei, and others follow the same idea with their own values.",
tags: ["administrative-distance"]
},
{
type: "match",
q: "Match each algorithm family to its behavior.",
pairs: [
{ item: "Distance-vector", match: "Whole tables to neighbors, routing by rumor, slow convergence (RIP)" },
{ item: "Link-state", match: "Link updates on change, independent maps, fast convergence (OSPF, IS-IS)" },
{ item: "Hybrid", match: "Distance-vector base with link-state traits, moderate complexity (EIGRP)" },
],
explain: "Exchange scope and visibility decide convergence speed, complexity, and scalability.",
tags: ["distance-vector", "link-state"]
},
{
type: "mcq",
q: "Routers cannot independently assess conditions more than two hops away. What is this called?",
options: ["Channel bonding", "Routing by rumor", "Split horizon", "Implicit deny", "Zero-touch provisioning"],
answer: 1,
explain: "Distance-vector routers trust neighbor reports blind, the rumor problem that link-state mapping avoids.",
tags: ["distance-vector"]
},
{
type: "mcq",
q: "What does split horizon prevent?",
options: ["A router re-advertising a learned route back to the neighbor it learned it from", "DNS from resolving names", "Switches from flooding broadcasts", "Firewalls from blocking ports", "Packets exceeding 15 hops"],
answer: 0,
explain: "Blocking reflected advertisements stops old information looping back during convergence.",
tags: ["split-horizon"]
},
{
type: "mcq",
q: "No route matches a packet and no gateway of last resort exists. What happens?",
options: ["It becomes a static route", "It loops forever by design", "It is sent to the DNS server", "The message is dropped with no error feedback", "It is broadcast to all hosts"],
answer: 3,
explain: "Unmatched traffic without a default path is silently discarded.",
tags: ["routing-table"]
},
{
type: "mcq",
q: "A Cisco router has no routing configured. Which command sets its gateway of last resort?",
options: ["copy run start", "ip default-network", "router rip", "show ip route", "ip default-gateway"],
answer: 4,
explain: "ip default-gateway applies when routing is off; the other default-route commands need routing on.",
tags: ["gateway-of-last-resort"]
},
{
type: "mcq",
q: "Which command installs a default route when routing IS configured?",
options: ["ip route 0.0.0.0 0.0.0.0", "no shutdown", "ip default-gateway", "hostname", "show arp"],
answer: 0,
explain: "The quad-zero static route catches everything unmatched; default-network picks a classful default instead.",
tags: ["gateway-of-last-resort"]
},
{
type: "mcq",
q: "Server replies take a different path than client requests and a stateful firewall drops the replies. What is this?",
options: ["A DHCP starvation", "A routing loop", "Asymmetrical routing breaking a device that must see both directions", "A DNS cache hit", "A split horizon"],
answer: 2,
explain: "Common and usually harmless with BGP, asymmetry hurts NAT and stateful filters needing bidirectional visibility.",
tags: ["asymmetrical-routing"]
},
{
type: "multi",
q: "Which statements about redundancy techniques are true?",
options: [
"Redundancy needs only one ISP and one path",
"Active-passive balances traffic across every link at once",
"Active-passive keeps backups on standby until the active fails",
"Active-active shares load across all resources so survivors absorb failures",
"Active-active requires all resources to stay idle always",
],
answer: [2, 3],
explain: "Active-active uses everything and gains performance; active-passive idles backups. Single paths and idle-everything contradict both designs.",
tags: ["redundancy"]
},
{
type: "mcq",
q: "Two ISP lines enter opposite sides of a campus over separate media. What principle is this?",
options: ["Implicit deny", "Diverse paths for fault tolerance", "Channel bonding", "Zero-touch provisioning", "Split horizon"],
answer: 1,
explain: "Geographically separate entries survive backhoe cuts, floods, fire, or localized power loss.",
tags: ["redundancy"]
},
{
type: "mcq",
q: "What does the FHRP virtual IP (VIP) give hosts?",
options: ["A satellite uplink", "One gateway address potentially backed by multiple routers", "A public IP per host", "A free VPN tunnel", "A DNS name per router"],
answer: 1,
explain: "The VIP floats across redundant routers or Layer 3 switches with automatic failover.",
tags: ["fhrp", "vip"]
},
{
type: "match",
q: "Match each FHRP to its profile.",
pairs: [
{ item: "VRRP", match: "Open standard, VIP on primary with backups standing by, no load balancing" },
{ item: "HSRP", match: "Cisco standby command, active plus standby with listeners" },
{ item: "GLBP", match: "Cisco glbp command, weighted load balancing across gateways" },
],
explain: "VRRP and HSRP fail over without sharing load; only GLBP distributes traffic.",
tags: ["vrrp", "hsrp", "glbp"]
},
{
type: "mcq",
q: "An ACL packet matches no statement. What happens?",
options: ["It is sent to the proxy", "It is cached for later", "It is dropped by the implicit deny rule", "It is fragmented and retried", "It is permitted automatically"],
answer: 2,
explain: "First match wins, and total miss means deny: traffic not explicitly permitted is denied.",
tags: ["acl", "implicit-deny"]
},
{
type: "mcq",
q: "Ping works to a host but Telnet and traceroute fail. What should you suspect first?",
options: ["An expired DHCP lease", "A dead power grid", "A missing satellite", "A misconfigured ACL blocking those services or ports", "A cut fiber backbone"],
answer: 3,
explain: "Selective application failure with basic IP working is the classic ACL symptom; check statement order and criteria.",
tags: ["acl", "troubleshooting"]
},
{
type: "mcq",
q: "What does this command do: access-list 101 permit icmp any any?",
options: ["Permits only HTTP traffic", "Allows ping and traceroute from any source to any destination", "Opens port 443 only", "Denies every IP packet", "Blocks all ICMP everywhere"],
answer: 1,
explain: "ICMP plus any-any permits echo and traceroute network-wide.",
tags: ["access-list"]
},
{
type: "mcq",
q: "What does eq www pin in access-list 101 permit tcp host 2.2.2.2 host 3.3.3.3 eq www?",
options: ["All ports above 1023", "Destination port 80 (HTTP)", "UDP port 53", "Source port 80", "ICMP type 8"],
answer: 1,
explain: "Trailing eq constrains the destination port; www is the keyword for port 80, equivalent to eq 80.",
tags: ["access-list"]
},
{
type: "mcq",
q: "In a wildcard mask, what do 0 and 1 bits mean?",
options: ["0 is inbound, 1 is outbound", "0 means even, 1 means odd", "0 is TCP, 1 is UDP", "0 blocks traffic, 1 permits it", "0 must match the address bit, 1 is do not care"],
answer: 4,
explain: "Wildcards invert subnet masks, so 0.0.0.255 fixes three octets and frees the last one.",
tags: ["wildcard-mask"]
},
{
type: "mcq",
q: "An admin writes access-list 101 deny ip host 192.168.1.50 any with nothing after it. What breaks?",
options: ["The router reboots", "Only port 80 is blocked", "Nothing; the host is blocked and the rest flows", "All other traffic is also blocked by the implicit deny", "DNS stops globally but IP works"],
answer: 3,
explain: "Without a closing permit ip any any, the implicit deny discards everything past the deny line.",
tags: ["acl", "implicit-deny"]
},
{
type: "mcq",
q: "Which device hides internal addresses by re-sourcing packets under its own IP at Layer 7?",
options: ["Hub", "Punchdown block", "Cable modem", "Proxy server", "Patch panel"],
answer: 3,
explain: "The proxy mediates sessions and represents the private network to the outside world.",
tags: ["proxy"]
},
{
type: "mcq",
q: "Which device can speed up external web access by caching files?",
options: ["IDS", "Packet-filtering firewall", "Proxy server", "Security group", "Hub"],
answer: 2,
explain: "Proxy caching supplements its low-grade screening security with real performance gains.",
tags: ["proxy"]
},
{
type: "mcq",
q: "Where is a firewall most commonly placed?",
options: ["At the private network edge facing the public Internet", "Inside each wall jack", "On every printer", "Between keyboard and PC", "Inside DNS packets"],
answer: 0,
explain: "Edge placement monitors the private and public boundary, though internal firewalls between private nets also exist.",
tags: ["firewall"]
},
{
type: "mcq",
q: "Which firewall type blocks website categories based on page content for a family network?",
options: ["Packet-filtering firewall", "Repeater", "Stateless firewall", "Application layer firewall", "Hub"],
answer: 3,
explain: "Only payload inspection sees application data; header-only and per-packet-stateless checks cannot judge content.",
tags: ["firewall"]
},
{
type: "mcq",
q: "Firewall rules are checked in priority order and a broad permit sits above a narrow deny. What happens?",
options: ["The broad permit matches first and the deny never triggers", "The firewall reboots", "Rules are ignored entirely", "The deny always wins regardless of order", "Both apply simultaneously"],
answer: 0,
explain: "First match wins, so ordering is the configuration: misordering is the top firewall failure cause.",
tags: ["firewall", "firewall-rules"]
},
{
type: "mcq",
q: "Google firewall rules allow return traffic automatically while AWS NACLs need explicit rules. What differs?",
options: ["Granularity: NACLs ring one vNIC", "Statefulness: Google rules are stateful, NACLs are stateless", "Speed: NACLs use MPLS labels", "Cost: NACLs are free tunnels", "Defaults: both deny everything"],
answer: 1,
explain: "Stateful tools map reply flows to their sessions; stateless NACLs judge every packet alone.",
tags: ["cloud-security", "nacl"]
},
{
type: "tf",
q: "Broadband guarantees uptime, service, and bandwidth while DIA offers only best effort.",
answer: false,
explain: "It is reversed: DIA carries the SLA guarantee and broadband is best effort.",
tags: ["broadband", "dia"]
},
{
type: "tf",
q: "MPLS can manage a WAN mixing DSL, fiber broadband, and leased-line access under central control.",
answer: true,
explain: "Mixed access types per site under one managed domain is the core MPLS value.",
tags: ["mpls"]
},
{
type: "tf",
q: "BGP is the only exterior gateway protocol currently in use.",
answer: true,
explain: "The older EGP protocol is obsolete; BGP alone routes between autonomous systems.",
tags: ["bgp", "egp"]
},
{
type: "tf",
q: "ACLs permit unmatched traffic by default unless a deny is written.",
answer: false,
explain: "The implicit deny drops anything no statement explicitly permits.",
tags: ["acl", "implicit-deny"]
},
{
type: "fill",
q: "What device joins two or more networks and forwards packets along the best path?",
answer: "router",
accepts: ["a router"],
explain: "Routers connect dissimilar networks, interpret headers, pick best paths, and reroute around trouble.",
tags: ["router"]
},
{
type: "fill",
q: "What agreement guarantees DIA uptime percentages and recovery times?",
answer: "SLA",
accepts: ["service-level agreement", "service level agreement"],
explain: "The service-level agreement backs dedicated-access performance; broadband has none.",
tags: ["sla"]
},
{
type: "fill",
q: "Which cable-broadband specification suite comes from CableLabs?",
answer: "DOCSIS",
accepts: ["docsis"],
explain: "Data Over Cable Service Interface Specifications standardize cable Internet.",
tags: ["docsis"]
},
{
type: "fill",
q: "Which single protocol routes between autonomous systems on the Internet?",
answer: "BGP",
accepts: ["Border Gateway Protocol"],
explain: "Border Gateway Protocol is the only EGP in current use.",
tags: ["bgp"]
},
{
type: "match",
q: "Match each show command to what it displays.",
pairs: [
{ item: "show interface", match: "Layer 1-2 state and statistics per interface" },
{ item: "show ip interface brief", match: "Compact list of interfaces, addresses, and states" },
{ item: "show ip route", match: "Routing table with C, S, and protocol codes" },
{ item: "show running-config", match: "Live RAM configuration of the device" },
],
explain: "Interface state, compact IP status, route codes, and live config each have their own command.",
tags: ["cisco-commands", "troubleshooting"]
},
{
type: "multi",
q: "Which are SD-WAN benefits described in the chapter?",
options: [
"Transport agnostic management of mixed underlays",
"Application-aware routing around degradation",
"Active-active load balancing with automatic failover",
"Zero-touch provisioning of branch edge devices",
"A ban on all broadband and wireless links",
],
answer: [0, 1, 2, 3],
explain: "SD-WAN manages any underlay, steers by application needs, load-balances with failover, and provisions remotely; it embraces cheaper links rather than banning them.",
tags: ["sd-wan"]
},
{
type: "tf",
q: "A startup-config persists in NVRAM through a reboot, while a running-config in RAM does not.",
answer: true,
explain: "Copy running-config to startup-config to survive power cycles; unsaved RAM changes are lost.",
tags: ["running-config", "nvram"]
}
]
});
