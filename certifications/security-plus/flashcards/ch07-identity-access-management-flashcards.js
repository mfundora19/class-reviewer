window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 7: Identity and Access Management",
items: [
{
front: "IAM in one sentence?",
back: "Technologies controlling user validation and resource access so the right users reach the right resources at the right time for the right reasons.",
tags: ["security-plus", "iam", "concepts"]
},
{
front: "Identity proofing, also called authentication?",
back: "Proving a claimed digital identity is genuine and the seeker is not an impostor.",
tags: ["security-plus", "iam", "concepts"]
},
{
front: "Seven authenticity elements with gym examples?",
back: "Something you are (fingerprint), have (ID card), someone you know (waved-through familiar), exhibit (family red hair), can do (signature), know (locker combination), and somewhere you are (restricted base).",
tags: ["security-plus", "iam", "factors"]
},
{
front: "Three factors vs four attributes?",
back: "Factors: something you know, have, and are. Attributes: somewhere you are, can do, exhibit, and someone you know.",
tags: ["security-plus", "iam", "factors"]
},
{
front: "Most common IAM credentials?",
back: "Something you know, have, are, and can do.",
tags: ["security-plus", "iam", "factors"]
},
{
front: "Password definition and weakness root?",
back: "A secret letters, numbers, and characters combination in a standard format everywhere, weakened by limited human memory under constant attack.",
tags: ["security-plus", "passwords", "concepts"]
},
{
front: "Corbato and CTSS?",
back: "Fernando Corbato invented the computer password on MIT's Compatible Time-Sharing System to isolate shared-computer users, later lamenting Internet logins as a nightmare.",
tags: ["security-plus", "passwords", "history"]
},
{
front: "Server password storage and login check?",
back: "Enrollment hashes the password with a one-way algorithm and stores username plus digest, never plaintext; login hashes the submitted password and grants access only on digest match.",
tags: ["security-plus", "passwords", "hashing"]
},
{
front: "Four memory burdens behind weak passwords?",
back: "Hard long complex recall, about 130 accounts per email and 207 per user, unique-per-account demand, and 45-to-60-day expirations with no recycling.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Five user shortcuts that weaken passwords?",
back: "Common words like princess, short words like tabletop, sequences like 123456, personal names or details, and cross-account reuse.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Appending and replacing habits?",
back: "Appending numbers after letters such as 1 or 99 in letters-plus-punctuation-plus-number order, and swapping 0 for o, 1 for l, or dollar sign for s.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Weak-password breach statistics?",
back: "Four of five enterprise breaches from weak passwords, half of users reusing one password everywhere, and two of three replacements resembling the old one.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Post-breach change study figures?",
back: "One-third changed at all, 3 percent within 30 days, 12 percent in 60 to 90 days, and only 14 percent stronger with the rest reusing sequences or near-copies.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Top-10 password list?",
back: "123456, 123456789, qwerty, password, 12345, qwerty123, 1q2w3e, 12345678, 111111, and 1234567890.",
tags: ["security-plus", "passwords", "weaknesses"]
},
{
front: "Online brute force attack?",
back: "Trying every combination against one account at two or three tries per second for thousands of years, stopped by lockouts after about five failures.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Password spraying attack?",
back: "Trying one or a few common passwords such as password or 123456 across many accounts to dodge alarms and lockouts, with occasional low-outcome success.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "How do password crackers actually work?",
back: "They hash candidate passwords and compare digests with the stolen file, so a Sunday match reveals the password; tools differ in candidate creation, never in unraveling.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "2009 password watershed?",
back: "A SQL injection exposed over 32 million cleartext social-app passwords posted online, teaching habits such as case mixing, number placement, trailing punctuation, and name-plus-date forms like Braden2008.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Stolen-collection insight and scale?",
back: "Construction habits focus candidates faster than blind guessing, with sites claiming over 1.45 trillion cracked digests as ready input.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Offline brute force attack?",
back: "Hashing every combination locally against a stolen digest file in the slowest most thorough method, accelerated by multi-GPU machines built for repetitive work.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Dictionary attack success reason?",
back: "Users build passwords from simple dictionary words and phrases hashed as candidates.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Credential stuffing?",
back: "Injecting stolen username and password pairs on other sites to exploit reuse.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Rule attack mechanism?",
back: "Statistical analysis of a stolen sample builds masks such as uppercase first, lowercase middle, and trailing digits to focus on the most probable formats.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Three rule-attack steps?",
back: "Obtain a small plaintext sample, analyze length and character sets, and generate masks covering the highest probable share.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Rule attack purpose and example stats?",
back: "Highest probable share cracked, not completeness; for example length 8 at 62 percent and loweralphanum at 47 percent.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Eight-step password-tool sequence?",
back: "Custom wordlist, rule-based wordlist, dictionary, rule-refined dictionary, updated rule wordlist, hybrid dictionary-plus-mask, mask, and brute force last.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "No plaintext sample available?",
back: "Skip the sample-dependent step; later cracks still feed rule building.",
tags: ["security-plus", "passwords", "attacks"]
},
{
front: "Hard vs soft tokens?",
back: "Physical hardware objects versus phone apps, both possession credentials called hard and soft authentication tokens.",
tags: ["security-plus", "tokens", "concepts"]
},
{
front: "Windowed hardware token?",
back: "A keychain device showing a dynamic one-time password valid once or briefly, typed quickly before expiry.",
tags: ["security-plus", "tokens", "otp"]
},
{
front: "TOTP vs HOTP?",
back: "Time-based rotates on a 30-to-60-second clock; HMAC-based rotates on an event such as entering PIN 1729 to reveal 833854.",
tags: ["security-plus", "tokens", "otp"]
},
{
front: "Software OTP and password supplements?",
back: "A phone app generates OTPs without extra hardware, or a push approval or SMS code after a valid login combines known password with possessed phone as MFA.",
tags: ["security-plus", "tokens", "mfa"]
},
{
front: "Authentication-app push flow?",
back: "Username and password trigger a service request to the phone asking approve or deny; approval succeeds and denial blocks.",
tags: ["security-plus", "tokens", "mfa"]
},
{
front: "Least secure authentication-code method?",
back: "SMS text, phishable and interceptable despite its reach.",
tags: ["security-plus", "tokens", "mfa"]
},
{
front: "MFA fatigue attack?",
back: "Scripts replaying stolen credentials flood push approvals until the victim accepts, possibly nudged by a fake IT support call citing an MFA malfunction.",
tags: ["security-plus", "tokens", "mfa"]
},
{
front: "Security key and attestation?",
back: "A USB, Lightning, or NFC dongle with cryptographic material; attestation is a model-specific key pair burned in at manufacture that signs new service keys so sites verify the device model.",
tags: ["security-plus", "tokens", "security-keys"]
},
{
front: "Why do experts recommend security keys?",
back: "They transmit no OTPs or codes for attackers to steal or phish.",
tags: ["security-plus", "tokens", "security-keys"]
},
{
front: "Smart card and PIV?",
back: "A credit-card-sized card holding authentication data for reader or contactless use; the Personal Identity Verification standard covers US government employees.",
tags: ["security-plus", "tokens", "smart-cards"]
},
{
front: "Retinal scanning facts?",
back: "Hidden low-energy infrared maps posterior capillary patterns unique even in identical twins and lifelong except for diabetes, glaucoma, or retinal degeneration.",
tags: ["security-plus", "biometrics", "retina"]
},
{
front: "Static vs dynamic fingerprint scanners?",
back: "Static photographs the whole pressed finger on an oval window; dynamic reads a swipe across a slit with capacitive technology like a carpenter stud finder.",
tags: ["security-plus", "biometrics", "fingerprint"]
},
{
front: "Fingerprint template basics?",
back: "Ridge endings and splits or selected points converted to numbers; ridges start at upper skin segments and valleys at lower meetings.",
tags: ["security-plus", "biometrics", "fingerprint"]
},
{
front: "Vein and gait recognition?",
back: "Palm or finger vein images on a scanning tablet; walking manner measured by sub-inch floor sensors every 65 feet (20 meters) at over 99 percent accuracy, eyed for contactless transit passes.",
tags: ["security-plus", "biometrics", "vein-gait"]
},
{
front: "Voice recognition defenses?",
back: "Standard-microphone templates of traits such as head size and age plus phonetic cadence blending words together, with rarely spoken identification phrases against mimicry.",
tags: ["security-plus", "biometrics", "voice"]
},
{
front: "Voice vs speech recognition?",
back: "Voice verifies who is speaking from vocal traits; speech converts spoken words into input as if typed.",
tags: ["security-plus", "biometrics", "voice"]
},
{
front: "Iris and facial recognition with a webcam?",
back: "Iris reads unique random patterns in the thin pupil-sizing muscle; facial software measures about 80 nodal points such as nose width, eye-socket depth, cheekbone shape, and jaw length into a faceprint.",
tags: ["security-plus", "biometrics", "iris-face"]
},
{
front: "Five biometric disadvantages?",
back: "Costly dedicated scanners, false negatives and positives, spoofing such as prints lifted from glasses, unresettable stolen templates, and the efficacy-rate privacy trade-off over data holders and uses.",
tags: ["security-plus", "biometrics", "disadvantages"]
},
{
front: "Device-bound biometric mitigation?",
back: "Binding biometric login data to one device makes stolen values useless elsewhere.",
tags: ["security-plus", "biometrics", "disadvantages"]
},
{
front: "Cognitive biometrics and Picture Password?",
back: "Authentication from perception, thought, and life experience, also called knowledge-based; users mark at least 10 image points with taps, lines, or circles, though many just triple-tap a face's eyes, nose, or jaw.",
tags: ["security-plus", "biometrics", "cognitive"]
},
{
front: "Memorable-events cognitive example?",
back: "Answering a fixed series of questions about a vacation, achievement, or family dinner such as food, age, place, attendees, and reason.",
tags: ["security-plus", "biometrics", "cognitive"]
},
{
front: "Keystroke dynamics: dwell and flight time?",
back: "Dwell runs from key-down to key-up and flight spans between keystrokes; login needs both the right password and the right rhythm with no extra hardware.",
tags: ["security-plus", "biometrics", "behavioral"]
},
{
front: "Salting rules and effect?",
back: "A random unique per-user string added before hashing, never sequential like 0001, so identical passwords differ and bulk dictionary and brute force attacks slow.",
tags: ["security-plus", "passwords", "salting"]
},
{
front: "Peppering and the golden rule?",
back: "Encrypting the finished digest with a global secret symmetric key kept outside the database without touching the hash function; golden rule is salt first, then pepper.",
tags: ["security-plus", "passwords", "peppering"]
},
{
front: "Salt vs pepper storage and secrecy?",
back: "Salt is per-user, non-secret, stored beside the hash and defeats rainbow tables; pepper is global, secret, stored outside, and protects a stolen database.",
tags: ["security-plus", "passwords", "protection"]
},
{
front: "Key stretching concept and algorithms?",
back: "Deliberately slow password hashes that raise per-candidate cost; bcrypt and PBKDF2 use configurable iteration rounds, and Argon2 tunes salt of 8 to 16 characters, default 3 iterations, and default memory 12.",
tags: ["security-plus", "passwords", "key-stretching"]
},
{
front: "MD5 and SHA vs password digests?",
back: "Fast general-purpose hashes favor attackers and are not secure for password digests.",
tags: ["security-plus", "passwords", "key-stretching"]
},
{
front: "Key-stretching performance illustration?",
back: "About 95 to the 8th candidates in 5.5 hours with a general algorithm versus only 71,000 with bcrypt.",
tags: ["security-plus", "passwords", "key-stretching"]
},
{
front: "Enterprise password-vaulting capabilities?",
back: "Full administrator authority, post-use rotation and randomization, tiered asset access, documented access reasons, session-end revocation, and silent orphaned-account transfer.",
tags: ["security-plus", "passwords", "management"]
},
{
front: "User password-manager features?",
back: "Many strong uniques in one master-password vault with drag-and-drop, encryption, in-memory protection, clipboard clearing, and optional secret key files.",
tags: ["security-plus", "passwords", "management"]
},
{
front: "Hardware password keys advantage?",
back: "Software vaults face malware, so hardware keys store passwords or serve as MFA keys and file-encryption devices off the software surface.",
tags: ["security-plus", "passwords", "management"]
},
{
front: "Password defaults, reuse, expiration rules?",
back: "Change preconfigured defaults before deployment, prohibit reuse so one breach cannot spread, and do not use expiration as a best practice.",
tags: ["security-plus", "passwords", "best-practices"]
},
{
front: "Password age, provisioning, deprovisioning?",
back: "Age of at least 1 blocks instant rollback, provisioning sets length, age, and reuse policy at setup, and leavers are suspended immediately and deleted 30 days later.",
tags: ["security-plus", "passwords", "best-practices"]
},
{
front: "Expiration guidance split and modified scheme?",
back: "NIST 2017 and Microsoft 2019 dropped expiration while PCI keeps 90 days; one length-based scheme grants 2 years to 30 characters, annual to 15 to 25, and 90 days below 15, cutting reset calls 70 percent.",
tags: ["security-plus", "passwords", "best-practices"]
},
{
front: "Length vs complexity and the math?",
back: "Longer always beats shorter because combinations equal 95 keys raised to length with about half as average break attempts; for length 4 that is 81,450,625 with 40,725,313 average.",
tags: ["security-plus", "passwords", "length"]
},
{
front: "18-character 100-trillion-year claim caveat?",
back: "It assumes random generation, but memorized words or reused names fall in hours.",
tags: ["security-plus", "passwords", "length"]
},
{
front: "SSO motivation and federation vocabulary?",
back: "Password overload pushes reuse, so identity management shares one credential across networks via interoperability, and federation or federated identity management extends it across organizations with SSO reaching many accounts.",
tags: ["security-plus", "sso", "concepts"]
},
{
front: "SAML in one sentence?",
back: "An XML standard letting secure web domains exchange authentication and authorization data, heavily used in B2B and B2C commerce.",
tags: ["security-plus", "sso", "saml"]
},
{
front: "SAML transaction flow?",
back: "User reaches the provider, provider encodes a request URL, browser carries it to the identity provider, identity provider authenticates and returns a signed response, browser forwards it, and the provider verifies with the identity provider public key.",
tags: ["security-plus", "sso", "saml"]
},
{
front: "LDAP and directory service?",
back: "A directory service databases users, devices, and privileges; LDAP is the open protocol letting any platform query it, and one login can open all server databases, apps, and devices.",
tags: ["security-plus", "sso", "ldap"]
},
{
front: "OAuth, OpenID, Shibboleth split?",
back: "OAuth 2.0 is the authorization-protocol framework with resource-specific time-limited tokens; OpenID is the decentralized authentication protocol usable inside OAuth; Shibboleth is the open-source SSO attribute-exchange package.",
tags: ["security-plus", "sso", "federation"]
},
{
front: "Passkeys in one sentence?",
back: "Hardware-stored device-plus-biometric packages managed by the OS, unlocked with the normal gesture to replace passwords and MFA, discoverable through encrypted tunnels, and resistant to phishing and stuffing under a late-2022 joint standard.",
tags: ["security-plus", "sso", "passkeys"]
},
{
front: "Least privilege and building analogy?",
back: "Authenticated users reach only work-necessary resources, like a building entrant who still needs a key card per office.",
tags: ["security-plus", "access", "concepts"]
},
{
front: "Three time-based access forms?",
back: "Just-in-time elevation returning to normal, time-of-day windows, and one-time temporal accounts.",
tags: ["security-plus", "access", "concepts"]
},
{
front: "PAM and scheme terminology?",
back: "Privileged access management governs elevated access through schemes embedded in software and hardware, also called models, methods, modes, or types and configured by custodians.",
tags: ["security-plus", "access", "concepts"]
},
{
front: "DAC definition and weaknesses?",
back: "Owner-controlled least restrictive scheme on major OSs for files and printers, weakened by owner misgrants and by malware inheriting user privileges.",
tags: ["security-plus", "access", "dac"]
},
{
front: "MAC definition and decision rule?",
back: "Custodian-run most restrictive scheme matching object labels like confidential, secret, and top secret against subject clearances at equal or greater level with no user changes.",
tags: ["security-plus", "access", "mac"]
},
{
front: "Original numeric MAC example?",
back: "Level 600 opens EMPLOYEES.XLSX at 500 but not SALARIES.XLSX at 700.",
tags: ["security-plus", "access", "mac"]
},
{
front: "Windows MIC and SID?",
back: "SIDs identify users and link to low, medium, high, or system integrity levels; writes need equal or greater subject level, and Windows checks MIC before DAC.",
tags: ["security-plus", "access", "mac"]
},
{
front: "RBAC and Business_Manager example?",
back: "Non-discretionary real-world scheme assigning permissions to job roles before users join them, such as Ahmed and fellow managers inheriting the Business_Manager bundle.",
tags: ["security-plus", "access", "rbac"]
},
{
front: "Rule-Based Access Control and router example?",
back: "Automated provisioning or RB-RBAC dynamically assigning roles from custodian rules, such as a router admitting a Network A subject to Network B objects by address or protocol.",
tags: ["security-plus", "access", "rule-based"]
},
{
front: "ABAC flexibility and example?",
back: "Multi-attribute object, subject, and environment policies in If-Then-Else form such as manager-role access only during business hours, able to enforce DAC and MAC too.",
tags: ["security-plus", "access", "abac"]
},
{
front: "Five-scheme comparison?",
back: "MAC most restrictive with no user control, DAC least restrictive with owner control, RBAC real-world roles, rule-based dynamic custodian rules, and ABAC most flexible attributes.",
tags: ["security-plus", "access", "schemes"]
},
{
front: "ACL definition and origin?",
back: "Permissions attached to an object naming allowed subjects and operations, dominant in OS file systems and ported to SQL databases, and the oldest basic form from 1970s multiuser UNIX.",
tags: ["security-plus", "access", "acl"]
},
{
front: "Two ACL limitations?",
back: "Inefficiency from checks on every file, application, and OS access, and management difficulty across many users, resources, and frequent changes.",
tags: ["security-plus", "access", "acl"]
},
{
front: "Digital-legacy platform options?",
back: "Google Inactive Manager with 10 designees and no send-as, Meta memorialization or deletion, Apple access key without keychain passwords or court order by default, 1Password shared vaults with Emergency Kit QR, and LastPass waiting-period access with holder notification.",
tags: ["security-plus", "iam", "digital-legacy"]
},
{
front: "Project tools: FileFormat.Info, CrackStation, Bitwarden, KeePass?",
back: "FileFormat.Info hashes strings for digest comparison, CrackStation cracks up to 20 non-salted hashes, Bitwarden is web vault login at vault.bitwarden.com, and KeePass is a local master-password database with Auto-Type.",
tags: ["security-plus", "iam", "tools"]
}
]
});
