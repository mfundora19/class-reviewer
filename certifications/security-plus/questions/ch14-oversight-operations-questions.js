window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 14: Oversight and Operations",
items: [
{
type: "mcq",
q: "Which statement best defines information security governance?",
options: ["The hourly hands-on work of configuring appliances and reacting to alerts", "A firewall rule set applied to edge routers", "A backup schedule for database servers", "The structures, systems, and practices used to assign, oversee, and report", "A list of approved antivirus vendors"],
answer: 3,
explain: "Governance assigns responsibilities, oversees delivery and risk, and reports performance.",
tags: ["governance", "definition"]
},
{
type: "mcq",
q: "Governance performs three activities. Which trio is correct?",
options: ["Assign decision-making responsibility, oversee delivery and risk, and report performance", "Encrypt, hash, and sign all stored data", "Monitor, patch, and reboot every server nightly", "Hire, train, and certify all SOC analysts", "Buy, install, and depreciate security hardware"],
answer: 0,
explain: "Assign, oversee, and report are the three governance activities.",
tags: ["governance", "activities"]
},
{
type: "mcq",
q: "Which governance principle means answering for a responsibility that has been conferred?",
options: ["Stewardship", "Transparency", "Accountability", "Leadership", "Integrity"],
answer: 2,
explain: "Accountability is the obligation to answer for a conferred responsibility.",
tags: ["governance", "principles"]
},
{
type: "mcq",
q: "A senior executive models ethical behavior so staff embrace good governance practices. Which principle is demonstrated?",
options: ["Stewardship", "Transparency", "Accountability", "Integrity", "Leadership"],
answer: 4,
explain: "Leadership means setting the tone that encourages personnel to embrace governance.",
tags: ["governance", "principles"]
},
{
type: "mcq",
q: "An organization complies with legislation and instills high professional standards at every level. Which principle is demonstrated?",
options: ["Integrity", "Accountability", "Stewardship", "Transparency", "Leadership"],
answer: 1,
explain: "Integrity is acting impartially and ethically, reflected in compliance and professionalism.",
tags: ["governance", "principles"]
},
{
type: "mcq",
q: "Which governance principle means responsibly looking after resources on behalf of the organization over time?",
options: ["Leadership", "Accountability", "Integrity", "Stewardship", "Transparency"],
answer: 3,
explain: "Stewardship is maintaining or improving capacity to serve the public interest over time.",
tags: ["governance", "principles"]
},
{
type: "mcq",
q: "Publishing full, accurate, and clear information so stakeholders can review decisions demonstrates which principle?",
options: ["Transparency", "Stewardship", "Integrity", "Accountability", "Leadership"],
answer: 0,
explain: "Transparency keeps decisions and actions open to stakeholders.",
tags: ["governance", "principles"]
},
{
type: "mcq",
q: "Which internal governance body is composed of directors who approve strategic organizational goals and policies?",
options: ["Panel", "Council", "Board", "Forum", "Syndicate"],
answer: 2,
explain: "The board is the internal body of directors approving strategy and policy.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "A subset of the board of directors focused on governance issues is called what?",
options: ["Directorate", "Jury", "Assembly", "Caucus", "Committee"],
answer: 4,
explain: "The board governance committee is the subset managing governance issues.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "National governments direct organizations through governance directives. Which external body does this describe?",
options: ["Industry consortium", "Standards forum", "Government entity", "Internal legal team", "Audit committee"],
answer: 1,
explain: "A government entity directs organizations through national governance directives.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "Which external governance bodies distribute and enforce government directives?",
options: ["Internal audit teams", "Help desk groups", "Vendor sales teams", "Regulatory agencies", "End-user councils"],
answer: 3,
explain: "Regulatory agencies distribute and enforce government directives.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "Which internal governance participant interprets internal and external governance policies?",
options: ["Corporate legal department", "Facilities staff", "Marketing team", "Payroll office", "Shipping clerks"],
answer: 0,
explain: "The internal corporate legal department interprets governance policies.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "An industry group creates and audits governance policies for organizations in its sector. Which body type is this?",
options: ["Government entity", "Regulatory agency", "Industry body", "Board", "Committee"],
answer: 2,
explain: "Industry bodies create and audit policies for their member organizations.",
tags: ["governance", "bodies"]
},
{
type: "mcq",
q: "A governance body with worldwide scope is best described as which type?",
options: ["Departmental", "Sectional", "Municipal", "Divisional", "Global body"],
answer: 4,
explain: "Global bodies have worldwide scope; local/regional and national cover smaller areas.",
tags: ["governance", "scope"]
},
{
type: "mcq",
q: "All authority is vested in a single group. Which governance arrangement is this?",
options: ["Federated", "Delegated", "Centralized", "Decentralized", "Distributed"],
answer: 1,
explain: "Centralized governance vests all authority in one group; decentralized spreads planning to smaller groups.",
tags: ["governance", "architecture"]
},
{
type: "mcq",
q: "In data-access terminology, a user attempting to delete the file SALARY.XLSX is the subject, the deletion is the operation, and the file is which element?",
options: ["The controller", "The processor", "The custodian", "The object", "The steward"],
answer: 3,
explain: "The object is the specific resource, such as a file, that the subject acts upon.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "Who decides which users may receive permission to access SALARY.XLSX and ensures the enterprise complies with data privacy laws?",
options: ["Data privacy officer", "Processor", "Custodian", "Subject", "Vendor"],
answer: 0,
explain: "The data privacy officer oversees privacy compliance and owns privacy policies.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "An administrator periodically reviews security settings on SALARY.XLSX and keeps access records as assigned by the owner. Which role is this?",
options: ["Controller", "Owner", "Custodian", "Processor", "Subject"],
answer: 2,
explain: "The custodian/steward performs day-to-day actions assigned by the owner.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "Who determines that SALARY.XLSX may be read only by department managers and delegates security duties as needed?",
options: ["Subject", "Processor", "Controller", "Auditor", "Owner"],
answer: 4,
explain: "The owner is responsible for the information and sets its required security level.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "Which role is the principal party for collecting data, acquiring user consent, and storing the data?",
options: ["Steward", "Processor", "Subject", "Custodian", "Controller"],
answer: 1,
explain: "The controller collects data, obtains consent, stores it, and manages consent.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "A service holds and processes personal data for a third party without deciding how the data is used. Which role is this?",
options: ["Owner", "Controller", "Custodian", "Processor", "Data privacy officer"],
answer: 3,
explain: "The processor acts on behalf of the controller and is not responsible for the data.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "Which statement correctly distinguishes a controller from a processor?",
options: ["The controller makes collection and consent decisions while the processor only handles data for the controller", "The processor collects consent while the controller only stores files", "The controller reviews settings while the processor sets policy", "Both roles make independent decisions about data use", "The processor owns the data while the controller borrows it"],
answer: 0,
explain: "Controllers decide collection and consent; processors only process on their behalf.",
tags: ["governance", "roles"]
},
{
type: "mcq",
q: "A formal statement outlining specific requirements or rules based on a governing-body decision is called what?",
options: ["Rumor", "Memo", "Policy", "Greeting", "Invoice"],
answer: 2,
explain: "A policy states the principles the intended audience should follow.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "Which policy defines the actions users may perform while accessing systems and networking equipment?",
options: ["ACXT", "RSRS", "BAC", "SDLC", "AUP"],
answer: 4,
explain: "An acceptable-use policy governs permitted actions on systems and equipment.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "An acceptable-use policy typically applies to which groups?",
options: ["Only full-time employees", "Employees, vendors, contractors, and visitors", "Only executives", "Only the IT department", "Only remote workers"],
answer: 1,
explain: "AUPs cover employees plus vendors, contractors, and visitors with differing privileges.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "Which policy outlines how applications should be developed?",
options: ["AUP", "NDA", "SLA", "SDLC policy", "MOU"],
answer: 3,
explain: "A software development lifecycle policy governs how applications are developed.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "Which pair of policies addresses continued business operations and recovery after a disaster?",
options: ["Privacy and cookie policies", "Business continuity and disaster recovery policies", "Hiring and dismissal policies", "Travel and expense policies", "Parking and cafeteria policies"],
answer: 0,
explain: "Business continuity policies address continued operations; disaster recovery policies address post-disaster recovery.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "Research on security policies found which result about their effect on user behavior?",
options: ["Longer policies always change behavior", "The specific elements of a policy do not affect user behavior", "Policies eliminate all phishing clicks", "Policies replace all technical controls", "Only printed policies influence behavior"],
answer: 2,
explain: "A policy alone is not a motivational tool and cannot serve as the exclusive defense.",
tags: ["governance", "policy"]
},
{
type: "mcq",
q: "A document listing specific mandatory actions to take for a threat, such as numbered incident response steps, is called what?",
options: ["Brochure", "Newsletter", "Catalog", "Flyer", "Playbook"],
answer: 4,
explain: "A procedure such as an incident response playbook lists mandatory steps for a threat.",
tags: ["governance", "procedures"]
},
{
type: "mcq",
q: "Which procedure covers bringing a new hire into the organization, including equipment setup and account creation?",
options: ["Offboarding", "Deprovisioning", "Litigation hold", "Employee onboarding", "Forensic imaging"],
answer: 1,
explain: "Onboarding sets up computers, mailboxes, security groups, and folders for new hires.",
tags: ["governance", "procedures"]
},
{
type: "mcq",
q: "When an employee leaves, accounts should be immediately disabled but not necessarily deleted, with files archived and email forwarded. Which procedure is this?",
options: ["Onboarding", "Provisioning", "Enrollment", "Offboarding", "Recruiting"],
answer: 3,
explain: "Offboarding disables access, backs up files, archives mail, and hides address-book entries.",
tags: ["governance", "procedures"]
},
{
type: "mcq",
q: "User accounts that remain active after an employee has left are called what?",
options: ["Temporary accounts", "Service accounts", "Orphaned accounts", "Guest accounts", "Shared accounts"],
answer: 0,
explain: "Orphaned accounts are a serious risk because former staff may abuse leftover access.",
tags: ["governance", "procedures"]
},
{
type: "mcq",
q: "PCI DSS Requirement 11 directs organizations to regularly test security systems and processes using which methods?",
options: ["Focus groups and surveys", "Vulnerability scans and penetration tests", "Logo redesigns and slogans", "Office moves and renovations", "Press releases and interviews"],
answer: 2,
explain: "Requirement 11 mandates vulnerability scans and penetration tests of security systems.",
tags: ["governance", "pci-dss"]
},
{
type: "mcq",
q: "A new hire claims a SOC uses strictly automatic processes with no human involvement. Which correction is accurate?",
options: ["The SOC blends automation with human-led hunting, response, and coordination", "The SOC bans all automation tools", "The SOC employs no analysts at all", "The SOC only handles payroll", "The SOC has no incident duties"],
answer: 0,
explain: "SOC functions mix automated tools with predominantly human threat hunting and response work.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "A vendor claims most certification bodies now require cybersecurity automation. How should a buyer evaluate this claim?",
options: ["Accept it; certifiers publish such mandates", "Automation is forbidden by certifiers", "Only manual tools are approved", "Certification requires paper records", "No such requirement is stated; the need comes from data volume and attack speed"],
answer: 4,
explain: "No certification mandate is described; the need comes from data volume and attack speed.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "A design team uses AI to generate product concepts the staff could not devise on their own. Which AI tier is this?",
options: ["Assisted intelligence", "Augmented intelligence", "Manual effort", "Paper filing", "Random guessing"],
answer: 1,
explain: "Augmented intelligence enables entirely new capabilities beyond improving current work.",
tags: ["ai", "types"]
},
{
type: "mcq",
q: "PCI DSS standard 11.1 requires testing for the presence of wireless access points on what schedule?",
options: ["Once every five years", "Only after a breach", "Quarterly", "Monthly", "Never, it is optional"],
answer: 3,
explain: "Standard 11.1 requires quarterly detection of authorized and unauthorized wireless access points.",
tags: ["governance", "pci-dss"]
},
{
type: "mcq",
q: "Under PCI DSS 11.2, external network vulnerability scans must be performed by whom?",
options: ["Any intern", "An Approved Scanning Vendor", "A marketing agency", "A random volunteer", "The office landlord"],
answer: 3,
explain: "External scans under 11.2 must come from an Approved Scanning Vendor, at least quarterly and after significant changes.",
tags: ["governance", "pci-dss"]
},
{
type: "mcq",
q: "Under PCI DSS 11.3, how often must organizations conduct penetration testing?",
options: ["At least annually and after any significant upgrade or modification", "Once per decade", "Every week without exception", "Only when hiring new staff", "Never after the first test"],
answer: 0,
explain: "Organizations test at least annually; service providers test at least every six months and after control changes.",
tags: ["governance", "pci-dss"]
},
{
type: "mcq",
q: "PCI DSS version 4.0, which added requirements on phishing and e-commerce payment attacks, goes into effect on which date?",
options: ["March 31, 2024", "July 4, 2030", "January 1, 1999", "February 29, 2023", "December 25, 2018"],
answer: 2,
explain: "Version 4.0 replaced 3.2.1 effective March 31, 2024, with a transition period for harder requirements.",
tags: ["governance", "pci-dss"]
},
{
type: "mcq",
q: "Which governance mechanism provides voluntary general guidance rather than mandatory requirements?",
options: ["Policy", "Standard", "Procedure", "Regulation", "Guideline"],
answer: 4,
explain: "Guidelines are voluntary; policies, standards, and procedures are mandatory.",
tags: ["governance", "guidelines"]
},
{
type: "mcq",
q: "Ensuring an organization adheres to laws and regulations on information security and user data privacy is called what?",
options: ["Marketing", "Compliance", "Recruiting", "Catering", "Landscaping"],
answer: 1,
explain: "Compliance is adherence to security and privacy laws and regulations.",
tags: ["compliance", "definition"]
},
{
type: "mcq",
q: "A company handling personal data of European citizens must comply with which regulation?",
options: ["SOX", "GDPR", "FERPA", "GLBA", "COPPA"],
answer: 3,
explain: "The General Data Protection Regulation governs personal data of European citizens.",
tags: ["compliance", "regulations"]
},
{
type: "mcq",
q: "A retailer processing payment card data must comply with which standard?",
options: ["PCI DSS", "HIPAA", "GDPR", "FERPA", "ADA"],
answer: 0,
explain: "Financial, retail, and e-commerce firms handling card data follow PCI DSS.",
tags: ["compliance", "regulations"]
},
{
type: "mcq",
q: "A hospital protecting patient health information must comply with which regulation?",
options: ["PCI DSS", "GDPR", "HIPAA", "SOX", "DMCA"],
answer: 2,
explain: "Healthcare organizations follow HIPAA rules for patient health information.",
tags: ["compliance", "regulations"]
},
{
type: "mcq",
q: "Viewing compliance as a source of best practices that minimize cyber-incident risk reflects which perspective?",
options: ["Negative perspective", "Positive perspective", "Hostile perspective", "Indifferent perspective", "Neutral perspective"],
answer: 4,
explain: "The carrot view treats compliance guidance as risk-reducing best practice.",
tags: ["compliance", "perspectives"]
},
{
type: "mcq",
q: "Withdrawal of a permit to function as a penalty for noncompliance is an example of which consequence?",
options: ["Fine", "Loss of license", "Sanction", "Reputational damage", "Contractual impact"],
answer: 1,
explain: "Loss of license withdraws permission to operate; fines are monetary and sanctions include withheld payments.",
tags: ["compliance", "penalties"]
},
{
type: "mcq",
q: "Suspending or terminating a contract over noncompliance is an example of which consequence?",
options: ["Fine", "Sanction", "Reputational damage", "Contractual impact", "Loss of license"],
answer: 3,
explain: "Contractual impacts suspend or end agreements after compliance failures.",
tags: ["compliance", "penalties"]
},
{
type: "mcq",
q: "Quality-assurance tests determining how well operations meet security regulations are called what?",
options: ["Compliance monitoring", "Penetration testing", "Social engineering", "Password cracking", "Wardriving"],
answer: 0,
explain: "Compliance monitoring verifies conformity and generates analysis and reporting.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "Taking reasonable steps to secure and protect organizational assets, reputation, and finances defines which concept?",
options: ["Due diligence", "Due date", "Due care", "Due process", "Due credit"],
answer: 2,
explain: "Due care is reasonable protection effort; due diligence identifies and mitigates third-party risks.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "Identifying and mitigating risks brought on by third parties defines which concept?",
options: ["Due process", "Due credit", "Due care", "Due date", "Due diligence"],
answer: 4,
explain: "Due diligence targets third-party risk identification and mitigation.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "A dedicated internal team continuously evaluates workflows with automation tools instead of random manual spot checks. What is this?",
options: ["External audit", "Internal compliance monitoring", "Peer review", "Press briefing", "Customer survey"],
answer: 1,
explain: "Internal monitoring uses dedicated teams and automation compliance tools with alerts and reports.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "If automation software detects a spike or drop in compliance data, what does it do?",
options: ["Deletes all records", "Generates an alert to stakeholders", "Orders new hardware", "Shuts down the network", "Hires more staff"],
answer: 3,
explain: "Automation tools alert stakeholders and can generate an internal compliance report for auditors.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "A professional third party examines protections and issues an official verification of truth. What is that report called?",
options: ["An attestation", "A rumor", "A coupon", "A menu", "A postcard"],
answer: 0,
explain: "External compliance reports serve as attestation, verifying truth or authenticity.",
tags: ["compliance", "monitoring"]
},
{
type: "mcq",
q: "A company asks customers for an address and phone number for a valid business purpose. Which collection type is this?",
options: ["Concealed collection", "Questionable collection", "Surreptitious collection", "Open and legitimate collection", "Accidental collection"],
answer: 2,
explain: "Open collection gathers data for a valid purpose with the user's knowledge, not secretly.",
tags: ["compliance", "privacy"]
},
{
type: "mcq",
q: "Data gathered secretly without clear user knowledge, express permission, or business case is which type?",
options: ["Open collection", "Legitimate collection", "Transparent collection", "Consented collection", "Concealed and questionable collection"],
answer: 4,
explain: "Concealed collection lacks knowledge, permission, and a clear business case.",
tags: ["compliance", "privacy"]
},
{
type: "mcq",
q: "On average, how many trackers does each smartphone app contain on average?",
options: ["One", "Zero", "Three", "Six", "Fifty"],
answer: 1,
explain: "The average app has six trackers collecting interaction and location data.",
tags: ["compliance", "privacy"]
},
{
type: "mcq",
q: "There are currently no universal protections all nations follow. What is the term for country-level rules such as EU requirements?",
options: ["Global data protections", "Galactic data protections", "Fictional data protections", "National data protections", "Expired data protections"],
answer: 3,
explain: "No global protections exist; EU rules are national protections and US state laws are local/regional.",
tags: ["compliance", "protections"]
},
{
type: "mcq",
q: "Under EU rules, living individuals whose personal data is collected are called what?",
options: ["Data subjects", "Controllers", "Processors", "Custodians", "Vendors"],
answer: 0,
explain: "Data subjects hold EU erasure rights over their collected personal data.",
tags: ["compliance", "protections"]
},
{
type: "mcq",
q: "The EU principle giving individuals a legal right to have private data erased is called what?",
options: ["Right to audit", "Right to be forgotten", "Right to advertise", "Right to incorporate", "Right to franchise"],
answer: 2,
explain: "The right to be forgotten requires erasure of personal data without undue delay.",
tags: ["compliance", "protections"]
},
{
type: "mcq",
q: "In EU practice, the phrase undue delay for erasing personal data is interpreted as about how long?",
options: ["Ten years", "One year", "Six months", "About 30 days", "One hour"],
answer: 4,
explain: "Undue delay is interpreted as roughly 30 days for controllers to erase data.",
tags: ["compliance", "protections"]
},
{
type: "mcq",
q: "Which statement about US data protection law is correct?",
options: ["The US has no right-to-be-forgotten regulation and state laws vary widely", "The US has a federal right-to-be-forgotten identical to the EU", "All US states share one identical privacy law", "Data ownership is fully settled in the US", "The US follows GDPR directly"],
answer: 1,
explain: "Ownership and control of data remain unsettled in the US, with varying state protections.",
tags: ["compliance", "protections"]
},
{
type: "mcq",
q: "A SOC was once understood as a physical room but is now better described as what?",
options: ["A software license", "A function performed by defenders", "A cable type", "A firewall model", "A desk brand"],
answer: 3,
explain: "A SOC is now a security operations function covering monitoring, response, remediation, and coordination.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "Which task is NOT listed as a SOC team responsibility?",
options: ["Compliance and coordination", "Proactive monitoring", "Incident response and recovery", "Remediation activities", "Manufacturing laptop hardware"],
answer: 0,
explain: "SOC duties span monitoring, response, remediation, compliance, and coordination, not hardware manufacturing.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "Finding linkages among multiple external and internal data sources to improve accuracy and cut false positives is called what?",
options: ["Encryption", "Compression", "Pagination", "Correlation", "Fragmentation"],
answer: 2,
explain: "Correlation analysis must scale to large threats and turn data into actionable steps.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "Security personnel once searched manually for attack evidence and configured devices by hand. What does this illustrate?",
options: ["Automation is impossible", "Information security has traditionally been more manual than automated", "Manual work is always faster", "Devices configure themselves", "Attackers never automate"],
answer: 0,
explain: "Security work was highly manual; automation now streamlines and speeds these processes.",
tags: ["soc", "automation"]
},
{
type: "mcq",
q: "An unaddressed equipment problem that causes additional future problems is called what?",
options: ["Technical debt", "Time efficiency", "Baseline", "Guardrail", "Workforce multiplier"],
answer: 4,
explain: "Technical debt compounds when automation or equipment issues are left unresolved.",
tags: ["soc", "risks"]
},
{
type: "mcq",
q: "Over-reliance on one automated control whose failure halts the whole process creates which risk?",
options: ["Redundancy", "Load balancing", "Diversity", "Failover", "Single point of failure"],
answer: 1,
explain: "A faulty control with no backup stops the entire automated process.",
tags: ["soc", "risks"]
},
{
type: "mcq",
q: "Developers merging changes back to the main code branch several times daily is called what?",
options: ["Continuous delivery", "Continuous deployment", "Waterfall release", "Continuous integration", "Annual patching"],
answer: 3,
explain: "Continuous integration validates small merged changes early through builds and automated tests.",
tags: ["soc", "devops"]
},
{
type: "mcq",
q: "Automatically deploying compiled code changes to testing or production environments describes which process?",
options: ["Continuous delivery", "Manual coding", "Continuous integration", "Brainstorming", "Budgeting"],
answer: 0,
explain: "Continuous delivery extends integration with automatic deployment to test or production stages.",
tags: ["soc", "devops"]
},
{
type: "mcq",
q: "Releasing every pipeline-passing change to customers immediately with no human intervention describes which process?",
options: ["Annual release", "Quarterly review", "Continuous deployment", "Continuous integration", "Manual planning"],
answer: 2,
explain: "Continuous deployment ships each passing change; only a failed test blocks release.",
tags: ["soc", "devops"]
},
{
type: "mcq",
q: "A website using a browser geolocation feature to learn visitor location without writing hardware code uses which technology?",
options: ["Compiler", "Debugger", "Application programming interface", "Spreadsheet", "Word processor"],
answer: 4,
explain: "APIs give developers high-level access to platform resources and data.",
tags: ["soc", "api"]
},
{
type: "mcq",
q: "The set of automated tools connecting on-premises and cloud applications with prebuilt connectors is also called what?",
options: ["SaaS", "iPaaS", "PaaS", "USB", "VGA"],
answer: 1,
explain: "Integration platform as a service links apps and data across environments.",
tags: ["soc", "api"]
},
{
type: "mcq",
q: "A short snippet of code ideal for automation, with loose typing and no declaration requirements, is called what?",
options: ["Novel", "Contract", "Invoice", "Script", "Blueprint"],
answer: 3,
explain: "Scripts invoke other programs easily and deploy fast on UNIX and Linux systems.",
tags: ["soc", "scripting"]
},
{
type: "mcq",
q: "Automations that constantly watch cloud deployments, find baseline deviations, and can remediate automatically are called what?",
options: ["Guardrails", "Doorbells", "Bookmarks", "Wallpaper", "Screensavers"],
answer: 0,
explain: "Security guardrails use cloud APIs to build security without slowing development.",
tags: ["soc", "guardrails"]
},
{
type: "mcq",
q: "Creating and setting up IT infrastructure, including user and system access to resources, is called what?",
options: ["Shredding", "Provisioning", "Recycling", "Retiring", "Unplugging"],
answer: 2,
explain: "Provisioning is the early deployment stage for servers, apps, networks, and storage.",
tags: ["soc", "provisioning"]
},
{
type: "mcq",
q: "A cloud control acting like a virtual firewall over inbound and outbound traffic to a load balancer is called what?",
options: ["Password policy", "Backup tape", "Office chair", "Whiteboard", "Security group"],
answer: 4,
explain: "Security groups attach to network interfaces and update automatically once configured.",
tags: ["soc", "security-groups"]
},
{
type: "mcq",
q: "Automating one task differs from organizing many tasks into an automated functional process. What is the latter?",
options: ["Automation", "Orchestration", "Scripting", "Typing", "Printing"],
answer: 1,
explain: "Orchestration automates entire workflows; automation runs an individual task.",
tags: ["soc", "orchestration"]
},
{
type: "mcq",
q: "Without SOAR an admin manually blocks an attacker's IP after a brute-force alert. With SOAR the platform does what?",
options: ["Orders pizza", "Automatically and immediately blocks the attacker IP", "Deletes all user accounts", "Turns off all logging", "Sends a thank-you note to the attacker"],
answer: 3,
explain: "SOAR can act the moment malicious behavior is detected without waiting for staff.",
tags: ["soc", "orchestration"]
},
{
type: "mcq",
q: "Threat hunting assumes which condition about the network?",
options: ["It is already infected with attackers inside", "It has never been attacked", "It needs no monitoring", "It has no endpoints", "It cannot be defended"],
answer: 0,
explain: "Hunters assume attackers evaded controls and are currently inside, not trying to enter.",
tags: ["threat-hunting", "definition"]
},
{
type: "mcq",
q: "Threat hunting is best described with which three adjectives?",
options: ["Reactive, single-pass, and fully automated", "Proactive, iterative, and predominantly human", "Accidental, rare, and fully manual", "Secretive, illegal, and destructive", "Instant, permanent, and effortless"],
answer: 2,
explain: "Hunting is proactive, repetitive, and human-led rather than automated detection.",
tags: ["threat-hunting", "definition"]
},
{
type: "mcq",
q: "At the Managed level of threat-hunting maturity, who performs hunts and with what input?",
options: ["Dedicated hunters with machine learning", "Integrated SOC teams sharing community data", "No one, hunts never happen", "Outsourced chefs with recipes", "Volunteers using basic threat feeds with indicators of compromise"],
answer: 4,
explain: "Level 2 uses volunteers, basic IoC feeds, text searches, and only occasional hunts.",
tags: ["threat-hunting", "maturity"]
},
{
type: "mcq",
q: "A dedicated threat hunter running a formal regular process with statistical analysis describes which level?",
options: ["Initial", "Quantitatively Managed", "Managed", "Defined", "Optimized"],
answer: 1,
explain: "Level 3 Defined assigns a dedicated hunter, regular hunts, key-area collection, and statistics.",
tags: ["threat-hunting", "maturity"]
},
{
type: "mcq",
q: "Continuous hunts integrated across the SOC with shared community data and machine learning describe which level?",
options: ["Initial", "Managed", "Defined", "Optimized", "Quantitatively Managed"],
answer: 3,
explain: "Level 5 Optimized is continuous, integrated, ML-assisted, and community-sharing.",
tags: ["threat-hunting", "maturity"]
},
{
type: "mcq",
q: "A proven-correct threat-hunting hypothesis should first be handled how?",
options: ["Sold to advertisers", "Deleted quietly", "Turned over to the SOC to root out the infiltration", "Posted on social media", "Ignored for a year"],
answer: 0,
explain: "Correct hypotheses go to the SOC for eradication and stronger defenses; false ones simply rule out that path.",
tags: ["threat-hunting", "process"]
},
{
type: "mcq",
q: "A fixed process where researchers manually create algorithms to learn patterns from historical data is called what?",
options: ["Machine learning", "Data analytics", "Artificial intelligence", "Threat hunting", "Orchestration"],
answer: 2,
explain: "Data analytics relies on human interaction to query data and test assumptions.",
tags: ["ai", "definitions"]
},
{
type: "mcq",
q: "Using statistical techniques so systems progressively improve at a specific task from data is called what?",
options: ["Cooking", "Gardening", "Machine learning", "Knitting", "Landscaping"],
answer: 4,
explain: "Machine learning is the AI subset that refines algorithms through successive iterations.",
tags: ["ai", "definitions"]
},
{
type: "mcq",
q: "Which nesting of concepts is correct?",
options: ["AI contains data analytics which contains ML", "SOC contains all three", "Data analytics contains AI which contains ML", "ML contains AI which contains data analytics", "All three are unrelated"],
answer: 1,
explain: "AI is a subset of data analytics, and ML is a subset of AI.",
tags: ["ai", "definitions"]
},
{
type: "mcq",
q: "The 1950 paper Computing Machinery and Intelligence and the famous test of machine thinking came from whom?",
options: ["Alan Turing", "Isaac Newton", "Marie Curie", "Galileo Galilei", "Charles Darwin"],
answer: 3,
explain: "Turing framed whether machines using information and reason could think and act.",
tags: ["ai", "history"]
},
{
type: "mcq",
q: "The AI chatbot built on large language model algorithms and tuned with supervised and reinforcement learning, released in November 2022, is which product?",
options: ["A typewriter", "A spreadsheet", "A firewall", "A router", "ChatGPT"],
answer: 0,
explain: "ChatGPT's release triggered an industry race to embed AI in products.",
tags: ["ai", "history"]
},
{
type: "mcq",
q: "Before an attack, AI helps security teams mainly by doing what?",
options: ["Providing visibility and flagging threats and anomalies early", "Writing parking tickets", "Watering office plants", "Booking flights", "Ordering supplies"],
answer: 2,
explain: "Early visibility, anomaly investigation, and high-risk behavior identification precede attacks.",
tags: ["ai", "security-uses"]
},
{
type: "mcq",
q: "Predicting where a breach is most likely by weighing inventory, exposure, and control effectiveness is which AI task?",
options: ["Descriptive explanation", "Asset inventory", "Ticket creation", "Payroll processing", "Perform breach risk prediction"],
answer: 4,
explain: "Breach-risk prediction directs resources and control tuning toward likely failure points.",
tags: ["ai", "security-tasks"]
},
{
type: "mcq",
q: "An AI tool that finds vulnerabilities traditional scanners miss with customizable web-traffic prompts is called what?",
options: ["BurgGPT", "RecipeGPT", "PentestGPT", "WordGPT", "TravelGPT"],
answer: 1,
explain: "BurgGPT audits web traffic for missed flaws; PentestGPT assists penetration testing.",
tags: ["ai", "security-tools"]
},
{
type: "mcq",
q: "A small organization lacks the huge volumes of high-quality data AI needs. Which AI risk is this?",
options: ["Perfect tuning", "Full transparency", "Zero false positives", "Inadequate data", "Eternal models"],
answer: 3,
explain: "Without good data, AI accuracy suffers, especially for smaller customers.",
tags: ["ai", "risks"]
},
{
type: "mcq",
q: "Attackers compromise a security AI and alter its algorithms to ignore attacks, like a rootkit blinding an OS. Which adversarial AI risk is this?",
options: ["Compromise the algorithms", "Talent shortage", "Budget surplus", "Power outage", "Office relocation"],
answer: 0,
explain: "Compromised algorithms silently permit attacks the AI should catch.",
tags: ["ai", "adversarial"]
},
{
type: "mcq",
q: "Attackers poison machine-learning training data so models produce false negatives that cloak intrusions. Which risk is this?",
options: ["Data backup", "Taint ML training data", "Password rotation", "Software update", "Office cleaning"],
answer: 2,
explain: "Tainted training data blinds models to real attacker activity.",
tags: ["ai", "adversarial"]
},
{
type: "mcq",
q: "Threat actors use AI to break defenses and craft mutating malware that evades detection. Which risk is this?",
options: ["Defensive patching", "User training", "Insurance purchase", "Use AI maliciously", "Hardware refresh"],
answer: 4,
explain: "Offensive AI helps attackers circumvent controls with adaptive malware.",
tags: ["ai", "adversarial"]
},
{
type: "mcq",
q: "A technician describes governance to a new hire. Which statement is NOT correct?",
options: ["Oversight without direct operations is its posture", "Governance assigns decision responsibility and direction", "Governance ignores service delivery, risk monitoring, and mitigation", "Governance reports performance to drive improvement", "Governance oversees policy implementation"],
answer: 1,
explain: "Overseeing delivery, implementation, and risk is central to governance, not excluded.",
tags: ["governance", "definition"]
},
{
type: "mcq",
q: "A technician explains scripting to an intern. Which statement is NOT correct?",
options: ["Scripts are ideal for automation", "Runtimes ship with the OS", "Scripting must never be used for automation", "Common languages include JavaScript and Python", "Scripts invoke other programs easily"],
answer: 3,
explain: "Short script snippets are ideal automation vehicles, widely available on UNIX and Linux.",
tags: ["soc", "scripting"]
},
{
type: "mcq",
q: "Which statement about security guardrails is NOT correct?",
options: ["They add friction to slow development", "They watch deployments continuously", "They leverage cloud APIs", "They can remediate automatically", "They enforce baselines"],
answer: 0,
explain: "Guardrails build automated security without slowing development processes.",
tags: ["soc", "guardrails"]
},
{
type: "mcq",
q: "Which statement about AI in cybersecurity is NOT a listed risk?",
options: ["Tainted training data cloaks attackers", "Compromised algorithms ignore attacks", "Models degrade without maintenance", "Malicious AI use mutates malware", "AI answers arrive too slowly to be useful"],
answer: 2,
explain: "Speed of indicators is not listed; data, tuning, transparency, and adversarial risks are.",
tags: ["ai", "risks"]
},
{
type: "mcq",
q: "Which characteristic does NOT describe threat hunting?",
options: ["Proactive", "Iterative", "Predominantly human", "Repetitive", "Recursive"],
answer: 4,
explain: "Hunting is proactive, repetitive, and human-led; recursive is not the term used.",
tags: ["threat-hunting", "definition"]
},
{
type: "mcq",
q: "AI is correctly described as a subset of which domain?",
options: ["Threat hunting", "Data analytics", "Help desk", "Facilities", "Payroll"],
answer: 1,
explain: "Data analytics contains AI, and AI contains machine learning.",
tags: ["ai", "definitions"]
},
{
type: "mcq",
q: "Which task is NOT listed among AI information-security tasks?",
options: ["Analyze controls", "Reduce threat exposure", "Configure controls", "Conduct asset inventory", "Predict breach risk"],
answer: 3,
explain: "Analyzing controls differs from configuring them; configuration is not a listed AI task.",
tags: ["ai", "security-tasks"]
},
{
type: "mcq",
q: "Which threat-hunting level relies on existing SOC personnel running ad hoc hunts with little data and standard reactive tools?",
options: ["Initial", "Managed", "Defined", "Quantitatively Managed", "Optimized"],
answer: 0,
explain: "Level 1 Initial reuses SOC staff, ad hoc hunts, sparse data, and reactive tooling.",
tags: ["threat-hunting", "maturity"]
},
{
type: "mcq",
q: "Viewing and changing local password, lockout, and audit policies uses which Windows console?",
options: ["Calculator", "Paint", "secpol.msc", "Media Player", "Solitaire"],
answer: 2,
explain: "The Local Security Policy console edits password history, age, length, complexity, and lockout.",
tags: ["projects", "secpol"]
},
{
type: "multi",
q: "Which three describe governance activities? (Select 3)",
options: ["Assign decision-making responsibility and strategic direction", "Oversee delivery, implementation, and risk mitigation", "Report performance and drive improvements", "Configure firewall rules by hand", "Water office plants"],
answer: [0, 1, 2],
explain: "Assign, oversee, and report are the three governance activities.",
tags: ["governance", "activities"]
},
{
type: "multi",
q: "Which three are listed concerns with private data collection and use? (Select 3)",
options: ["Data gathered and kept in secret", "Accuracy cannot be verified or corrected", "Informed consent missing or misunderstood", "All collection is fully transparent", "Users control every data broker"],
answer: [0, 1, 2],
explain: "Secrecy, unverifiable accuracy, and absent consent headline the collection concerns.",
tags: ["compliance", "privacy"]
},
{
type: "multi",
q: "Which three are listed benefits of security automation? (Select 3)",
options: ["Produce time efficiency", "Enforce baselines", "Reduce reaction time", "Increase manual toil", "Raise breach counts"],
answer: [0, 1, 2],
explain: "Efficiency, baseline enforcement, and faster reactions are core automation benefits.",
tags: ["soc", "benefits"]
},
{
type: "multi",
q: "Which three are adversarial AI risks? (Select 3)",
options: ["Compromise the algorithms to ignore attacks", "Taint ML training data to hide attackers", "Use AI maliciously to bypass defenses", "Buy more office chairs", "Paint the server room"],
answer: [0, 1, 2],
explain: "Algorithm compromise, data poisoning, and offensive AI use threaten AI defenses.",
tags: ["ai", "adversarial"]
},
{
type: "multi",
q: "Which three are listed AI security tasks? (Select 3)",
options: ["Analyze controls for strengths and gaps", "Conduct asset inventory with business criticality", "Manage incident response with attack context", "Mow the facility lawn", "Cook staff lunches"],
answer: [0, 1, 2],
explain: "Control analysis, inventory, and response management are listed AI security tasks.",
tags: ["ai", "security-tasks"]
},
{
type: "tf",
q: "Governance is concerned with overseeing service delivery, policy implementation, and risk monitoring and mitigation.",
answer: true,
explain: "Oversight of delivery and risk is a core governance activity.",
tags: ["governance", "definition"]
},
{
type: "tf",
q: "A processor independently decides how personal data is used and bears final responsibility for it.",
answer: false,
explain: "The controller decides use and owns responsibility; the processor only acts for the controller.",
tags: ["governance", "roles"]
},
{
type: "tf",
q: "The United States has a federal right-to-be-forgotten regulation matching the EU rule.",
answer: false,
explain: "The US has no such federal rule, and state protections vary widely.",
tags: ["compliance", "protections"]
},
{
type: "tf",
q: "Data analytics relies on human interaction to query data and test assumptions, while AI operates autonomously once built.",
answer: true,
explain: "Human-directed analytics contrasts with self-directed AI systems.",
tags: ["ai", "definitions"]
},
{
type: "tf",
q: "Threat hunting assumes attackers are already inside the network rather than trying to enter from outside.",
answer: true,
explain: "Hunters seek invasions that evaded existing controls.",
tags: ["threat-hunting", "definition"]
},
{
type: "tf",
q: "Machine learning is a subset of artificial intelligence that improves task performance from data.",
answer: true,
explain: "ML nests inside AI, which nests inside data analytics.",
tags: ["ai", "definitions"]
},
{
type: "fill",
q: "The incident response _____ lists specific mandatory actions to take for threats.",
answer: "playbook",
explain: "Playbooks give numbered response steps for each threat type.",
tags: ["governance", "procedures"]
},
{
type: "fill",
q: "Official third-party verification of truth in a compliance report is called an _____.",
answer: "attestation",
explain: "External reports attest that protections meet requirements.",
tags: ["compliance", "monitoring"]
},
{
type: "fill",
q: "Automating entire multi-task workflows instead of single tasks is called _____.",
answer: "orchestration",
explain: "Orchestration coordinates many automated tasks into one process.",
tags: ["soc", "orchestration"]
},
{
type: "fill",
q: "A tentative, testable assumption about attacker activity is called a _____.",
answer: "hypothesis",
explain: "Hunters investigate hypotheses such as ransomware file-renaming spikes.",
tags: ["threat-hunting", "process"]
},
{
type: "fill",
q: "The tracked period for which collected data is kept is called _____.",
answer: "retention",
explain: "Retention schedules pair with data inventories for compliance.",
tags: ["compliance", "protections"]
},
{
type: "match",
q: "Match each governance body to its description.",
pairs: [
{ item: "Board", match: "Internal directors approving strategy" },
{ item: "Committee", match: "Board subset managing governance issues" },
{ item: "Regulatory", match: "Agencies enforcing government directives" },
{ item: "Industry", match: "Sector group creating and auditing policies" }
],
answer: undefined,
explain: "Boards decide, committees specialize, regulators enforce, industries self-govern.",
tags: ["governance", "bodies"]
},
{
type: "match",
q: "Match each data role to its duty.",
pairs: [
{ item: "Owner", match: "Sets required security level" },
{ item: "Custodian", match: "Reviews settings and access records" },
{ item: "Controller", match: "Collects data and manages consent" },
{ item: "Processor", match: "Processes data for the controller" }
],
answer: undefined,
explain: "Owners decide, custodians maintain, controllers collect, processors handle.",
tags: ["governance", "roles"]
},
{
type: "match",
q: "Match each governance mechanism to its force.",
pairs: [
{ item: "Policy", match: "Mandatory requirements from a governing body" },
{ item: "Procedure", match: "Mandatory numbered implementation steps" },
{ item: "Standard", match: "Mandatory uniform secure configurations" },
{ item: "Guideline", match: "Voluntary general guidance and support" }
],
answer: undefined,
explain: "Policies, procedures, and standards bind; guidelines only advise.",
tags: ["governance", "mechanisms"]
},
{
type: "match",
q: "Match each PCI DSS Requirement 11 standard to its frequency.",
pairs: [
{ item: "11.1 wireless-point testing", match: "Quarterly" },
{ item: "11.2 vulnerability scans", match: "Quarterly and after significant changes" },
{ item: "11.3 organization pen test", match: "Annually and after major upgrades" },
{ item: "11.3 service-provider pen test", match: "Every six months and after changes" }
],
answer: undefined,
explain: "Wireless and scans recur quarterly; pen tests annual or semiannual.",
tags: ["governance", "pci-dss"]
},
{
type: "match",
q: "Match each automated software process to its behavior.",
pairs: [
{ item: "Continuous integration", match: "Frequent merges with build and test validation" },
{ item: "Continuous delivery", match: "Automatic deployment to test or production stages" },
{ item: "Continuous deployment", match: "Immediate customer release of passing changes" },
{ item: "Manual planning", match: "Human design work before automation" }
],
answer: undefined,
explain: "Integrate often, deliver automatically, deploy continuously after planning.",
tags: ["soc", "devops"]
},
{
type: "match",
q: "Match each threat-hunting maturity level to its trait.",
pairs: [
{ item: "Managed Level 2", match: "Volunteers with basic IoC feeds" },
{ item: "Defined Level 3", match: "Dedicated hunter with statistics" },
{ item: "Quantitatively Managed Level 4", match: "Rotated analysts with dashboards" },
{ item: "Optimized Level 5", match: "Continuous hunts with shared data" }
],
answer: undefined,
explain: "Maturity climbs from volunteers to dedicated hunters to integrated ML teams.",
tags: ["threat-hunting", "maturity"]
},
{
type: "match",
q: "Match each intelligence tier to its capability.",
pairs: [
{ item: "Assisted intelligence", match: "Improves what people already do" },
{ item: "Augmented intelligence", match: "Enables entirely new capabilities" },
{ item: "Autonomous intelligence", match: "Machines acting fully on their own" },
{ item: "Machine learning", match: "Statistical task improvement from data" }
],
answer: undefined,
explain: "Assisted enhances, augmented extends, autonomous acts, ML learns.",
tags: ["ai", "types"]
},
{
type: "match",
q: "Match each automation benefit to its effect.",
pairs: [
{ item: "Produce time efficiency", match: "Less time needed per task" },
{ item: "Enforce baselines", match: "Required settings imposed everywhere" },
{ item: "Reduce reaction time", match: "Faster response to attacks" },
{ item: "Workforce multiplier", match: "Staff made more productive" }
],
answer: undefined,
explain: "Efficiency, baselines, speed, and leverage summarize automation gains.",
tags: ["soc", "benefits"]
}
]
});
