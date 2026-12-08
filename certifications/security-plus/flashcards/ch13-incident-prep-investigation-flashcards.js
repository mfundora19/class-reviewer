window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 13: Incident Preparation and Investigation",
items: [
{
front: "Business continuity in one line?",
back: "An organization's ability to maintain operations and services during a disruptive event or major disaster.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "Business continuity plan (BCP)?",
back: "Strategic document providing alternative modes of operation for activities whose interruption could cause significant enterprise loss; includes threat exposure, procedures, and testing.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "Four BCP elements?",
back: "High availability, scalability, diversity, and flexibility for on-premises and cloud resources.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "Succession planning?",
back: "Determining in advance who is authorized to take over if a key employee becomes incapacitated or dies.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "Scalability and diversity in a BCP?",
back: "Scalability covers increased future capacity, not just today; diversity adds different technologies, vendors, controls, and cryptographic solutions.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "COOP?",
back: "Continuity of operation planning: federal initiative using an all-hazards approach to keep critical functions going, including personnel and resource relocation.",
tags: ["security-plus", "incident-prep", "coop"]
},
{
front: "Business impact analysis (BIA)?",
back: "Identifies business processes and functions and quantifies the impact of losing them, grounding a functional recovery plan.",
tags: ["security-plus", "incident-prep", "bia"]
},
{
front: "BIA impact categories?",
back: "Property, finance, safety, reputation, and human life and well-being; examine every site, not just headquarters.",
tags: ["security-plus", "incident-prep", "bia"]
},
{
front: "Mission-essential function vs critical system?",
back: "Mission-essential function is the core purpose (a hospital delivering healthcare); critical systems support it (an emergency-room facility) without being the purpose.",
tags: ["security-plus", "incident-prep", "bia"]
},
{
front: "Single point of failure?",
back: "A component or entity whose failure disables the entire system; minimizing them keeps systems running with little downtime.",
tags: ["security-plus", "incident-prep", "bia"]
},
{
front: "Availability tiers and yearly downtimes?",
back: "90% 36.5 days; 99% 3.65 days; 99.9% 8.76 h; 99.99% 52.56 min; 99.999% 5.26 min; 99.9999% 31.5 s.",
tags: ["security-plus", "incident-prep", "availability"]
},
{
front: "Privacy impact assessment?",
back: "Examines what PII is collected, why, and safeguards on access, sharing, and storage; a threshold assessment decides if one is required.",
tags: ["security-plus", "incident-prep", "bia"]
},
{
front: "Disaster recovery plan (DRP)?",
back: "IT-focused subset of the BCP: written plan for restoring IT functions and services after a significant disruption.",
tags: ["security-plus", "incident-prep", "drp"]
},
{
front: "Restoration order factors?",
back: "Dependencies (network before dependent apps), mission-essential and high-availability systems first, and temporary alternative business practices with backlog limits.",
tags: ["security-plus", "incident-prep", "drp"]
},
{
front: "Incident response plan and process?",
back: "Written instructions for reacting to incidents; steps: preparation, detection, analysis, containment, eradication, recovery, lessons learned.",
tags: ["security-plus", "incident-prep", "ir-process"]
},
{
front: "Detection vs analysis vs containment?",
back: "Detection decides an event is an incident; analysis gathers tool data for indicators of compromise; containment limits damage and isolates systems.",
tags: ["security-plus", "incident-prep", "ir-process"]
},
{
front: "Eradication vs recovery vs lessons learned?",
back: "Eradication finds the cause and removes damaging systems; recovery restores operation once no threat remains; lessons learned documents and improves defenses.",
tags: ["security-plus", "incident-prep", "ir-process"]
},
{
front: "Incident response plan contents?",
back: "Definitions of incident types, the response team (technical plus PR and managers with clear roles), and reporting requirements with stakeholders across operations, legal, technical, finance, and HR.",
tags: ["security-plus", "incident-prep", "ir-plan"]
},
{
front: "Tabletop vs walkthrough?",
back: "Tabletop: monthly 30-minute informal scenario discussion. Walkthrough: IT staff review steps, targeting systems that attackers may hit, to find omissions and false assumptions.",
tags: ["security-plus", "incident-prep", "testing"]
},
{
front: "Simulation vs fail over vs parallel processing?",
back: "Simulation: hands-on realistic scenario testing each step. Fail over: temporarily switch to backups to verify takeover. Parallel processing: same test in multiple environments.",
tags: ["security-plus", "incident-prep", "testing"]
},
{
front: "MITRE ATT&CK?",
back: "Knowledge base of attacker techniques, broken down and classified, focusing on how attackers interact with systems rather than tools or malware; techniques sit inside explanatory tactics.",
tags: ["security-plus", "incident-prep", "frameworks"]
},
{
front: "Diamond Model of Intrusion Analysis?",
back: "Framework for examining network intrusions via four linked elements: adversary, infrastructure, capability, and victim.",
tags: ["security-plus", "incident-prep", "frameworks"]
},
{
front: "Cyber Kill Chain stages?",
back: "Reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives; disrupting an early stage is most effective and cheapest.",
tags: ["security-plus", "incident-prep", "kill-chain"]
},
{
front: "Weaponization vs delivery vs exploitation?",
back: "Weaponization combines exploit and backdoor into a payload; delivery sends it via email, web, or USB; exploitation executes code through the vulnerability.",
tags: ["security-plus", "incident-prep", "kill-chain"]
},
{
front: "Kill Chain origin?",
back: "Introduced by Lockheed Martin researchers in 2011; Lockheed Martin later trademarked the term.",
tags: ["security-plus", "incident-prep", "frameworks"]
},
{
front: "Capacity planning and its three areas?",
back: "Forecasting future resource needs against current maximum capacity; covers people, technology, and infrastructure to avoid over- and underprovisioning.",
tags: ["security-plus", "resilience", "capacity"]
},
{
front: "Platform diversity vs equipment redundancy?",
back: "Diversity uses different devices to host a service; redundancy adds extra components for resilience and a smaller mean time to recovery, sometimes zero.",
tags: ["security-plus", "resilience", "redundancy"]
},
{
front: "Server clustering?",
back: "Combining servers to appear as one resource, with a public client connection and a private server-to-server link, optionally sharing disk.",
tags: ["security-plus", "resilience", "clustering"]
},
{
front: "Asymmetric vs symmetric clusters?",
back: "Asymmetric: standby does nothing until failover. Symmetric: every server works and survivors absorb the failed server's load.",
tags: ["security-plus", "resilience", "clustering"]
},
{
front: "Clustering vs load balancing?",
back: "Clustering unites servers as one entity for redundancy; load balancing spreads workloads for performance.",
tags: ["security-plus", "resilience", "clustering"]
},
{
front: "HDD vs SSD?",
back: "HDDs use spinning platters, heads, and motors; SSDs store data on chips with no moving parts, resisting failure better. Servers often boot SSD, store data HDD.",
tags: ["security-plus", "resilience", "drives"]
},
{
front: "MTTR and its R variants?",
back: "Mean time to repair: average time to restore a failed component to working order and production; meaningless for an unrepairable drive. R can mean repair, recovery, respond, or resolve.",
tags: ["security-plus", "resilience", "mtbf-mttr"]
},
{
front: "MTBF definition and example?",
back: "Average operating time until a component fails and must be replaced: total operating time divided by failures; 15,400 drives x 1,000 hours with 11 failures gives about 1.4 million hours.",
tags: ["security-plus", "resilience", "mtbf-mttr"]
},
{
front: "MTBF fleet math and caution?",
back: "1,000 drives at 1.4M-hour MTBF implies one failure per 58 days, 19 over three years; MTBF is statistical and never predicts one unit's life.",
tags: ["security-plus", "resilience", "mtbf-mttr"]
},
{
front: "RAID basics?",
back: "Multiple drives for reliability and performance via OS-level software or a hardware controller; fake RAID is proprietary BIOS-assisted software RAID.",
tags: ["security-plus", "resilience", "raid"]
},
{
front: "RAID 0?",
back: "Striping data sections across drives for speed with no fault tolerance; suits noncritical high-speed work like image or video editing.",
tags: ["security-plus", "resilience", "raid"]
},
{
front: "RAID 1 and disk duplexing?",
back: "Mirroring keeps exact duplicates through one controller for mission-critical or two-drive servers; duplexing adds a separate controller per disk against controller failure.",
tags: ["security-plus", "resilience", "raid"]
},
{
front: "RAID 5 and nested RAID?",
back: "RAID 5 distributes parity across all drives for balanced file and application servers; nested RAID 10 combines levels 0 and 1 over disks or arrays. RAID is not a backup.",
tags: ["security-plus", "resilience", "raid"]
},
{
front: "SAN and multipath?",
back: "A SAN is dedicated high-speed network storage appearing as one local pool; multipath adds physical paths so failures redirect and load spreads for speed.",
tags: ["security-plus", "resilience", "san"]
},
{
front: "Redundant networks?",
back: "Background replication keeps a live copy current, then launches transparently in disaster; options include multiple ISPs with diverse fiber, NIC teaming up to 32 adapters, standby failover ports, load balancers, and SDN multipath.",
tags: ["security-plus", "resilience", "networks"]
},
{
front: "Dual power supplies and managed PDUs?",
back: "Critical devices carry two supplies so one takes over; managed PDUs distribute power through multiple outputs to racks.",
tags: ["security-plus", "resilience", "power"]
},
{
front: "Off-line vs on-line UPS?",
back: "Off-line is cheap standby switching in within milliseconds; on-line always runs from its battery while mains charge it, cleaning power and acting as a surge protector.",
tags: ["security-plus", "resilience", "power"]
},
{
front: "UPS shutdown duties and generators?",
back: "A UPS notifies admins and users, blocks new logons, disconnects users, and shuts down servers; longer outages use diesel, natural-gas, or propane generators with automatic transfer switches.",
tags: ["security-plus", "resilience", "power"]
},
{
front: "Hot vs warm vs cold sites?",
back: "Hot duplicates production with live links and restores within an hour; warm has equipment but needs connections and backups, taking half a day or more; cold offers only space. Annual contracts cover services.",
tags: ["security-plus", "resilience", "sites"]
},
{
front: "Geographic dispersal and cloud resilience?",
back: "Spread sites across regions against regional disasters; in cloud use high availability across zones and multicloud systems so one provider failure never stops the business.",
tags: ["security-plus", "resilience", "cloud"]
},
{
front: "RPO vs RTO?",
back: "RPO is the maximum tolerable time between copies (one hour means copying hourly); RTO is the time needed to recover the copied data (such as 10 minutes).",
tags: ["security-plus", "resilience", "data-copies"]
},
{
front: "Backup vs replication?",
back: "Backups are scheduled single events, often nightly, for archival with long recovery; replication continuously copies via snapshots or journaling for immediate mission-critical recovery at higher cost.",
tags: ["security-plus", "resilience", "data-copies"]
},
{
front: "Snapshot vs journaling and 3-2-1?",
back: "Snapshots capture repeated point-in-time pictures; journaling copies on every change. Home backups follow 3-2-1: three copies besides the original, two media types, one offsite.",
tags: ["security-plus", "resilience", "data-copies"]
},
{
front: "Root-cause analysis (RCA)?",
back: "Discovering the origin of a security event, beyond results and attacker actions, to prevent recurrence and support compliance.",
tags: ["security-plus", "investigation", "rca"]
},
{
front: "Firewall vs IDS/IPS logs?",
back: "Firewall logs record incoming, outgoing, denied, and permitted traffic to spot probes and weak rules; IDS/IPS logs record suspicious behavior and attacks plus IPS countermeasures.",
tags: ["security-plus", "investigation", "logs"]
},
{
front: "Application logs and dump files?",
back: "Application logs expose app-focused attacks; a dump file snapshots the running process and loaded modules at a point in time.",
tags: ["security-plus", "investigation", "logs"]
},
{
front: "Endpoint and OS-specific logs?",
back: "Endpoint logs cover system events, installs, removable media, registry changes, logins, and sessions; OS logs add operational events and audit records of authentication, access, policy, accounts, and privilege use.",
tags: ["security-plus", "investigation", "logs"]
},
{
front: "Network and metadata logs?",
back: "Network logs from routers and switches describe traffic; metadata logs hold data about data.",
tags: ["security-plus", "investigation", "logs"]
},
{
front: "Three log-management problems?",
back: "Many devices interpreting events differently, huge volumes including unrelated events, and differing formats capturing different data.",
tags: ["security-plus", "investigation", "logs"]
},
{
front: "SIEM and network monitors?",
back: "SIEM fuses real-time monitoring with analysis and dashboards of alerts, trends, sensitivity, and correlation; NetFlow samples Cisco sessions, sFlow statistically samples captured packets, IPFIX adds SNMP integration.",
tags: ["security-plus", "investigation", "monitoring"]
},
{
front: "Digital forensics vs e-discovery?",
back: "Forensics retrieves hidden, altered, or deleted technology evidence; e-discovery electronically searches and exchanges documents for trial discovery, which dates to 1938 and prevents trial by ambush.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Five forensics steps in order?",
back: "Secure the scene, preserve the evidence, document chain of custody, examine the evidence, generate a report.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Secure the scene and preserve evidence?",
back: "Act immediately before operation overwrites data; document surroundings, tag cables, take custody. Bag and tag items with description, number, date, and location using tamper-evident seals with sequential numbering.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Legal hold caution?",
back: "A legal hold bars modifying or destroying identified data; overly broad holds retain millions of useless messages or lock away needed devices, so filter to relevant data.",
tags: ["security-plus", "investigation", "chain"]
},
{
front: "Chain of custody and provenance?",
back: "Provenance documents evidence control from the start; the chain records serials, handlers, durations, shipping, and transfers. Gaps can get cases dismissed.",
tags: ["security-plus", "investigation", "chain"]
},
{
front: "Mirror-image backup vs standard copy?",
back: "Evidence-grade bit-stream backups replicate every sector including hidden areas and swap or pagefiles; ordinary copies miss data and can alter file dates, tainting evidence.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Forensics toolset?",
back: "Suites EnCase and FTK Imager, memdump, WinHex, Autopsy, and costly forensic workstations with fast ports and hot-swap bays for multiple drives.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Mobile-device evidence?",
back: "Call detail records, GPS location and activity, app data with media and contacts, SMS texts, and photos or videos.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Order of volatility?",
back: "1 registers and CPU cache; 2 routing tables, ARP, processes, kernel, RAM; 3 temporary file systems; 4 hard drive; 5 remote logging; 6 physical configuration and topology; 7 archival media.",
tags: ["security-plus", "investigation", "volatility"]
},
{
front: "Volatility priorities and metadata?",
back: "Capture the two most volatile levels first, then the hard drive before remote logging; metadata reveals file type, authorship, edit history, and creation or access times.",
tags: ["security-plus", "investigation", "volatility"]
},
{
front: "Forensics reporting?",
back: "A detailed written description of acquisition and analysis steps plus uncovered evidence; suites can generate it automatically.",
tags: ["security-plus", "investigation", "forensics"]
},
{
front: "Decommissioned-router lesson?",
back: "Secondhand routers kept customer data, trusted-connection credentials, app details, auth keys, and VPN material; sanitize network hardware completely before resale or decommissioning.",
tags: ["security-plus", "incident-prep", "sanitization"]
},
{
front: "Small-business cyberattack stat?",
back: "Over half of small businesses lack an attack-response plan, and about 60 percent of small companies hit by a cyberattack close within six months.",
tags: ["security-plus", "incident-prep", "bcp"]
},
{
front: "Offsite salt-mine backup example?",
back: "A Kansas salt facility 650 feet underground with constant climate guards film-industry archives against natural and human-made disasters.",
tags: ["security-plus", "resilience", "data-copies"]
},
{
front: "Two Rights and a Wrong: preparatory trap?",
back: "The Cyber Kill Chain is stages of attack, not a knowledge base of techniques; that description belongs to MITRE ATT&CK.",
tags: ["security-plus", "incident-prep", "frameworks"]
},
{
front: "Two Rights and a Wrong: redundancy trap?",
back: "Clustering unites servers as one entity; distributing workloads is load balancing, and MTTR is meaningless for unrepairable drives.",
tags: ["security-plus", "resilience", "clustering"]
},
{
front: "Two Rights and a Wrong: forensics trap?",
back: "Securing the scene is first, not preserving evidence; e-discovery is electronic document search and chain of custody proves controlled handling.",
tags: ["security-plus", "investigation", "forensics"]
}
]
});
