window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 11: Cloud and Virtualization Security",
items: [
{
front: "NIST definition of cloud computing?",
back: "On-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications, services) rapidly provisioned and released with minimal management or provider interaction; pay-per-use and scalable.",
tags: ["security-plus", "cloud", "concepts"]
},
{
front: "Five cloud characteristics?",
back: "On-demand self-service, universal client support, invisible resource pooling, immediate elasticity, and metered services.",
tags: ["security-plus", "cloud", "characteristics"]
},
{
front: "Four cloud cost-saving factors?",
back: "Elasticity and scalability (holiday spikes), pay-per-use (day of compute), on demand (activate only when needed), resiliency (transparent failure migration).",
tags: ["security-plus", "cloud", "cost-savings"]
},
{
front: "CapEx versus OpEx shift in cloud?",
back: "Cloud moves capital expenditures on owned servers and staff to operating expenditures for used resources, like ride-hailing versus car ownership.",
tags: ["security-plus", "cloud", "capex-opex"]
},
{
front: "Four cloud types?",
back: "Public (open to all via Internet), community (organizations with common concerns, e.g. hospitals/HIPAA), private (own private network, most control, least savings), hybrid (public plus private).",
tags: ["security-plus", "cloud", "types"]
},
{
front: "Five computing locations with examples?",
back: "On-premises (campus desktop/LAN data center), off-premises (third-party remote backup), fog (shop-floor guided vehicles between source and cloud), edge (IoT at the source), cloud (remote AI engine).",
tags: ["security-plus", "cloud", "locations"]
},
{
front: "Thin client?",
back: "A computer running resources stored on a central cloud server instead of a local hard drive; apps, data, and processing stay in the cloud.",
tags: ["security-plus", "cloud", "architecture"]
},
{
front: "Transit gateway?",
back: "An AWS hub-and-spoke technology connecting VPCs, data centers, offices, and gateways into one managed source with control over routing, security, and shared services.",
tags: ["security-plus", "cloud", "architecture"]
},
{
front: "What does serverless really mean?",
back: "Servers still exist; provisioning, deployment, and management disappear from user concern because the provider handles them invisibly.",
tags: ["security-plus", "cloud", "architecture"]
},
{
front: "SaaS in one line?",
back: "Cloud-hosted software reached through a browser with provider-managed licenses, patches, per-user administration, and a fixed bandwidth/storage provision.",
tags: ["security-plus", "cloud", "saas"]
},
{
front: "PaaS in one line, plus its extras and caution?",
back: "A software platform and development framework for building, debugging, and deploying apps with middleware (database/component services) and provider elasticity; traditional apps may not migrate seamlessly, so build new apps for the cloud.",
tags: ["security-plus", "cloud", "paas"]
},
{
front: "IaaS in one line, plus scaling duty?",
back: "Raw computing, storage, and network resources the enterprise arranges into virtual infrastructure with its own OS and apps; the enterprise monitors usage and requests more, since elasticity is not automatic as in PaaS.",
tags: ["security-plus", "cloud", "iaas"]
},
{
front: "IaaS three-tier migration and Layer 2 vs 3 choice?",
back: "Move Tier 1 web and Tier 2 app servers to the cloud while keeping Tier 3 databases local (or move all three); choose Layer 2 MAC/VLAN forwarding (hard to scale, flat) versus Layer 3 routing/subnets (segmentation with performance-complexity trade-off).",
tags: ["security-plus", "cloud", "iaas"]
},
{
front: "XaaS and its four named examples?",
back: "Anything as a Service: any IT function delivered over the Internet; SECaaS (intrusion detection/SIEM), CaaS (Communication), DaaS (Desktop), HaaS (Healthcare), plus TaaS (Transportation/ride-sharing).",
tags: ["security-plus", "cloud", "xaas"]
},
{
front: "Services integration?",
back: "Combined management of SaaS, PaaS, on-premises apps, gateways, utilities, and social media into one boundary-less monitored flow of data and transactions.",
tags: ["security-plus", "cloud", "management"]
},
{
front: "Local cloud resource policies must define what?",
back: "Who is responsible, duties, permitted and prohibited uses, and processes for acquiring cloud resources.",
tags: ["security-plus", "cloud", "management"]
},
{
front: "Shadow IT stats?",
back: "Unauthorized employee cloud setups on personal cards: 93 percent still deal with it, 82 percent had security events, 71 percent saw policy violations.",
tags: ["security-plus", "cloud", "management"]
},
{
front: "MSP vs pure-play MSP vs MSSP?",
back: "MSP delivers ongoing network/app/infrastructure/security management in place of on-premises IT; pure-play focuses on one vendor; MSSP specializes in cybersecurity (antivirus, spam, IDS, firewalls, VPNs, changes).",
tags: ["security-plus", "cloud", "management"]
},
{
front: "Monolithic vs microservices?",
back: "Monolithic: one entity, slow deploys, too big to grasp, edits break unrelated code. Microservices (cloud-native): specialized code elements, each with its own database, logs, and auth via microservices/RESTful APIs; updatable, multi-language, independently scalable.",
tags: ["security-plus", "cloud", "microservices"]
},
{
front: "BBC microservices example?",
back: "The BBC's monolithic on-demand video platform became 30 separate microservices in the cloud.",
tags: ["security-plus", "cloud", "microservices"]
},
{
front: "Cloud firewall?",
back: "Virtual software examining traffic in and out of the cloud (public/next-gen/virtual firewall), quick to scale; watch hourly charges, especially per-segment in micro-segmented networks.",
tags: ["security-plus", "cloud", "firewall"]
},
{
front: "SWG functions and placement?",
back: "Secure web gateway: URL/web-app monitoring, encrypted-traffic analysis, DLP, SIEM alerts; sits on endpoints, at the edge, or in the cloud.",
tags: ["security-plus", "cloud", "swg"]
},
{
front: "CASB?",
back: "Cloud access security broker: gatekeeper software/services between on-premises and cloud infrastructure extending encryption and DLP policies to cloud data; counters assumptions that security is provider-only or automatic out-of-the-box.",
tags: ["security-plus", "cloud", "casb"]
},
{
front: "SASE vs SSE?",
back: "SASE (sassy): cloud-delivered SWG + CASB + ZTA + WAN by identity and real-time context. SSE: SASE security components only, no WAN. About 40 percent of enterprises were estimated to hold explicit SASE strategies in 2024 (from under 1 percent end of 2018).",
tags: ["security-plus", "cloud", "sase"]
},
{
front: "Five cloud security issues?",
back: "Unauthorized data access (misconfiguration exposure), lack of visibility (unverifiable provider controls), insecure APIs (exploited PaaS customization), compliance gaps (unknown location/access/protection), system vulnerabilities (complex multi-platform networks).",
tags: ["security-plus", "cloud", "vulnerabilities"]
},
{
front: "Responsibility matrix groupings?",
back: "User: information/data, devices, accounts/identities. Cloud: physical hosts, physical network, physical datacenter. Varies: identity/directory, applications, network controls, OS. Confusion causes misconfiguration, named by 62 percent as the top cloud risk.",
tags: ["security-plus", "cloud", "responsibility"]
},
{
front: "Why is OSI less useful for cloud?",
back: "The provider owns cabling, power, cooling, disks, redundancy, and capacity; the customer sees abstract virtual code with multi-account, multi-VPC, multi-subnet complexity, so Layer 3/Layer 7 style mapping breaks down.",
tags: ["security-plus", "cloud", "conceptual-model"]
},
{
front: "Proposed 5-layer cloud model with owners?",
back: "L5 Application Experience (customer), L4 Native Service create/store/process (customer), L3 Software-Defined Datacenter (SaaS provider; PaaS/IaaS customer), L2 Virtualization Software (provider), L1 Physical Infrastructure (provider).",
tags: ["security-plus", "cloud", "conceptual-model"]
},
{
front: "OSI layers 1-3 quick map?",
back: "L1 Physical: bits over cables/hubs. L2 Data Link: MAC frames, NIC-switch-NIC. L3 Network: IP routing, subnet control, fragmentation.",
tags: ["security-plus", "cloud", "osi"]
},
{
front: "OSI layers 4-7 quick map?",
back: "L4 Transport: error-free ordered TCP delivery. L5 Session: establishment/maintenance/termination. L6 Presentation: format/encrypt/translate syntax. L7 Application: user window for network services.",
tags: ["security-plus", "cloud", "osi"]
},
{
front: "Cloud security audit?",
back: "Independent examination of cloud controls covering security, privacy, availability, performance, and integration (VPCs, data centers, offices, gateways); verifies standards conformity and surfaces deficiencies.",
tags: ["security-plus", "cloud", "controls"]
},
{
front: "High availability across zones?",
back: "Duplicate processes across geographies for reliability and resiliency; AWS Regions with AZs (redundant power/networking/connectivity, fiber-linked, meaningfully separated within 60 mi/100 km) isolate power, lightning, tornado, and quake failures.",
tags: ["security-plus", "cloud", "availability"]
},
{
front: "Secrets management essentials?",
back: "Never hard-code API keys, passwords, certificates, encryption keys, or tokens; use a central repository with limited automated replication, versioning (e.g. v3.2), audit logging, AES-256 transit/at-rest encryption, and extensibility; proprietary and third-party systems exist.",
tags: ["security-plus", "cloud", "secrets"]
},
{
front: "Storage functional-area controls?",
back: "Permissions (edit/delete/copy actions), encryption at rest, replication across Regions/zones for high availability.",
tags: ["security-plus", "cloud", "functional-areas"]
},
{
front: "Network functional-area controls?",
back: "Virtual networks (encrypted private links for VMs/databases), public/private subnets (web public, back ends private), segmentation (approved-zone-only reach), API inspection/integration (auth, encryption, availability, compliance).",
tags: ["security-plus", "cloud", "functional-areas"]
},
{
front: "Compute functional-area controls?",
back: "Security groups (logical perimeters), dynamic resource allocation (deprovision when unneeded), instance awareness (distinguish app instances), VPC endpoint policies (attach access policy to the endpoint).",
tags: ["security-plus", "cloud", "functional-areas"]
},
{
front: "Hybrid cloud advantages and practices?",
back: "Keep regulated data private, less-sensitive data public, avoid single ransomware failure points, meet sovereignty rules; practice encrypted inspected inter-cloud traffic, automated aligned configs, regular scans, endpoint security, zero-trust.",
tags: ["security-plus", "cloud", "hybrid"]
},
{
front: "Virtualization, VM, host, guest, hypervisor?",
back: "Virtualization presents resources by function, not location. A VM is a software emulation of a computer; the host OS runs the VM monitor supporting guest OSs. The hypervisor allocates I/O and memory in real time.",
tags: ["security-plus", "virtualization", "concepts"]
},
{
front: "Type I vs Type II hypervisor?",
back: "Type I runs directly on hardware (native/bare-metal). Type II runs on the host OS like an application.",
tags: ["security-plus", "virtualization", "hypervisor"]
},
{
front: "Virtualization history and consolidation math?",
back: "IBM pioneered it on 1960s mainframes; typical servers use 10-15 percent of capacity, so many physical servers consolidate into VMs on one host, aiding cloud scale-out.",
tags: ["security-plus", "virtualization", "concepts"]
},
{
front: "Containerization?",
back: "A reduced virtualization instance holding only an app's needed binaries and libraries (sometimes shared), saving disk and RAM, starting faster than full guest OSs, and moving easily between computers.",
tags: ["security-plus", "virtualization", "containers"]
},
{
front: "VDI?",
back: "Virtual desktop infrastructure runs a user's desktop in a remote server VM with centralized management and anywhere access (e.g. a Linux desktop from a Mac).",
tags: ["security-plus", "virtualization", "vdi"]
},
{
front: "Virtualization advantages quartet?",
back: "Host availability/elasticity (fast VMs, adjustable RAM/disk), reduced costs (fewer servers, less power/cooling), uninterrupted access (shared-storage live migration), load balancing (shift hot VMs to bigger hosts).",
tags: ["security-plus", "virtualization", "advantages"]
},
{
front: "Bandwidth caution when consolidating?",
back: "One host inherits traffic once spread across many servers; budget a 10 Gbps or even 100 Gbps Ethernet card.",
tags: ["security-plus", "virtualization", "advantages"]
},
{
front: "VLAN and the SDN bottleneck?",
back: "VLANs logically group users across switches, but each new or migrated VM can demand hours of per-port reconfiguration across vendors and sessions, since control logic is bundled with switching.",
tags: ["security-plus", "virtualization", "sdn"]
},
{
front: "SDN control vs data plane?",
back: "SDN separates SDN servers doing routing/security (control plane) from forwarding switches/routers (data plane); the controller approves flows, computes routes, writes flow-table entries, and exposes one API to apps across Layer 2/3/4/7 gear.",
tags: ["security-plus", "virtualization", "sdn"]
},
{
front: "Three SDN security benefits?",
back: "Simpler VLAN extension beyond the building, guaranteed routing through firewalls, and single-point traffic capture for NIDS/NIPS.",
tags: ["security-plus", "virtualization", "sdn"]
},
{
front: "SD-WAN?",
back: "A virtualized service connecting and extending enterprise WANs over large distances, software-configured for real-time traffic handling with better security and reliability than traditional WANs.",
tags: ["security-plus", "virtualization", "sdwan"]
},
{
front: "SDV and its API calls?",
back: "Software-defined visibility automates threat-response adjustments, in-line tool traffic modes, and IT operations via programs on RESTful APIs (GET, PUT, POST, DELETE), called the backbone of the Internet.",
tags: ["security-plus", "virtualization", "sdv"]
},
{
front: "Five virtualization security advantages?",
back: "Testing updates in VMs, snapshots for rollback, control testing (one VM attacking another over a virtual network), segregation/isolation between VMs, sandboxing suspicious files.",
tags: ["security-plus", "virtualization", "security-advantages"]
},
{
front: "Sandbox-aware malware behavior?",
back: "Modern malware may refuse to run or self-destruct when it detects a sandbox, since execution there signals analyst examination.",
tags: ["security-plus", "virtualization", "security-advantages"]
},
{
front: "Five virtualized-environment security concerns?",
back: "Hypervisor compromise (one breach hits many guests), incompatible legacy tools, missing VM-to-VM separation (no physical firewall gap), VM escape (breakout to host OS infecting all guests), resource reuse (uncleared hardware leaking prior VM data).",
tags: ["security-plus", "virtualization", "risks"]
},
{
front: "VM sprawl and its avoidance?",
back: "Sprawl: rapidly created, forgotten, unpatched dormant guests vulnerable at launch. Avoid with audits, naming conventions, periodic cleanup, and a VM manager dashboard (hosts/VMs, status, CPU/memory/datastore/latency alerts).",
tags: ["security-plus", "virtualization", "sprawl"]
},
{
front: "Container and host-hardening best practices?",
back: "Run container processes as nonprivileged users, use trusted images (compromised images bypass controls), harden hosts, and enforce SELinux ACLs/policies on apps, processes, and files.",
tags: ["security-plus", "virtualization", "containers"]
},
{
front: "SELinux origin and role?",
back: "Security-Enhanced Linux, originally NSA kernel patches now in Linux, defines access control lists and enforces them with security policies under admin control.",
tags: ["security-plus", "virtualization", "selinux"]
},
{
front: "Uber/AWS concentration anecdote lesson?",
back: "Uber ran ~95 percent on-premises until supply delays forced 2022 seven-year deals with two providers; Treasury, UK regulator, and EU DORA warnings show few-provider concentration creates systemic and market risk.",
tags: ["security-plus", "cloud", "concepts"]
},
{
front: "SASE adoption and SSE distinction for the exam?",
back: "SASE = SWG + CASB + ZTA + WAN by identity/context (~40 percent explicit strategies in 2024). SSE = SASE security parts only, no WAN.",
tags: ["security-plus", "cloud", "sase"]
},
{
front: "Review-question traps: delayed elasticity, broadband, group cloud?",
back: "Immediate (not delayed) elasticity is the characteristic; broadband-cost reduction is not a listed saving; group cloud is not a type (community is). Fog (not edge/remote) fits shop-floor vehicles.",
tags: ["security-plus", "cloud", "review"]
},
{
front: "Review-question traps 2: serverless, IaaS duty, MSSP, UX?",
back: "Serverless means inconspicuous provider-managed servers; IaaS (not SaaS/PaaS) carries the highest IT duty; MSSP (not MSP/MXIA) assumes cyber defenses; microservice APIs manage databases, logs, and auth, not UX.",
tags: ["security-plus", "cloud", "review"]
},
{
front: "Review-question traps 3: AZ, hypervisor, SDN, infrastructure as code?",
back: "AZs need no on-premises appliance to qualify; Type I (not II/III/IV) runs on hardware; SDN (not SDV/VDI/SD-WAN) virtualizes LAN parts; SDN, SD-WAN, and SDV share infrastructure-as-code status (RESTful APIs are SDV-specific).",
tags: ["security-plus", "virtualization", "review"]
},
{
front: "Which container claims are wrong per the review questions?",
back: "Containers need no full guest OS and the chapter never blesses reduced-visibility images, cloud-only containment, or API elimination as container protections.",
tags: ["security-plus", "virtualization", "review"]
},
{
front: "Which secrets-management review claims are all wrong?",
back: "The chapter affirms a central repository, cloud-side use, AES-256 (not 512), and audit logging, so every listed denial in review question 13 fails.",
tags: ["security-plus", "cloud", "review"]
}
,
{
front: "Hosted services vs cloud computing?",
back: "Hosted services share servers/storage over a remote link under fixed contracts with negotiated add-ons; cloud adds multi-tenant scale with rapid or automatic scaling through providers.",
tags: ["security-plus", "cloud", "concepts"]
},
{
front: "Why did Amazon's scaling pain lead to AWS?",
back: "2003-era Amazon could not order and install servers fast enough, so decoupling apps from local hardware became cloud computing; AWS launched in 2006 with Microsoft and Google following.",
tags: ["security-plus", "cloud", "concepts"]
},
{
front: "Transit gateway vs MSP-route confusion?",
back: "A transit gateway is the AWS hub-and-spoke cloud entry point; an MSP/MSSP is the outsourced IT/security organization. Gateway moves packets, providers manage environments.",
tags: ["security-plus", "cloud", "management"]
},
{
front: "Which email-style cloud risks mirror review question 11's wrong Zone claim?",
back: "Zones need geographic duplication with redundant power/networking, not on-premises appliances; reliability comes from multi-AZ partitioning, not local security boxes.",
tags: ["security-plus", "cloud", "availability"]
},
{
front: "PaaS middleware vs IaaS raw resources?",
back: "PaaS middleware (database/component services) aids app building; IaaS raw CPU/memory/storage/network builds the virtual infrastructure itself, with customer-driven scaling.",
tags: ["security-plus", "cloud", "models"]
},
{
front: "What breaks when responsibility matrix is misunderstood?",
back: "Security goes unapplied: users skip their data/device/identity duties or misconfigure provider boundaries, the 62-percent-cited top cloud risk.",
tags: ["security-plus", "cloud", "responsibility"]
},
{
front: "Cloud-native controls vs third-party vendors?",
back: "Cloud-native controls ship built into the platform; third-party vendors supply external controls, including proprietary secrets managers alongside provider systems.",
tags: ["security-plus", "cloud", "controls"]
},
{
front: "Public/private subnet split example?",
back: "Put public-facing web servers in the VPC public subnet and back-end servers in a non-publicly-accessible private subnet, then segment approved-zone reach.",
tags: ["security-plus", "cloud", "functional-areas"]
},
{
front: "VPC endpoint policy purpose?",
back: "When creating a VPC endpoint, attach a policy controlling which services the endpoint may reach, bounding compute-to-service access.",
tags: ["security-plus", "cloud", "functional-areas"]
},
{
front: "Live migration storage trick?",
back: "The VM parks its current state on shared storage, reinstalls on another physical host, and resumes from that storage with no noticeable interruption.",
tags: ["security-plus", "virtualization", "advantages"]
},
{
front: "SDN controller admission sequence?",
back: "Traffic requests permission, the controller checks enterprise policy, computes an approved route, and installs per-switch flow-table entries over a standard protocol/API.",
tags: ["security-plus", "virtualization", "sdn"]
},
{
front: "VMM dashboard alert examples?",
back: "High VM CPU or memory use, datastore latency, host-to-datastore latency, and host memory pressure across virtualization hosts and VMs.",
tags: ["security-plus", "virtualization", "sprawl"]
}
]
});
