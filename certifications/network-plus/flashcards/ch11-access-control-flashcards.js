window.ReviewApp.content.register({
type: "flashcards",
cert: "network-plus",
chapter: "Chapter 11: Access Control",
items: [
{
front: "Security policy: what must it identify?",
back: "Security goals, risks, authority levels, the designated coordinator and team, individual responsibilities, and breach procedures; it focuses on what users may do and how they help.",
tags: ["network-plus", "security-policy"]
},
{
front: "Written vs software-enforced security policy?",
back: "Written explains rules and expectations to users (e.g. change passwords periodically); software-enforced configures rules in an OS, firewall, or directory service (e.g. Active Directory password requirements).",
tags: ["network-plus", "security-policy"]
},
{
front: "What should a written policy never include, and why?",
back: "Exact hardware, software, architecture, or configuration details: they change and belong only with authorized administrators or managers.",
tags: ["network-plus", "security-policy"]
},
{
front: "Employee signs a form about monitoring: what and why?",
back: "A consent to monitoring form: it makes employees aware their company equipment and account use can be monitored and reviewed for security.",
tags: ["network-plus", "security-policy", "monitoring"]
},
{
front: "Tie security controls to business needs: example?",
back: "Quantify breach consequences, e.g. a two-hour IP-spoofing outage costing an online retailer about $100,000 in lost sales.",
tags: ["network-plus", "security-policy"]
},
{
front: "BYOD vs BYOA vs BYOC vs BYOT vs CYOD?",
back: "BYOD: personal smartphones/laptops for work. BYOA: user-supplied software. BYOC: user-supplied cloud. BYOT: generic term. CYOD: choose from an organization-supplied limited set.",
tags: ["network-plus", "byod"]
},
{
front: "MDM capabilities and granular advantage?",
back: "Automates enrollment, enforces password/security policies, encrypts data, syncs corporate data, wipes remotely, tracks location/communications; granular controls remove corporate data while preserving personal data.",
tags: ["network-plus", "mdm"]
},
{
front: "MAM vs MDM?",
back: "MAM manages specific apps rather than the whole device, so it is less intrusive than MDM.",
tags: ["network-plus", "mam"]
},
{
front: "BYOD exam tip: what must the network side do?",
back: "Segment user-owned devices from sensitive resources and enforce that segmentation; plus onboarding and offboarding procedures.",
tags: ["network-plus", "byod", "segmentation"]
},
{
front: "What is an AUP?",
back: "An acceptable use policy explaining what users may and may not do with network resources, penalties for violations, protected information, account responsibilities, and allowed uses; never assume employees already know.",
tags: ["network-plus", "aup"]
},
{
front: "AUP user rules (examples)?",
back: "Job-purpose use only; accept monitoring and audit; report compromises immediately; sign off or lock idle devices; no illegal activity, circumvention, spam, IP violations, pirated materials, or prohibited exports.",
tags: ["network-plus", "aup"]
},
{
front: "What is an NDA, and when is information confidential?",
back: "A non-disclosure agreement defining confidential/private information and its protection; confidential when others could impair functioning, reduce confidence, cause loss, damage status, or gain advantage.",
tags: ["network-plus", "nda"]
},
{
front: "International travel with encrypted data: rule?",
back: "Export controls may require a license for encrypted data; some countries may demand decryption or confiscate devices; never carry confidential patient/client/student/customer data internationally.",
tags: ["network-plus", "nda", "export"]
},
{
front: "Why restrict rooms with critical network components?",
back: "An intruder could steal gear, attach to an unprotected console port, damage hardware/software, or press a physical reset button; only trusted networking staff may enter.",
tags: ["network-plus", "physical-security"]
},
{
front: "Cipher lock features?",
back: "Code instead of a key; regular changes cut lost-code risk; logs entry, controls unescorted access, schedules opening times, and triggers an alarm on a duress/hostage code.",
tags: ["network-plus", "cipher-lock"]
},
{
front: "Access badge and prox card facts?",
back: "Swiped badges unlock doors and record timestamps (permissions per room). Prox cards read without contact from about 5-10 cm, even in a wallet or bag; readers can hide in walls.",
tags: ["network-plus", "badge"]
},
{
front: "Biometrics for physical access?",
back: "Verifies identity via iris patterns or hand geometry; controls entry through gates and barriers.",
tags: ["network-plus", "biometrics"]
},
{
front: "Access control vestibule (mantrap)?",
back: "A confined space between two locked doors where one must close before the other opens.",
tags: ["network-plus", "mantrap"]
},
{
front: "Lockable rack vs lockable cabinet?",
back: "Rack: final physical layer for servers, routers, switches, firewalls after room breach. Cabinet: secures spare hardware, radios, and tools.",
tags: ["network-plus", "physical-security"]
},
{
front: "Smart locker features?",
back: "Stronger auth (e.g. phone barcode) for equipment, computers, repair hardware, packages, or emergency credentials; logs access, issues temporary credentials, alerts on late returns.",
tags: ["network-plus", "smart-locker"]
},
{
front: "Drop ceiling security rule?",
back: "Drop ceilings bypass locked doors, so secure rooms need impenetrable walls, ceilings, and floors; with a drop ceiling, extend walls to the true ceiling above the grid.",
tags: ["network-plus", "physical-security"]
},
{
front: "Motion detection with AI?",
back: "Triggers alarms on movement while distinguishing people, small animals, and plant/tree motion to cut false alarms; records time/date or activates lights, alarms, cameras.",
tags: ["network-plus", "motion-detection"]
},
{
front: "CCTV placement, storage, retention?",
back: "Cameras in data centers, computer/data rooms, storage, entrances; centrally managed feeds; continuous or motion-triggered; video in a secure segment, retained for investigation or prosecution.",
tags: ["network-plus", "cctv"]
},
{
front: "Tamper detection senses what, and where?",
back: "Senses penetration, temperature extremes, input-voltage/frequency variations, radiation; guards meters, doors, ATMs, cables, cameras; alarms, shuts down, or triggers cameras. Damaged single-use seals also signal tampering.",
tags: ["network-plus", "tamper-detection"]
},
{
front: "Camera: preventive or detective? Why?",
back: "Detective: it mainly identifies and documents a breach during or after the event, while cipher locks, badges, and smart lockers primarily prevent.",
tags: ["network-plus", "cctv"]
},
{
front: "NAC vs IAM?",
back: "NAC manages logical access to a network and its resources; IAM broadly manages access to networks, databases, storage, and configuration permissions via policies and services.",
tags: ["network-plus", "nac", "iam"]
},
{
front: "AAA: three elements and their questions?",
back: "Authentication (Who are you? verifies credentials), Authorization (What may you do? sets post-access actions/resources across Layers 2/3/7), Accounting (What did you do? logs for audit/compliance). Pronounced triple-A.",
tags: ["network-plus", "aaa"]
},
{
front: "Which AAA element catches an intruder after access?",
back: "Accounting: it records access and activity so illicit actions are detectable after the fact.",
tags: ["network-plus", "accounting"]
},
{
front: "Local authentication: three characteristics?",
back: "Lower security (brute-forceable devices, credential-reuse spread, no remote lockout); convenience fades past 10-12 devices; reliable failover with a reserved, very-secure local privileged account.",
tags: ["network-plus", "local-authentication"]
},
{
front: "Network authentication with Active Directory?",
back: "One network account in AD replaces per-device matching local accounts; PCs join the domain, logons use network credentials locally or over VPN.",
tags: ["network-plus", "active-directory"]
},
{
front: "Logon restrictions (5)?",
back: "Time of day (e.g. 8 a.m.-5 p.m.); total time logged on (e.g. four-hour student sessions); source address; failed-attempt lockouts; geofencing via GPS/RFID location perimeters.",
tags: ["network-plus", "logon-restrictions"]
},
{
front: "Authentication attack and floodguard?",
back: "A DoS flooding an AAA server with authentication requests until shutdown; a floodguard feature reclaims compromised resources (floodguard command).",
tags: ["network-plus", "authentication-attack"]
},
{
front: "Default password rule?",
back: "Change system and equipment defaults before other configuration; a router default may sit on a sticker anyone can read.",
tags: ["network-plus", "passwords"]
},
{
front: "Dictionary attack and defense?",
back: "Tries words, slang, user IDs, trailing numbers/symbols, predictable substitutions (@ for a); defeat with long random passphrases plus numbers, symbols, and misspellings.",
tags: ["network-plus", "passwords", "dictionary-attack"]
},
{
front: "Rainbow-table attack and salting?",
back: "Compares hashes against known-hash databases; salting adds organization-known characters before hashing to defeat precomputation.",
tags: ["network-plus", "rainbow-table", "salting"]
},
{
front: "Brute-force attack and defenses?",
back: "Tries many combinations from common passwords (password, 123456, qwerty); longer passwords resist best, 2FA adds a barrier; length beats complexity.",
tags: ["network-plus", "brute-force", "passwords"]
},
{
front: "Password length and rotation rules?",
back: "More than eight characters; at least 15 for low-sensitivity, double or more for high-sensitivity (banking); change at least every 60 days via directory enforcement; never reuse across accounts.",
tags: ["network-plus", "passwords"]
},
{
front: "Password manager and endpoint vulnerability?",
back: "Managers (Bitwarden, KeePass, 1Password) generate unique random strings in an encrypted multi-device database; but a sticky note under the keyboard defeats encryption when data is exposed in use (endpoint vulnerability).",
tags: ["network-plus", "passwords"]
},
{
front: "Hashing vs encryption for passwords?",
back: "Hashing is irreversible; encryption reverses with a key. Systems store hashes, hash each submission, and compare; hashes double as integrity checks like checksums. Never accept a stored hash as the password.",
tags: ["network-plus", "hashing"]
},
{
front: "SHA family versions?",
back: "SHA-0 (NSA, 160-bit); SHA-1 (weak replacement, retired, easily cracked); SHA-2 (256/512-bit lengths); SHA-3 (2012 competition, new design). SHA-2+SHA-3 combine; multi-pass, layered encryption, whole-file hash comparisons verify downloads.",
tags: ["network-plus", "sha"]
},
{
front: "Authorization after authentication: what and under which principle?",
back: "Controls what the entity may do (privileges to run/install software; permissions to read/modify/create/delete) under least privilege for each job's tasks.",
tags: ["network-plus", "authorization", "least-privilege"]
},
{
front: "RBAC in one scenario (custodian Nancy)?",
back: "Permissions follow job duties via role groups: Nancy gets the email app without accounting access; supervisors define duties, admins assign only needed rights; multiple groups usual, single-group lockdown possible, sensitive roles activate one at a time with alerts.",
tags: ["network-plus", "rbac"]
},
{
front: "DAC vs MAC?",
back: "DAC: users decide sharing of their resources; least secure of the three. MAC: most restrictive; hierarchical class (Confidential, Secret, Top Secret) plus category (department) must both match.",
tags: ["network-plus", "dac", "mac"]
},
{
front: "MAC example: who opens Secret IT data?",
back: "Secret-cleared IT staff (class and category match); Secret Accounting staff are denied despite matching class.",
tags: ["network-plus", "mac"]
},
{
front: "Separation of duties and break-glass access?",
back: "SoD splits sensitive work (one writes checks, another balances) so nobody compromises resources or audits themselves. Break-glass grants emergency privileged bypass with detailed logging and alerts, keeping accountability.",
tags: ["network-plus", "separation-of-duties", "break-glass"]
},
{
front: "Log aggregation and inspection commands?",
back: "Collects multi-source logs centrally for analysis; Linux text logs need storage management and searching with tail, head, grep, sed, awk. Windows: Event Viewer, Windows Logs, Security (enable logon auditing via Group Policy first).",
tags: ["network-plus", "logging"]
},
{
front: "SIEM tuning and alert fatigue?",
back: "SIEMs evaluate aggregated logs against rules, alert (email/text), and may auto-respond; too-low sensitivity misses events, false-positive floods cause alert fatigue (log noise). Size storage and events/sec; review raw data. Examples: AlienVault OSSIM, QRadar, SolarWinds, Splunk.",
tags: ["network-plus", "siem"]
},
{
front: "SSO benefit and risk?",
back: "One authentication opens many systems: fewer passwords, less admin workload; but one compromised account exposes everything behind a single obstacle.",
tags: ["network-plus", "sso"]
},
{
front: "2FA vs MFA and the five factor categories?",
back: "2FA needs two different factors; MFA needs at least one method from each of two categories: know (password/PIN), have (card/key), are (fingerprint/face/iris), somewhere (building/closet), do (typing/speaking/walking). Password plus PIN is one category, not MFA.",
tags: ["network-plus", "mfa"]
},
{
front: "Time-based tokens: app vs fob timing?",
back: "Security tokens generate user-only values: phone apps (e.g. Google Authenticator, QR setup) rotate about every 30 seconds; RSA SecurID fobs rotate every 60 seconds for service verification.",
tags: ["network-plus", "security-token"]
},
{
front: "Directory services and LDAP operations?",
back: "AD, OpenLDAP, and 389 Directory Server store accounts/credentials; LDAP defines access rules/structure and clients retrieve, add, and edit records.",
tags: ["network-plus", "directory-service", "ldap"]
},
{
front: "LDAPS vs LDAP ports?",
back: "LDAP can send credentials in plaintext; use LDAPS (LDAP over SSL/TLS) on 636 instead of insecure 389 or 2889. AD uses Kerberos by default and LDAP for authorization data.",
tags: ["network-plus", "ldaps"]
},
{
front: "Entra ID vs Active Directory?",
back: "AD DS (since Windows 2000 Server, leap in 2008) stores accounts but was not built for cloud; Entra ID (ex-Azure AD) supplements it for cloud integration rather than replacing it.",
tags: ["network-plus", "active-directory", "entra-id"]
},
{
front: "Kerberos: key vs ticket, AS vs TGS?",
back: "Keys mutually validate identity to establish a session; tickets grant temporary service access. The AS initially validates the client; the TGS issues service tickets. Principal: client/user. KDC: key-issuing server. TGT: default 10-hour ticket for requesting service tickets.",
tags: ["network-plus", "kerberos"]
},
{
front: "Kerberos service access flow in brief?",
back: "Client requests TGT from AS, presents TGT to TGS for a service ticket, presents the service ticket to the server, which decrypts with its secret key, verifies KDC validation, and grants a session. Keys pre-registered with the AS.",
tags: ["network-plus", "kerberos"]
},
{
front: "Kerberos origin trivia?",
back: "Designed at MIT, named for Hades' three-headed dog: principal, service, KDC. MIT still ships free code. Cross-platform private-key service, encrypted throughout.",
tags: ["network-plus", "kerberos"]
},
{
front: "RADIUS essentials?",
back: "Cross-platform AD alternative for non-wired clients (wireless APs, VPN); Livingston 1991, IETF standard; app layer over UDP (TCP since 2012); merges auth+authz in one packet, accounting separate; scalable for ISPs; combinable with DHCP; encrypts only passwords.",
tags: ["network-plus", "radius"]
},
{
front: "TACACS+ vs RADIUS (4 differences)?",
back: "TACACS+: TCP (RADIUS UDP); Cisco proprietary; targets router/switch device administration (technicians); separates AAA functions; encrypts ALL AAA info (RADIUS only the password).",
tags: ["network-plus", "tacacs"]
},
{
front: "LDAP vs RADIUS vs TACACS+ exam tip?",
back: "LDAP: directory information access. RADIUS: centralized auth for wireless/mobile/remote clients. TACACS+: network-device administration with full-packet encryption.",
tags: ["network-plus", "ldap", "radius", "tacacs"]
},
{
front: "Ports: LDAPS, RADIUS, TACACS+?",
back: "LDAPS 636 (LDAP 389); RADIUS UDP 1812 auth / 1813 accounting; TACACS+ TCP 49.",
tags: ["network-plus", "ports", "ldaps", "radius", "tacacs"]
},
{
front: "Diameter vs RADIUS?",
back: "Diameter (1998) was built to replace RADIUS and vendors offer it, but RADIUS remains more widely used.",
tags: ["network-plus", "radius", "diameter"]
},
{
front: "IdP and SP with the Google sign-in example?",
back: "IdP stores credentials and authenticates (Google); SP consumes the assertion (the site) without ever seeing passwords or tracking users. Benefits: familiar credentials, less support load, IdP-secured storage, IdP-side MFA.",
tags: ["network-plus", "idp"]
},
{
front: "SAML in one sentence plus SP limitation?",
back: "SAML defines secure IdP-to-SP communication: user authenticates to IdP, IdP sends a token the SP trusts. The SP cannot manage credential policy (e.g. impose its own rotation schedule).",
tags: ["network-plus", "saml"]
},
{
front: "DNSSEC in one sentence?",
back: "A zone owner validates new DNS records before other servers accept them, using public/private keys and digital signatures instead of passwords; ideal for records like a startup's new A record.",
tags: ["network-plus", "dnssec"]
},
{
front: "VPN tunneling methods and their encryption?",
back: "L2TP needs IPsec (no encryption alone); GRE encapsulates widely inside point-to-point links; OpenVPN uses SSL/TLS for key exchange; IKEv2 key exchange supports mobility between networks.",
tags: ["network-plus", "vpn"]
},
{
front: "EAP and 802.1X? AES and SHA? VTP?",
back: "EAP: authentication framework for wireless/P2P (EAP-TLS, PEAP). 802.1X: port-based NAC blocking rogue devices. AES: symmetric encryption for Wi-Fi (WPA2/3), data at rest/in transit. SHA: one-way integrity hashing. VTP: Cisco protocol propagating VLAN definitions.",
tags: ["network-plus", "eap", "802.1x", "aes"]
},
{
front: "Why is the old perimeter insufficient?",
back: "SaaS/IaaS/PaaS and distributed resources sit outside organizational control; inside systems (routers, apps, databases), malware, malicious users, bots, and errors stay vulnerable even behind firewalls, proxies, and remote-access tools.",
tags: ["network-plus", "zero-trust", "perimeter"]
},
{
front: "Zero trust core and defense in depth?",
back: "Never trust, always verify: every entity and request untrusted until proven; each request authenticated and filtered; default deny; per-system policies. Layered redundant controls add defense in depth; ZTA implements the model.",
tags: ["network-plus", "zero-trust"]
},
{
front: "Five zero trust principles?",
back: "Protect each resource individually (attack surfaces); segment with micro-segmentation to curb lateral movement; authenticate every request across the network; manage access by time/content/source/health/classification/behavior with least privilege; observe everything (log all, inspect all).",
tags: ["network-plus", "zero-trust"]
},
{
front: "AWS security groups vs NACLs?",
back: "Prefer interface-level security groups over subnet NACLs; groups protect individual network interfaces with custom rules, one per NIC even on multi-homed VMs.",
tags: ["network-plus", "aws", "segmentation"]
},
{
front: "SASE: what, who defined it, what parts?",
back: "Secure access service edge (sassy), Gartner 2019: SDN plus SD-WAN networking for data centers, branches, clouds, homes, travelers, with the SSE security side (ZTNA, CASB, FWaaS, SWG).",
tags: ["network-plus", "sase"]
},
{
front: "ZTNA, CASB, FWaaS, SWG: one line each?",
back: "ZTNA: identity-based remote access with endpoint requirements (firmware/antimalware), replacing screened subnets. CASB: cloud access control plus DLP with beyond-SSO visibility (Defender for Cloud Apps). FWaaS: cloud NGFW with granular VPC/gateway rules (AWS Network Firewall). SWG: user-Internet filter with URL and content inspection (email, malicious sites, rogue extensions).",
tags: ["network-plus", "ztna", "casb", "fwaas", "swg"]
},
{
front: "SASE migration path?",
back: "Short term: off MPLS toward cloud-centric edge security. Long term: ZTNA for every user everywhere (branch office of one).",
tags: ["network-plus", "sase"]
},
{
front: "Cisco ACL workflow commands?",
back: "`enable`, `configure terminal`, `access-list 1 deny host [IP]`, `interface gigabitethernet0/0`, `ip access-group 1 in` (bind inbound), `show access-lists` (verify), `access-list 1 permit host [IP]` (punch hole for replies), `copy run start` (save).",
tags: ["network-plus", "cisco", "acl"]
},
{
front: "Same-subnet ping vs cross-subnet ping under an ingress ACL?",
back: "Same-subnet traffic never crosses the router interface, so the ACL never sees it (PC0 pings PC1 fine). Cross-subnet traffic entering the bound interface is filtered both ways via source addresses plus implicit deny (PC2-to-PC0 fails until PC1 gets a permit entry).",
tags: ["network-plus", "acl"]
}
]
});
