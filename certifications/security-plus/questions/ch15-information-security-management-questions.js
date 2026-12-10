window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 15: Information Security Management",
items: [
{
type: "mcq",
q: "Which definition best describes an asset in information security management?",
options: ["Only data stored in a database", "Any free tool downloaded from the internet", "Only items covered by insurance", "Only hardware that can be touched", "Any item with positive economic value"],
answer: 4,
explain: "An asset is any item with positive economic value.",
tags: ["asset", "definition"]
},
{
type: "mcq",
q: "Enterprise assets provide value, are hard to replace without major expense, time, skill, or resources, and may form part of what?",
options: ["The corporate identity of the organization", "The personal property of one employee", "A vendor sales catalog", "A temporary project folder", "An ISP routing table"],
answer: 0,
explain: "Enterprise assets may form part of corporate identity.",
tags: ["asset", "enterprise"]
},
{
type: "mcq",
q: "IT assets primarily include which three categories?",
options: ["Hardware, software, and data", "Buildings, cars, and furniture only", "Stocks, bonds, and cash only", "Patents, trademarks, and logos only", "People, pets, and plants"],
answer: 0,
explain: "IT assets are hardware, software, and data.",
tags: ["asset", "it-assets"]
},
{
type: "mcq",
q: "A faulty laptop is easy to replace but the customer database on it is extremely hard to replace. What does this show about asset value?",
options: [ "All hardware has equal value", "Data never has value", "Software never has value", "Value depends only on weight","Not all assets have the same value"],
answer: 4,
explain: "Assets differ in value; data can far exceed hardware value.",
tags: ["asset", "value"]
},
{
type: "mcq",
q: "In an IT asset reference table, which asset is rated high value because it is extremely difficult to replace?",
options: [ "Data such as customer and finance databases","System software such as an OS", "Physical servers and routers", "Outsourced voice services", "Office furniture"],
answer: 0,
explain: "Data is high value and extremely difficult to replace.",
tags: ["asset", "table-15-1"]
},
{
type: "mcq",
q: "In an IT asset reference table, customized business software such as a customized order transaction application is rated how?",
options: [ "Illegal to use", "A physical item", "An outsourced service","High value as unique and customized for the enterprise", "No value at all"],
answer: 3,
explain: "Customized business software is unique and high value.",
tags: ["asset", "table-15-1"]
},
{
type: "mcq",
q: "In an IT asset reference table, system software such as an operating system is rated how?",
options: ["High value and irreplaceable", "A tangible building", "An intangible patent", "A financial service", "No, it can be easily replaced"],
answer: 4,
explain: "System software can be easily replaced.",
tags: ["asset", "table-15-1"]
},
{
type: "mcq",
q: "In an IT asset reference table, physical items such as servers, routers, and power supplies are rated how?",
options: [ "A type of data", "No, they can be easily replaced","Extremely difficult to replace", "High value trade secrets", "Customized for one enterprise"],
answer: 1,
explain: "Physical items can be easily replaced.",
tags: ["asset", "table-15-1"]
},
{
type: "mcq",
q: "Which definition best describes asset management?",
options: [ "Minimizing all costs at any price", "Buying the cheapest hardware available", "Deleting old files to save disk space", "The coordinated activity of an organization to realize value from its assets","Counting only office furniture once a year"],
answer: 3,
explain: "Asset management realizes value through governance and cost-effective use.",
tags: ["asset", "management"]
},
{
type: "mcq",
q: "Asset management makes decisions that optimize the value assets deliver. What short-sighted mistake does it avoid?",
options: [ "Planning any purchases","Simply minimizing asset costs, which can harm the organization over time", "Training any employees", "Documenting any procedures", "Tracking any inventory"],
answer: 1,
explain: "Cost minimizing alone can harm the organization over time.",
tags: ["asset", "management"]
},
{
type: "mcq",
q: "ISO 55000:2014 is described as the leading document on asset management. How long is it and what is its listed price?",
options: [ "50 pages costing 500 dollars", "26 pages listed at 157 dollars", "10 pages costing 25 dollars","5 pages costing 10 dollars", "100 pages provided free"],
answer: 1,
explain: "ISO 55000:2014 is 26 pages listed at 157 dollars.",
tags: ["asset", "iso-55000"]
},
{
type: "mcq",
q: "Generating an asset list can take an average of 96 hours and require how many tools, with counts done monthly or quarterly?",
options: ["A combination of 8 to 10 tools", "Exactly 1 tool", "Exactly 2 tools", "No tools at all", "More than 100 tools"],
answer: 0,
explain: "Asset lists average 96 hours with 8 to 10 tools.",
tags: ["asset", "inventory-gap"]
},
{
type: "mcq",
q: "When an unrecorded asset is breached, SOC personnel may face which problem?",
options: [ "Automatic patching of all systems", "Free backup storage","Inability to identify the owner, custodian, alert source, or even the asset existence", "Faster internet speeds", "Lower electricity bills"],
answer: 2,
explain: "Unknown assets block owner, source, and response identification.",
tags: ["asset", "soc-impact"]
},
{
type: "mcq",
q: "Cybersecurity asset management (CAM) combines asset management with information security and identifies assets how?",
options: [ "Only during audits", "Continuously and in real time", "Only after a breach", "By asking vendors to guess","Once per decade by hand"],
answer: 1,
explain: "CAM identifies assets continuously and in real time.",
tags: ["asset", "cam"]
},
{
type: "mcq",
q: "CAM covers endpoints, servers, IoT devices, and cloud-based resources, and can also identify what through vulnerability scanners?",
options: [ "Vacation schedules","Potential security risks or gaps affecting each asset", "Employee lunch preferences", "Office paint colors", "Parking space assignments"],
answer: 1,
explain: "CAM uses vulnerability scanners to find asset risks and gaps.",
tags: ["asset", "cam"]
},
{
type: "mcq",
q: "An up-to-date CAM asset list helps answer all of the following alert questions EXCEPT which one?",
options: [ "What software runs on each device", "Whether devices had known vulnerabilities", "What the CEO ate for breakfast","Which devices and users were associated with the alerts", "Where the devices are located"],
answer: 2,
explain: "CAM answers device, user, location, software, and vulnerability questions.",
tags: ["asset", "cam"]
},
{
type: "mcq",
q: "The statement that you cannot secure something if you do not know that it exists best supports which practice?",
options: ["Maintaining an accurate and current asset inventory such as CAM", "Deleting all logs", "Disabling all firewalls", "Sharing passwords openly", "Ignoring alerts"],
answer: 0,
explain: "Knowing what exists is the basis of protection.",
tags: ["asset", "cam"]
},
{
type: "mcq",
q: "CAM introduces MTTI. What does MTTI stand for and what does it reveal?",
options: [ "Minimum Tickets to Issue, counting help desk calls", "Money Transferred to Insurers, pricing premiums","Mean Time to Inventory, showing when response lags from missing inventory information", "Mean Time to Internet, measuring download speed", "Maximum Time to Install, limiting patch windows"],
answer: 2,
explain: "MTTI is Mean Time to Inventory for inventory-driven response lag.",
tags: ["asset", "mtti"]
},
{
type: "mcq",
q: "Which order lists the seven asset lifecycle phases correctly from start to disposal?",
options: [ "Requirements definition, asset planning, creation/acquisition, operations and maintenance, monitoring, renewal/rehabilitation, disposal", "Planning, disposal, monitoring, renewal, operations, acquisition, requirements", "Acquisition, disposal, planning, monitoring, renewal, operations, requirements", "Monitoring, requirements, disposal, planning, acquisition, renewal, operations","Disposal, renewal, monitoring, operations, acquisition, planning, requirements"],
answer: 0,
explain: "Lifecycle runs requirements, planning, acquisition, operations, monitoring, renewal, disposal.",
tags: ["asset", "lifecycle"]
},
{
type: "mcq",
q: "The asset lifecycle is recurring because after disposal the flow returns to which phase?",
options: [ "Operations with no planning","Renewal only", "Monitoring only", "Disposal repeats itself", "Requirements definition for the next need"],
answer: 4,
explain: "Disposal leads back to requirements definition.",
tags: ["asset", "lifecycle"]
},
{
type: "mcq",
q: "Asset costs occur only at purchase time. Is this correct?",
options: [ "No, costs occur throughout the lifecycle including operations, maintenance, inspection, renewal, and disposal", "No, purchase is always free", "Yes, disposal pays the buyer","Yes, no other costs exist", "Yes, maintenance is always free"],
answer: 0,
explain: "Costs span the entire lifecycle, not just acquisition.",
tags: ["asset", "costs"]
},
{
type: "mcq",
q: "Operating costs for an asset include which continuing expenses?",
options: ["Staff time, energy, office space, and vehicles", "Only the initial purchase price", "Only the disposal fee", "Patent filing fees only", "Criminal fines only"],
answer: 0,
explain: "Operating costs cover staff, energy, space, and vehicles.",
tags: ["asset", "costs"]
},
{
type: "mcq",
q: "Preventive maintenance differs from corrective maintenance in what way?",
options: [ "Corrective is always free", "Preventive is never scheduled","Preventive helps prevent failure; corrective fixes problems after they occur", "Both mean the same thing", "Preventive deletes data; corrective buys hardware"],
answer: 2,
explain: "Preventive prevents failure; corrective addresses problems.",
tags: ["asset", "costs"]
},
{
type: "mcq",
q: "Inspections and condition assessments during the asset lifecycle are used to do what?",
options: [ "Delete the asset immediately", "Hide asset failures", "Transfer the asset to attackers", "Avoid all future planning","Evaluate the asset at a cost"],
answer: 4,
explain: "Inspections evaluate asset condition.",
tags: ["asset", "costs"]
},
{
type: "mcq",
q: "Renewal and rehabilitation costs occur when an asset is restored, and disposal costs occur when it is removed. Which statement is correct?",
options: [ "Renewal deletes all records","Both are real lifecycle cost categories", "Neither is a real cost", "Renewal is free but disposal is illegal", "Disposal always earns a profit"],
answer: 1,
explain: "Renewal and disposal are both lifecycle costs.",
tags: ["asset", "costs"]
},
{
type: "mcq",
q: "Asset acquisition, also called asset procurement, is the process of identifying and securing an asset to support what?",
options: [ "A vacation plan", "A sports bet", "A personal hobby with no business link","A business goal, including hardware, leases, and real estate contracts", "A hacker toolkit"],
answer: 3,
explain: "Acquisition secures resources for a business goal.",
tags: ["asset", "acquisition"]
},
{
type: "mcq",
q: "Acquisition begins by determining current and future needs. Why is this first step important?",
options: ["An internal process change may satisfy the need without another asset", "Needs never change", "Vendors must be paid first", "Funding is unlimited", "Approval is never needed"],
answer: 0,
explain: "A process change can avoid a new purchase.",
tags: ["asset", "acquisition"]
},
{
type: "mcq",
q: "After need, specifications, approval, and funding, organizations commonly use which method to select a vendor?",
options: [ "A random lottery", "A social media poll","A bidding process requesting qualified vendor bids", "A coin flip", "The first advertisement seen"],
answer: 2,
explain: "Bidding evaluates offers on price and other factors.",
tags: ["asset", "acquisition"]
},
{
type: "mcq",
q: "In a standard bidding process, vendors submit proposals with detailed product information and the organization reviews them on what basis?",
options: [ "Vendor logo color only", "Vendor office size only", "Number of sales calls only", "Length of company name only","Price, quality, availability, servicing, and other factors"],
answer: 4,
explain: "Standard bidding weighs price, quality, availability, and servicing.",
tags: ["asset", "bidding"]
},
{
type: "mcq",
q: "E-bidding differs from standard bidding in what way?",
options: [ "Only one vendor is ever allowed","Vendors bid online quickly, often on pricing without extra detail beyond price", "Vendors must appear in person", "Bids are never reviewed", "Price is never considered"],
answer: 1,
explain: "E-bidding platforms find vendors fast with online price-based bids.",
tags: ["asset", "bidding"]
},
{
type: "mcq",
q: "Asset assignment/accounting determines and records asset ownership and classification. Ownership is usually based on which entity?",
options: [ "An outside attacker", "No one at all", "The cleaning staff always","The department that purchased the asset, transferable between departments when needed", "A random employee"],
answer: 3,
explain: "Ownership follows the purchasing entity, usually departmental.",
tags: ["asset", "assignment"]
},
{
type: "mcq",
q: "An asset that can be used up or turned into cash within one fiscal year is classified as what, versus one kept more than a year?",
options: ["Current asset versus fixed asset", "Tangible versus intangible", "Operating versus nonoperating", "Public versus private", "Hot versus cold"],
answer: 0,
explain: "Current means within one year; fixed means long-term over a year.",
tags: ["asset", "classification"]
},
{
type: "mcq",
q: "An asset needed for the primary business function versus one not used daily but keeping the business financially stable is classified as what?",
options: [ "Hot versus warm", "Public versus secret","Operating asset versus nonoperating asset", "Current versus fixed", "Tangible versus intangible"],
answer: 2,
explain: "Operating assets serve the primary function; nonoperating support finances.",
tags: ["asset", "classification"]
},
{
type: "mcq",
q: "Hardware that can be touched versus software, data, patents, and intellectual property with monetary value but no physical form are classified as what?",
options: [ "Current versus fixed", "Operating versus nonoperating", "Hot versus cold site", "Internal versus external risk","Tangible asset versus intangible asset"],
answer: 4,
explain: "Tangible can be touched; intangible has value without physical form.",
tags: ["asset", "classification"]
},
{
type: "mcq",
q: "Asset tracking traces the location of which kind of assets, and helps decide when to upgrade, replace, or dispose of them?",
options: [ "Future products","Intangible assets only", "Tangible assets", "Rumors and guesses", "Deleted files"],
answer: 2,
explain: "Asset tracking traces tangible asset locations.",
tags: ["asset", "tracking"]
},
{
type: "mcq",
q: "Which three methods track tangible assets?",
options: [ "Bidding, funding, and approval", "Accept, transfer, and avoid", "Firewalls, routers, and switches","Affixed bar-code labels, RFID tags, and GPS tracking sensors", "Stripping, burning, and pulping"],
answer: 3,
explain: "Bar codes, RFID, and GPS track tangible assets.",
tags: ["asset", "tracking"]
},
{
type: "mcq",
q: "Inventory differs from asset tracking in what way?",
options: ["Inventory is raw materials, work in progress, and finished goods for sale", "They are identical", "Inventory tracks GPS satellites", "Asset tracking counts only cash", "Inventory means deleting assets"],
answer: 0,
explain: "Inventory is saleable materials and goods, not asset location tracing.",
tags: ["asset", "tracking-traps"]
},
{
type: "mcq",
q: "Asset enumeration differs from inventory in what way?",
options: [ "Enumeration is a firewall rule", "Enumeration is a backup type","Enumeration is a seller listing of assets being sold", "Enumeration means shredding paper", "Enumeration means deleting data"],
answer: 2,
explain: "Asset enumeration is the seller asset listing.",
tags: ["asset", "enumeration"]
},
{
type: "mcq",
q: "Information security enumeration differs from asset enumeration in what way?",
options: [ "It lists items for sale", "It counts warehouse stock", "It shreds documents", "It approves budgets","It creates an active connection to uncover attack vectors such as usernames, services, and audit configs"],
answer: 4,
explain: "Security enumeration probes targets for attack vectors; asset enumeration lists sale assets.",
tags: ["asset", "enumeration"]
},
{
type: "mcq",
q: "When an asset reaches end of useful life it goes through which two steps in order?",
options: [ "Tracking then bidding","Asset disposal then decommissioning", "Asset decommissioning (withdraw from service) then asset disposal (physically remove)", "Sale then repurchase", "Monitoring then acquisition"],
answer: 2,
explain: "Decommission first, then physically dispose.",
tags: ["asset", "disposal"]
},
{
type: "mcq",
q: "If a decommissioned asset is still usable it may be sold; otherwise it should be destroyed. Before sanitizing media, what must happen to valuable data?",
options: [ "Email it to strangers", "Delete the backups", "Ignore it completely","Transfer it to another device under data retention", "Post it publicly"],
answer: 3,
explain: "Data retention moves valuable data before sanitization.",
tags: ["asset", "disposal"]
},
{
type: "mcq",
q: "Strip-cut shredding turns paper into long vertical strips. What is its weakness?",
options: ["Pieces are tiny and safe", "It burns the paper", "It pulps fibers", "The strips can potentially be reconstructed", "It encrypts the text"],
answer: 3,
explain: "Strip-cut strips may be reconstructed.",
tags: ["asset", "destruction"]
},
{
type: "mcq",
q: "Cross-cut shredding adds horizontal cuts and micro-cut shredding produces tiny pieces. What is the effect?",
options: [ "It restores the document", "It copies the document","Larger pieces than strip-cut", "No improvement at all", "Smaller pieces that make reconstruction more difficult than strip-cut"],
answer: 4,
explain: "Cross-cut and micro-cut make reconstruction harder.",
tags: ["asset", "destruction"]
},
{
type: "mcq",
q: "Pulping breaks paper back into wood cellulose fibers after ink removal, while pulverizing does what?",
options: [ "Hammers the paper into dust", "Burns the paper", "Encrypts the paper", "Laminates the paper","Cuts long strips"],
answer: 0,
explain: "Pulverizing hammers paper into dust; pulping returns fibers.",
tags: ["asset", "destruction"]
},
{
type: "mcq",
q: "In 1979 students stormed the U.S. embassy in Tehran, seized strip-shredded documents, and had carpet weavers do what?",
options: [ "Translate menus","Burn the strips", "Reconstruct the strips, compromising secrets and endangering agents", "Sell new shredders", "Deliver mail faster"],
answer: 2,
explain: "The strips were reconstructed and later published.",
tags: ["asset", "destruction"]
},
{
type: "mcq",
q: "For electronic media, why must staff never rely on the operating system delete command to erase data?",
options: [ "Delete works too well", "Forensic tools do not exist", "Disks self-clean instantly","Deleted data may still be retrieved with third-party forensic tools", "Delete is too expensive"],
answer: 3,
explain: "OS delete does not securely remove data.",
tags: ["asset", "sanitization"]
},
{
type: "mcq",
q: "Wiping overwrites disk space with zeros or random data, while degaussing does what to a magnetic hard disk drive?",
options: ["Permanently destroys it by reducing or eliminating its magnetic field", "Backs it up to the cloud", "Encrypts it with a password", "Defragments it for speed", "Installs an OS on it"],
answer: 0,
explain: "Degaussing kills the magnetic field of HDDs.",
tags: ["asset", "sanitization"]
},
{
type: "mcq",
q: "Degaussing cannot provide verification that a drive was destroyed. For regulated certification, what sequence may be required?",
options: [ "Pulverize then reboot", "Ignore verification","Degauss then delete", "Wipe first, verify destruction, then degauss to destroy permanently", "Burn then sell"],
answer: 3,
explain: "Wipe plus verification before degaussing supports certification.",
tags: ["asset", "sanitization"]
},
{
type: "mcq",
q: "Routine standard operating procedures can affect security even when they appear ordinary. Which Table 15-2 business process can delay needed security appliances through many layers?",
options: [ "Changing allow lists", "Using legacy applications", "Restarting a service", "Adjusting dependencies","Navigate multilayer approval process"],
answer: 4,
explain: "Multilayer approval slows acquisition.",
tags: ["change", "business-process"]
},
{
type: "mcq",
q: "Under Table 15-2, a change in ownership or stakeholders affects asset use and perception, while impact analysis or test results can change what?",
options: [ "Only vacation days","How devices are used or configured", "Nothing at all", "Only cafeteria menus", "Only parking rules"],
answer: 1,
explain: "Impact analysis and test results reshape device use and config.",
tags: ["change", "business-process"]
},
{
type: "mcq",
q: "Under Table 15-2, a backout plan describes rollback procedures after release into production, while a maintenance window is what?",
options: [ "A backup tape", "A firewall model", "A training video","A designated time when systems are brought down for routine maintenance", "A new office window"],
answer: 3,
explain: "Backout plans cover rollback; maintenance windows cover downtime.",
tags: ["change", "business-process"]
},
{
type: "mcq",
q: "Under Table 15-3, modifying allow lists/deny lists and changing a restricted activity to a permitted one can have what effect?",
options: ["No security effect", "Significantly affect security with unforeseen consequences", "Improve speed only", "Reduce costs only", "Delete all users"],
answer: 1,
explain: "Permission changes can significantly affect security.",
tags: ["change", "tech-process"]
},
{
type: "mcq",
q: "Under Table 15-3, downtime can leave restarted devices out of sync, and restarting a terminated service can create what?",
options: [ "New hardware", "Extra vacation","Gaps in security coverage", "Free software licenses", "Faster audits"],
answer: 2,
explain: "Restarts can open coverage gaps and sync issues.",
tags: ["change", "tech-process"]
},
{
type: "mcq",
q: "Under Table 15-3, legacy applications are no longer in widespread use and may carry what danger?",
options: [ "Perfect security", "Free upgrades forever", "Automatic compliance", "Zero risk","Unpatched vulnerabilities"],
answer: 4,
explain: "Legacy apps may harbor unpatched flaws.",
tags: ["change", "tech-process"]
},
{
type: "mcq",
q: "Change management is a systematic approach to transformations in workflows or technology. Its purpose covers which three aims?",
options: [ "Encrypting, deleting, and losing data","Effecting change, controlling change, and adapting to change", "Ignoring, hiding, and denying change", "Buying, selling, and shredding hardware", "Hiring, firing, and retiring staff only"],
answer: 1,
explain: "Effect, control, and adapt are the three aims.",
tags: ["change", "definition"]
},
{
type: "mcq",
q: "Change management policies state formal requirements, while change management procedures are what?",
options: [ "Marketing slogans", "Vendor advertisements", "Lunch menus","Optional suggestions", "Detailed mandatory steps required to comply with a policy"],
answer: 4,
explain: "Policies state rules; procedures give mandatory steps.",
tags: ["change", "policy-procedure"]
},
{
type: "mcq",
q: "Change documentation maintains an audit trail for rollback and helps ensure compliance with internal and external controls including what?",
options: ["Regulatory compliance", "Sports scores", "Weather forecasts", "Movie reviews", "Recipe books"],
answer: 0,
explain: "Documentation supports rollback and regulatory compliance.",
tags: ["change", "documentation"]
},
{
type: "mcq",
q: "Asset management monitors new assets as they are added, while change management monitors what?",
options: [ "Only office decor", "Only parking permits","Adjustments to existing assets that could affect security, such as router configuration changes", "Only new purchases", "Only employee birthdays"],
answer: 2,
explain: "Change management watches adjustments to existing assets.",
tags: ["change", "vs-asset-mgmt"]
},
{
type: "mcq",
q: "A Gantt chart uses horizontal lines to show what?",
options: [ "Network packet sizes", "Password lengths", "CPU temperatures", "Disk fragmentation","The amount of work completed during certain periods relative to planned work"],
answer: 4,
explain: "Gantt bars compare completed versus planned work over time.",
tags: ["change", "tools"]
},
{
type: "mcq",
q: "Larger organizations use specialized change-management software suites to maintain digital change logs and give stakeholders what?",
options: [ "Office snacks","An integrated view of changes and their impacts", "Free laptops", "Shorter workdays", "New job titles"],
answer: 1,
explain: "Suites provide an integrated change and impact view.",
tags: ["change", "tools"]
},
{
type: "mcq",
q: "Change-management suites may automatically create new diagrams illustrating change flow and indicate which policies need adjustment. These outputs are called what?",
options: [ "Burning charts and shredding rules", "Hiding logs and silencing alerts", "Buying hardware and firing staff","Updating diagrams and updating policies/procedures", "Deleting diagrams and ignoring policies"],
answer: 3,
explain: "Updating diagrams and policies/procedures track change effects.",
tags: ["change", "tools"]
},
{
type: "mcq",
q: "Version-control software prevents more than one person from changing the same code at once, tracks changes, and allows what when necessary?",
options: ["Rollback to earlier work", "Permanent deletion of history", "Public release of secrets", "Disabling all backups", "Blocking all users"],
answer: 0,
explain: "Version control tracks history and supports rollback.",
tags: ["change", "version-control"]
},
{
type: "mcq",
q: "Risk at a basic level is described as a function of which three elements?",
options: [ "Backups, restores, and copies", "Policies, posters, and prizes","Threats, consequences, and vulnerabilities", "Firewalls, routers, and switches", "Users, passwords, and tokens"],
answer: 2,
explain: "Risk combines threats, consequences, and vulnerabilities.",
tags: ["risk", "definition"]
},
{
type: "mcq",
q: "Under Table 15-4, theft of intellectual property or a competitor entering the market is which threat category?",
options: [ "Operational", "Technical", "Managerial", "Compliance","Strategic"],
answer: 4,
explain: "Strategic threats affect long-term goals.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Under Table 15-4, breach of contract or failure to respond to new laws is which threat category?",
options: [ "Managerial","Compliance", "Financial", "Operational", "Technical"],
answer: 1,
explain: "Compliance covers following or failing regulations.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Under Table 15-4, an interest-rate increase or global financial crisis is which threat category?",
options: [ "Managerial", "Strategic", "Financial","Operational", "Technical"],
answer: 2,
explain: "Financial covers decisions and market factors.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Under Table 15-4, a fire, hazardous chemical spill, or power blackout is which threat category?",
options: ["Technical", "Managerial", "Strategic", "Compliance", "Operational"],
answer: 4,
explain: "Operational events affect daily business.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Under Table 15-4, a denial of service attack, SQL injection, or virus is which threat category?",
options: [ "Financial", "Technical","Managerial", "Strategic", "Compliance"],
answer: 1,
explain: "Technical threats hit information technology systems.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Under Table 15-4, long-term illness of a company president or a key employee resigning is which threat category?",
options: [ "Compliance", "Financial", "Operational", "Managerial","Strategic"],
answer: 3,
explain: "Managerial covers management-related actions.",
tags: ["risk", "threat-classes"]
},
{
type: "mcq",
q: "Likelihood of occurrence expresses how realistic it is that a threat will compromise an asset, stated in terms of what?",
options: [ "Uptime","Risk", "Profit", "Bandwidth", "Latency"],
answer: 1,
explain: "Likelihood is expressed as risk.",
tags: ["risk", "likelihood"]
},
{
type: "mcq",
q: "Employee theft originates inside the organization while hacktivist actions come from outside. These illustrate which risk sources?",
options: [ "Strategic versus tactical risk", "Hot versus cold risk", "Current versus fixed risk","Internal risk versus external risk", "Legacy versus multiparty risk"],
answer: 3,
explain: "Internal comes from inside; external from outside.",
tags: ["risk", "sources"]
},
{
type: "mcq",
q: "Older hardware can introduce risk, but risks more often come from legacy software such as old operating systems or applications. What point does this make?",
options: ["Legacy hardware is the only risk", "Legacy systems pose no risk", "New systems are always riskier", "Risks more often result from legacy software than legacy hardware", "Patches are never needed"],
answer: 3,
explain: "Legacy software is the more common legacy risk.",
tags: ["risk", "legacy"]
},
{
type: "mcq",
q: "A vulnerability in one organization affecting connected downstream organizations is called what?",
options: [ "Asset enumeration", "Data retention","Multiparty risk", "Single-party discount", "Internal audit"],
answer: 2,
explain: "Multiparty risk spreads across connected organizations.",
tags: ["risk", "multiparty"]
},
{
type: "mcq",
q: "One study of 90,000 cyber events found multiparty exploitation caused financial losses 13 times larger than single-party incidents, affected 850 percent more organizations, and grew at what annual rate?",
options: [ "0 percent annually", "1 percent annually", "100 percent monthly", "No growth at all","20 percent annually"],
answer: 4,
explain: "Multiparty incidents grew about 20 percent per year.",
tags: ["risk", "multiparty"]
},
{
type: "mcq",
q: "Using a limited-use license bought for a nonproduction environment inside the production facility illustrates which software noncompliance reason?",
options: [ "Vendors encourage misuse","Software licensed for one reason but used for a different reason", "Product use rights never change", "VM migration is always allowed", "Licenses are unnecessary"],
answer: 1,
explain: "Limited-use in production violates license purpose.",
tags: ["risk", "licensing"]
},
{
type: "mcq",
q: "A developer first allows approved third-party use, then changes rules so every indirect user needs a purchased license. Which noncompliance reason is this?",
options: [ "Product use rights changed", "Network outage", "Power failure","Software installed on a virtual machine", "Hardware failure"],
answer: 0,
explain: "Changed product use rights create indirect-access violations.",
tags: ["risk", "licensing"]
},
{
type: "mcq",
q: "Migrating licensed software to a virtual machine and moving it among hosts in violation of the license illustrates which reason?",
options: ["Software installed on a virtual machine in violation of the license", "Correct licensing", "Open-source freedom", "Freeware rights", "Public-domain status"],
answer: 0,
explain: "Some developers restrict VM moves without new licenses.",
tags: ["risk", "licensing"]
},
{
type: "mcq",
q: "Risk analysis, often called risk identification, regularly identifies and assesses factors that may jeopardize what?",
options: [ "A vacation photo", "A parking ticket","A project success or a stated goal", "A lunch menu", "A sports score"],
answer: 2,
explain: "Risk analysis targets project and goal jeopardy factors.",
tags: ["risk", "analysis"]
},
{
type: "mcq",
q: "Anchoring bias holds to an early feature set while confirmation bias decides quickly then seeks only supporting data. Both illustrate what?",
options: [ "Perfect risk calculations", "Vulnerability scanner outputs", "Firewall rules", "Backup schedules","Unconscious human biases that distort risk identification"],
answer: 4,
explain: "Biases distort risk decisions and perception.",
tags: ["risk", "bias"]
},
{
type: "mcq",
q: "Inferring individual traits from broad-population data describes which Table 15-6 bias?",
options: [ "Confirmation bias","Aggregate bias", "Present bias", "Framing effect", "Availability bias"],
answer: 1,
explain: "Aggregate bias applies population data to individuals.",
tags: ["risk", "bias"]
},
{
type: "mcq",
q: "Perceiving likelihood by how easily an event is remembered describes which Table 15-6 bias?",
options: [ "Anchoring bias", "Framing effect", "Present bias","Availability bias", "Aggregate bias"],
answer: 3,
explain: "Availability bias leans on memorable events.",
tags: ["risk", "bias"]
},
{
type: "mcq",
q: "Discounting future risks for immediate gratification describes which Table 15-6 bias?",
options: ["Present bias", "Aggregate bias", "Anchoring bias", "Availability bias", "Confirmation bias"],
answer: 0,
explain: "Present bias favors immediate rewards over future risk.",
tags: ["risk", "bias"]
},
{
type: "mcq",
q: "Deciding based on how choices are worded describes which Table 15-6 bias, and blaming mistakes on identity rather than context describes which other?",
options: [ "SLA and NDA", "CAM and RCSA","Framing effect and fundamental attribution error", "MTBF and MTTR", "SLE and ALE"],
answer: 2,
explain: "Framing is wording-driven; attribution error blames identity over context.",
tags: ["risk", "bias"]
},
{
type: "mcq",
q: "People tend to overreact to intentional acts and immediate risks, but underreact to accidents, abstract events, natural phenomena, and slow long-term risks. What does this show?",
options: [ "Perfect risk math", "Bias-free decisions", "Scanner accuracy", "Firewall strength","Human risk-perception patterns that complicate identification"],
answer: 4,
explain: "Perception patterns skew risk judgment.",
tags: ["risk", "perception"]
},
{
type: "mcq",
q: "Risk Control Self-Assessment (RCSA) is an empowering methodology involving large numbers of people at all levels. What are its two goals?",
options: [ "Ban all training","Minimize bias and embed risk management into organizational culture", "Replace all managers and cut budgets", "Delete logs and hide alerts", "Sell assets and close sites"],
answer: 1,
explain: "RCSA broadens participation to cut bias and normalize risk practice.",
tags: ["risk", "rcsa"]
},
{
type: "mcq",
q: "A scheduled assessment at a particular time, one done whenever necessary, one on a regular baseline, and one performed year-round are respectively what?",
options: [ "SLA, BPA, MOU, and NDA", "MTBF, MTTR, MTTF, and FIT", "Accept, transfer, avoid, and mitigate","One-time, ad hoc, recurring, and continuous assessments", "SLE, ALE, ARO, and EF"],
answer: 3,
explain: "Frequency defines one-time, ad hoc, recurring, continuous.",
tags: ["risk", "assessment-freq"]
},
{
type: "mcq",
q: "Qualitative risk analysis uses an educated guess from observation with 1-10 scores or High/Medium/Low labels, while quantitative analysis does what?",
options: ["Uses historical data for formal systematic hard-number calculations", "Guesses without any data", "Ignores all numbers", "Copies competitor reports", "Asks users to vote"],
answer: 0,
explain: "Quantitative calculates hard numbers from history.",
tags: ["risk", "qual-quant"]
},
{
type: "mcq",
q: "MTBF calculates average time until a component fails, cannot be repaired, and must be replaced, dividing total measured time by total failures. What is it?",
options: ["Mean Time to Failure", "Failure in Time", "Annualized Rate of Occurrence", "Mean Time Between Failure", "Mean Time to Recovery"],
answer: 3,
explain: "MTBF is Mean Time Between Failure.",
tags: ["risk", "mtbf"]
},
{
type: "mcq",
q: "MTBF is sometimes used to advertise consumer hard drives, but purchasers seldom weigh it because consumer buys are driven by price. For whom is MTBF more important?",
options: [ "Pets rather than people", "Gamers only", "No one at all", "Tourists only","Industries rather than consumers"],
answer: 4,
explain: "MTBF matters more for industries than consumers.",
tags: ["risk", "mtbf"]
},
{
type: "mcq",
q: "MTTR is the average time for a device to recover from a non-terminal failure, with hardware often replaced instead of repaired. What is the preferred expansion?",
options: [ "Mean Time to Inventory","Mean Time to Recovery rather than Mean Time to Repair", "Mean Time Between Failure", "Mean Time to Failure", "Failure in Time"],
answer: 1,
explain: "Recovery is preferred over repair since replacement is common.",
tags: ["risk", "mttr"]
},
{
type: "mcq",
q: "MTTF is the average time expected until the first failure of which kind of systems?",
options: [ "Systems with infinite spares", "Systems without hardware", "Systems without software","Systems that cannot be repaired", "Systems that never fail"],
answer: 3,
explain: "MTTF covers non-repairable systems to first failure.",
tags: ["risk", "mttf"]
},
{
type: "mcq",
q: "FIT reports expected failures per one billion hours of operation and is used especially by which industry, with combinations like devices for 1 billion hours?",
options: ["The semiconductor industry", "The farming industry", "The fashion industry", "The film industry", "The fishing industry"],
answer: 0,
explain: "FIT is a semiconductor reliability measure.",
tags: ["risk", "fit"]
},
{
type: "mcq",
q: "Historical data for likelihood comes from law enforcement crime stats, insurance company payouts, and what third source?",
options: [ "Movie ratings", "Weather blogs","Computer incident monitoring organizations with technology risk and failure data", "Restaurant reviews", "Sports statistics"],
answer: 2,
explain: "Incident monitoring orgs supply technology risk data.",
tags: ["risk", "history-sources"]
},
{
type: "mcq",
q: "After compiling historical data, the likelihood of a risk occurring within a year is expressed as what?",
options: [ "SLE, Single Loss Expectancy", "ALE, Annualized Loss Expectancy", "EF, Exposure Factor", "AV, Asset Value","ARO, the Annualized Rate of Occurrence"],
answer: 4,
explain: "ARO is the yearly occurrence probability.",
tags: ["risk", "aro"]
},
{
type: "mcq",
q: "Risk impact must include all costs. If a firewall fails, which cost set must be counted?",
options: [ "Nothing at all","Replacement, administrator wages, and idle worker pay during the outage", "Only the box price", "Only electricity", "Only shipping"],
answer: 1,
explain: "Impact includes replacement, labor, and interruption.",
tags: ["risk", "impact"]
},
{
type: "mcq",
q: "SLE is the expected monetary loss every time a risk occurs, calculated as AV times EF. A 10,000,000 dollar building with EF 0.75 from a tornado gives what SLE?",
options: [ "750,000 dollars", "75,000 dollars", "750 dollars","7,500,000 dollars", "10,000,000 dollars"],
answer: 3,
explain: "SLE equals 10,000,000 times 0.75 equals 7,500,000.",
tags: ["risk", "sle"]
},
{
type: "mcq",
q: "ALE is the anticipated yearly loss, calculated as SLE times ARO. With SLE 7,500,000 dollars and flood ARO 0.01 (once in 100 years), what is the ALE?",
options: ["75,000 dollars", "7,500,000 dollars", "750,000 dollars", "7,500 dollars", "750 dollars"],
answer: 0,
explain: "ALE equals 0.01 times 7,500,000 equals 75,000.",
tags: ["risk", "ale"]
},
{
type: "mcq",
q: "The risk exposure factor, the potential for financial loss, equals what?",
options: [ "Premium divided by deductible", "Backups times restores","Probability of occurrence times total loss when the risk occurs", "Asset value plus birthday", "Threat minus vulnerability"],
answer: 2,
explain: "Exposure factor is probability times total loss.",
tags: ["risk", "exposure-factor"]
},
{
type: "mcq",
q: "A risk register is a list of potential threats and associated risks, often shown as a table with which contents?",
options: [ "Lunch orders only", "Vacation photos only", "Sports scores only", "Password lists only","Key risk indicators, risk owners, and risk threshold plus status, dates, mitigation, and residual risk"],
answer: 4,
explain: "Registers hold indicators, owners, thresholds, and residual risk.",
tags: ["risk", "register"]
},
{
type: "mcq",
q: "A risk matrix/heatmap visually color-codes likelihood against impact on five levels each, producing which four bands?",
options: [ "North, South, East, West","Very high, High, Medium, and Low", "Red, Green, Blue, Yellow wires", "Hot, Warm, Cold, Frozen servers", "Gold, Silver, Bronze, Tin medals"],
answer: 1,
explain: "Bands run Very high, High, Medium, Low.",
tags: ["risk", "heatmap"]
},
{
type: "mcq",
q: "Risk tolerance is the level accepted for an individual risk with resources to absorb it, while risk appetite is what?",
options: [ "The office temperature", "The firewall brand", "The backup time","The total risk an organization can bear in a given risk profile", "The number of employees"],
answer: 3,
explain: "Tolerance is per-risk; appetite is total profile risk.",
tags: ["risk", "tolerance-appetite"]
},
{
type: "mcq",
q: "An organization with little tolerance for risk is conservative, one with high tolerance is expansionary, and one with neither low nor high tolerance is what?",
options: ["Neutral", "Avoidant", "Insured", "Audited", "Certified"],
answer: 0,
explain: "Neutral sits between conservative and expansionary.",
tags: ["risk", "appetite"]
},
{
type: "mcq",
q: "A person buys a scooter knowing a fence hole lets thieves reach the gated lot, taking no protective steps. Which risk strategy is this?",
options: [ "Mitigate", "Ignore the question","Accept", "Transfer", "Avoid"],
answer: 2,
explain: "Accept acknowledges risk without action.",
tags: ["risk", "strategies"]
},
{
type: "mcq",
q: "An organization accepts flood risk to a plant expected once every 50 years, or when a requirement cannot be fully implemented or a regulator grants an exemption. Which strategy is this?",
options: [ "Avoid", "Mitigate", "Accept", "Deny","Transfer"],
answer: 2,
explain: "Rare, exempt, or infeasible risks may be accepted.",
tags: ["risk", "strategies"]
},
{
type: "multi",
q: "Which three describe CAM? (Select 3)",
options: ["Identifies assets continuously and in real time", "Covers endpoints, servers, IoT, and cloud resources", "Uses vulnerability scanners to find gaps", "Replaces asset management entirely", "Counts assets only once per decade"],
answer: [0, 1, 2],
explain: "CAM is continuous, broad, and scanner-assisted; it complements asset management.",
tags: ["asset", "cam"]
},
{
type: "multi",
q: "Which three are Table 15-2 business processes affecting security? (Select 3)",
options: ["Navigate multilayer approval process", "Change in ownership or stakeholders", "Execute backout plan or maintenance window", "Change allow lists/deny lists", "Use legacy applications"],
answer: [0, 1, 2],
explain: "Approval, ownership, backout/maintenance are business processes; the others are technology processes.",
tags: ["change", "business-process"]
},
{
type: "multi",
q: "Which three are Table 15-3 technology processes affecting security? (Select 3)",
options: ["Changing allow lists/deny lists", "Experiencing downtime with out-of-sync restarts", "Using legacy applications with unpatched vulnerabilities", "Multilayer approval process", "Backout plan procedures"],
answer: [0, 1, 2],
explain: "Allow lists, downtime, and legacy apps are technology processes.",
tags: ["change", "tech-process"]
},
{
type: "multi",
q: "Which three are vendor-monitoring oversight measures? (Select 3)",
options: ["Annual supply-chain questionnaires", "Regular penetration testing with right-to-audit clause", "Supply-chain analysis of supply steps", "Ignoring all vendor access", "Sharing all secrets publicly"],
answer: [0, 1, 2],
explain: "Questionnaires, testing with audit rights, and supply-chain analysis provide oversight.",
tags: ["third-party", "monitoring"]
},
{
type: "multi",
q: "Which three belong in a security awareness program? (Select 3)",
options: ["Recognition of insider threats", "Instruction on password management", "Risks of removable media and cables", "Free vacation giveaways", "Sports betting tips"],
answer: [0, 1, 2],
explain: "Insider threats, passwords, and media risks belong in awareness.",
tags: ["awareness", "program"]
},
{
type: "tf",
q: "CAM is designed to replace asset management.",
answer: false,
explain: "CAM combines asset management with security; it does not replace it.",
tags: ["asset", "cam"]
},
{
type: "tf",
q: "Asset tracking traces the location of tangible assets using bar codes, RFID tags, or GPS sensors.",
answer: true,
explain: "Tracking covers tangible assets with those three methods.",
tags: ["asset", "tracking"]
},
{
type: "tf",
q: "Information security enumeration is the same as asset enumeration.",
answer: false,
explain: "Security enumeration probes attack vectors; asset enumeration lists sale assets.",
tags: ["asset", "enumeration"]
},
{
type: "tf",
q: "Qualitative risk analysis is more formal and systematic than quantitative analysis.",
answer: false,
explain: "Quantitative is the formal systematic approach; qualitative is an educated guess.",
tags: ["risk", "qual-quant"]
},
{
type: "tf",
q: "A risk register lists potential threats and associated risks with owners, thresholds, and residual risk.",
answer: true,
explain: "Registers record threats, ownership, mitigation, and residual risk.",
tags: ["risk", "register"]
},
{
type: "tf",
q: "MOU agreements are generally not legally enforceable but are more formal than an unwritten agreement.",
answer: true,
explain: "MOUs show common cause without full legal enforceability.",
tags: ["third-party", "mou"]
},
{
type: "fill",
q: "The coordinated activity to realize value from assets is called asset _____.",
answer: "management",
explain: "Asset management realizes value from assets.",
tags: ["asset", "definition"]
},
{
type: "fill",
q: "CAM metric MTTI stands for Mean Time to _____.",
answer: "inventory",
explain: "MTTI is Mean Time to Inventory.",
tags: ["asset", "mtti"]
},
{
type: "fill",
q: "Expected loss each time a risk occurs (AV times EF) is called _____.",
answer: "sle",
explain: "SLE is Single Loss Expectancy.",
tags: ["risk", "sle"]
},
{
type: "fill",
q: "Anticipated yearly loss (SLE times ARO) is called _____.",
answer: "ale",
explain: "ALE is Annualized Loss Expectancy.",
tags: ["risk", "ale"]
},
{
type: "fill",
q: "Yearly probability of a risk occurring is called _____.",
answer: "aro",
explain: "ARO is Annualized Rate of Occurrence.",
tags: ["risk", "aro"]
},
{
type: "fill",
q: "A service contract specifying services, responsibilities, and guarantees is called an _____.",
answer: "sla",
explain: "SLA is a service-level agreement.",
tags: ["third-party", "sla"]
},
{
type: "match",
q: "Match each Table 15-1 asset to its value rating.",
pairs: [
{ item: "Data", match: "High value, extremely difficult to replace" },
{ item: "Customized business software", match: "High value, unique to enterprise" },
{ item: "System software", match: "Replaceable, not high value" },
{ item: "Physical items and services", match: "Replaceable, not high value" }
],
answer: undefined,
explain: "Data and customized software are high value; system software, physical items, services are replaceable.",
tags: ["asset", "table-15-1"]
},
{
type: "match",
q: "Match each asset classification factor to its pair.",
pairs: [
{ item: "Liquidity within one year", match: "Current asset" },
{ item: "Kept more than a year", match: "Fixed asset" },
{ item: "Needed for primary function", match: "Operating asset" },
{ item: "No physical form (software, data)", match: "Intangible asset" }
],
answer: undefined,
explain: "Liquidity, use, and existence define the classes.",
tags: ["asset", "classification"]
},
{
type: "match",
q: "Match each paper destruction method to its effect.",
pairs: [
{ item: "Strip-cut shredding", match: "Long strips that may be reconstructed" },
{ item: "Cross-cut shredding", match: "Smaller pieces from added horizontal cuts" },
{ item: "Pulping", match: "Breaks paper into cellulose fibers" },
{ item: "Pulverizing", match: "Hammers paper into dust" }
],
answer: undefined,
explain: "Strip, cross-cut, pulp, and pulverize differ in fragment size.",
tags: ["asset", "destruction"]
},
{
type: "match",
q: "Match each electronic sanitization concept to its meaning.",
pairs: [
{ item: "OS delete (purging)", match: "Unreliable, data may be forensically recovered" },
{ item: "Wiping", match: "Overwrites disk with zeros or random data" },
{ item: "Degaussing", match: "Destroys magnetic HDD field permanently" },
{ item: "Certification", match: "Verification of destruction for regulators" }
],
answer: undefined,
explain: "Delete is unreliable; wiping and degaussing sanitize; certification verifies.",
tags: ["asset", "sanitization"]
},
{
type: "match",
q: "Match each risk formula to its computation.",
pairs: [
{ item: "SLE", match: "AV times EF, loss each occurrence" },
{ item: "ALE", match: "SLE times ARO, yearly loss" },
{ item: "ARO", match: "Yearly probability of occurrence" },
{ item: "Risk exposure factor", match: "Probability times total loss" }
],
answer: undefined,
explain: "SLE, ALE, ARO, and exposure factor quantify loss.",
tags: ["risk", "formulas"]
},
{
type: "match",
q: "Match each risk strategy to its scooter-fence example.",
pairs: [
{ item: "Accept", match: "Buy scooter knowing thieves may enter hole" },
{ item: "Transfer", match: "Buy insurance so insurer pays theft" },
{ item: "Avoid", match: "Decide not to purchase the scooter" },
{ item: "Mitigate", match: "Ask manager to repair fence, add thorn bushes" }
],
answer: undefined,
explain: "Accept, transfer, avoid, mitigate map to the scooter story.",
tags: ["risk", "strategies"]
},
{
type: "match",
q: "Match each vendor agreement to its purpose.",
pairs: [
{ item: "SLA", match: "Services, responsibilities, guarantees" },
{ item: "BPA", match: "Partner rules, withdrawals, reporting" },
{ item: "NDA", match: "Confidential sharing restrictions" },
{ item: "SOW/WO", match: "Project work requirements and liabilities" }
],
answer: undefined,
explain: "SLA, BPA, NDA, SOW define services, partnership, secrecy, work.",
tags: ["third-party", "agreements"]
},
{
type: "match",
q: "Match each awareness training approach to its learner.",
pairs: [
{ item: "Pedagogical", match: "Children led by teacher, externally motivated" },
{ item: "Andragogical", match: "Adults, self-directed, life/work situations" },
{ item: "Visual learners", match: "Notes, front of class, presentations" },
{ item: "Kinesthetic learners", match: "Lab and hands-on practice" }
],
answer: undefined,
explain: "Pedagogy leads children; andragogy guides adults; styles vary delivery.",
tags: ["awareness", "training"]
}
]
});
