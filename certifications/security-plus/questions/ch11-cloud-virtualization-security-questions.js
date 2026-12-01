window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 11: Cloud and Virtualization Security",
items: [
{
type: "mcq",
q: "Which definition of cloud computing matches the NIST description used in the chapter?",
options: ["Purchasing servers installed on the organization's campus", "A single hosted server rented under a fixed yearly contract", "A desktop application installed from physical media", "A model for convenient on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned and released", "A private cable connecting two office buildings"],
answer: 3,
explain: "NIST defines cloud as on-demand network access to a shared configurable pool with rapid provisioning.",
tags: ["cloud", "concepts"]
},
{
type: "mcq",
q: "Which cloud characteristic lets a customer increase or decrease computing resources without human interaction from the provider?",
options: ["On-demand self-service", "Metered services", "Invisible resource pooling", "Delayed manual ticketing", "Fixed annual licensing"],
answer: 0,
explain: "On-demand self-service removes provider human interaction from scaling changes.",
tags: ["cloud", "characteristics"]
},
{
type: "mcq",
q: "Which cloud characteristic means virtually any networked device can reach cloud resources?",
options: ["Single-device restriction", "Office-only access", "Universal client support", "Wired-only connectivity", "Single-browser lock-in"],
answer: 2,
explain: "Universal client support covers desktops, laptops, smartphones, tablets, and similar devices.",
tags: ["cloud", "characteristics"]
},
{
type: "mcq",
q: "Which cloud characteristic describes pooled physical and virtual resources dynamically reassigned among consumers?",
options: ["Dedicated single-tenant hardware ownership", "Customer-owned data-center construction", "Fixed rack assignment per tenant", "Manual hardware delivery", "Invisible resource pooling"],
answer: 4,
explain: "Invisible pooling reassigns resources dynamically with little customer knowledge of physical location.",
tags: ["cloud", "characteristics"]
},
{
type: "mcq",
q: "Which cloud characteristic allows computing capacity to be raised or lowered quickly to meet demand?",
options: ["Delayed elasticity", "Immediate elasticity", "Permanent overprovisioning", "Annual capacity freezes", "Fixed server counts"],
answer: 1,
explain: "Immediate elasticity is the rapid scaling characteristic, not delayed elasticity.",
tags: ["cloud", "characteristics"]
},
{
type: "mcq",
q: "Which cloud characteristic means fees are based on the computing resources actually used?",
options: ["Flat lifetime pricing", "Unmetered unlimited billing", "Per-employee headcount billing", "Metered services", "Hardware purchase pricing"],
answer: 3,
explain: "Metered services tie fees to consumption of cloud resources.",
tags: ["cloud", "characteristics"]
},
{
type: "mcq",
q: "An e-commerce site provisions extra servers for holiday order spikes and drops them afterward. Which cost-saving factor does this illustrate?",
options: ["Elasticity and scalability", "Permanent hardware ownership", "Fixed staffing contracts", "Single-site licensing", "Paper-based processing"],
answer: 0,
explain: "Elasticity and scalability expand and reduce resources around specific service requirements.",
tags: ["cloud", "cost-savings"]
},
{
type: "mcq",
q: "A company pays for one day of computing power for a short task and longer-term cloud storage. Which cost-saving factor does this illustrate?",
options: ["Upfront perpetual licensing", "Mandatory five-year leases", "Pay-per-use", "Flat campus utility billing", "Hardware donation"],
answer: 2,
explain: "Pay-per-use charges only for resources when they are used, from a day of compute to longer storage.",
tags: ["cloud", "cost-savings"]
},
{
type: "mcq",
q: "A cloud provider migrates workloads off a failed server without users noticing. Which cost-saving factor does this illustrate?",
options: ["Planned extended downtime", "Manual server repair queues", "Customer-managed failover hardware", "Single-copy storage", "Resiliency"],
answer: 4,
explain: "Resiliency isolates failures by moving work to healthy resources transparently.",
tags: ["cloud", "cost-savings"]
},
{
type: "mcq",
q: "Moving from buying servers to paying for their use resembles ride-hailing versus car ownership. Which cost shift does this describe?",
options: ["OpEx to CapEx", "CapEx to OpEx", "Revenue to debt", "Profit to loss", "Equity to inventory"],
answer: 1,
explain: "Cloud shifts capital expenditures on owned infrastructure to operating expenditures for used resources.",
tags: ["cloud", "capex-opex"]
},
{
type: "mcq",
q: "Which cloud type offers services and infrastructure to all users with remote Internet access?",
options: ["Community cloud", "Private cloud", "Hybrid cloud", "Public cloud", "Disconnected cloud"],
answer: 3,
explain: "A public cloud serves all users with remote Internet access.",
tags: ["cloud", "types"]
},
{
type: "mcq",
q: "A group of hospitals shares a cloud restricted to organizations with strict HIPAA data requirements. Which cloud type is this?",
options: ["Community cloud", "Public cloud", "Personal cloud", "Unmanaged cloud", "Offline cloud"],
answer: 0,
explain: "A community cloud limits access to organizations with common concerns such as HIPAA compliance.",
tags: ["cloud", "types"]
},
{
type: "mcq",
q: "Which cloud type is created and maintained on a private network, giving high control at the cost of reduced savings?",
options: ["Public cloud", "Crowd cloud", "Private cloud", "Open cloud", "Borrowed cloud"],
answer: 2,
explain: "A private cloud runs on a private network the organization must purchase and maintain.",
tags: ["cloud", "types"]
},
{
type: "mcq",
q: "Which cloud type combines public and private clouds?",
options: ["Isolated cloud", "Single cloud", "Legacy cloud", "Air-gapped cloud", "Hybrid cloud"],
answer: 4,
explain: "A hybrid cloud is the defined combination of public and private infrastructure.",
tags: ["cloud", "types"]
},
{
type: "mcq",
q: "A desktop computer and LAN data center on the organization's campus illustrate which computing location?",
options: ["Edge", "On-premises", "Fog", "Cloud", "Off-premises"],
answer: 1,
explain: "On-premises means resources located on the organization's campus.",
tags: ["cloud", "locations"]
},
{
type: "mcq",
q: "A remote backup facility hosted and supported by a third party illustrates which computing location?",
options: ["On-premises", "Edge", "Fog", "Off-premises", "Centralized-only"],
answer: 3,
explain: "Off-premises resources are hosted and supported by a third party.",
tags: ["cloud", "locations"]
},
{
type: "mcq",
q: "Automated guided vehicles on an industrial shop floor illustrate which computing location?",
options: ["Fog", "On-premises", "Off-premises", "Edge", "Cloud-only"],
answer: 0,
explain: "Fog places data, compute, and storage between the data source and the cloud, as with shop-floor vehicles.",
tags: ["cloud", "locations"]
},
{
type: "mcq",
q: "An Internet of Things sensor processing data at the data source illustrates which computing location?",
options: ["Fog", "Off-premises", "Edge", "Centralized", "Remote backup"],
answer: 2,
explain: "Edge computing runs at or very near the source instead of relying on cloud or on-premises processing.",
tags: ["cloud", "locations"]
},
{
type: "mcq",
q: "A remote facility running an artificial intelligence processing engine illustrates which computing location?",
options: ["On-premises desktop", "Fog gateway", "Edge sensor", "Local switch closet", "Cloud"],
answer: 4,
explain: "Cloud denotes the remote facility for computing such as the AI processing engine.",
tags: ["cloud", "locations"]
},
{
type: "mcq",
q: "A computer that runs resources stored on a central cloud server instead of a local hard drive is called what?",
options: ["Thick client", "Thin client", "Fat workstation", "Standalone mainframe", "Offline terminal"],
answer: 1,
explain: "Thin clients connect remotely while applications, data, and processing stay in the cloud environment.",
tags: ["cloud", "architecture"]
},
{
type: "mcq",
q: "An AWS technology connecting VPCs, data centers, offices, and gateways into one managed source with routing and security control is called what?",
options: ["Thin virtual visibility appliance", "Secure web gateway", "Cloud access security broker", "Transit gateway", "Virtual desktop"],
answer: 3,
explain: "A transit gateway consolidates connectivity and routes it through a single cloud entry point.",
tags: ["cloud", "architecture"]
},
{
type: "mcq",
q: "A transit gateway uses which network topology to let users monitor all activity?",
options: ["Hub-and-spoke", "Full mesh", "Ring", "Bus", "Point-to-point serial"],
answer: 0,
explain: "The transit gateway is described as a hub-and-spoke topology.",
tags: ["cloud", "architecture"]
},
{
type: "mcq",
q: "What does serverless infrastructure actually mean?",
options: ["No servers exist anywhere", "The network needs no configuration", "Provisioning, deploying, and managing physical servers disappear from user concern because the provider handles them", "Servers run only as desktop VMs", "All appliances avoid physical servers entirely"],
answer: 2,
explain: "Serverless is a misnomer: servers remain, but capacity planning and management are invisible to the user.",
tags: ["cloud", "architecture"]
},
{
type: "mcq",
q: "Which cloud model delivers hosted software through a web browser with centrally managed licenses, patches, and per-user administration?",
options: ["IaaS", "PaaS", "VDI", "SDN", "SaaS"],
answer: 4,
explain: "SaaS hosts software externally with browser access and provider-side central management.",
tags: ["cloud", "saas"]
},
{
type: "mcq",
q: "SaaS commonly provisions which resources alongside the hosted software?",
options: ["Unlimited free hardware ownership", "A fixed amount of bandwidth and storage", "Mandatory on-site installation teams", "Customer-written operating systems", "Private fiber construction"],
answer: 1,
explain: "SaaS usually includes provisions for a fixed amount of bandwidth and storage.",
tags: ["cloud", "saas"]
},
{
type: "mcq",
q: "Which cloud model provides a software platform and development framework for building, debugging, and deploying applications?",
options: ["SaaS", "XaaS", "IaaS", "PaaS", "DaaS"],
answer: 3,
explain: "PaaS serves as the development framework hosted on the provider's infrastructure.",
tags: ["cloud", "paas"]
},
{
type: "mcq",
q: "Which PaaS capability supplies database and component services for applications?",
options: ["Middleware services", "Bare-metal smelting", "Paper records", "Analog switching", "Postal delivery"],
answer: 0,
explain: "PaaS can supply middleware such as database and component services.",
tags: ["cloud", "paas"]
},
{
type: "mcq",
q: "Why might a traditional enterprise application fail to migrate seamlessly to PaaS?",
options: ["PaaS rejects all new code", "PaaS has no network access", "Migration works best only for applications developed specifically for and on the cloud", "PaaS deletes databases daily", "PaaS forbids debugging"],
answer: 2,
explain: "Migration is often most successful with new applications developed specifically for the cloud.",
tags: ["cloud", "paas"]
},
{
type: "mcq",
q: "Which cloud model supplies raw computing, storage, and network resources that the enterprise arranges into its own virtual infrastructure?",
options: ["SaaS", "PaaS", "SECaaS", "TaaS", "IaaS"],
answer: 4,
explain: "IaaS provides CPU, memory, storage, and virtual networking for customer-built infrastructure.",
tags: ["cloud", "iaas"]
},
{
type: "mcq",
q: "In IaaS, who handles scaling and elasticity compared with PaaS?",
options: ["The provider scales everything automatically with no customer role", "The enterprise monitors usage and requests additional services", "Scaling is impossible in IaaS", "Scaling happens only on holidays", "The hardware vendor scales without notice"],
answer: 1,
explain: "Unlike PaaS, IaaS elasticity is not automatic; the enterprise monitors and requests resources.",
tags: ["cloud", "iaas"]
},
{
type: "mcq",
q: "An enterprise keeps Tier 3 database servers on-premises for security while moving Tier 1 web and Tier 2 application servers to a provider. Which IaaS concept does this illustrate?",
options: ["Single-tier collapse", "Forced all-or-nothing migration", "Desktop replacement", "Staged three-tier migration", "Cable removal"],
answer: 3,
explain: "A traditional three-tier architecture can migrate in stages, keeping sensitive tiers local.",
tags: ["cloud", "iaas"]
},
{
type: "mcq",
q: "When connecting to a virtual cloud network, Layer 2 forwarding uses MAC and VLAN data but can be hard to scale, while routing and subnets segment functions with a performance-complexity trade-off. What design choice does this describe?",
options: ["Layer 2 switching versus Layer 3 routing", "Paper versus digital filing", "Inkjet versus laser printing", "Copper versus paper cabling", "Keyboard versus mouse input"],
answer: 0,
explain: "The IaaS design decision contrasts Layer 2 MAC/VLAN forwarding scale limits with Layer 3 segmentation.",
tags: ["cloud", "iaas"]
},
{
type: "mcq",
q: "Which broad subscription category turns an IT function or digital component into an Internet-delivered service?",
options: ["LAN", "VLAN", "XaaS", "NIC", "RAM"],
answer: 2,
explain: "Anything as a Service generalizes cloud delivery across IT functions and digital components.",
tags: ["cloud", "xaas"]
},
{
type: "mcq",
q: "Which XaaS example delivers intrusion detection and SIEM from the cloud so the enterprise avoids buying security hardware?",
options: ["CaaS", "TaaS", "HaaS", "DaaS", "SECaaS"],
answer: 4,
explain: "Security as a Service provides security functions such as intrusion detection and SIEM from the cloud.",
tags: ["cloud", "xaas"]
},
{
type: "mcq",
q: "Which grouping correctly maps XaaS examples to their meanings?",
options: ["CaaS is Transportation, TaaS is Communication", "CaaS is Communication, DaaS is Desktop, HaaS is Healthcare, and TaaS is Transportation such as ride-sharing", "DaaS is Database smelting and HaaS is Hardware hauling", "All XaaS labels mean Security as a Service", "XaaS has no examples"],
answer: 1,
explain: "Communication, Desktop, Healthcare, and Transportation (ride-sharing) are the listed XaaS examples.",
tags: ["cloud", "xaas"]
},
{
type: "mcq",
q: "Combined management of SaaS, PaaS, on-premises apps, gateways, utilities, and social media into a boundary-less monitored flow is called what?",
options: ["Cable splicing", "Paper filing", "Single-device ownership", "Services integration", "Manual inventory"],
answer: 3,
explain: "Services integration combines multiple services into one managed entity with seamless data flow.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "Local cloud resource policies must define responsibility, duties, permitted and prohibited uses, and what else?",
options: ["Processes for acquiring cloud resources", "Lunch menus", "Vacation schedules", "Office paint colors", "Parking assignments"],
answer: 0,
explain: "Written policies must cover who is responsible, duties, allowed and prohibited uses, and acquisition processes.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "An employee spins up an unauthorized cloud workspace on a personal credit card. Surveys found 93 percent still face this, 82 percent had security events, and 71 percent saw policy violations. What is this risk called?",
options: ["Approved procurement", "Managed hosting", "Shadow IT", "Audited deployment", "Patched inventory"],
answer: 2,
explain: "Shadow IT cloud environments bypass authorization and carry the cited survey risks.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "An organization outsources network, application, infrastructure, and security management through ongoing administration, effectively replacing its on-premises IT organization. What provider does this describe?",
options: ["ISP", "NIC", "VLAN", "RAM", "MSP"],
answer: 4,
explain: "A managed service provider delivers ongoing management across those domains.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "A provider that focuses on one vendor or technology, usually its own core offerings, is called what?",
options: ["Hybrid regulator", "Pure-play MSP", "Bare-metal smelter", "Postal carrier", "Power utility"],
answer: 1,
explain: "A pure-play MSP concentrates on one vendor or technology rather than many providers.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "A specialized MSP that installs and monitors antivirus, spam blocking, IDS, firewalls, and VPNs and handles security changes is called what?",
options: ["MXIA", "MSSO", "ISP", "MSSP", "NIPS"],
answer: 3,
explain: "A managed security service provider assumes cybersecurity monitoring and management duties.",
tags: ["cloud", "management"]
},
{
type: "mcq",
q: "A large application developed as one entity becomes slow to deploy, too large for one team to grasp, and fragile when edits affect unrelated code. What architecture is this?",
options: ["Monolithic", "Microservices", "Serverless", "Containerized", "Federated"],
answer: 0,
explain: "Monolithic applications bundle everything into one entity with those scaling difficulties.",
tags: ["cloud", "microservices"]
},
{
type: "mcq",
q: "Dividing an application into smaller specialized cloud-built code elements, each managing its own database, logs, and user authentication, describes what?",
options: ["Monolithic design", "Single-file scripting", "Microservices", "Manual ledger", "Flat topology"],
answer: 2,
explain: "Microservices, also called cloud-native microservices, specialize code with per-service data, logs, and auth.",
tags: ["cloud", "microservices"]
},
{
type: "mcq",
q: "Microservices communicate through APIs including RESTful APIs. Which statement about them is accurate here?",
options: ["Every microservice shares one database and one log", "Microservices forbid authentication", "Microservices cannot use different languages", "Microservices must scale as one unit", "Each microservice manages its own database, generates its own logs, and handles user authentication"],
answer: 4,
explain: "Per-service databases, logs, and authentication are defining microservices traits.",
tags: ["cloud", "microservices"]
},
{
type: "mcq",
q: "Which microservices advantage lets one busy feature scale without scaling the whole application?",
options: ["Mandatory full-application rewrites", "Independent scaling reduces waste and cost", "Single-language enforcement", "Slower updates", "Shared failure domains"],
answer: 1,
explain: "Independent component scaling avoids the waste of scaling everything for one hot feature.",
tags: ["cloud", "microservices"]
},
{
type: "mcq",
q: "When the BBC moved its on-demand video platform to microservices, how many separate services did the final product contain?",
options: ["3", "12", "300", "30", "3,000"],
answer: 3,
explain: "The BBC example ended with 30 separate microservices.",
tags: ["cloud", "microservices"]
},
{
type: "mcq",
q: "Which statement about IaaS and PaaS matches the chapter's Two Rights and a Wrong answer?",
options: ["PaaS provides the software platform for building, debugging, and deploying applications, while IaaS provides raw resources", "IaaS provides a software platform for building and hosting apps", "PaaS provides raw compute for virtual infrastructure", "SaaS provides hypervisors", "XaaS provides cables"],
answer: 0,
explain: "PaaS is the development platform; IaaS is raw computing, storage, and network resources.",
tags: ["cloud", "models-review"]
},
{
type: "mcq",
q: "Virtual software that examines traffic entering and leaving the cloud, also called a public cloud, next-generation, or virtual firewall, describes what?",
options: ["Postal firewall", "Paper shredder", "Cloud firewall", "Analog modem", "Desk lamp"],
answer: 2,
explain: "A cloud firewall is virtual software functioning like a physical appliance with rapid scaling.",
tags: ["cloud", "firewall"]
},
{
type: "mcq",
q: "Why must hourly provider charges be weighed when deploying cloud firewalls in micro-segmented networks?",
options: ["Firewalls are always free", "Micro-segmentation removes all firewalls", "Hourly billing applies only to paper", "Costs never change with scale", "Each segment may need its own firewall, multiplying hourly costs"],
answer: 4,
explain: "Per-segment firewalls in micro-segmented networks multiply hourly charges.",
tags: ["cloud", "firewall"]
},
{
type: "mcq",
q: "A product combining URL and web-app monitoring, encrypted-traffic analysis, DLP, and SIEM alerts, deployable on endpoints, at the edge, or in the cloud, is called what?",
options: ["VDI", "SWG", "SDN", "SELinux", "VLAN"],
answer: 1,
explain: "A secure web gateway bundles those inspection and alerting functions in one product.",
tags: ["cloud", "swg"]
},
{
type: "mcq",
q: "A gatekeeper between on-premises infrastructure and provider infrastructure that extends encryption and DLP policies to cloud data is called what?",
options: ["NIC", "RAM", "CPU", "CASB", "HDD"],
answer: 3,
explain: "A cloud access security broker enforces enterprise policies on data in the cloud.",
tags: ["cloud", "casb"]
},
{
type: "mcq",
q: "Which misconception about cloud application security does the chapter warn against?",
options: ["Security is entirely the provider's job and out-of-the-box licensing guarantees safety", "Misconfigurations and insecure APIs create risk", "CASBs can extend policies to cloud data", "Encryption policies need enforcement on local copies", "APIs must be secured"],
answer: 0,
explain: "Assuming provider-only responsibility or automatic out-of-the-box safety is identified as misunderstanding.",
tags: ["cloud", "casb"]
},
{
type: "mcq",
q: "Which model combines security services into one cloud-delivered service based on identity and real-time context?",
options: ["VLAN", "NTFS", "SASE", "FAT32", "RS-232"],
answer: 2,
explain: "Secure access service edge delivers policy-based secure access by identity and context.",
tags: ["cloud", "sase"]
},
{
type: "mcq",
q: "Which four technologies does SASE combine?",
options: ["DNS, DHCP, FTP, and Telnet", "CPU, RAM, HDD, and SSD", "TCP, UDP, ICMP, and ARP", "NTFS, FAT, exFAT, and ReFS", "SWG, CASB, ZTA, and WAN"],
answer: 4,
explain: "SASE combines secure web gateway, broker, zero-trust architecture, and WAN services.",
tags: ["cloud", "sase"]
},
{
type: "mcq",
q: "A subset of SASE with only the security components and no WAN is called what?",
options: ["SWG", "SSE", "CASB", "VDI", "SDV"],
answer: 1,
explain: "Security services edge contains the SASE security components without the WAN.",
tags: ["cloud", "sase"]
},
{
type: "mcq",
q: "A 2024 estimate said what share of enterprises would have explicit SASE adoption strategies, up from under 1 percent at the end of 2018?",
options: ["About 4 percent", "About 0.4 percent", "About 100 percent", "About 40 percent", "About 0 percent"],
answer: 3,
explain: "The cited estimate put explicit SASE strategies at about 40 percent in 2024.",
tags: ["cloud", "sase"]
},
{
type: "mcq",
q: "Improper cloud settings leave data exposed. Which cloud security issue is this?",
options: ["Unauthorized access to data", "Unlimited free storage", "Faster processors", "Longer battery life", "Bigger monitors"],
answer: 0,
explain: "Unauthorized access stems from improper security configurations exposing data.",
tags: ["cloud", "vulnerabilities"]
},
{
type: "mcq",
q: "An organization cannot verify provider security controls because it has limited insight into them. Which cloud security issue is this?",
options: ["Excessive visibility", "Free hardware", "Lack of visibility", "Faster shipping", "Louder speakers"],
answer: 2,
explain: "Lack of visibility means limited or no insight into provider security mechanisms.",
tags: ["cloud", "vulnerabilities"]
},
{
type: "mcq",
q: "Threat actors exploit a vulnerable customization interface that otherwise aids PaaS data recognition, access, and encryption. Which cloud security issue is this?",
options: ["Secure offline backups", "Patched firmware", "Strong passwords", "Locked doors", "Insecure APIs"],
answer: 4,
explain: "Insecure APIs are the listed interface vulnerability in cloud customization.",
tags: ["cloud", "vulnerabilities"]
},
{
type: "mcq",
q: "An auditor cannot confirm where cloud data is, who can access it, or how it is protected. Which cloud security issue is this?",
options: ["Unlimited vacation", "Compliance regulations", "Free lunches", "Faster elevators", "Bigger desks"],
answer: 1,
explain: "Compliance requires knowing data location, access, and protection despite opaque systems.",
tags: ["cloud", "vulnerabilities"]
},
{
type: "mcq",
q: "Complex networks with multiple third-party platforms make cloud infrastructure prone to flaws. Which cloud security issue is this?",
options: ["Perfect immunity", "Zero complexity", "Single-vendor simplicity", "System vulnerabilities", "Air-gap guarantee"],
answer: 3,
explain: "System vulnerabilities arise from complex networks and third-party platforms.",
tags: ["cloud", "vulnerabilities"]
},
{
type: "mcq",
q: "A table listing which security duties belong to the user, the provider, or vary by service model is called what?",
options: ["Responsibility matrix", "Multiplication table", "Periodic table", "Bus schedule", "Lunch menu"],
answer: 0,
explain: "The responsibility matrix maps duties across user, provider, and shared categories.",
tags: ["cloud", "responsibility"]
},
{
type: "mcq",
q: "Under the chapter's responsibility grouping, information and data, devices, and accounts and identities belong to whom?",
options: ["The cloud provider", "The power company", "The user", "The postal service", "No one"],
answer: 2,
explain: "Those three areas are grouped as user responsibility.",
tags: ["cloud", "responsibility"]
},
{
type: "mcq",
q: "Under the chapter's responsibility grouping, physical hosts, physical network, and physical datacenter belong to whom?",
options: ["The end user", "The building janitor", "The cafeteria staff", "The parking attendant", "The cloud provider"],
answer: 4,
explain: "Physical hosts, network, and datacenter are grouped as cloud responsibility.",
tags: ["cloud", "responsibility"]
},
{
type: "mcq",
q: "Identity and directory infrastructure, applications, network controls, and the operating system fall into which responsibility category?",
options: ["Always user-only", "Responsibility varies by service model", "Always provider-only", "Never anyone's duty", "Only the power grid"],
answer: 1,
explain: "Those elements vary across on-premises, IaaS, PaaS, and SaaS.",
tags: ["cloud", "responsibility"]
},
{
type: "mcq",
q: "A survey found 62 percent of security professionals named what as the biggest cloud security risk arising from responsibility-matrix misunderstanding?",
options: ["Excessive documentation", "Too many audits", "Overly strong passwords", "Misconfiguration of a cloud platform", " surplus of staff"],
answer: 3,
explain: "Misconfiguration was cited by 62 percent as the top cloud security risk.",
tags: ["cloud", "responsibility"]
},
{
type: "mcq",
q: "Why is the seven-layer OSI model less useful for cloud environments?",
options: ["The provider manages cabling, power, cooling, disks, redundancy, and capacity while the customer sees abstract virtual code with higher interaction complexity", "Cloud has no networks", "OSI forbids virtualization", "Cloud uses only paper", "OSI applies only to printers"],
answer: 0,
explain: "Provider-managed physical layers plus abstract virtual resources and multi-account complexity weaken OSI mapping.",
tags: ["cloud", "conceptual-model"]
},
{
type: "mcq",
q: "In the proposed five-layer cloud conceptual model, Layers 1 and 2 and their owners are what?",
options: ["Layers owned by the cafeteria", "Layers owned by no one", "Layer 1 Physical Infrastructure and Layer 2 Virtualization Software, both provider-owned", "Layers owned by printers", "Layers owned by delivery drivers"],
answer: 2,
explain: "Physical infrastructure (buildings, power, cables, hardware) and virtualization software are provider duties.",
tags: ["cloud", "conceptual-model"]
},
{
type: "mcq",
q: "In the proposed cloud model, Layer 3 Software-Defined Datacenter ownership depends on what?",
options: ["It is always the mail carrier", "It is always nobody", "It depends on the weather", "It depends on lunch", "SaaS means provider creates infrastructure; PaaS and IaaS mean the customer does"],
answer: 4,
explain: "Layer 3 responsibility splits: SaaS provider versus PaaS/IaaS customer.",
tags: ["cloud", "conceptual-model"]
},
{
type: "mcq",
q: "In the proposed cloud model, Layers 4 and 5 and their owners are what?",
options: ["Layers owned by the power grid", "Layer 4 Native Service and Layer 5 Application Experience, both customer-owned", "Layers owned by printers", "Layers with no owner", "Layers owned by highways"],
answer: 1,
explain: "Native service (create, store, process) and application experience (end-user interface) are customer duties.",
tags: ["cloud", "conceptual-model"]
},
{
type: "mcq",
q: "In the OSI model, which layer routes packets with IP addresses and controls subnet operation?",
options: ["Physical (Layer 1)", "Session (Layer 5)", "Presentation (Layer 6)", "Network (Layer 3)", "Application (Layer 7)"],
answer: 3,
explain: "The Network layer handles routing, subnet control, fragmentation, and address mapping.",
tags: ["cloud", "osi"]
},
{
type: "mcq",
q: "In the OSI model, which layer provides error-free frame transfer with MAC addresses between NIC, switch, and NIC?",
options: ["Data Link (Layer 2)", "Transport (Layer 4)", "Session (Layer 5)", "Presentation (Layer 6)", "Application (Layer 7)"],
answer: 0,
explain: "The Data Link layer frames carry MAC addresses across NIC-switch-NIC paths.",
tags: ["cloud", "osi"]
},
{
type: "mcq",
q: "An independent examination of cloud service controls assessing security, privacy, availability, performance, and integration is called what?",
options: ["Lunch review", "Parking inspection", "Cloud security audit", "Weather report", "Sports commentary"],
answer: 2,
explain: "A cloud security audit independently examines controls and integration including VPCs and gateways.",
tags: ["cloud", "controls"]
},
{
type: "mcq",
q: "Spreading an application across multiple Availability Zones within AWS Regions, each with redundant power, networking, and connectivity over dedicated fiber within 60 miles (100 km), achieves what?",
options: ["Single point of failure", "Planned downtime", "Manual paper backup", "Permanent outage", "High availability across zones"],
answer: 4,
explain: "Multi-AZ partitioning gives availability, fault tolerance, and scalability against outages and disasters.",
tags: ["cloud", "availability"]
},
{
type: "mcq",
q: "API keys, passwords, certificates, encryption keys, and tokens passed between microservices must not be hard-coded. What central capability manages, audits, replicates, versions, and encrypts them?",
options: ["Sticky notes", "Secrets management", "Public posting", "Email forwarding", "Spreadsheets"],
answer: 1,
explain: "Secrets management centralizes microservice secrets instead of embedding them in code.",
tags: ["cloud", "secrets"]
},
{
type: "mcq",
q: "Which secrets-management feature pins a secret to a specific code version such as v3.2?",
options: ["Default plaintext", "No logging", "Manual paper logs", "Secret-specific versioning", "Single-copy deletion"],
answer: 3,
explain: "Secret-specific versioning binds secrets to code versions like v3.2.",
tags: ["cloud", "secrets"]
},
{
type: "mcq",
q: "Which secrets-management feature encrypts data in transit and at rest by default?",
options: ["AES-256 encryption", "No encryption", "ROT-13", "Plain HTTP", "Open broadcast"],
answer: 0,
explain: "Default encryption uses AES-256 keys for transit and rest.",
tags: ["cloud", "secrets"]
},
{
type: "mcq",
q: "Which storage control enforces what actions such as editing, deleting, or copying may be taken on stored data?",
options: ["Replication", "Segmentation", "Permissions", "Deprovisioning", "Sandboxing"],
answer: 2,
explain: "Storage permissions govern allowed actions on stored data.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "Which storage control encrypts data at rest in the cloud and keeps multiple copies across Regions and zones?",
options: ["Plaintext with single copy", "Public sharing with no backup", "Paper filing with no copies", "Deletion with no recovery", "Encryption with replication for high availability"],
answer: 4,
explain: "Encryption protects data at rest while replication guards against loss.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "A VPC with a public subnet for web servers and a separate private subnet for back-end servers illustrates which network control?",
options: ["Single flat network", "Public and private subnets", "No subnets", "Public everything", "Private nothing"],
answer: 1,
explain: "Public and private subnets separate public-facing apps from inaccessible back ends.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "Creating segments so only designated endpoints in approved zones can reach services illustrates which network control?",
options: ["Consolidation", "Broadcast flooding", "Open peering", "Segmentation", "Flat addressing"],
answer: 3,
explain: "Segmentation enforces permitted-service rules between accessible zones.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "Automated checking of APIs for authentication, authorization, encryption, availability, and policy compliance illustrates which network control?",
options: ["API inspection and integration", "Manual paper review", "Ignoring APIs", "Disabling encryption", "Skipping authorization"],
answer: 0,
explain: "API inspection and integration services automate those API assurance checks.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "Grouping compute resources into logical perimeters, removing resources when unneeded, distinguishing cloud-app instances, and attaching endpoint access policies describe which compute controls?",
options: ["No groups, no cleanup, no awareness, no policies", "Single group with permanent resources", "Security groups, dynamic resource allocation, instance awareness, and VPC endpoints", "Open access with no endpoints", "Manual servers with no virtualization"],
answer: 2,
explain: "Those four compute controls segment resources, deprovision waste, differentiate instances, and gate endpoints.",
tags: ["cloud", "functional-areas"]
},
{
type: "mcq",
q: "Keeping highly regulated data in private infrastructure while storing less-sensitive data publicly, avoiding a single ransomware failure point, describes which hybrid advantage?",
options: ["Single-copy risk", "Public-only exposure", "Private-only stagnation", "No compliance benefit", "Hybrid cloud security advantages"],
answer: 4,
explain: "Hybrid clouds split sensitivity tiers, reduce single points of failure, and aid sovereignty compliance.",
tags: ["cloud", "hybrid"]
},
{
type: "mcq",
q: "Which set lists recommended hybrid-cloud practices from the chapter?",
options: ["Disable encryption, manage manually, skip scans, expose endpoints, trust everything", "Encrypt and inspect inter-cloud traffic, automate aligned configurations with monitoring, scan regularly, secure endpoints, enforce zero-trust", "Use one password everywhere with no audits", "Share keys publicly with no monitoring", "Remove all segmentation"],
answer: 1,
explain: "Encryption plus inspection, automation, scans, endpoint security, and zero-trust are the listed practices.",
tags: ["cloud", "hybrid"]
},
{
type: "mcq",
q: "Managing and presenting computer resources by function without regard to physical layout describes what?",
options: ["Paper filing", "Manual labor", "Postal delivery", "Virtualization", "Analog recording"],
answer: 3,
explain: "Virtualization abstracts function from physical layout and location.",
tags: ["virtualization", "concepts"]
},
{
type: "mcq",
q: "A simulated software-based computer running a guest OS under a VM monitor on a host system describes what?",
options: ["Virtual machine with host and guest systems", "Physical-only server with no software", "Paper form with no computer", "Analog phone with no OS", "Bare cable with no endpoints"],
answer: 0,
explain: "A VM emulates a computer while host and guest systems divide hardware and virtual OS roles.",
tags: ["virtualization", "concepts"]
},
{
type: "mcq",
q: "IBM first developed virtualization in the 1960s for mainframe contexts, and typical servers use only 10-15 percent of capacity. What does this support?",
options: ["Banning all VMs", "Requiring one server per user", "Consolidating multiple physical servers into VMs on one host", "Removing all memory", "Ending cloud computing"],
answer: 2,
explain: "Low utilization plus mature virtualization justifies consolidating servers into shared-host VMs.",
tags: ["virtualization", "concepts"]
},
{
type: "mcq",
q: "Which hypervisor runs directly on hardware and is also called native or bare-metal?",
options: ["Type II", "Type III", "Type IV", "Type V", "Type I"],
answer: 4,
explain: "Type I hypervisors run on hardware; Type II runs on a host OS like an application.",
tags: ["virtualization", "hypervisor"]
},
{
type: "mcq",
q: "A reduced virtualization instance holding only an application's needed binaries and libraries, sharing some files, starting fast, and moving easily, describes what?",
options: ["Full mainframe", "Containerization", "Paper archive", "Analog tape", "Bare cable"],
answer: 1,
explain: "Containers skip full guest OS startup, cutting storage and RAM while staying portable.",
tags: ["virtualization", "containers"]
},
{
type: "mcq",
q: "Running a user's desktop inside a remote VM on a server with centralized management and access from any capable computer describes what?",
options: ["VPN", "VLAN", "SAN", "VDI", "NAS"],
answer: 3,
explain: "Virtual desktop infrastructure hosts desktops remotely, as in Linux desktops reached from a Mac.",
tags: ["virtualization", "vdi"]
},
{
type: "mcq",
q: "Logically grouping users who are attached to different physical switches, and the hours of per-VM switch-port reconfiguration when VMs migrate, describe which networking pair?",
options: ["VLAN grouping with a physical-network bottleneck that SDN addresses", "Postal zones with mail delays", "Radio stations with static", "Highways with toll booths", "Libraries with book carts"],
answer: 0,
explain: "VLANs group users logically, but VM migration forces repeated port reconfiguration on traditional networks.",
tags: ["virtualization", "sdn"]
},
{
type: "mcq",
q: "Separating one or more SDN servers doing routing and security checks from forwarding devices managed through flow tables over a standardized API describes what?",
options: ["Paper versus scissors separation", "Ink versus toner separation", "Control plane versus data plane separation", "Keyboard versus mouse separation", "Screen versus printer separation"],
answer: 2,
explain: "The SDN controller approves flows, computes routes, and programs switch flow tables via API.",
tags: ["virtualization", "sdn"]
},
{
type: "mcq",
q: "Which set lists SDN security benefits named in the chapter?",
options: ["Removing all firewalls and monitors", "Disabling encryption everywhere", "Blocking all APIs", "Ending all logging", "Simpler VLAN extension beyond a building, forcing traffic through a firewall, and single-point capture for NIDS/NIPS"],
answer: 4,
explain: "SDN can extend VLANs securely, route traffic through firewalls, and centralize intrusion capture.",
tags: ["virtualization", "sdn"]
},
{
type: "mcq",
q: "A virtualized service connecting and extending enterprise WANs over large distances with software-based real-time adaptation describes what?",
options: ["SDN", "SD-WAN", "SDV", "VDI", "VLAN"],
answer: 1,
explain: "SD-WAN virtualizes WAN connectivity to solve traditional WAN integration challenges.",
tags: ["virtualization", "sdwan"]
},
{
type: "mcq",
q: "A framework automating threat-response adjustments, in-line tool traffic modes, and IT operations through programs built on RESTful GET, PUT, POST, and DELETE calls describes what?",
options: ["SDN", "SD-WAN", "VDI", "SDV", "VLAN"],
answer: 3,
explain: "Software-defined visibility automates security and network functions via RESTful APIs called the backbone of the Internet.",
tags: ["virtualization", "sdv"]
},
{
type: "mcq",
q: "Making new VMs available fast, expanding RAM or disk on demand, moving VMs without user interruption via shared-storage live migration, and shifting loaded VMs to bigger hosts describe which advantages?",
options: ["Host availability and elasticity, uninterrupted access, and load balancing", "Higher costs and longer outages", "Slower provisioning and fixed capacity", "Mandatory downtime and manual moves", "Single-server fragility"],
answer: 0,
explain: "Rapid provisioning, elasticity, live migration, and load balancing are the listed virtualization advantages.",
tags: ["virtualization", "advantages"]
},
{
type: "mcq",
q: "After consolidating many VMs onto one physical server, what bandwidth upgrade may the host need?",
options: ["A dial-up modem", "No network connection", "A 10 Gbps or even 100 Gbps Ethernet card", "A serial cable", "A postage stamp"],
answer: 2,
explain: "One host now carries traffic once spread across many servers, requiring 10 or 100 Gbps links.",
tags: ["virtualization", "advantages"]
},
{
type: "mcq",
q: "Testing patches in a VM, saving restorable snapshots, attacking one VM from another to test controls, isolating VMs, and detonating suspicious files in a VM describe which advantages?",
options: ["Ignoring updates and deleting backups", "Merging all VMs into one", "Disabling all isolation", "Running malware on production hosts", "Security testing, snapshots, control testing, segregation, and sandboxing"],
answer: 4,
explain: "Those five practices let teams validate updates, roll back states, probe defenses, isolate risks, and detonate malware safely.",
tags: ["virtualization", "security-advantages"]
},
{
type: "mcq",
q: "Modern malware may refuse to run or self-destruct when it detects a sandbox. What does this indicate?",
options: ["Sandboxes guarantee infections", "Threat actors know sandboxes signal analyst examination", "Malware loves analysis", "Snapshots attract malware", "Isolation spreads infections"],
answer: 1,
explain: "Sandbox-aware malware hides when execution suggests a security professional is watching.",
tags: ["virtualization", "security-advantages"]
},
{
type: "mcq",
q: "A compromised hypervisor endangering many guests, incompatible legacy tools, missing VM-to-VM separation, breakout to the host OS, and uncleared shared hardware describe which risk set?",
options: ["Perfect virtual safety with no risks", "Faster hardware with no flaws", "Stronger passwords with no attacks", "Hypervisor compromise, tool incompatibility, VM-to-VM threats, VM escape, and resource reuse", "Larger disks with no failures"],
answer: 3,
explain: "Those five items are the chapter's virtualized-environment security concerns including breakout and reuse.",
tags: ["virtualization", "risks"]
},
{
type: "mcq",
q: "Widespread forgotten VMs with unpatched dormant guests, countered by audits, naming conventions, cleanup, and a manager dashboard showing CPU, memory, and datastore latency, describe what pair?",
options: ["VM sprawl and sprawl avoidance", "Perfect inventory with no action", "Faster servers with no guests", "Stronger passwords with no VMs", "Larger disks with no alerts"],
answer: 0,
explain: "Sprawl creates stale guests; audits, naming, cleanup, and VMM dashboards counter it.",
tags: ["virtualization", "sprawl"]
},
{
type: "mcq",
q: "Which container and host-hardening practices does the chapter recommend?",
options: ["Run everything as root with untrusted images and no policies", "Disable all access controls", "Run container processes with nonprivileged accounts, use trusted images, harden hosts, and apply SELinux ACLs and policies", "Share passwords publicly", "Remove all hardening tools"],
answer: 2,
explain: "Nonprivileged accounts, trusted images, host hardening, and SELinux controls protect containers.",
tags: ["virtualization", "containers"]
},
{
type: "mcq",
q: "Which Linux security architecture from NSA kernel patches defines access lists for applications, processes, and files and enforces them with policies?",
options: ["SD-WAN", "CASB", "SASE", "VDI", "SELinux"],
answer: 4,
explain: "Security-Enhanced Linux gives administrators policy-based control over system access.",
tags: ["virtualization", "selinux"]
},
{
type: "multi",
q: "Which three are listed cloud cost-saving factors? (Select 3)",
options: ["Elasticity and scalability", "Pay-per-use", "On demand", "Mandatory hardware hoarding", "Resiliency"],
answer: [0, 1, 2],
explain: "Elasticity, pay-per-use, and on-demand reduce costs; resiliency is a fourth factor while hoarding is not.",
tags: ["cloud", "cost-savings"]
},
{
type: "multi",
q: "Which three locations match their examples? (Select 3)",
options: ["On-premises: campus desktop and LAN data center", "Fog: automated guided vehicles between source and cloud", "Edge: IoT device at the data source", "Off-premises: employee lunch menu", "Cloud: office parking lot"],
answer: [0, 1, 2],
explain: "Campus, shop-floor fog, and source-edge IoT are the table's location examples.",
tags: ["cloud", "locations"]
},
{
type: "multi",
q: "Which three belong in the SASE technology set? (Select 3)",
options: ["SWG", "CASB", "ZTA", "Postal service", "WAN"],
answer: [0, 1, 2],
explain: "SWG, CASB, and ZTA join WAN in SASE; SSE drops the WAN component.",
tags: ["cloud", "sase"]
},
{
type: "multi",
q: "Which three are virtualization security advantages? (Select 3)",
options: ["Testing updates in a VM", "Snapshots for rollback", "Sandboxing suspicious files", "Sharing passwords publicly", "Letting VMs escape freely"],
answer: [0, 1, 2],
explain: "Update testing, snapshots, and sandboxing protect production; sharing and escape are risks.",
tags: ["virtualization", "security-advantages"]
},
{
type: "multi",
q: "Which three are VM sprawl-avoidance suggestions? (Select 3)",
options: ["Regular audits for unneeded VMs", "Good naming conventions", "Periodic cleanup of VMs", "Creating VMs with no tracking", "Ignoring dormant guests"],
answer: [0, 1, 2],
explain: "Audits, naming, and cleanup plus a VM manager dashboard counter sprawl.",
tags: ["virtualization", "sprawl"]
},
{
type: "tf",
q: "A community cloud is open only to specific organizations that have common concerns.",
answer: true,
explain: "Community clouds restrict access to organizations with shared concerns.",
tags: ["cloud", "types"]
},
{
type: "tf",
q: "Edge computing is performed at or very near the source of the data instead of relying on the cloud or on-premises processing.",
answer: true,
explain: "Edge runs at or near the source such as an IoT device.",
tags: ["cloud", "locations"]
},
{
type: "tf",
q: "Serverless means cloud networks contain no servers at all.",
answer: false,
explain: "Servers still exist; the provider invisibly handles their provisioning and management.",
tags: ["cloud", "architecture"]
},
{
type: "tf",
q: "A Type I hypervisor runs directly on the computer's hardware.",
answer: true,
explain: "Type I is native/bare-metal; Type II runs on a host OS.",
tags: ["virtualization", "hypervisor"]
},
{
type: "tf",
q: "VM escape means a VM breaks out of containment and directly interacts with the host OS.",
answer: true,
explain: "Escape protection must block direct VM-to-host interaction.",
tags: ["virtualization", "risks"]
},
{
type: "tf",
q: "SSE includes WAN technologies alongside SWG, CASB, and ZTA.",
answer: false,
explain: "SSE is the SASE security-only subset; WAN belongs to full SASE.",
tags: ["cloud", "sase"]
},
{
type: "fill",
q: "The NIST model describes cloud as on-demand network access to a shared pool of _____ computing resources.",
answer: "configurable",
explain: "Configurable resources such as networks, servers, storage, and applications define the NIST model.",
tags: ["cloud", "concepts"]
},
{
type: "fill",
q: "A _____ gateway connects VPCs, data centers, offices, and gateways into one managed hub-and-spoke source.",
answer: "transit",
explain: "The transit gateway consolidates connectivity with routing and security control.",
tags: ["cloud", "architecture"]
},
{
type: "fill",
q: "A _____ broker resides between on-premises and cloud infrastructure to enforce encryption and DLP policies.",
answer: "CASB",
explain: "The cloud access security broker (CASB) gates enterprise data in the cloud.",
tags: ["cloud", "casb"]
},
{
type: "fill",
q: "An _____ Zone is one or more AWS data centers with redundant power, networking, and connectivity.",
answer: "Availability",
explain: "Availability Zones within Regions enable highly available multi-zone designs.",
tags: ["cloud", "availability"]
},
{
type: "fill",
q: "A _____ hypervisor runs on the host operating system like a regular application.",
answer: "Type II",
explain: "Type II hypervisors sit atop the host OS rather than directly on hardware.",
tags: ["virtualization", "hypervisor"]
},
{
type: "fill",
q: "_____ saves a VM's state so it can later return to that earlier condition.",
answer: "snapshot",
explain: "Snapshots capture VM state for rollback after extensive changes.",
tags: ["virtualization", "security-advantages"]
},
{
type: "match",
q: "Match each cloud type to its description.",
pairs: [
{ item: "Public cloud", match: "Open to all users via the Internet" },
{ item: "Community cloud", match: "Limited to organizations with common concerns" },
{ item: "Private cloud", match: "Maintained on a private network" },
{ item: "Hybrid cloud", match: "Public plus private combined" }
],
answer: undefined,
explain: "Open, shared-concern, private-network, and combined models define the four types.",
tags: ["cloud", "types"]
},
{
type: "match",
q: "Match each computing location to its example.",
pairs: [
{ item: "On-premises", match: "Campus desktop and LAN data center" },
{ item: "Off-premises", match: "Third-party remote backup facility" },
{ item: "Fog", match: "Shop-floor automated guided vehicles" },
{ item: "Edge", match: "IoT device at the data source" }
],
answer: undefined,
explain: "Campus, third-party, between-source-and-cloud, and at-source place each location.",
tags: ["cloud", "locations"]
},
{
type: "match",
q: "Match each service model to its role.",
pairs: [
{ item: "SaaS", match: "Hosted software via browser" },
{ item: "PaaS", match: "Development platform and middleware" },
{ item: "IaaS", match: "Raw compute, storage, and network" },
{ item: "SECaaS", match: "Cloud intrusion detection and SIEM" }
],
answer: undefined,
explain: "Software, platform, raw infrastructure, and security services layer the models.",
tags: ["cloud", "models"]
},
{
type: "match",
q: "Match each cloud security technology to its function.",
pairs: [
{ item: "Cloud firewall", match: "Virtual traffic examination" },
{ item: "SWG", match: "URL monitoring with DLP and SIEM alerts" },
{ item: "CASB", match: "Policy gatekeeper to the cloud" },
{ item: "SASE", match: "Identity-based combined service edge" }
],
answer: undefined,
explain: "Virtual firewalling, gateway inspection, brokerage, and combined edge stack defenses.",
tags: ["cloud", "security-tech"]
},
{
type: "match",
q: "Match each responsibility group to its duties.",
pairs: [
{ item: "User responsibility", match: "Information, devices, accounts" },
{ item: "Varies by model", match: "Apps, OS, network controls, directories" },
{ item: "Cloud responsibility", match: "Physical hosts, network, datacenter" },
{ item: "Shared risk", match: "Confusion causing misconfiguration" }
],
answer: undefined,
explain: "User, varying, and provider duties split the matrix while confusion creates risk.",
tags: ["cloud", "responsibility"]
},
{
type: "match",
q: "Match each secrets-management feature to its behavior.",
pairs: [
{ item: "Versioning", match: "Pin secrets to code like v3.2" },
{ item: "Audit logging", match: "Record every interaction" },
{ item: "Default encryption", match: "AES-256 in transit and at rest" },
{ item: "Replication", match: "Limited automated regional copies" }
],
answer: undefined,
explain: "Version pins, logs, encryption, and replication secure microservice secrets.",
tags: ["cloud", "secrets"]
},
{
type: "match",
q: "Match each virtualization term to its meaning.",
pairs: [
{ item: "Type I hypervisor", match: "Runs directly on hardware" },
{ item: "Type II hypervisor", match: "Runs on a host OS" },
{ item: "Container", match: "App plus needed binaries and libraries" },
{ item: "VDI", match: "Desktop inside a remote VM" }
],
answer: undefined,
explain: "Hardware-direct, host-based, reduced-instance, and remote-desktop define the set.",
tags: ["virtualization", "concepts"]
},
{
type: "match",
q: "Match each infrastructure-as-code term to its job.",
pairs: [
{ item: "SDN", match: "Separates control from data plane" },
{ item: "SD-WAN", match: "Virtualizes WAN over distance" },
{ item: "SDV", match: "Automates functions via APIs" },
{ item: "VLAN", match: "Logically groups network users" }
],
answer: undefined,
explain: "Control separation, WAN virtualization, API automation, and logical grouping stack the model.",
tags: ["virtualization", "sdn"]
}
]
});
