window.ReviewApp.content.register({
type: "questions",
cert: "network-plus",
chapter: "Chapter 11: Access Control",
items: [
{
type: "mcq",
q: "What does a network security policy identify?",
options: ["Exact hardware models and installation commands for every device", "The organization's goals, risks, authority levels, coordinator and team, responsibilities, and breach procedures", "The daily work schedule for all employees", "The purchase price of every network device", "The private passwords of all administrators"],
answer: 1,
explain: "A security policy identifies goals, risks, levels of authority, the designated coordinator and team members, individual responsibilities, and procedures for addressing breaches, focusing on what users may do and how they help.",
tags: ["security-policy"]
},
{
type: "mcq",
q: "Why should a written security policy avoid exact hardware, software, and configuration details?",
options: ["Those details are never needed by anyone", "Writing them down violates the NDA", "Those details change and should be shared only with authorized administrators or managers", "Printers cannot print technical details", "Details make the policy too short"],
answer: 2,
explain: "Hardware, software, architecture, and configuration details change over time and should be shared only with authorized network administrators or managers, not in a user-facing policy.",
tags: ["security-policy"]
},
{
type: "match",
q: "Match each security policy form to its description.",
pairs: [
{ item: "Written security policy", match: "Explains rules and expectations to users, such as changing passwords periodically" },
{ item: "Software-enforced security policy", match: "Rules configured in an OS, firewall, or directory service, such as Active Directory password requirements" }
],
explain: "Written policies communicate expectations while software-enforced policies technically impose conditions; Active Directory enforcing handbook password rules is the textbook example.",
tags: ["security-policy"]
},
{
type: "mcq",
q: "Employees sign a form acknowledging their company equipment use can be monitored and reviewed. What is this?",
options: ["A honeypot agreement", "A TACACS+ ticket", "A consent to monitoring form", "A DHCP snooping binding", "A mantrap waiver"],
answer: 2,
explain: "A signed consent to monitoring form makes employees aware their use of company equipment and accounts can be monitored and reviewed for security purposes.",
tags: ["security-policy", "monitoring"]
},
{
type: "multi",
q: "Which are typical goals of a security policy?",
options: ["Give authorized users appropriate access to needed resources", "Prevent unauthorized access to the network and data", "Protect sensitive data from insiders and outsiders", "Publish all passwords in the employee handbook", "Withstand threats and recover from them quickly"],
answer: [0, 1, 2, 4],
explain: "Policy goals include appropriate authorized access, blocking unauthorized access, protecting sensitive data, preventing damage, withstanding and recovering from threats, and communicating each employee's responsibilities; publishing passwords contradicts every goal.",
tags: ["security-policy"]
},
{
type: "mcq",
q: "An online retailer is told a two-hour outage from IP spoofing could cost about $100,000 in lost sales. Why is this example in the policy chapter?",
options: ["To set the price of firewall licenses", "To define the RBAC role for retailers", "To require every retailer to use IP spoofing", "To tie security controls to business needs by communicating breach consequences", "To replace the posture assessment"],
answer: 3,
explain: "Tying security controls to business needs, such as quantifying a two-hour outage at about $100,000 in lost sales, communicates the real consequences of a breach when building the policy.",
tags: ["security-policy"]
},
{
type: "mcq",
q: "Who should develop an effective security policy?",
options: ["A single employee with no oversight", "Only the night-shift cleaning crew", "The HVAC vendor alone", "A committee of network administrators, managers, and interested parties from relevant departments", "An external bot herder"],
answer: 3,
explain: "A committee including network administrators, managers, and interested departmental parties develops the policy and can appoint a security coordinator to guide it.",
tags: ["security-policy"]
},
{
type: "mcq",
q: "BYOA, BYOC, BYOT, and CYOD differ from BYOD in what way?",
options: ["They describe switch port speeds", "They are all synonyms for MDM software", "They all require identical passwords", "They are firewall vendors", "BYOA is user-supplied software, BYOC is user-supplied cloud, BYOT is the generic term, and CYOD is choosing from an organization-supplied limited set"],
answer: 4,
explain: "BYOD covers personal smartphones/laptops for work; BYOA adds user-supplied software, BYOC user-supplied cloud, BYOT is the generic term, and CYOD lets users choose from a limited organization-supplied set.",
tags: ["byod"]
},
{
type: "mcq",
q: "MDM software can automate enrollment, enforce password policies, encrypt device data, sync corporate data, wipe remotely, and track location. What is its key granular advantage?",
options: ["It replaces the written AUP", "It bricks the device permanently", "It disables all personal apps forever", "It shares the master password with IT", "It can remove corporate data while preserving personal data"],
answer: 4,
explain: "Granular MDM controls can remove corporate data while preserving personal data; MDM otherwise enforces policies, encrypts, syncs, wipes, and locates devices, with onboarding configuring wireless access and offboarding required too.",
tags: ["mdm", "byod"]
},
{
type: "mcq",
q: "How does MAM differ from MDM?",
options: ["MAM is a type of honeypot", "MAM encrypts the whole building", "MAM replaces all passwords with biometrics", "MAM only works on desktop PCs", "MAM manages specific apps rather than the entire device, making it less intrusive"],
answer: 4,
explain: "MAM (mobile application management) manages specific apps rather than the entire device, so it is less intrusive than MDM.",
tags: ["mam", "mdm"]
},
{
type: "tf",
q: "BYOD security requires only a written policy for users, with no network-side changes.",
answer: false,
explain: "BYOD security also requires network security policies that segment user-owned devices from sensitive resources and enforce that segmentation, plus onboarding/offboarding procedures.",
tags: ["byod", "segmentation"]
},
{
type: "mcq",
q: "Which policy explains what users may and may not do with network resources plus penalties for violations?",
options: ["NDA", "TACACS+ policy", "MDM profile", "CEED", "AUP (acceptable use policy)"],
answer: 4,
explain: "An AUP explains permitted/prohibited uses, penalties, which information is protected, account responsibilities, allowed resource uses, and how protections help security; never assume employees already know acceptable use.",
tags: ["aup"]
},
{
type: "multi",
q: "Which rules may an AUP require of users?",
options: ["Use company resources for job duties, not personal tasks", "Understand activity may be monitored and audited", "Immediately report suspected compromises of data or privacy", "Share passwords with coworkers for convenience", "Never circumvent network security restrictions"],
answer: [0, 1, 2, 4],
explain: "AUP rules include job-purpose use, accepting monitoring/audit, prompt compromise reporting, signing off or locking idle devices, no illegal activity, no circumvention, no spam marketing, respecting copyright and IP, and no pirated materials or prohibited exports; sharing passwords violates it.",
tags: ["aup"]
},
{
type: "mcq",
q: "A hospital limits highly sensitive proprietary information to senior executives while doctors access only data needed for their jobs. Which agreement governs this?",
options: ["A mantrap maintenance log", "A DHCP snooping trust statement", "A TACACS+ ticket", "An MDM enrollment profile", "An NDA defining confidential information and its protection"],
answer: 4,
explain: "An NDA defines what the organization considers confidential or private and how it must be protected; information is confidential when others could use it to impair functioning, reduce confidence, cause loss, damage status, or gain advantage, so handlers classify by sensitivity.",
tags: ["nda"]
},
{
type: "mcq",
q: "An employee traveling internationally carries encrypted customer data without an export license. What risk does the material describe?",
options: ["The data will automatically decrypt itself", "TACACS+ stops working permanently", "MDM will delete the NDA", "The AUP expires at the border", "Some countries may require decryption or confiscate devices, and confidential data should not cross borders"],
answer: 4,
explain: "Export controls limit which software, data, technology, and devices may cross political boundaries; a license may be needed for encrypted data, some countries may require decryption or confiscate devices, so never carry confidential patient, client, student, or customer information internationally.",
tags: ["nda", "export"]
},
{
type: "match",
q: "Match each policy to its purpose.",
pairs: [
{ item: "Security policy", match: "Goals, risks, responsibilities, and procedures in written and enforced forms" },
{ item: "BYOD policy", match: "Personal-device use with security, compliance, and management rules" },
{ item: "AUP", match: "Permitted and prohibited network uses plus penalties" },
{ item: "NDA", match: "What counts as confidential and how to protect it" }
],
explain: "The four policies layer: overall security direction, personal devices, acceptable use, and confidentiality obligations.",
tags: ["security-policy", "byod", "aup", "nda"]
},
{
type: "mcq",
q: "Why must rooms with critical network components be physically restricted?",
options: ["To keep the rooms warm for the equipment", "An intruder could steal gear, attach to a console port, damage hardware or software, or press a reset button", "Only to satisfy the interior decorator", "To prevent employees from doing their jobs", "Physical access has no security impact"],
answer: 1,
explain: "Only trusted networking staff should enter computer rooms, data rooms, network closets, and equipment cabinets; an intruder reaching equipment could steal it, connect to an unprotected console port, damage systems, or press a physical reset button.",
tags: ["physical-security"]
},
{
type: "mcq",
q: "A cipher lock can log entry, enable or disable unescorted access, schedule opening times, and respond to what special code?",
options: ["A code that disables all cameras", "The default password printed on a sticker", "The same code for every building worldwide", "A duress or hostage code that triggers an alarm", "A code that wipes all logs"],
answer: 3,
explain: "A keypad/cipher lock requires a code instead of a key; changing it regularly reduces lost-code risk, and it can respond to a duress/hostage code by triggering an alarm.",
tags: ["cipher-lock", "physical-security"]
},
{
type: "mcq",
q: "Proximity cards can be detected without physical contact, often from what distance and location?",
options: ["Only when held against a camera lens", "About 50 meters through concrete walls", "Only when inserted into a USB port", "About 5-10 cm, even inside a wallet or bag", "About one kilometer outdoors"],
answer: 3,
explain: "Prox cards work without physical contact, often from 5-10 cm away, even inside a wallet or bag, and a reader can be concealed in a wall or enclosure; swiped badges unlock doors and record timestamps.",
tags: ["badge", "physical-security"]
},
{
type: "mcq",
q: "One locked door must close before the second can open. What is this?",
options: ["A smart locker", "A lockable rack", "An access control vestibule (mantrap)", "A cipher lock", "A CCTV segment"],
answer: 2,
explain: "An access control vestibule (mantrap) creates a confined space between two locked doors where one must close before the other opens.",
tags: ["mantrap", "physical-security"]
},
{
type: "mcq",
q: "After an intruder reaches the data room, which adds a final physical layer for routers, switches, and firewalls?",
options: ["A lockable rack", "A software firewall rule", "An NDA", "A password manager", "A SIEM alert"],
answer: 0,
explain: "A lockable rack adds a final physical layer for servers, routers, switches, and firewalls after an intruder has already reached the data room; lockable cabinets secure spare hardware, radios, and tools.",
tags: ["physical-security"]
},
{
type: "mcq",
q: "A campus locker lets a student scan a phone barcode to open a compartment, logs who accessed it, issues temporary credentials, and alerts on late returns. What is this?",
options: ["A biometric gate", "A smart locker", "A mantrap", "A honeypot", "A TAP device"],
answer: 1,
explain: "A smart locker requires stronger authentication such as a phone barcode, logs access, can issue temporary credentials (including emergency ones), and alerts staff if equipment is not returned on time.",
tags: ["smart-locker", "physical-security"]
},
{
type: "tf",
q: "Securing the door is enough; drop ceilings never provide another entry route.",
answer: false,
explain: "Drop (suspended) ceilings let intruders bypass locked doors, so secured rooms need impenetrable walls, ceilings, and floors; with a drop ceiling present, walls must extend to the true ceiling above the grid.",
tags: ["physical-security"]
},
{
type: "mcq",
q: "AI-powered motion detectors reduce false alarms by distinguishing among what?",
options: ["People, small animals, and movement caused by plants or trees", "Different brands of routers", "SHA-1 and SHA-256 hashes", "TCP and UDP ports", "WPA2 and WPA3 networks"],
answer: 0,
explain: "AI-powered detectors can distinguish people from small animals and plant/tree movement; sensors may record time and date or trigger lights, alarms, or cameras.",
tags: ["motion-detection"]
},
{
type: "mcq",
q: "Where should CCTV video be kept, and why retained?",
options: ["On a public website for transparency", "In a secure network segment, retained for security investigations or prosecution", "Only in the camera's volatile memory", "On each employee's personal phone", "Deleted immediately after viewing"],
answer: 1,
explain: "CCTV centrally manages camera feeds (data centers, computer rooms, entrances); cameras may run continuously or on motion, video belongs in a secure segment and is retained for investigation or prosecution, and IT technicians may maintain the network.",
tags: ["cctv"]
},
{
type: "mcq",
q: "Tamper detection can sense physical penetration, temperature extremes, input-voltage or frequency variations, and certain radiation. Which are potential targets?",
options: ["Utility and parking meters, entry doors, ATMs, network cables, and security cameras", "Only desktop wallpaper images", "Only printed employee handbooks", "Only wireless passwords", "Only cloud subscription invoices"],
answer: 0,
explain: "Tamper sensors guard meters, doors, ATMs, cables, and cameras, triggering alarms, shutdowns, cameras, or other systems; a damaged single-use seal or latch also signals tampering.",
tags: ["tamper-detection"]
},
{
type: "multi",
q: "Which questions belong in a physical-security audit?",
options: ["Which rooms hold critical systems and must be secured?", "Through which paths could an intruder enter, including ceilings, vents, and adjoining rooms?", "Are badges hard to forge and codes changed frequently?", "What color should the lobby be painted?", "Is there a plan for documenting and responding to breaches?"],
answer: [0, 1, 2, 4],
explain: "The audit covers critical rooms, every entry path (doors, windows, ceilings, vents, temporary walls, hallways), authorized entry with background checks and limited hours, lost badge reporting, no propped doors, unforgeable badges, periodic checks, rotated codes, and a documented breach-response plan.",
tags: ["physical-security", "audit"]
},
{
type: "mcq",
q: "A camera watches the data-room entrance. Is it primarily preventive or detective, and why?",
options: ["Preventive, because it locks the door", "Detective, because it mainly helps identify and document a breach as or after it occurs", "Preventive, because it encrypts the video", "Detective, because it issues badges", "Neither; cameras have no security role"],
answer: 1,
explain: "A camera is primarily detective: it identifies and documents intrusion during or after the event, while smart lockers, cipher locks, and badges primarily prevent, even when they also log.",
tags: ["cctv", "physical-security"]
},
{
type: "fill",
q: "What software manages mobile devices with enrollment, policy enforcement, encryption, wiping, and location tracking?",
answer: "MDM",
accepts: ["mobile device management", "Mobile Device Management"],
explain: "MDM (mobile device management) automates enrollment, enforces password and security policies, encrypts data, syncs corporate data, wipes remotely, and monitors location and communications.",
tags: ["mdm"]
},
{
type: "fill",
q: "What creates a confined space between two locked doors where one must close before the other opens?",
answer: "mantrap",
accepts: ["access control vestibule", "Access control vestibule", "access-control vestibule"],
explain: "An access control vestibule (mantrap) confines entrants between two locked doors so tailgating through a single door is blocked.",
tags: ["mantrap"]
},
{
type: "match",
q: "Match each physical control to its function.",
pairs: [
{ item: "Cipher lock", match: "Code-based entry with logging, schedules, and duress alarm" },
{ item: "Access badge", match: "Identity-based entry with timestamped database records" },
{ item: "Biometrics", match: "Iris or hand-geometry verification at gates" },
{ item: "Smart locker", match: "Barcode-authenticated equipment access with logging and alerts" },
{ item: "CCTV", match: "Centrally managed video for detection and investigation" }
],
explain: "Preventive controls (cipher, badge, biometrics, mantrap, racks, lockers) block entry while detective controls (motion, CCTV, tamper) catch what prevention misses.",
tags: ["physical-security"]
},
{
type: "mcq",
q: "How do NAC and IAM relate?",
options: ["IAM replaces all passwords with badges", "NAC encrypts traffic and IAM decrypts it", "NAC is a firewall brand and IAM is a cable type", "They are identical protocols on port 49", "NAC manages logical access to a network and its resources, while IAM more broadly manages access to networks, databases, storage, and resource-configuration permissions"],
answer: 4,
explain: "NAC (network access control) manages logical network access; IAM (identity and access management) uses policies and services for networks, databases, storage, and configuration permissions.",
tags: ["nac", "iam"]
},
{
type: "match",
q: "Match each AAA element to the question it answers and its function.",
pairs: [
{ item: "Authentication", match: "Who are you? Verifies credentials before granting access" },
{ item: "Authorization", match: "What are you allowed to do? Sets actions and resources after access" },
{ item: "Accounting", match: "What did you do? Logs activity for audit and compliance" }
],
explain: "Authentication verifies identity, authorization scopes permissions (Layer 2 segmentation, Layer 3 filtering, Layer 7 entitlements like VLANs or runnable commands), and accounting records activity for audits against policies, laws, and requirements.",
tags: ["aaa"]
},
{
type: "mcq",
q: "An intruder succeeds in accessing the network. Which AAA element helps detect what happened?",
options: ["Authentication", "Authorization", "Accounting", "Geofencing", "Mantrap"],
answer: 2,
explain: "Accounting logs access and activity so illicit actions can be detected after access occurs; authentication verifies beforehand, while geofencing only checks location.",
tags: ["aaa", "accounting"]
},
{
type: "mcq",
q: "Local authentication is convenient for a handful of devices but declines considerably beyond about how many devices?",
options: ["2-3 devices", "5-6 devices", "10-12 devices", "100-120 devices", "1000 devices"],
answer: 2,
explain: "Local accounts are easy for a few devices but convenience declines considerably past 10-12 devices, where a domain and directory services centralize management instead of syncing per-device accounts.",
tags: ["local-authentication"]
},
{
type: "multi",
q: "Which are characteristics of local authentication?",
options: ["Lower security: end-user devices are easier targets and brute force needs only one device", "A compromise can spread if the same credentials protect other devices", "No remote lockout of a local account by an administrator", "It always outperforms centralized domains at any scale", "It provides reliable failover when the network or authentication server fails"],
answer: [0, 1, 2, 4],
explain: "Local authentication is less secure (brute-forceable single devices, credential reuse spread, no remote lockout) yet valuable as failover: networking devices and servers need a reserved local privileged account with very secure credentials for outages.",
tags: ["local-authentication"]
},
{
type: "mcq",
q: "A Windows PC joins an Active Directory domain so one network account controls its resource access. What does this replace?",
options: ["The mantrap", "The need for any passwords at all", "All physical security controls", "The SIEM system", "Maintaining a separate matching local account on every computer or file server"],
answer: 4,
explain: "Without centralized authentication each computer or file server needs its own local account per user with matching credentials; a Windows domain centralizes this in Active Directory, usable locally or remotely such as over VPN.",
tags: ["active-directory", "network-authentication"]
},
{
type: "mcq",
q: "Temporary student accounts for a four-hour training session are limited to those four hours. Which logon restriction is this?",
options: ["Source address restriction", "Geofencing", "Total time logged on", "Unsuccessful logon limit", "Floodguard"],
answer: 2,
explain: "Total-time-logged-on limits cap daily account hours (here four hours); other restrictions include time of day (e.g. 8 a.m. to 5 p.m.), source address, failed-attempt lockouts, and geofencing by GPS/RFID location.",
tags: ["logon-restrictions"]
},
{
type: "match",
q: "Match each logon restriction to its mechanism.",
pairs: [
{ item: "Time of day", match: "Restrict accounts to authorized hours such as 8 a.m. to 5 p.m." },
{ item: "Source address", match: "Permit logons only from specified workstations, domains, or segments" },
{ item: "Unsuccessful attempts", match: "Block further logons after consecutive failures" },
{ item: "Geofencing", match: "Enforce a virtual perimeter using GPS or RFID location" }
],
explain: "Layered logon restrictions narrow when, where, and from what an account may authenticate, cutting password-guessing and stolen-credential abuse windows.",
tags: ["logon-restrictions", "geofencing"]
},
{
type: "mcq",
q: "An attacker floods an AAA server with authentication requests until it may shut down. What is this, and what mitigates it?",
options: ["A deauth attack, mitigated by WPA3", "A mantrap failure, mitigated by a second door", "A rainbow-table attack, mitigated by salting", "An authentication attack, mitigated by a floodguard feature reclaiming compromised resources", "A DNS cache flood, mitigated by DNSSEC"],
answer: 3,
explain: "An authentication attack is a DoS that floods an AAA server with requests; a floodguard feature can reclaim compromised resources (set with the floodguard command).",
tags: ["authentication-attack", "floodguard"]
},
{
type: "mcq",
q: "Router defaults are printed on a sticker on the device. What must happen before other configuration?",
options: ["Change the default credentials", "Disable the SIEM", "Publish the sticker online", "Share the defaults with all users", "Remove all passwords"],
answer: 0,
explain: "Change system and equipment default passwords before making other configuration changes; anyone reading the sticker otherwise owns the device.",
tags: ["passwords", "credentials"]
},
{
type: "mcq",
q: "Which password choice resists a dictionary attack?",
options: ["A pet name with @ for a", "A dictionary word with 123 at the end", "A long random passphrase such as correcthorse-batterystaple with added numbers and symbols", "A user ID with the birth year appended", "A famous movie line quoted exactly"],
answer: 2,
explain: "Dictionary attacks try words, slang, user IDs, trailing numbers/symbols, and predictable substitutions like @ for a; a long random word string with added numbers, symbols, and misspellings (e.g. #'crrcti2HORSbatery!@STAPL) is easier to remember and slower to crack.",
tags: ["passwords", "dictionary-attack"]
},
{
type: "mcq",
q: "A rainbow-table attack compares password hashes against known-hash databases. What defeats it?",
options: ["Writing passwords on sticky notes", "Reusing one password everywhere", "Salting: adding organization-known extra characters before hashing", "Shortening all passwords to six characters", "Storing passwords in plaintext"],
answer: 2,
explain: "Salting adds extra characters known to the organization before hashing, making precomputed hash matching much harder.",
tags: ["passwords", "rainbow-table", "salting"]
},
{
type: "mcq",
q: "Attackers try password, 123456, and qwerty with predictable changes. Which attack is this, and what helps most?",
options: ["Brute-force attack; longer passwords and two-factor authentication", "Phishing attack; longer URLs", "Rainbow-table attack; shorter hashes", "Deauth attack; stronger cipher locks", "DNS poisoning; more cache"],
answer: 0,
explain: "Brute force tries many combinations starting from common passwords; longer passwords resist it far better, and 2FA adds a second barrier. Length beats complexity: even a complex short password falls faster than a longer one.",
tags: ["passwords", "brute-force"]
},
{
type: "mcq",
q: "What password lengths does the material recommend?",
options: ["At least 15 characters for low-sensitivity accounts, double that or more for high-sensitivity ones like banking, and always more than eight characters", "Exactly six characters for every account", "Four digits for banking, twenty for games", "No minimum as long as it is complex", "One character per application"],
answer: 0,
explain: "Use more than eight characters; at least 15 for low-sensitivity accounts and twice that or more for high-sensitivity accounts, mixing numbers, symbols, and letter cases without predictable substitutions, repeats, sequences, lyrics, or dictionary words.",
tags: ["passwords"]
},
{
type: "multi",
q: "Which password practices does the material require?",
options: ["Change passwords at least every 60 days with directory-enforced schedules", "Never reuse an expired or cross-application password", "Use a manager such as Bitwarden, KeePass, or 1Password instead of sticky notes or plaintext spreadsheets", "Share passwords with family for backup", "Avoid personal details like names, dates, phones, and hobbies"],
answer: [0, 1, 2, 4],
explain: "Rotate at least every 60 days via directory enforcement, never reuse across accounts, generate and vault unique random strings in an encrypted manager database, and avoid associable personal details; browsers may store plaintext and be compromised, and written passwords under keyboards defeat encryption (endpoint vulnerability).",
tags: ["passwords"]
},
{
type: "mcq",
q: "How does password hashing verify a login without storing the password?",
options: ["It encrypts the password so admins can decrypt it later", "It emails the plaintext to the user for approval", "It stores the password in a spreadsheet", "It transforms the submission with an irreversible algorithm and compares it to the stored hash", "It accepts the stored hash as the password"],
answer: 3,
explain: "Hashing is mathematically irreversible (unlike encryption); the system hashes the submitted password and compares it to the stored hash, never accepting a stored hash in place of the password, and matching hashes confirm data integrity like a checksum.",
tags: ["hashing", "passwords"]
},
{
type: "mcq",
q: "SHA-1 is retired and easily cracked while SHA-256 and SHA-512 remain standard. What explains the numbering?",
options: ["The larger numbers count the competition judges", "SHA-3 is older than SHA-1", "SHA numbers are port numbers", "SHA-0 used 160-bit hashes, SHA-1 was its weak replacement, SHA-2 versions describe hash length, and SHA-3 came from a 2012 public competition with a different design", "All SHA versions are identical"],
answer: 3,
explain: "SHA resists collisions (same hash from different data) at the cost of speed; SHA-0 (NSA, 160-bit) gave way to weak SHA-1, then SHA-2 (256/512-bit lengths), then SHA-3 (2012 competition, new design, same lengths). SHA-2 and SHA-3 may combine, with multiple passes, layered encryption, and whole-file hashing to verify downloads.",
tags: ["sha", "hashing"]
},
{
type: "mcq",
q: "After authentication grants access, what does authorization add, and under which principle?",
options: ["It logs activity under separation of duties", "It encrypts all traffic under SHA-256", "It verifies identity a second time under defense in depth", "It issues Kerberos tickets under the mantrap rule", "It controls what the entity may do under the principle of least privilege"],
answer: 4,
explain: "Authentication alone is insufficient if users reach data or configs they do not need; authorization (privileges to run/install software, permissions to read/modify/create/delete) applies least privilege to the tasks each job requires.",
tags: ["authorization", "least-privilege"]
},
{
type: "mcq",
q: "Nancy the custodian needs the email app but not the accounting system. Which method fits, and why?",
options: ["DAC, because Nancy decides her own access", "MAC, because email needs Top Secret clearance", "RBAC, because permissions follow job duties assigned via role groups", "Local authentication, because email is local", "Accounting, because it grants access"],
answer: 2,
explain: "RBAC assigns privileges and permissions by job role: a supervisor describes duties, the admin assigns only what the role needs, users join role groups (sometimes several, sometimes exactly one with lockdown on multiples), and sensitive roles may activate one at a time with logging and peer alerts.",
tags: ["rbac", "authorization"]
},
{
type: "match",
q: "Match each authorization method to who decides access and its property.",
pairs: [
{ item: "RBAC", match: "Administrators assign job roles; permissions follow responsibilities with least privilege" },
{ item: "DAC", match: "Resource users decide sharing; most discretionary and least secure" },
{ item: "MAC", match: "Mandatory policy decides; hierarchical class plus category must both match, most restrictive" }
],
explain: "RBAC scales by role, DAC trusts owners (weakest here), and MAC enforces classifications like Confidential, Secret, Top Secret crossed with categories like HR, Accounting, or IT departments.",
tags: ["rbac", "dac", "mac"]
},
{
type: "mcq",
q: "Under MAC, an IT staff member with Secret access wants Secret IT data while an Accounting member wants the same data. Who is granted?",
options: ["Both, because Secret matches", "The IT staff member, because both Secret class and IT category match", "The Accounting member, because departments override class", "Neither, because MAC denies everything", "Both, because MAC is discretionary"],
answer: 1,
explain: "MAC requires both the hierarchical classification and the horizontal category to match the resource, so Secret IT access opens Secret IT data but Secret Accounting access does not.",
tags: ["mac", "authorization"]
},
{
type: "mcq",
q: "One employee writes checks while another balances the books, and nobody monitors their own activity. Which principle is this?",
options: ["Defense in depth", "Separation of duties (SoD)", "Least privilege", "Geofencing", "Micro-segmentation"],
answer: 1,
explain: "SoD divides sensitive responsibilities so no one person can singlehandedly compromise resources or audit themselves, cutting both fraud and mistakes; break-glass access covers emergencies with detailed logging and alerts rather than removing accountability.",
tags: ["separation-of-duties", "accounting"]
},
{
type: "mcq",
q: "A normally unprivileged user needs emergency privileged access during an outage. What applies?",
options: ["Permanent privilege escalation with no logging", "Break-glass access: temporary bypass, logged in detail with others ideally alerted", "Disabling all authentication until morning", "Sharing the administrator password on paper", "Deleting the audit logs first"],
answer: 1,
explain: "Break-glass access grants emergency privileged credentials or bypasses while critical privileges never depend on one person; every use must be logged in detail with alerts so accountability survives the emergency.",
tags: ["break-glass", "separation-of-duties"]
},
{
type: "mcq",
q: "Linux systems write logs as text files and Windows shows Security logon events in Event Viewer. What must happen before Windows records them?",
options: ["Group Policy must enable logon auditing", "The mantrap must be installed", "All passwords must be removed", "SHA-1 must be re-enabled", "The AUP must be deleted"],
answer: 0,
explain: "Security audit events appear under Windows Logs, then Security, but Group Policy must first enable logon auditing; Linux admins manage text-log growth and inspect long files with tail, head, grep, sed, and awk, while aggregation centralizes multi-source logs.",
tags: ["logging", "accounting"]
},
{
type: "mcq",
q: "A SIEM fires so many false positives that staff stop reading alerts. What is this, and what balances it?",
options: ["Alert fatigue (log noise); tuning sensitivity against workload with storage, events-per-second capacity, and regular raw-data reviews", "A mantrap failure; adding a third door", "A hash collision; switching to plaintext", "An expired certificate; renewing the CEED", "A floodguard trip; disabling logging"],
answer: 0,
explain: "Too-low sensitivity misses events while false-positive floods cause alert fatigue (log noise); SIEMs evaluate aggregated logs against rules, alert by email or text, and may auto-respond (AlienVault OSSIM, QRadar, SolarWinds, Splunk), sized for switches, routers, servers, security systems, and growth.",
tags: ["siem", "alert-fatigue"]
},
{
type: "fill",
q: "What three-part framework of identity verification, access permissions, and activity records is pronounced triple-A?",
answer: "AAA",
accepts: ["authentication, authorization, and accounting", "Authentication, Authorization, and Accounting"],
explain: "AAA (authentication, authorization, and accounting) structures NAC and IAM: who you are, what you may do, and what you did.",
tags: ["aaa"]
},
{
type: "fill",
q: "What authorization model assigns permissions according to job roles and groups?",
answer: "RBAC",
accepts: ["role-based access control", "Role-Based Access Control"],
explain: "RBAC (role-based access control) assigns only the privileges and permissions each job role requires.",
tags: ["rbac"]
},
{
type: "match",
q: "Match each password attack to its defense from the material.",
pairs: [
{ item: "Dictionary attack", match: "Avoid real words, slang, IDs, trailing numbers, and predictable substitutions" },
{ item: "Rainbow-table attack", match: "Salt passwords before hashing" },
{ item: "Brute-force attack", match: "Longer passwords plus two-factor authentication" },
{ item: "Credential disclosure", match: "Unique passwords per account in a manager, rotated at least every 60 days" }
],
explain: "Each attack family has a matching habit: unpredictability, salting, length plus a second factor, and uniqueness with rotation.",
tags: ["passwords"]
},
{
type: "mcq",
q: "SSO lets a user authenticate once for many systems. What is its main trade-off?",
options: ["It requires a separate password per system", "It is less convenient than local accounts", "A compromised SSO account exposes many resources through one obstacle", "It disables all logging", "It only works on one device"],
answer: 2,
explain: "SSO improves convenience (fewer passwords) and reduces admin password-management workload, but one compromised account opens every connected system.",
tags: ["sso"]
},
{
type: "mcq",
q: "A user signs in with a password plus a PIN. Is this MFA?",
options: ["Yes, because two items were entered", "Yes, because two screens were shown", "Yes, because PINs are biometrics", "No, because MFA forbids passwords", "No, because both are something-you-know factors from one category"],
answer: 4,
explain: "MFA requires at least one method from each of two different factor categories; password plus PIN are both knowledge factors, so together they are 2FA-style but not MFA.",
tags: ["mfa", "2fa"]
},
{
type: "match",
q: "Match each authentication factor category to its example.",
pairs: [
{ item: "Something you know", match: "Password, PIN, or biographical data" },
{ item: "Something you have", match: "ATM card, smart card, or key" },
{ item: "Something you are", match: "Fingerprint, face pattern, or iris pattern" },
{ item: "Somewhere you are", match: "Presence in a particular building or secured closet" },
{ item: "Something you do", match: "A particular way of typing, speaking, or walking" }
],
explain: "MFA mixes categories: birthdate (know) plus fingerprint (are) qualifies, while smart card plus key (both have) does not.",
tags: ["mfa"]
},
{
type: "mcq",
q: "A phone app scanned from a website QR code generates a new code every 30 seconds, and an RSA SecurID fob changes its passcode every 60 seconds. What are these?",
options: ["Biometric gates", "DHCP lease durations", "Mantrap timers", "SIEM correlation windows", "Time-based authentication using software and hardware security tokens"],
answer: 4,
explain: "A security token (device or app) stores or generates values known only to the user: Google Authenticator-style apps rotate roughly every 30 seconds while RSA SecurID fobs rotate every 60 seconds for service verification.",
tags: ["security-token", "mfa"]
},
{
type: "mcq",
q: "Which services act as directory services storing account information for network resources?",
options: ["KFSensor, Canary, and Honeyd", "Wireshark, Nmap, and Zenmap", "Suricata, Snort, and Splunk", "Bitwarden, KeePass, and 1Password", "Active Directory, OpenLDAP, and 389 Directory Server"],
answer: 4,
explain: "Directory services (AD, OpenLDAP, 389 Directory Server) store usernames, passwords, and credentials for network resources under LDAP rules and structure; LDAP clients can retrieve, add, and edit records.",
tags: ["directory-service", "ldap"]
},
{
type: "mcq",
q: "LDAP can transmit credentials in plaintext. What is the secure modern replacement and its port?",
options: ["Kerberos on port 80", "LDAP on port 49 instead of 636", "RADIUS on port 389", "TACACS+ on port 1812", "LDAPS on port 636 instead of insecure ports 389 or 2889"],
answer: 4,
explain: "Modern on-premises authentication should use LDAPS (LDAP over SSL/TLS) on port 636 rather than insecure LDAP ports 389 or 2889; Active Directory uses Kerberos by default and LDAP for authorization data.",
tags: ["ldaps", "ldap"]
},
{
type: "mcq",
q: "How does Microsoft Entra ID relate to Active Directory?",
options: ["It is an unrelated firewall product", "It is a full replacement that deletes all domains", "It is a supplement to Active Directory, not a replacement, adding cloud integration AD was not designed for", "It is a type of mantrap", "It is the old name for OpenLDAP"],
answer: 2,
explain: "AD DS stores accounts since Windows 2000 Server (major leap in 2008) but was not built for cloud; Entra ID (formerly Azure AD) supplements it rather than replacing it.",
tags: ["active-directory", "entra-id"]
},
{
type: "mcq",
q: "In Kerberos, what is the difference between a key and a ticket?",
options: ["They are the same thing with two names", "Tickets validate identities and keys grant service access", "Keys initially validate identities to establish a session, while a ticket grants temporary access to another network service", "Keys are public and tickets are never encrypted", "Tickets last forever and keys expire in 10 hours"],
answer: 2,
explain: "Keys belong to user or server and mutually validate identity; tickets (including the TGT, default 10-hour expiry, encrypted with a secret KDC key) present validated identity to services like email, file shares, or printers.",
tags: ["kerberos"]
},
{
type: "match",
q: "Match each Kerberos term to its role.",
pairs: [
{ item: "Principal", match: "The client or user being validated" },
{ item: "KDC", match: "Server issuing keys during initial authentication" },
{ item: "AS", match: "Service that initially validates the client" },
{ item: "TGS", match: "Service issuing tickets for network services" },
{ item: "Ticket", match: "Temporary credentials presented to a network server" }
],
explain: "The AS validates the principal against the KDC database, the TGS issues service tickets, and the service verifies the ticket before granting a session; user and service keys must be pre-registered with the AS.",
tags: ["kerberos"]
},
{
type: "mcq",
q: "To access a file server, what does a Kerberos client present to that server?",
options: ["Its password in plaintext", "A principal", "A TGT", "A service ticket", "The KDC database"],
answer: 3,
explain: "The client uses its TGT only to request service tickets from the TGS; the service ticket itself is presented to the network server, which decrypts it with its own secret key and verifies KDC validation.",
tags: ["kerberos"]
},
{
type: "tf",
q: "Kerberos was designed at MIT and named for the three-headed dog guarding Hades, representing principal, service, and KDC.",
answer: true,
explain: "MIT designed Kerberos and still provides free code; the three heads symbolize the principal, the network service, and the key distribution center.",
tags: ["kerberos"]
},
{
type: "mcq",
q: "RADIUS is described as a cross-platform alternative to Active Directory. Which clients is it optimized for?",
options: ["Only wired desktop workstations", "Only mainframe terminals", "Only printers and copiers", "Clients not directly wired to the LAN, including wireless access points and VPN clients", "Only badge readers"],
answer: 3,
explain: "RADIUS (Livingston 1991, IETF-standardized) centralizes authentication for wireless, mobile, and remote users at the application layer over UDP (or TCP since 2012), scaling well for ISPs and combinable with DHCP.",
tags: ["radius"]
},
{
type: "mcq",
q: "How does RADIUS handle the three AAA functions?",
options: ["It treats authentication and authorization as one process with the same packet type while accounting stays separate", "It encrypts accounting but not authentication", "It separates all three onto different servers by law", "It performs only accounting", "It replaces authorization with mantraps"],
answer: 0,
explain: "RADIUS merges authentication and authorization into one packet type and keeps accounting separate; it encrypts only passwords, making it less secure than TACACS+.",
tags: ["radius", "aaa"]
},
{
type: "mcq",
q: "A network engineer logs into a Cisco router over SSH to change firewall rules. Which AAA protocol is the best fit, and why?",
options: ["RADIUS, because it encrypts everything", "SAML, because SSH needs an SP", "LDAP, because routers store user directories", "TACACS+, because it targets device administration and encrypts all AAA information over TCP", "DNSSEC, because the router needs a zone"],
answer: 3,
explain: "TACACS+ (Cisco proprietary, TCP) authenticates access to routers and switches for technician administration and encrypts all transmitted AAA information, unlike RADIUS which encrypts only the password.",
tags: ["tacacs"]
},
{
type: "match",
q: "Match each protocol to its primary use case and transport.",
pairs: [
{ item: "LDAP / LDAPS", match: "Directory lookup and identity management over TCP 389 / 636" },
{ item: "RADIUS", match: "Network access AAA for Wi-Fi and VPN over UDP 1812 / 1813" },
{ item: "TACACS+", match: "Device administration with separated AAA over TCP 49" },
{ item: "Kerberos", match: "Client validation with tickets for network services" },
{ item: "SAML", match: "XML-based IdP-to-SP authentication assertions" }
],
explain: "LDAP guards the directory (network edge of identity), RADIUS guards network entry, TACACS+ guards the network core devices, Kerberos vouches with tickets, and SAML federates trust to service providers.",
tags: ["ldap", "radius", "tacacs", "kerberos", "saml"]
},
{
type: "mcq",
q: "Diameter was developed in 1998 to replace RADIUS. Why does the material still focus on RADIUS?",
options: ["Diameter was never actually developed", "RADIUS remains more widely used despite Diameter vendor options", "Diameter only works on mantraps", "RADIUS encrypts more than TACACS+", "Diameter requires SHA-3 hardware"],
answer: 1,
explain: "Although vendors offer Diameter as the intended successor, RADIUS remains more widely deployed and therefore more exam-relevant.",
tags: ["radius", "diameter"]
},
{
type: "mcq",
q: "You sign into a non-Google site with Google credentials, and the site never sees your password. Which roles are Google and the site?",
options: ["Google is the SP and the site is the IdP", "Google is the IdP and the site is the SP trusting Google's assertion", "Both are KDCs", "Both are TACACS+ servers", "Google is the mantrap and the site is the badge"],
answer: 1,
explain: "An IdP (Google) stores credentials and handles authentication, sending a token to the SP (the site), which never accesses credentials and may not even track users; advantages include existing-credential UX, less support load, secure IdP storage, and IdP-side MFA.",
tags: ["idp", "saml"]
},
{
type: "mcq",
q: "What defines the communication rules when your phone app uses Microsoft credentials to sign you in?",
options: ["SAML between the IdP and the SP", "The mantrap schedule", "The DHCP snooping binding", "The SIEM correlation rule", "The AUP paper-shredding clause"],
answer: 0,
explain: "SAML defines secure communication and authentication between an IdP and an SP: the user authenticates to the IdP, which sends an authentication token the SP trusts without ever seeing credentials.",
tags: ["saml", "idp"]
},
{
type: "mcq",
q: "How does DNSSEC prove DNS record authenticity without user passwords?",
options: ["By requiring badges at every DNS server", "A zone owner validates new records before other servers accept them, using public/private keys and digital signatures", "By encrypting passwords with TACACS+", "By mirroring all traffic with SPAN", "By disabling DNS caching entirely"],
answer: 1,
explain: "DNSSEC modifies DNS so a zone owner validates new-record authenticity before propagation, relying on key pairs and signatures rather than accounts; use it for records like a startup website's new A record.",
tags: ["dnssec"]
},
{
type: "match",
q: "Match each method from the protocol reference to its primary use.",
pairs: [
{ item: "SSH / RDP", match: "Remote access with connection and encryption (RDP adds a graphical interface)" },
{ item: "L2TP / GRE / OpenVPN / IKEv2", match: "VPN tunneling, with IPsec, SSL/TLS, or mobility support supplying encryption" },
{ item: "IPsec / TLS / AES", match: "Packet, session, and Wi-Fi encryption standards" },
{ item: "EAP / 802.1X", match: "Client verification framework and port-based network access control" },
{ item: "SHA / VTP", match: "One-way data integrity hashing and Cisco VLAN trunking propagation" }
],
explain: "The reference table sorts methods by job: encrypt, connect, tunnel, hash, authenticate, control access, or trunk VLANs; L2TP alone encrypts nothing and SSL is TLS's predecessor.",
tags: ["protocols", "vpn", "encryption"]
},
{
type: "mcq",
q: "Why can a traditional firewall perimeter no longer be trusted on its own?",
options: ["Firewalls were never invented", "Cloud SaaS, IaaS, PaaS, and distributed resources live outside organizational control, so inside cannot mean safe", "Zero trust forbids all firewalls", "SASE deletes every perimeter device", "Passwords no longer exist"],
answer: 1,
explain: "With resources scattered across providers and locations beyond organizational control, the edge softens or disappears and even inside systems (routers, apps, databases) plus mistakes and misconfigurations stay vulnerable.",
tags: ["zero-trust", "perimeter"]
},
{
type: "mcq",
q: "What is the core principle of the zero trust model?",
options: ["Trust everything inside the firewall", "Never trust, always verify: every entity and request is untrusted until proven otherwise, with default deny", "Verify once per year and trust forever", "Trust users but never devices", "Verify nothing and log nothing"],
answer: 1,
explain: "Each new request is authenticated and filtered with default deny while per-system policies decide access; layered redundant controls add defense in depth, and ZTA is the architecture implementing the model.",
tags: ["zero-trust"]
},
{
type: "multi",
q: "Which are principles of zero trust security?",
options: ["Protect each resource individually rather than trusting the whole internal network", "Require authenticated communication with micro-segmentation to limit lateral movement", "Base permissions on time, content, source, device health, classification, and behavior with least privilege", "Log every request and inspect all traffic for observability", "Trust all authenticated sessions permanently with no further checks"],
answer: [0, 1, 2, 3],
explain: "Zero trust shrinks attack surfaces per resource, segments (micro-segmentation down to one zone per resource), authenticates everywhere (even app-to-IAM-to-key-service chains), manages access contextually, and observes everything; permanent implicit trust is exactly what it removes.",
tags: ["zero-trust"]
},
{
type: "mcq",
q: "AWS recommends security groups over subnet NACLs. Why?",
options: ["Security groups protect individual network interfaces and can be customized per interface, even one per NIC on a multi-homed VM", "NACLs are faster and cheaper to manage", "Security groups replace all passwords", "NACLs cannot filter any traffic", "Security groups are mantraps"],
answer: 0,
explain: "Interface-level security groups beat subnet-level NACLs for precision: each network interface card can carry its own group tuned to the traffic that interface needs.",
tags: ["zero-trust", "aws", "segmentation"]
},
{
type: "mcq",
q: "SASE was defined by Gartner in 2019 and is pronounced sassy. What does it combine?",
options: ["SDN and SD-WAN networking with SSE zero-trust security services for distributed resources", "Two mantraps and a smart locker", "RADIUS and TACACS+ on one port", "SHA-1 and MD5 for speed", "Printers and badge readers"],
answer: 0,
explain: "SASE joins software-defined networking and SD-WAN (data centers, branches, clouds, homes, travelers) with the security service edge: ZTNA, CASB, FWaaS, and SWG.",
tags: ["sase", "sse"]
},
{
type: "match",
q: "Match each SSE component to its function.",
pairs: [
{ item: "ZTNA", match: "Identity-based remote access with endpoint requirements, replacing screened subnets" },
{ item: "CASB", match: "Cloud access control and DLP enforcement with visibility beyond SSO" },
{ item: "FWaaS", match: "Scalable cloud-hosted NGFW filtering VPC and gateway traffic" },
{ item: "SWG", match: "User-to-Internet filtering with URL and content inspection" }
],
explain: "ZTNA checks identity per request (e.g. requiring current firmware), CASB guards cloud data (Defender for Cloud Apps), FWaaS centralizes cloud firewall rules (AWS Network Firewall), and SWG blocks risky or unauthorized web traffic including malicious browser extensions.",
tags: ["ztna", "casb", "fwaas", "swg"]
},
{
type: "mcq",
q: "A phone app must verify a minimum OS version on every sign-in. Which SSE component fits?",
options: ["FWaaS", "SWG", "CASB", "ZTNA", "MPLS"],
answer: 3,
explain: "ZTNA applies identity-based policies to each request and can enforce endpoint requirements such as firmware currency or antimalware installation.",
tags: ["ztna"]
},
{
type: "mcq",
q: "Which SSE component most often includes DLP monitoring?",
options: ["FWaaS", "SWG", "CASB", "ZTNA", "VTP"],
answer: 2,
explain: "CASB enforces access-control and DLP policies on cloud-hosted resources, especially data, operating in cloud or on-premises.",
tags: ["casb", "dlp"]
},
{
type: "mcq",
q: "What is the long-term SASE migration goal Gartner describes?",
options: ["Return all traffic to MPLS", "Apply ZTNA to all users regardless of location: the branch office of one", "Remove all authentication within a year", "Replace every firewall with a mantrap", "Abandon cloud services entirely"],
answer: 1,
explain: "Short term shifts from older MPLS toward cloud-centric edge security; long term extends ZTNA to every user everywhere rather than trusting any network location.",
tags: ["sase", "ztna"]
},
{
type: "tf",
q: "Zero trust increases the trusted attack surface because it trusts the internal network.",
answer: false,
explain: "Zero trust protects resources individually and treats nothing as implicitly trusted, reducing the attack surface and lateral movement while increasing observability and per-request validation.",
tags: ["zero-trust"]
},
{
type: "mcq",
q: "An ACL has `access-list 1 deny host` for PC0 applied inbound on GigabitEthernet0/0. PC0 pings PC1 on the same local subnet. What happens?",
options: ["It fails, because all PC0 traffic is denied", "It succeeds, because same-subnet traffic never crosses the router interface carrying the ACL", "It fails, because the implicit deny blocks LAN traffic", "It succeeds, because deny entries expire instantly", "It fails, because PC1 has no permit entry"],
answer: 1,
explain: "Same-subnet PC0-to-PC1 traffic stays local and never enters GigabitEthernet0/0, so the ingress ACL never evaluates it; cross-subnet traffic entering that interface is denied.",
tags: ["acl", "cisco"]
},
{
type: "mcq",
q: "PC2 pings PC1 across the router while the ACL denies PC0 and has no permit entry yet. Why does PC2's ping fail?",
options: ["PC2 is on the wrong planet", "PC1's reply entering GigabitEthernet0/0 hits the implicit deny with no permit entry", "ACLs cannot filter ICMP", "The router is powered off", "PC2 needs a mantrap"],
answer: 1,
explain: "With no permit entry, the implicit deny blocks PC1's reply as it enters the interface; adding `access-list 1 permit host` for PC1 (verified with `show access-lists`, saved with `copy run start`) lets PC2 reach PC1 while PC0 stays denied in both directions.",
tags: ["acl", "cisco"]
},
{
type: "match",
q: "Match each Cisco ACL command to its purpose.",
pairs: [
{ item: "`access-list 1 deny host [IP]`", match: "Deny traffic from the listed host" },
{ item: "`ip access-group 1 in`", match: "Apply ACL 1 to incoming interface traffic" },
{ item: "`show access-lists`", match: "Display existing access-list entries" },
{ item: "`access-list 1 permit host [IP]`", match: "Permit traffic from the listed host" },
{ item: "`copy run start`", match: "Save the running configuration" }
],
explain: "Standard ACL workflow: enter privileged and global config modes, write deny/permit host entries, bind the list inbound on the interface with `ip access-group 1 in`, verify with `show access-lists`, and save.",
tags: ["acl", "cisco"]
},
{
type: "fill",
q: "What security framework combines software-defined networking with zero-trust services for distributed resources?",
answer: "SASE",
accepts: ["secure access service edge", "Secure Access Service Edge"],
explain: "SASE (secure access service edge) combines SDN/SD-WAN networking with the SSE security services ZTNA, CASB, FWaaS, and SWG.",
tags: ["sase"]
},
{
type: "fill",
q: "What Cisco command applies an access list to incoming traffic on an interface?",
answer: "ip access-group 1 in",
accepts: ["ip access-group"],
explain: "`ip access-group 1 in` in interface configuration mode binds ACL 1 to traffic entering that interface.",
tags: ["acl", "cisco"]
},
{
type: "fill",
q: "What identity service stores credentials and authenticates users for cloud, web, and mobile apps?",
answer: "IdP",
accepts: ["identity provider", "Identity Provider"],
explain: "An IdP (identity provider) holds the user directory and authenticates users so service providers never handle credentials directly.",
tags: ["idp"]
},
{
type: "mcq",
q: "Active Directory and 389 Directory Server are both compatible with which directory access protocol?",
options: ["AD DS", "LDAP", "Kerberos", "RADIUS", "TACACS+"],
answer: 1,
explain: "LDAP defines the rules and structure for communicating with an authentication directory, and both services comply with it.",
tags: ["ldap", "active-directory"]
},
{
type: "mcq",
q: "Which part of AAA most relies on encryption keys as an integral part of the process?",
options: ["Auditing, using keys to paint the lobby", "Authorization, using keys to assign VLANs", "Accounting, using keys to write log files", "Authentication, using keys in methods such as Kerberos and DNSSEC", "Geofencing, using keys to open mantraps"],
answer: 3,
explain: "Authentication validates identity, and key-based methods such as Kerberos tickets and DNSSEC signatures make keys integral to proving who (or what) an entity is.",
tags: ["aaa", "authentication", "encryption"]
},
{
type: "mcq",
q: "Which statement about SAML-based sign-in is false?",
options: ["The SP never needs to store user passwords", "The IdP can enforce MFA", "The IdP sends an authentication token to the SP", "The SP can require users to rotate passwords on its own schedule", "The SP trusts the IdP assertion without seeing credentials"],
answer: 3,
explain: "With SAML the IdP owns credentials and authentication policy, so the SP cannot impose its own password-rotation schedule; the other statements describe genuine SAML advantages.",
tags: ["saml", "idp"]
},
{
type: "mcq",
q: "A help-desk technician's most common ticket is password resets. Which permission fits under least privilege?",
options: ["List password", "Create password", "Create user", "Delete user", "Disable auditing"],
answer: 1,
explain: "Create-password permission covers resets without granting broader user creation or deletion rights: exactly the access the job needs and nothing more.",
tags: ["least-privilege", "authorization"]
},
{
type: "mcq",
q: "What short-term shift do Gartner's SASE recommendations describe?",
options: ["Back to dial-up modems everywhere", "Away from older MPLS connections toward cloud-centric edge security", "Replacing all wireless with sneakernet", "Removing identity checks for speed", "Banning all cloud services"],
answer: 1,
explain: "Short-term guidance moves off legacy connection technologies such as MPLS toward cloud-centric edge security, before the longer-term goal of ZTNA for every user everywhere.",
tags: ["sase", "mpls"]
},
{
type: "mcq",
q: "Hardening a Windows PC: an admin renames the default administrator and guest accounts, requires 12+ character passwords, and disables Fast User Switching. Which tool applies these?",
options: ["The Local Group Policy Editor (`gpedit.msc`)", "The mantrap schedule board", "The badge printer", "The DHCP console", "The CCTV DVR menu"],
answer: 0,
explain: "`gpedit.msc` controls user actions and system security (renaming defaults, password policy minimums, logon options); `gpresult` shows applied policies when they overlap or conflict, and Windows Home lacks Group Policy.",
tags: ["hardening", "group-policy"]
},
{
type: "mcq",
q: "What does 802.1X provide?",
options: ["Port-based network access control that prevents unauthorized devices from connecting to a LAN or WLAN", "A password manager for browsers", "A backup schedule for switches", "A mantrap door timer", "A hash function for files"],
answer: 0,
explain: "IEEE 802.1X is port-based NAC: devices must authenticate before the port admits them to the wired or wireless network.",
tags: ["802.1x", "nac"]
},
{
type: "fill",
q: "What Kerberos ticket does the client present to the TGS to request service tickets?",
answer: "TGT",
accepts: ["ticket-granting ticket", "Ticket-Granting Ticket"],
explain: "The TGT (ticket-granting ticket, default 10-hour expiry, encrypted with a secret KDC key) lets the principal request per-service tickets without re-authenticating.",
tags: ["kerberos", "tgt"]
}
]
});
