window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 13: Incident Preparation and Investigation",
items: [
{
type: "mcq",
q: "Which definition of business continuity matches the chapter?",
options: ["A marketing plan for selling products after a disaster", "A promise to double profits every year", "A schedule for repainting office buildings", "An organization's ability to maintain operations and services during a disruptive event or major disaster", "A promise that disasters will never happen"],
answer: 3,
explain: "Business continuity is maintaining operations and services through disruptive events.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "Which definition of a business continuity plan (BCP) matches the chapter?",
options: ["A strategic document providing alternative modes of operation for business activities whose interruption could cause significant enterprise loss", "A daily employee lunch menu", "A list of office furniture suppliers", "A vacation schedule for executives", "A catalog of company holiday parties"],
answer: 0,
explain: "A BCP strategically defines alternate operations for loss-critical activities.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "Which of the following is NOT listed as an element of a BCP?",
options: ["Diversity", "Flexibility for on-premises and cloud resources", "Simplicity", "High availability", "Scalability"],
answer: 2,
explain: "BCP elements are high availability, scalability, diversity, and on-premises/cloud flexibility.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "A BCP includes succession planning. What does succession planning determine in advance?",
options: ["Which vendor caters company events", "What color to paint the lobby", "Who gets the largest office", "Which holidays the company observes", "Who is authorized to take over if a key employee becomes incapacitated or dies"],
answer: 4,
explain: "Succession planning pre-authorizes replacements for incapacitated or deceased key staff.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "Why must a BCP address scalability?",
options: ["Because lunch breaks must shorten", "Because organizations grow, so the plan must cover increased capacity rather than only the organization as it exists today", "Because printers need bigger paper trays", "Because executives want larger desks", "Because parking lots must shrink"],
answer: 1,
explain: "Growth makes a today-only plan quickly outdated without scalability.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "As capacity grows, a BCP should account for diversity. What does diversity mean here?",
options: ["Buying all equipment from a single vendor", "Using one password everywhere", "Standardizing on a single cipher forever", "Using different technologies, third-party vendors, controls, and cryptographic solutions", "Hiring only one type of employee"],
answer: 3,
explain: "Diversity spreads capacity across varied technologies, vendors, controls, and cryptography.",
tags: ["incident-prep", "bcp"]
},
{
type: "mcq",
q: "Which description matches continuity of operation planning (COOP)?",
options: ["A federal initiative encouraging organizations to keep critical operations going under a broad range of negative circumstances using an all-hazards approach", "A private club for disaster tourists", "A software patch released on Tuesdays", "A single-company picnic plan", "A one-time fire drill with no follow-up"],
answer: 0,
explain: "COOP is the federal all-hazards push for continuing critical functions, including relocation plans.",
tags: ["incident-prep", "coop"]
},
{
type: "mcq",
q: "Which definition of a business impact analysis (BIA) matches the chapter?",
options: ["A review of competitor advertisements", "A measurement of hallway lengths", "An analysis identifying business processes and functions, then quantifying the impact that losing them would have on operations", "A survey of employee lunch preferences", "A count of office plants"],
answer: 2,
explain: "A BIA maps critical processes and quantifies loss impacts to ground recovery planning.",
tags: ["incident-prep", "bia"]
},
{
type: "mcq",
q: "Which set lists impact categories a BIA considers?",
options: ["Wall color, carpet style, ceiling height, door handles, and window blinds", "Coffee brands, snack types, lunch hours, break rooms, and vending machines", "Sports teams, movies, music, books, and games", "Fonts, logos, slogans, jingles, and mascots", "Property, finance, safety, reputation, and human life and well-being"],
answer: 4,
explain: "BIAs weigh tangible assets, money, safety, status, and human life and well-being.",
tags: ["incident-prep", "bia"]
},
{
type: "mcq",
q: "Which example correctly distinguishes a mission-essential function from a nonessential one at a hospital?",
options: ["Polishing floors is mission-essential; diagnosing illness is not", "Delivering healthcare services is mission-essential; generating a monthly online newsletter is not", "Mowing the lawn is mission-essential; treating patients is not", "Selling gift-shop candy is mission-essential; surgery is not", "Printing posters is mission-essential; staffing the emergency room is not"],
answer: 1,
explain: "The mission-essential function is the enterprise's core purpose, such as patient care.",
tags: ["incident-prep", "bia"]
},
{
type: "mcq",
q: "What is a single point of failure?",
options: ["A spare tire stored in a trunk", "A duplicate server waiting idle", "A second Internet provider on standby", "A component or entity whose failure disables the entire system", "A backup generator that never runs"],
answer: 3,
explain: "One failed element collapses the whole system when it is a single point of failure.",
tags: ["incident-prep", "bia"]
},
{
type: "mcq",
q: "Four Nines (99.99 percent availability) allows about how much downtime per year?",
options: ["52.56 minutes", "36.5 days", "3.65 days", "8.76 hours", "5.26 minutes"],
answer: 0,
explain: "Four Nines permits roughly 52.56 minutes of yearly downtime.",
tags: ["incident-prep", "availability"]
},
{
type: "mcq",
q: "Five Nines (99.999 percent availability) allows about how much downtime per week?",
options: ["10.1 minutes", "1.01 minutes", "6.05 seconds", "16.8 hours", "1.68 hours"],
answer: 2,
explain: "Five Nines permits only about 6.05 seconds of weekly downtime.",
tags: ["incident-prep", "availability"]
},
{
type: "mcq",
q: "Two Nines means 99 percent availability. About how much monthly downtime does that allow?",
options: ["72 hours", "43.2 minutes", "4.32 minutes", "25.9 seconds", "7.20 hours"],
answer: 4,
explain: "Two Nines allows about 7.20 hours of downtime per month.",
tags: ["incident-prep", "availability"]
},
{
type: "mcq",
q: "An RFP mandates the lowest possible annual downtime. Which availability name should it require?",
options: ["Half Nine, with six months of yearly downtime", "Six Nines, at 99.9999 percent with about 31.5 seconds of yearly downtime", "One Nine, at 90 percent with 36.5 days of yearly downtime", "Two Nines, at 99 percent with 3.65 days of yearly downtime", "Zero Nines, with no availability target at all"],
answer: 1,
explain: "Six Nines is the highest listed tier, allowing only about 31.5 seconds per year.",
tags: ["incident-prep", "availability"]
},
{
type: "mcq",
q: "One Nine (90 percent availability) allows about how much yearly downtime?",
options: ["8.76 hours", "52.56 minutes", "31.5 seconds", "36.5 days", "3.65 days"],
answer: 3,
explain: "One Nine permits roughly 36.5 days of downtime per year.",
tags: ["incident-prep", "availability"]
},
{
type: "mcq",
q: "Many BIAs include a privacy impact assessment. What does it examine?",
options: ["What personally identifiable information is collected, why it is collected, and the safeguards governing its access, sharing, and storage", "Which employees take the longest lunches", "How many ceiling tiles are stained", "What brand of coffee the break room stocks", "Which parking spots are shaded"],
answer: 0,
explain: "Privacy assessments map PII collection purposes and access, sharing, and storage safeguards.",
tags: ["incident-prep", "bia"]
},
{
type: "mcq",
q: "Which definition of a disaster recovery plan (DRP) matches the chapter?",
options: ["A seating chart for the cafeteria", "A playlist for company parties", "A written plan, and subset of the BCP, for restoring IT functions and services after a significant disruption", "A recipe book for office potlucks", "A travel guide for employee vacations"],
answer: 2,
explain: "The DRP is the IT-focused subset of the BCP for restoring technology services.",
tags: ["incident-prep", "drp"]
},
{
type: "mcq",
q: "Most DRPs address restoration order. Which factor does restoration order consider?",
options: ["Alphabetical order of employee last names", "Which manager shouts the loudest", "The age of each computer monitor", "The color of each server rack", "Dependencies, such as restoring the network before the applications that rely on it"],
answer: 4,
explain: "Restoration order prioritizes dependencies, mission-essential and high-availability systems, and workarounds.",
tags: ["incident-prep", "drp"]
},
{
type: "mcq",
q: "What are alternative business practices in disaster recovery?",
options: ["Replacing every server with a typewriter", "Temporary manual workarounds substituting for normal activities, which must meet needs without creating unmanageable backlogs", "Permanent closures of all branch offices", "Mandatory vacations for the entire IT staff", "Deleting all customer records to save space"],
answer: 1,
explain: "Workarounds buy time only if they avoid larger problems like unmanageable backlogs.",
tags: ["incident-prep", "drp"]
},
{
type: "mcq",
q: "What is an incident response plan?",
options: ["A poster reminding staff to water plants", "A coupon for discounted software", "A map of nearby restaurants", "A set of written instructions for reacting to an information-security incident", "A birthday card signed by the security team"],
answer: 3,
explain: "Without written response instructions, attacks cannot be quickly identified, contained, or learned from.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "In the incident response process, what happens during detection?",
options: ["Determining whether an event is actually a security incident", "Installing new office carpeting", "Ordering replacement keyboards", "Scheduling the holiday party", "Approving vacation requests"],
answer: 0,
explain: "Detection decides whether an observed event qualifies as a security incident.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "In the incident response process, what happens during analysis?",
options: ["Tasting the break-room coffee", "Painting the server room walls", "Collecting data from tools and systems to identify indicators of compromise", "Counting the number of office chairs", "Measuring the length of network cables with a ruler"],
answer: 2,
explain: "Analysis gathers tool and system data to find compromise indicators.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "In the incident response process, what happens during containment?",
options: ["Inviting more users onto infected systems", "Disabling all firewalls permanently", "Posting passwords on the wall", "Deleting the incident documentation", "Limiting incident damage and isolating impacted systems to prevent further damage"],
answer: 4,
explain: "Containment limits harm and isolates affected systems from the rest of the environment.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "In the incident response process, what happens during eradication?",
options: ["Shutting down the business permanently", "Finding the cause of the incident and temporarily removing systems that may be causing damage", "Reinstalling malware to study it on production servers", "Inviting the attacker to stay connected", "Erasing all log files immediately"],
answer: 1,
explain: "Eradication removes the cause and the damaging systems before recovery begins.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "In the incident response process, what happens during recovery?",
options: ["Deleting all backups before restarting", "Skipping verification to save time", "Announcing the incident on social media first", "After ensuring no threat remains, permitting affected systems to return to normal operation", "Reconnecting infected systems while malware is still active"],
answer: 3,
explain: "Recovery returns systems to production only once the threat is gone.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "An incident response plan is complete when it reaches lessons learned. What does that step involve?",
options: ["Completing incident documentation, performing detailed analysis to increase security, and improving future response efforts", "Forgetting the incident ever happened", "Shredding all reports unread", "Blaming the newest employee", "Disbanding the response team forever"],
answer: 0,
explain: "Lessons learned converts documentation and analysis into stronger defenses and responses.",
tags: ["incident-prep", "ir-process"]
},
{
type: "mcq",
q: "Which content should an incident response plan include under definitions?",
options: ["Horoscopes for each analyst", "Poems about firewalls", "Clear descriptions of incident types and categories, specifying what is and is not an incident requiring response", "A list of favorite movies of the security team", "Recipes for team lunches"],
answer: 2,
explain: "Definitions draw the line between events and response-worthy incidents.",
tags: ["incident-prep", "ir-plan"]
},
{
type: "mcq",
q: "Who should serve on an incident response team beyond technical specialists?",
options: ["Only the company mascot", "Only outside sales representatives", "Only the cafeteria staff", "Only part-time interns with no assigned roles", "Public-relations employees and managers who guide executives on appropriate communications, each with designated duties"],
answer: 4,
explain: "Response teams pair technical talent with communicators and managers under clear roles.",
tags: ["incident-prep", "ir-plan"]
},
{
type: "mcq",
q: "What do reporting requirements in an incident response plan specify?",
options: ["How to decorate the incident room", "To whom information is distributed, when an event has escalated enough for action, and the stakeholders to keep informed across operations, legal, technical, finance, and human resources", "Which brand of pens analysts must use", "What time lunch is served during incidents", "Which music plays in the SOC"],
answer: 1,
explain: "Reporting rules route timely updates to the right stakeholders at the right escalation point.",
tags: ["incident-prep", "ir-plan"]
},
{
type: "mcq",
q: "A plan calls for a monthly 30-minute scenario discussion in an informal, stress-free environment. Which exercise is this?",
options: ["Powerlifting meet", "Camping trip", "Bake-off", "Tabletop", "Marathon"],
answer: 3,
explain: "Tabletops are brief monthly informal scenario discussions.",
tags: ["incident-prep", "testing"]
},
{
type: "mcq",
q: "IT staff review each plan step with attention to targetable systems, and a technician walks through recovery procedures to find omissions or false assumptions. Which exercise is this?",
options: ["Walkthrough", "Swimming lesson", "Gardening club", "Book club", "Dance rehearsal"],
answer: 0,
explain: "Walkthroughs have knowledgeable staff review steps to expose gaps and errors.",
tags: ["incident-prep", "testing"]
},
{
type: "mcq",
q: "A hands-on exercise uses a realistic scenario, such as an executive opening a malicious attachment, to test each plan step. Which exercise is this?",
options: ["Cooking show", "Magic trick", "Simulation", "Impersonation contest", "Theater audition"],
answer: 2,
explain: "Simulations rehearse the full plan against a lifelike attack scenario.",
tags: ["incident-prep", "testing"]
},
{
type: "mcq",
q: "A team terminates a connection to a server to verify the backup server takes over. Which exercise is this?",
options: ["Fall down", "Give up", "Log off for lunch", "Take a nap", "Fail over"],
answer: 4,
explain: "Failover tests temporarily switch to backup procedures and verify takeover.",
tags: ["incident-prep", "testing"]
},
{
type: "mcq",
q: "An attack against a firewall at headquarters is tested again at a remote site to see whether the same procedures apply. Which exercise is this?",
options: ["Group texting", "Parallel processing", "Serial napping", "Random guessing", "Solo hiking"],
answer: 1,
explain: "Parallel processing runs the same test simultaneously in different environments.",
tags: ["incident-prep", "testing"]
},
{
type: "mcq",
q: "Which description matches an information security framework?",
options: ["A wooden scaffold for building fences", "A timetable for office cleaning", "A menu of firewall lunch specials", "Documented processes defining policies and procedures for implementing and managing security controls in an enterprise", "A picture frame holding a security guard's photo"],
answer: 3,
explain: "Frameworks document how security policies, procedures, and controls are run.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "What is an exploitation framework?",
options: ["A model of threat-actor thinking and actions used to understand how attacks occur", "A scaffold for washing windows", "A picture frame for hacker posters", "A schedule for lunch breaks", "A plan for office landscaping"],
answer: 0,
explain: "Exploitation frameworks model attacker behavior rather than defensive controls.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "Which description matches MITRE ATT&CK?",
options: ["A phone book for IT vendors", "A collection of firewall haiku", "A knowledge base of attacker techniques, broken down and classified in detail, with techniques arranged into tactics that explain and contextualize each technique", "A list of employee birthdays", "A catalog of office supplies"],
answer: 2,
explain: "ATT&CK classifies offensive techniques into explanatory tactics.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "MITRE ATT&CK techniques are described as offensively oriented. What does that mean?",
options: ["They are rude comments about defenders", "They are aggressive sales tactics", "They are sports plays", "They are cooking techniques", "They are actions attackers can use against platforms, focusing on how attackers interact with systems rather than the tools or malware used"],
answer: 4,
explain: "ATT&CK centers on attacker behavior during operations, not tooling.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "Which four elements form the Diamond Model of Intrusion Analysis?",
options: ["Desks, chairs, lamps, and rugs", "Adversary, infrastructure, capability, and victim", "Breakfast, lunch, dinner, and snacks", "Spring, summer, autumn, and winter", "Red, blue, green, and yellow"],
answer: 1,
explain: "Every intrusion event connects an adversary, infrastructure, capability, and victim.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "What is the Diamond Model of Intrusion Analysis used for?",
options: ["Planning office seating charts", "Designing baseball fields", "Grading student essays", "Examining network intrusion events by piecing together adversary, infrastructure, capability, and victim information into full context", "Cutting diamonds for jewelry"],
answer: 3,
explain: "The Diamond Model correlates the four elements to reveal the threat in context.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "What is a kill chain in military terms, as applied to the Cyber Kill Chain?",
options: ["The systematic process of targeting and engaging an enemy, showing an attack as integrated end-to-end steps like links in a chain", "A bicycle lock for military bikes", "A cafeteria lunch line", "A paper chain decoration", "A mountain climbing rope"],
answer: 0,
explain: "The kill chain frames attacks as linked stages that defenders can break.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "Why is disrupting an early Cyber Kill Chain stage the most effective and least costly defense?",
options: ["Because early stages happen on weekends", "Because later stages are protected by law", "Because stopping the attack before later stages prevents footholds, persistence, and hands-on-keyboard damage", "Because early stages use the most expensive defender tools", "Because attackers give refunds when stopped early"],
answer: 2,
explain: "Early disruption breaks the chain before installation, command and control, and objectives.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during reconnaissance?",
options: ["Installing malware on the asset", "Exploiting a vulnerability to execute code", "Sending the payload by email", "Establishing a remote manipulation channel", "Harvesting email addresses and company information"],
answer: 4,
explain: "Reconnaissance gathers targeting information before weaponization.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during weaponization?",
options: ["Achieving the attacker's final goal", "Combining an exploit with a backdoor into a deliverable payload", "Harvesting email addresses", "Sending the payload to the victim", "Installing malware on the asset"],
answer: 1,
explain: "Weaponization pairs the exploit and backdoor into one deliverable.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during delivery?",
options: ["Installing malware on the asset", "Harvesting company information", "Establishing command and control", "Sending the payload by email, web, USB, or similar means", "Exploiting a vulnerability to execute code"],
answer: 3,
explain: "Delivery transmits the weaponized payload to the target.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during exploitation?",
options: ["Exploiting a vulnerability to execute code on the victim system", "Harvesting email addresses", "Installing malware for persistence", "Sending the payload", "Achieving the final objective"],
answer: 0,
explain: "Exploitation triggers the vulnerability to run attacker code.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during installation?",
options: ["Exploiting a vulnerability", "Establishing command and control", "Installing malware on the asset", "Harvesting email addresses", "Sending the payload"],
answer: 2,
explain: "Installation plants malware to hold the compromised asset.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during command and control?",
options: ["Harvesting email addresses", "Combining exploit and backdoor", "Sending the payload", "Achieving the final goal", "Establishing a remote channel for manipulating the compromised asset"],
answer: 4,
explain: "Command and control opens remote handling of the victim system.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "In the Cyber Kill Chain, what happens during actions on objectives?",
options: ["Installing the initial malware", "Using hands-on-keyboard access to achieve the attacker's goal", "Harvesting email addresses", "Combining exploit and backdoor", "Sending the payload by USB"],
answer: 1,
explain: "The final stage uses interactive access to accomplish the mission.",
tags: ["incident-prep", "kill-chain"]
},
{
type: "mcq",
q: "Which statement about the Cyber Kill Chain's origin is accurate?",
options: ["It was coined by a cooking show in 1998", "It was named after a bicycle chain factory", "It originated as a gardening technique", "Researchers at Lockheed Martin introduced it in 2011, and Lockheed Martin later trademarked the term", "It was invented by ancient Roman generals"],
answer: 3,
explain: "Lockheed Martin researchers introduced and trademarked the Cyber Kill Chain.",
tags: ["incident-prep", "frameworks"]
},
{
type: "mcq",
q: "What is capacity planning?",
options: ["Forecasting future resource needs by comparing current maximum capacity against future requirements", "Planning office birthday parties", "Counting ceiling tiles", "Scheduling lunch breaks", "Choosing wallpaper colors"],
answer: 0,
explain: "Capacity planning measures current limits against coming demand.",
tags: ["resilience", "capacity"]
},
{
type: "mcq",
q: "Which three areas does capacity planning cover?",
options: ["Cats, dogs, and fish capacity", "Hats, gloves, and scarves capacity", "People capacity, technology capacity, and infrastructure capacity", "Pizza, pasta, and salad capacity", "Desks, chairs, and lamps capacity"],
answer: 2,
explain: "Planning forecasts human resources, device counts, and network size.",
tags: ["resilience", "capacity"]
},
{
type: "mcq",
q: "What is the difference between overprovisioning and underprovisioning?",
options: ["Overprovisioning means buying nothing; underprovisioning means buying everything", "They are identical terms", "Overprovisioning applies only to food; underprovisioning only to drinks", "Overprovisioning is illegal; underprovisioning is mandatory", "Overprovisioning deploys too many underutilized resources; underprovisioning provides too few resources to meet needs"],
answer: 4,
explain: "Excess idle capacity contrasts with insufficient capacity for demand.",
tags: ["resilience", "capacity"]
},
{
type: "mcq",
q: "What is platform diversity?",
options: ["Using one password for all accounts", "Using multiple different devices to host or serve an application or service", "Hiring employees from one school only", "Buying a single server model forever", "Running one operating system everywhere"],
answer: 1,
explain: "Diverse platforms spread service hosting across different devices.",
tags: ["resilience", "redundancy"]
},
{
type: "mcq",
q: "Equipment redundancy provides resilience with what goal regarding recovery time?",
options: ["Eliminating all backups", "Guaranteeing a week-long outage", "Removing every spare component", "Reducing the mean time to recovery, with some designs targeting a mean value of zero through immediate takeover", "Increasing recovery time as much as possible"],
answer: 3,
explain: "Redundant components take over fast to shrink recovery time toward zero.",
tags: ["resilience", "redundancy"]
},
{
type: "mcq",
q: "What is server clustering?",
options: ["Combining two or more interconnected servers so they appear to users and applications as a single computing resource", "Stacking servers in a closet with no cables", "Grouping employees for lunch", "Piling keyboards on a desk", "Arranging cables by color for decoration"],
answer: 0,
explain: "A cluster presents multiple servers as one unit, with public client and private server links.",
tags: ["resilience", "clustering"]
},
{
type: "mcq",
q: "What is an asymmetric server cluster?",
options: ["A cluster that never fails over", "A cluster made of a single server", "A cluster where a standby server does no useful work and only waits to take over if another server fails", "A cluster shaped like a triangle", "A cluster with servers in different time zones for fun"],
answer: 2,
explain: "The asymmetric standby stays idle until failover is needed.",
tags: ["resilience", "clustering"]
},
{
type: "mcq",
q: "What is a symmetric server cluster?",
options: ["A cluster where no server ever works", "A cluster with perfectly mirrored furniture", "A cluster that shuts down nightly", "A cluster of identical coffee mugs", "A cluster where every server performs useful work, and survivors absorb a failed server's work"],
answer: 4,
explain: "Symmetric members all contribute and cover for failed peers.",
tags: ["resilience", "clustering"]
},
{
type: "mcq",
q: "Which statement correctly contrasts clustering with load balancing?",
options: ["Load balancing unplugs servers randomly", "Clustering combines servers into a single entity; load balancing distributes a workload across servers to improve performance", "They are the same thing", "Clustering slows servers while load balancing deletes data", "Clustering applies only to printers"],
answer: 1,
explain: "Single-entity redundancy differs from performance-oriented workload distribution.",
tags: ["resilience", "clustering"]
},
{
type: "mcq",
q: "How does virtualization reduce the need for large standby server fleets?",
options: ["Virtualization unplugs every server", "Virtualization bans clustering", "Virtualization removes all networks", "A virtualized image can move quickly to another physical server, and tools can automatically launch a copy when one virtual machine shuts down", "Virtualization deletes all backups"],
answer: 3,
explain: "Portable images and automatic relaunches replace racks of idle hardware.",
tags: ["resilience", "clustering"]
},
{
type: "mcq",
q: "How do hard disk drives (HDDs) store data?",
options: ["With spinning platters, actuator arms with read/write heads, and motors", "By carving data into stone tablets", "With magic ink on paper", "Through smoke signals", "By freezing data in ice cubes"],
answer: 0,
explain: "HDDs use moving magnetic platters and heads, the main storage form for over 40 years.",
tags: ["resilience", "drives"]
},
{
type: "mcq",
q: "Why are solid-state drives (SSDs) more resistant to failure than HDDs, and how do servers commonly combine both?",
options: ["SSDs need hammers; servers avoid both types", "SSDs store data on paper; servers print everything", "SSDs store data on chips with no moving parts; servers often boot from an SSD for speed and reliability while storing data on a cheaper HDD", "SSDs are heavier; servers boot from HDD and store data on SSD", "SSDs use spinning tapes; servers use only SSDs"],
answer: 2,
explain: "Chipless-moving-part durability favors SSD boots, while HDD cost favors bulk data storage.",
tags: ["resilience", "drives"]
},
{
type: "mcq",
q: "What is mean time to repair (MTTR), and why is it meaningless for a failed hard drive?",
options: ["The time to eat lunch; drives digest slowly", "The time to paint a server; paint never dries", "The time to count money; drives hold coins", "The time to water plants; drives are thirsty", "The average time to restore a failed component to working order and production; a drive that cannot be repaired has no meaningful repair time"],
answer: 4,
explain: "MTTR assumes restoration is possible, which a dead unrepairable drive defeats.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "The abbreviation MTTR is used with four meanings for R. Which set is correct?",
options: ["Mop, tin, top, and rake", "Repair, recovery, respond, and resolve", "Run, rest, read, and write", "Red, ruby, rose, and rust", "Monday, Tuesday, Thursday, and Friday"],
answer: 1,
explain: "Each R variant overlaps but carries its own nuance.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "What is mean time between failures (MTBF)?",
options: ["The time between software birthdays", "The distance between offices", "The number of ceiling tiles", "The average operating time until a component fails, cannot be repaired, and must be replaced", "The time between lunch breaks"],
answer: 3,
explain: "MTBF guides spare-drive stocking for replaceable components.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "15,400 hard drive units run 1,000 hours each with 11 failures. What is the MTBF?",
options: ["Total operating time of 15,400 times 1,000 hours divided by 11 failures, or about 1.4 million hours", "11 divided by 15,400 hours", "1,000 minus 11 hours", "15,400 plus 11 hours", "11 times 1,000 hours with no division"],
answer: 0,
explain: "MTBF equals total measured operating time divided by total failures.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "With an MTBF of 1.4 million hours, what failure rate should an organization with 1,000 continuously operating drives expect?",
options: ["One failure every 159 years exactly", "No spares ever needed", "About one drive failure every 58 days, or 19 failures over three years", "Zero failures forever", "All 1,000 drives failing daily"],
answer: 2,
explain: "Fleet math converts the MTBF rating into expected spares and cadence.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "Which caution about MTBF is correct?",
options: ["MTBF guarantees each drive's exact lifespan", "MTBF applies only to keyboards", "MTBF is measured in kilograms", "MTBF means drives never fail", "MTBF is a statistical measure and cannot predict the life of one unit, so 1.4 million hours does not mean a single drive lasts 159 years"],
answer: 4,
explain: "Population statistics do not promise any individual drive's endurance.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "mcq",
q: "What is RAID, and how can it be implemented?",
options: ["A brand of coffee", "Using multiple hard drives to increase reliability and performance, implemented in software at the OS level or with a specialized hardware controller", "A bug spray for insects in server rooms", "A card game played by administrators", "A type of office carpet"],
answer: 1,
explain: "RAID arrays span drives for speed and resilience via software or controller hardware.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "What is fake RAID?",
options: ["A RAID level that deletes all data on purpose", "A counterfeit hard drive painted gold", "A RAID controller that only plays music", "Motherboard built-in RAID that is actually BIOS-assisted software RAID, proprietary and nonstandard", "A RAID array made of cardboard"],
answer: 3,
explain: "Onboard fake RAID lacks true hardware-controller standardization.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "Nested RAID combines two RAID levels. Which example is correct?",
options: ["RAID Level 10 combines RAID Level 0 and RAID Level 1, and elements can be individual disks or entire arrays", "RAID Level 99 combines levels 50 and 49", "Nested RAID uses no disks at all", "Nested RAID combines printers and scanners", "RAID Level 10 uses a single floppy disk"],
answer: 0,
explain: "Nesting layers one RAID scheme over another's disks or arrays.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "RAID Level 0 uses striping with sections from 512 bytes to several megabytes alternated across drives. What is its key limitation and best use?",
options: ["Halves speed; best for archives", "Requires one drive; best for phones", "No fault tolerance, so one failed drive loses its data; best for noncritical high-speed work like image retouching or video editing", "Perfect fault tolerance; best for banks", "Encrypts everything; best for spies"],
answer: 2,
explain: "Striping buys speed with zero redundancy.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "RAID Level 1 uses disk mirroring. Which description is accurate?",
options: ["Data is striped with no copy; one failure loses everything", "Parity is distributed; three drives minimum", "Only one drive exists; backups are banned", "Data is compressed into music files", "Multiple drives on one controller receive every write and serve every read as exact duplicates, so a survivor takes over with no data loss; suited to mission-critical systems like accounting and small two-drive servers"],
answer: 4,
explain: "Mirroring trades capacity for immediate duplicate takeover.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "What is disk duplexing?",
options: ["Doubling employee salaries", "Using separate controller cards for each disk instead of one shared controller, so a controller failure affects only one drive", "Duplicating office keys", "Copying floppy disks by hand", "Mirroring monitors on a desk"],
answer: 1,
explain: "Duplexing adds controller-path redundancy atop mirroring.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "RAID Level 5 distributes parity data across all drives. What is its best use?",
options: ["Two-drive mission-critical accounting only", "Tape archives from the 1980s", "Single USB flash drives", "General-purpose file and application servers with a limited number of drives, balancing efficient storage with security and performance", "Noncritical scratch disks needing no protection"],
answer: 3,
explain: "Distributed parity gives RAID 5 balanced efficiency and protection.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "An administrator claims RAID replaces backups. What is wrong with that claim?",
options: ["RAID is not a backup; except for Level 0 it survives a single-drive failure with a live copy, but it does not replace data backups", "RAID deletes backups automatically, which is good", "RAID forbids any copies", "Backups destroy RAID arrays", "RAID and backups are enemies"],
answer: 0,
explain: "Live redundancy handles a dead drive, not archival recovery needs.",
tags: ["resilience", "raid"]
},
{
type: "mcq",
q: "What is a storage area network (SAN)?",
options: ["A wide-area picnic blanket", "A shower curtain for servers", "A dedicated network storage facility over a high-speed network that consolidates facilities to appear as a single pool of locally attached devices", "A fishing net for catching hackers", "A hammock for tired admins"],
answer: 2,
explain: "SANs pool enterprise storage behind fast dedicated access.",
tags: ["resilience", "san"]
},
{
type: "mcq",
q: "What is multipath in SAN storage?",
options: ["A hiking trail with many forks", "A highway with toll booths", "A single cable shared by everyone", "A wireless signal with no cables", "Creating more than one physical path between devices and a SAN so a broken cable or pulled plug redirects to another path, also spreading load for speed"],
answer: 4,
explain: "Alternate paths preserve availability and relieve bottlenecks.",
tags: ["resilience", "san"]
},
{
type: "mcq",
q: "How does a redundant network behave during normal operations and disaster?",
options: ["It only works on holidays", "It stays in the background using replication to keep its copy current, then launches automatically and transparently when disaster strikes", "It shuts down permanently during disasters", "It deletes its own copy nightly", "It requires users to rewire routers manually"],
answer: 1,
explain: "Background replication enables seamless automatic takeover of network services.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "How do multiple Internet service providers increase network redundancy?",
options: ["Two ISPs cancel each other out", "Multiple ISPs slow traffic on purpose", "ISPs share one fragile cable", "If the primary ISP becomes unavailable the secondary is used, with redundant fiber lines taking diverse paths through an area", "ISPs take turns shutting down monthly"],
answer: 3,
explain: "Diverse provider paths survive a single carrier or route failure.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "What is NIC teaming?",
options: ["Configuring up to 32 physical adapters as one or more software-based virtual adapters for redundancy and faster performance", "A sports team for network engineers", "Pairing socks in the data center", "Teaming horses to pull cables", "Grouping keyboards by color"],
answer: 0,
explain: "Teamed adapters pool into virtual interfaces that survive single-adapter loss.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "Some switches and routers offer a primary port plus a standby failover port. How does failover trigger?",
options: ["Only when the building is repainted", "After a coin toss by the janitor", "If a special packet is not detected on the primary port within a specific time, the failover port automatically takes over", "When an administrator sneezes", "At midnight regardless of conditions"],
answer: 2,
explain: "Missed keepalive-style packets signal the standby to assume traffic.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "How do load balancers provide network redundancy?",
options: ["By deleting all servers", "By slowing every connection equally", "By unplugging healthy servers", "By broadcasting passwords", "By blocking traffic to servers that are not functioning"],
answer: 4,
explain: "Balancers steer clients away from failed members.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "How can software-defined network (SDN) controllers improve reliability without piling on hardware?",
options: ["By using one fixed path forever", "By configuring multiple paths between origin and destination so no single-link outage stops the network", "By removing all cables", "By banning redundancy", "By shutting down controllers nightly"],
answer: 1,
explain: "Controller-defined multipath routing survives individual link failures.",
tags: ["resilience", "networks"]
},
{
type: "mcq",
q: "Which pair correctly describes server power redundancy hardware?",
options: ["One extension cord for the whole building", "Batteries that are never charged", "Solar panels stored in a closet", "Dual power supplies where one takes over if the other fails, plus managed power distribution units with multiple outputs feeding racks", "A single candle per server plus paper fans"],
answer: 3,
explain: "Redundant supplies and managed distribution keep critical equipment fed.",
tags: ["resilience", "power"]
},
{
type: "mcq",
q: "A new UPS can notify users to finish work and log off, prevent new logons, disconnect users, and shut down the server. Which action will it NOT perform?",
options: ["Preventing certain applications from launching because they consume too much power", "Notifying users to finish work immediately and log off", "Preventing new users from logging on", "Disconnecting users and shutting down the server", "Running orderly shutdown steps with the server operating system"],
answer: 0,
explain: "UPS duties cover notification, logon control, disconnection, and shutdown, not app launch control.",
tags: ["resilience", "power"]
},
{
type: "mcq",
q: "Which UPS always runs from its battery while the main power runs the battery charger, staying immune to voltage dips and cleaning the power it delivers?",
options: ["Managed power distribution unit", "Cold site transfer switch", "On-line UPS, which also serves as a surge protector against intense current spikes", "Off-line UPS, the cheapest standby option", "Backup generator running on diesel"],
answer: 2,
explain: "On-line units condition power continuously and block surges; off-line units only switch in after failure.",
tags: ["resilience", "power"]
},
{
type: "mcq",
q: "When a UPS cannot carry the load long enough, which backup power option fits, and how is it connected?",
options: ["A larger candle", "A second keyboard", "A longer Ethernet cable", "A louder cooling fan", "A generator powered by diesel, natural gas, or propane with automatic transfer switches detecting primary loss"],
answer: 4,
explain: "Commercial generators are permanent building infrastructure with automatic switching; portable residential units differ.",
tags: ["resilience", "power"]
},
{
type: "mcq",
q: "Which recovery site is essentially a duplicate production site with all equipment, office space, and a live telecommunications link, restoring operations typically within an hour?",
options: ["Storage closet", "Hot site", "Cold site", "Warm site", "Parking lot"],
answer: 1,
explain: "Hot sites run by disaster-recovery services keep everything ready, syncing data automatically in some setups.",
tags: ["resilience", "sites"]
},
{
type: "mcq",
q: "Which contrast between cold and warm sites is accurate?",
options: ["Both sites are identical duplicates of production", "A cold site costs the most and a warm site is free", "Neither site offers office space", "A cold site provides only office space with no equipment or backups, while a warm site has equipment installed but no active connections or current backups and needs half a day or more to activate", "A cold site is fully ready in minutes while a warm site has nothing"],
answer: 3,
explain: "Cold is cheapest and slowest; warm pre-installs gear but still needs links and backups.",
tags: ["resilience", "sites"]
},
{
type: "mcq",
q: "An organization fears that keeping all cloud assets with one provider could halt the business if that provider fails. Which approach is being advocated?",
options: ["Multicloud systems distributing essential assets and data across multiple providers", "Single-cloud concentration", "Deleting all cloud data", "Banning cloud computing", "Moving everything to one laptop"],
answer: 0,
explain: "Multicloud tolerates a critical issue at any single provider.",
tags: ["resilience", "cloud"]
},
{
type: "mcq",
q: "What is the recovery point objective (RPO)?",
options: ["How archive bits are read", "The speed of the backup truck", "The maximum tolerable time between data copies, so a one-hour RPO requires copies at least every hour", "The time needed to restore copied data", "The frequency of employee birthdays"],
answer: 2,
explain: "RPO is the age of the data the organization is willing to restore to.",
tags: ["resilience", "data-copies"]
},
{
type: "mcq",
q: "What is the recovery time objective (RTO)?",
options: ["The maximum time allowed between copies", "The time to drive to the offsite vault", "The age of the oldest tape", "The duration of a lunch break", "The length of time required to recover copied data, such as restoring everything within 10 minutes"],
answer: 4,
explain: "RTO measures restore duration while RPO measures copy spacing.",
tags: ["resilience", "data-copies"]
},
{
type: "mcq",
q: "Which data-copy technique copies data whenever a change occurs, and how does it differ from a snapshot?",
options: ["Neither technique can restore data", "Journaling copies on every change, while a snapshot repeatedly captures a picture of the data state for point-in-time restore", "Journaling deletes data daily while snapshots print it", "Snapshots copy on change while journaling takes pictures", "Both techniques erase the original"],
answer: 1,
explain: "Continuous journaling versus periodic pictures define replication's two tools.",
tags: ["resilience", "data-copies"]
},
{
type: "mcq",
q: "Which contrast between backups and replication is accurate?",
options: ["Backups are expensive and replication is free", "Backups use journaling and replication uses nightly tapes", "There is no difference between them", "Backups are scheduled single events for long-term archival with long recovery, while replication continuously copies mission-critical data with immediate recovery at significant infrastructure cost", "Backups are continuous and replication is scheduled"],
answer: 3,
explain: "Event archival versus continuous duplication drives their purposes, speed, and cost.",
tags: ["resilience", "data-copies"]
},
{
type: "mcq",
q: "What is root-cause analysis (RCA)?",
options: ["The process of discovering the origin, or root cause, of a security event", "A tool for digging garden beds", "A method for setting passwords", "A type of firewall rule", "A backup schedule"],
answer: 0,
explain: "RCA looks past results and attacker actions to the event's origin.",
tags: ["investigation", "rca"]
},
{
type: "mcq",
q: "Which log contents match firewall logs?",
options: ["Keyboard keypress counts", "Monitor brightness settings", "Outgoing and incoming connections plus denied and permitted traffic, helping spot probing new IP addresses and weak rules", "Employee lunch orders", "Printer ink levels only"],
answer: 2,
explain: "Firewall records of allowed, denied, and directional traffic reveal probes and rule gaps.",
tags: ["investigation", "logs"]
},
{
type: "mcq",
q: "How do IDS/IPS logs and application logs support an investigation?",
options: ["IDS logs order office supplies and application logs play music", "Both log types record only the weather", "Application logs delete evidence automatically", "IPS logs disable all future logging", "IDS/IPS logs record suspicious behavior and detected attacks including IPS countermeasures, while application logs pinpoint attacked applications and can pair with a dump file capturing the process and loaded modules"],
answer: 4,
explain: "Detection records plus app-focused process snapshots trace attack paths.",
tags: ["investigation", "logs"]
},
{
type: "mcq",
q: "Which contents belong to endpoint logs and OS-specific security logs?",
options: ["OS logs cannot record failed logins", "Endpoint logs report system events, software installs, removable-disk activity, registry changes, logins, and sessions; OS logs add operational events plus audit records of authentication, file access, policy changes, and privilege use", "Endpoint logs list cafeteria menus; OS logs list movies", "Both log types record only mouse movements", "Endpoint logs erase registry changes"],
answer: 1,
explain: "Host and OS auditing together expose installation, persistence, and access evidence.",
tags: ["investigation", "logs"]
},
{
type: "mcq",
q: "Which log type contains data describing other data?",
options: ["Application log", "Endpoint log", "Network log", "Metadata log, since metadata is data about data", "Firewall log"],
answer: 3,
explain: "Metadata describes information about other data.",
tags: ["investigation", "logs"]
},
{
type: "mcq",
q: "Which three problems complicate log management?",
options: ["Many devices each interpreting events differently, enormous data volumes including unrelated events, and differing log formats capturing different data", "Too few logs, too little storage used, and perfectly uniform formats", "Logs that write themselves too rarely", "A complete lack of network devices", "Investigators who refuse to read"],
answer: 0,
explain: "Mixed interpretations, overwhelming volume, and format clashes hinder combined analysis.",
tags: ["investigation", "logs"]
},
{
type: "mcq",
q: "Which description correctly distinguishes NetFlow, sFlow, and IPFIX?",
options: ["IPFIX deletes all logs", "sFlow replaces firewalls entirely", "NetFlow is a Cisco session-sampling feature collecting IP traffic entering or leaving an interface; sFlow samples captured packets statistically; IPFIX resembles NetFlow while integrating SNMP data without separate queries", "All three are brands of breakfast cereal", "NetFlow blocks traffic while sFlow cooks meals"],
answer: 2,
explain: "Session sampling, packet sampling, and SNMP-integrated flow export define the trio.",
tags: ["investigation", "monitoring"]
},
{
type: "mcq",
q: "Which statement about digital forensics is NOT true?",
options: ["Forensics applies science to questions of interest to the legal profession", "Digital forensics retrieves difficult-to-obtain data that is usually hidden, altered, or deleted", "Digital forensics is often confused with e-discovery but they differ", "Specialized procedures, tools, and workstations support forensic examinations", "Digital forensics has evolved so that virtually anyone can perform it"],
answer: 4,
explain: "Forensics demands specialists and evidence-grade methods, not casual handling.",
tags: ["investigation", "forensics"]
},
{
type: "multi",
q: "Which three are listed BCP elements? (Select 3)",
options: ["High availability", "Scalability", "Diversity", "Simplicity", "Mandatory office repainting"],
answer: [0, 1, 2],
explain: "Availability, growth capacity, and varied technologies anchor the plan.",
tags: ["incident-prep", "bcp"]
},
{
type: "multi",
q: "Which three are steps of the incident response process? (Select 3)",
options: ["Preparation", "Analysis", "Eradication", "Landscaping", "Catering"],
answer: [0, 1, 2],
explain: "Prepare, analyze, and eradicate join detection, containment, recovery, and lessons learned.",
tags: ["incident-prep", "ir-process"]
},
{
type: "multi",
q: "Which three are incident response testing exercises? (Select 3)",
options: ["Tabletop", "Simulation", "Fail over", "Coffee break", "Birthday party"],
answer: [0, 1, 2],
explain: "Discussions, realistic rehearsals, and backup takeovers test the plan; parties do not.",
tags: ["incident-prep", "testing"]
},
{
type: "multi",
q: "Which three are core elements of the Diamond Model of Intrusion Analysis? (Select 3)",
options: ["Adversary", "Infrastructure", "Capability", "Weather", "Lunch menu"],
answer: [0, 1, 2],
explain: "Adversary, infrastructure, and capability join the victim as the four elements.",
tags: ["incident-prep", "frameworks"]
},
{
type: "multi",
q: "Which three complicate log management? (Select 3)",
options: ["Multiple devices interpreting events differently", "Very large data volumes", "Different log formats", "Too few events recorded", "Identical formats everywhere"],
answer: [0, 1, 2],
explain: "Mixed views, overwhelming volume, and format clashes hinder analysis.",
tags: ["investigation", "logs"]
},
{
type: "tf",
q: "A disaster recovery plan is a subset of the business continuity plan focused on restoring IT functions and services.",
answer: true,
explain: "The DRP handles IT continuity within the broader BCP.",
tags: ["incident-prep", "drp"]
},
{
type: "tf",
q: "Clustering distributes a workload across multiple servers to improve performance.",
answer: false,
explain: "That describes load balancing; clustering unites servers as one entity.",
tags: ["resilience", "clustering"]
},
{
type: "tf",
q: "An on-line UPS always runs from its battery while the main power runs the battery charger.",
answer: true,
explain: "Continuous battery operation immunizes it against dips and sags.",
tags: ["resilience", "power"]
},
{
type: "tf",
q: "An MTBF of 1.4 million hours means a single hard drive is expected to last 1.4 million hours.",
answer: false,
explain: "MTBF is statistical and cannot predict one unit's life.",
tags: ["resilience", "mtbf-mttr"]
},
{
type: "tf",
q: "The first step of a digital-forensics procedure is to preserve the evidence.",
answer: false,
explain: "Securing the scene comes first; preservation is second.",
tags: ["investigation", "forensics"]
},
{
type: "tf",
q: "Journaling makes a copy of data whenever a change occurs.",
answer: true,
explain: "Continuous change-triggered copies define journaling.",
tags: ["resilience", "data-copies"]
},
{
type: "fill",
q: "Continuity of operation planning, the federal all-hazards initiative, is abbreviated _____.",
answer: "COOP",
explain: "COOP keeps critical functions going across many threat types.",
tags: ["incident-prep", "coop"]
},
{
type: "fill",
q: "Combining servers so they appear as a single computing resource is called _____.",
answer: "clustering",
explain: "A server cluster presents multiple machines as one unit.",
tags: ["resilience", "clustering"]
},
{
type: "fill",
q: "RAID Level 1 keeps exact duplicates through disk _____.",
answer: "mirroring",
explain: "Mirrored drives take over with no data loss.",
tags: ["resilience", "raid"]
},
{
type: "fill",
q: "The maximum tolerable time between data copies is the recovery point _____.",
answer: "objective",
explain: "RPO sets copy spacing; RTO sets restore duration.",
tags: ["resilience", "data-copies"]
},
{
type: "fill",
q: "The detailed record showing evidence stayed under strict control is the chain of _____.",
answer: "custody",
explain: "Chain of custody documents every handler and transfer.",
tags: ["investigation", "chain"]
},
{
type: "match",
q: "Match each incident response step to its action.",
pairs: [
{ item: "Preparation", match: "Equip staff to handle incidents" },
{ item: "Detection", match: "Decide an event is an incident" },
{ item: "Containment", match: "Isolate systems, limit damage" },
{ item: "Recovery", match: "Return systems to operation" }
],
answer: undefined,
explain: "Equip, decide, isolate, and restore sequence the response.",
tags: ["incident-prep", "ir-process"]
},
{
type: "match",
q: "Match each testing exercise to its format.",
pairs: [
{ item: "Tabletop", match: "Monthly 30-minute informal discussion" },
{ item: "Walkthrough", match: "Staff review of plan steps" },
{ item: "Simulation", match: "Hands-on realistic scenario" },
{ item: "Parallel processing", match: "Same test in many environments" }
],
answer: undefined,
explain: "Discuss, review, rehearse, and repeat across sites.",
tags: ["incident-prep", "testing"]
},
{
type: "match",
q: "Match each attack framework to its focus.",
pairs: [
{ item: "MITRE ATT&CK", match: "Classified attacker techniques" },
{ item: "Diamond Model", match: "Adversary and victim context" },
{ item: "Cyber Kill Chain", match: "Stages ending in objectives" },
{ item: "Reconnaissance", match: "Harvest emails and information" }
],
answer: undefined,
explain: "Techniques, context, stages, and targeting open attacks.",
tags: ["incident-prep", "frameworks"]
},
{
type: "match",
q: "Match each RAID approach to its trait.",
pairs: [
{ item: "RAID 0", match: "Striping with no fault tolerance" },
{ item: "RAID 1", match: "Mirroring with exact duplicates" },
{ item: "RAID 5", match: "Distributed parity protection" },
{ item: "Disk duplexing", match: "Separate controller per disk" }
],
answer: undefined,
explain: "Stripe, mirror, parity, and dual paths harden drives.",
tags: ["resilience", "raid"]
},
{
type: "match",
q: "Match each recovery site to its readiness.",
pairs: [
{ item: "Hot site", match: "Duplicate site ready within an hour" },
{ item: "Warm site", match: "Equipped but needs half a day" },
{ item: "Cold site", match: "Space only, customer installs all" },
{ item: "Geographic dispersal", match: "Spread sites across regions" }
],
answer: undefined,
explain: "Ready, nearly ready, empty, and spread define site strategy.",
tags: ["resilience", "sites"]
},
{
type: "match",
q: "Match each log type to its contents.",
pairs: [
{ item: "Firewall logs", match: "Denied and permitted traffic" },
{ item: "IDS/IPS logs", match: "Detected attacks and responses" },
{ item: "Application logs", match: "App-focused attack evidence" },
{ item: "Endpoint logs", match: "Installs, registry, sessions" }
],
answer: undefined,
explain: "Traffic, detections, apps, and hosts layer the evidence.",
tags: ["investigation", "logs"]
},
{
type: "match",
q: "Match each forensics step to its order.",
pairs: [
{ item: "First", match: "Secure the scene" },
{ item: "Second", match: "Preserve the evidence" },
{ item: "Third", match: "Document chain of custody" },
{ item: "Fifth", match: "Generate a report" }
],
answer: undefined,
explain: "Secure, preserve, document, examine, then report.",
tags: ["investigation", "forensics"]
},
{
type: "match",
q: "Match each order-of-volatility level to its examples.",
pairs: [
{ item: "Order 1", match: "Registers and CPU cache" },
{ item: "Order 2", match: "Routing tables and RAM" },
{ item: "Order 4", match: "Hard drive data" },
{ item: "Order 7", match: "Archival media" }
],
answer: undefined,
explain: "Cache first, network state next, disk later, archives last.",
tags: ["investigation", "volatility"]
}
]
});
