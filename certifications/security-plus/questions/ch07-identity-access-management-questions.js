window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 7: Identity and Access Management",
items: [
{
type: "mcq",
q: "What are identity and access management (IAM), identity proofing, and authentication?",
options: ["IAM grants every user full access to everything", "IAM technologies control user validation and resource access so the right users reach the right resources at the right time for the right reasons; identity proofing, also called authentication, proves a claimed identity is genuine and not an impostor", "IAM is a firewall brand with no user checks", "Authentication means deleting all accounts", "Identity proofing means sharing passwords publicly"],
answer: 1,
explain: "IAM requires a unique digital identity plus proof of genuineness before restricting activity through access controls.",
tags: ["iam", "concepts"]
},
{
type: "mcq",
q: "A gym on a restricted base admits members by fingerprint reader, an ID card at the desk, a waved-through familiar face, red hair that runs in the family, a signature check, a memorized locker combination, and the base location itself. Which seven authenticity elements do these illustrate?",
options: ["Something you are, have, someone you know, exhibit, can do, know, and somewhere you are", "Seven brands of lock", "Seven password lengths", "Seven firewall rules", "Seven backup tapes"],
answer: 0,
explain: "The scenario maps fingerprint to something you are, the card to have, the wave-through to someone you know, hair to exhibit, signature to can do, combination to know, and the base to somewhere you are.",
tags: ["iam", "factors"]
},
{
type: "mcq",
q: "Which three authenticity elements are called factors and which four are called attributes?",
options: ["Factors: four items and attributes: three items", "All seven are factors", "All seven are attributes", "Factors are passwords only", "Factors: something you know, have, and are; attributes: somewhere you are, can do, exhibit, and someone you know"],
answer: 4,
explain: "Know, have, and are are the three factors; location, action, exhibit, and vouching by another person are attributes.",
tags: ["iam", "factors"]
},
{
type: "mcq",
q: "A researcher asks which authenticity element rests on a unique biological characteristic that cannot be changed. Which is it?",
options: ["Something about you", "Something you do", "Something you are", "Something you have", "Something you exhibit"],
answer: 2,
explain: "Something you are is defined as the unchangeable unique biological characteristic.",
tags: ["iam", "factors"]
},
{
type: "mcq",
q: "What is a password and why is it both universal and weak?",
options: ["A retina pattern shared by everyone", "A public username with no secret", "A secret combination of letters, numbers, or characters in a standard format across devices and sites, but weak because it depends on limited human memory under constant attack", "A fingerprint scan that never fails", "A hardware key with no memory involved"],
answer: 2,
explain: "Passwords are the most common IAM credential yet provide weak protection rooted in memory limits.",
tags: ["passwords", "concepts"]
},
{
type: "mcq",
q: "Who is credited with inventing the computer password and on which system?",
options: ["Vint Cerf on TCP/IP", "Fernando Corbato on the MIT Compatible Time-Sharing System (CTSS), isolating shared-computer users with password-protected accounts", "Alan Turing on the Enigma machine", "Grace Hopper on the first compiler", "Tim Berners-Lee on the World Wide Web"],
answer: 1,
explain: "Corbato devised CTSS password accounts and later lamented Internet logins becoming a nightmare.",
tags: ["passwords", "history"]
},
{
type: "mcq",
q: "How does server-side password storage and login verification work?",
options: ["At enrollment the server hashes the password with a one-way algorithm and stores the username with the digest, never the plaintext; at login it hashes the submitted password and grants access only when the new digest matches the stored one", "The server stores plaintext and emails it back", "The server stores nothing and trusts all logins", "The server encrypts with a reversible key and decrypts for comparison", "The server compares usernames only"],
answer: 0,
explain: "One-way digests protect accounts because a stolen list cannot be used directly without cracking.",
tags: ["passwords", "hashing"]
},
{
type: "mcq",
q: "Which memory burdens push users toward weak passwords?",
options: ["Passwords are never expiring and never unique", "Users remember everything effortlessly", "Only one account exists per person", "Memory has unlimited capacity", "Long complex passwords are hard to recall, users juggle about 130 accounts per email address and 207 per person, each account should be unique, and 45-to-60-day expirations with no recycling force constant new memorization"],
answer: 4,
explain: "Account volume, uniqueness, and forced rotation overwhelm recall and invite shortcuts.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "Which user shortcuts make passwords vulnerable?",
options: ["Changing every password daily", "Storing passwords in a vault", "Using a hardware key", "Common words like princess, short words like tabletop, predictable sequences like 123456, personal names or details, and reusing one password across accounts so one breach opens them all", "Using 30 random characters everywhere"],
answer: 3,
explain: "Guessable content and reuse let attackers leverage one compromise broadly.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "Which predictable construction patterns do users follow when strengthening passwords?",
options: ["Avoiding all patterns", "Using only spaces", "Appending numbers after letters such as 1 or 99 in a letters-plus-punctuation-plus-number order, and replacing letters such as 0 for o, 1 for l, or dollar sign for s", "Generating true random strings", "Using dice-based passphrases"],
answer: 2,
explain: "Attackers know appending and replacing habits and search for them to crack faster.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "Which breach statistics show the scale of weak-password harm?",
options: ["Changes always strengthen passwords", "Four of five enterprise breaches stem from weak passwords, half of users reuse one password everywhere, and two of three new passwords resemble the one replaced", "No breach ever involves passwords", "All users pick strong unique passwords", "Reuse never happens"],
answer: 1,
explain: "Reuse and look-alike replacements dominate user behavior after forced changes.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "What did a study of post-breach password changes find?",
options: ["Only one-third changed passwords at all, just 3 percent within 30 days and 12 percent within 60 to 90 days, and only 14 percent chose a stronger one while the rest reused sequences or near-copies", "Everyone changed instantly to stronger passwords", "Nobody was ever notified", "All changes happened within one hour", "Strength always doubled"],
answer: 0,
explain: "Even after theft notices, most users delay, and new passwords mirror old or parallel ones.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "Which passwords top the most-common list?",
options: ["Ten random 20-character strings", "Ten hardware keys", "Ten biometric templates", "Ten one-time pads", "123456, 123456789, qwerty, password, 12345, qwerty123, 1q2w3e, 12345678, 111111, and 1234567890"],
answer: 4,
explain: "The top-ten table is dominated by sequences, keyboard walks, and the word password.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "Which statement about passwords is NOT true?",
options: ["Each account should have a unique password for top security", "Users should not reuse one password everywhere", "Long complex passwords resist attacks better", "The most effective passwords are short but complex", "Password weakness and security both rest on human memory"],
answer: 3,
explain: "Effective passwords are long and complex, and the chapter later stresses length over complexity.",
tags: ["passwords", "weaknesses"]
},
{
type: "mcq",
q: "How does an online brute force attack work and why is it low-outcome?",
options: ["It bypasses all lockouts silently", "It steals the digest file directly", "Software tries every letter, number, and character combination against one account at two or three tries per second, taking thousands of years, while lockouts after about five failures end the attack", "It cracks instantly with one try", "It needs no account and always succeeds"],
answer: 2,
explain: "Online guessing is throttled and lockable, so it rarely succeeds despite little effort.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "How does password spraying differ from online brute force?",
options: ["It injects credentials into other sites", "It tries one or a few common passwords such as password or 123456 across many accounts, dodging per-account alarms and lockouts, with only occasional success", "It tries millions of passwords against one account", "It steals digest files", "It analyzes statistics"],
answer: 1,
explain: "Spreading few guesses over many accounts keeps the attack quiet but low-yield.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "Log files show a threat actor used the same password against several different user accounts. Which attack is this?",
options: ["Password spraying", "Online brute force", "Offline brute force", "Dictionary attack", "Credential stuffing"],
answer: 0,
explain: "One or few passwords tried across many accounts defines password spraying.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "Three claims are made: somewhere you are is a valid credential; password spraying has very high success potential; SMS-based MFA is insecure. Which claim is wrong?",
options: ["The somewhere-you-are claim is wrong", "The SMS claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The password-spraying claim is wrong, because spraying is explicitly a low-outcome attack"],
answer: 4,
explain: "Location is a listed authenticity element and SMS authentication is called insecure; spraying is low-outcome, not high-potential.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "How do password crackers actually recover passwords from a stolen digest file?",
options: ["They ask the server to decrypt the digest", "They guess the algorithm name to break the password", "They need no candidates at all", "They hash known candidate passwords and compare the resulting digests with the stolen ones, so a match on a word like Sunday reveals the password, and tools differ in how they build candidates", "They mathematically reverse the hash to print the password"],
answer: 3,
explain: "Cracking is digest matching, not unraveling; candidate generation is what varies between tools.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What watershed password theft happened in late 2009?",
options: ["A firewall blocked everything", "No passwords existed yet", "A SQL injection breach of a social-media developer exposed over 32 million cleartext passwords that were posted online and mined for user-construction insights", "A paper notebook was lost", "A single password was changed"],
answer: 2,
explain: "The posted collection taught attackers letter-case mixing, number placement, trailing punctuation, and name-plus-date habits such as Braden2008.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "Why do stolen password collections make later cracking faster than raw brute force?",
options: ["They encrypt everything permanently", "They reveal construction habits such as case mixing, number placement, trailing punctuation, and name-plus-date forms, and sites now claim over 1.45 trillion cracked digests as ready-made candidates", "They contain no useful information", "They slow all software down", "They delete all digests"],
answer: 1,
explain: "Real-world patterns focus candidate generation instead of blind guessing.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "How does an offline brute force attack work and which hardware speeds it?",
options: ["After stealing a digest file, software hashes every possible combination for comparison in the slowest but most thorough method, often accelerated by multiple graphics processing units built for repetitive work", "It guesses online at three tries per second", "It uses only a CPU with no parallelism", "It skips candidate generation", "It never needs a stolen file"],
answer: 0,
explain: "Offline cracking trades the login throttle for local GPU-powered digest comparison.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "Why do dictionary attacks succeed?",
options: ["They need less RAM than other crackers", "They link words into strings for speed", "They use pregenerated rules exclusively", "They avoid all real words", "Users often build passwords from simple dictionary words and phrases that attackers hash as candidates"],
answer: 4,
explain: "Common-word choices make dictionary candidate lists highly productive.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What is credential stuffing?",
options: ["Filling a database with random data", "Spraying one password over many accounts", "Brute-forcing one account online", "Injecting stolen username and password pairs on other websites to exploit reuse across accounts", "Stuffing envelopes with passwords"],
answer: 3,
explain: "Because users repeat passwords, cracked credentials from one site are replayed elsewhere.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "How does a rule attack work?",
options: ["It cracks every password guaranteed", "It never uses masks", "It statistically analyzes a stolen-password sample for length and character sets, then builds masks such as uppercase first, lowercase middle, and trailing digits to focus candidates on the most probable formats", "It sprays one password everywhere", "It avoids all statistics"],
answer: 2,
explain: "Masks like uppercase, lowercase, and digit positions slash cracking time toward the largest probable share.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What are the three steps of a rule attack?",
options: ["Enroll, verify, and revoke", "Obtain a small plaintext sample, analyze it for length and character sets, and generate the masks most likely to crack the highest share", "Steal, publish, and retire", "Spray, stuff, and quit", "Hash, salt, and stretch"],
answer: 1,
explain: "Sampling then analysis then mask generation concentrates effort where probability is highest.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "In a stolen-password analysis, length 8 is 62 percent and loweralphanum is 47 percent. What is the stated purpose of such a rule attack?",
options: ["To maximize the probable number cracked, not to crack every password", "To crack literally all passwords", "To ignore all statistics", "To avoid masks entirely", "To slow down cracking"],
answer: 0,
explain: "Rule attacks trade completeness for the highest-probability yield.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "Which statement about rule attacks is NOT true?",
options: ["Rule attacks work from stolen digest files", "Rule attacks are considered low-outcome attacks", "A rule attack statistically analyzes stolen passwords", "Its results build a mask of likely candidate formats", "Masks significantly cut cracking time"],
answer: 1,
explain: "Rule attacks belong with high-outcome digest-file attacks, not low-outcome guessing.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What is the common eight-step sequence of password-attack tools, and which comes last?",
options: ["Only one step exists", "Mask attacks come first", "Dictionary attacks are never used", "Custom wordlist, rule-based wordlist, dictionary, rule-refined dictionary, updated rule wordlist, hybrid dictionary-plus-mask, mask, and brute force last as the final resort on leftovers", "Brute force first and wordlists never"],
answer: 3,
explain: "Brute force closes the sequence after progressively refined lists, rules, hybrids, and masks.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What happens to the attack sequence when no plaintext sample is available?",
options: ["Dictionaries are deleted", "Masks become mandatory first", "Most attacks skip the sample-dependent step, which may still crack enough passwords to build rules for the next step", "All attacks stop completely", "Brute force moves to first place"],
answer: 2,
explain: "Skipping the sample step still yields cracks that feed later rule building.",
tags: ["passwords", "attacks"]
},
{
type: "mcq",
q: "What are hard and soft authentication tokens?",
options: ["Two encryption ciphers", "Hardware tokens are physical objects and software tokens are phone apps, both possession credentials also called hard and soft authentication tokens", "Two brands of firewall", "Two password lengths", "Two biometric scanners"],
answer: 1,
explain: "Tokens prove something you have in physical or app form.",
tags: ["tokens", "concepts"]
},
{
type: "mcq",
q: "What does a windowed hardware token display and why?",
options: ["A dynamic one-time password valid once or for a short window, typed quickly into the endpoint because it expires fast", "A static serial number that never changes", "The user's plaintext password", "A full email inbox", "A movie"],
answer: 0,
explain: "Keychain tokens show changing OTPs rather than fixed values, adding steps but resisting replay.",
tags: ["tokens", "otp"]
},
{
type: "mcq",
q: "How do time-based (TOTP) and HMAC-based (HOTP) one-time passwords differ?",
options: ["Both never change", "TOTP is event-driven and HOTP is time-driven", "Both are static passwords", "TOTP uses paper and HOTP uses voice", "TOTP rotates on a clock such as every 30 to 60 seconds, while HOTP rotates on an event such as entering PIN 1729 to reveal code 833854"],
answer: 4,
explain: "Time expiry versus event trigger separates the two OTP types.",
tags: ["tokens", "otp"]
},
{
type: "mcq",
q: "Which statement about OTPs is NOT true?",
options: ["The two OTP types are TOTP and HOTP", "Windowed tokens display changing OTPs", "OTPs are displayed on security keys", "An OTP works once or for a limited time", "OTPs are dynamic, not static"],
answer: 2,
explain: "Windowed tokens display OTPs, but security keys transmit no OTPs or codes at all.",
tags: ["tokens", "otp"]
},
{
type: "mcq",
q: "How do software tokens replace or extend passwords on a smartphone users already carry?",
options: ["SMS codes never arrive", "MFA uses only one factor", "An app generates a software OTP instead of a hardware token, or a password supplement arrives after a valid login as a push approval or SMS code, combining what the user knows with what the user has in multifactor authentication", "Phones cannot do any authentication", "Apps only display ads"],
answer: 2,
explain: "Software OTPs stand in for tokens while push and SMS supplements add the possession factor.",
tags: ["tokens", "mfa"]
},
{
type: "mcq",
q: "How does an authentication-app push flow work?",
options: ["No password is entered first", "After the username and password, the service sends a request that appears as a phone notification asking for approval, and approval succeeds while denial blocks the login", "The phone calls the user with the password", "Approval is never requested", "Denial still grants access"],
answer: 1,
explain: "Push supplements bind the login attempt to the enrolled smartphone decision.",
tags: ["tokens", "mfa"]
},
{
type: "mcq",
q: "Which method of sending an authentication code is least secure, and why?",
options: ["SMS text, because messages can be phished out of users and intercepted in transit", "Authentication app push", "Windowed token display", "Hardware security key", "In-person delivery"],
answer: 0,
explain: "SMS reach cannot offset its interception and trickery weaknesses.",
tags: ["tokens", "mfa"]
},
{
type: "mcq",
q: "How does an MFA fatigue attack work?",
options: ["It strengthens MFA automatically", "It sends exactly one polite request", "It requires no stolen credentials", "It patches the server", "A script replays stolen credentials to flood the phone with push approvals until the victim accepts to stop the bother, or a fake IT caller cites an MFA malfunction to talk the victim into approving"],
answer: 4,
explain: "Notification exhaustion plus social-engineering follow-up converts annoyance into access.",
tags: ["tokens", "mfa"]
},
{
type: "mcq",
q: "What is a security key and how is attestation involved?",
options: ["A password sent by SMS with no hardware", "A fingerprint photo with no keys", "A username with no secret", "A dongle on USB, Lightning, or NFC holding cryptographic material; attestation is a model-specific key pair burned in at manufacture that signs the new service public key so sites such as Facebook or PayPal can verify the device model", "A paper list of passwords with no cryptography"],
answer: 3,
explain: "The key authenticates cryptographically while attestation proves which model produced the credential.",
tags: ["tokens", "security-keys"]
},
{
type: "mcq",
q: "Why do many professionals recommend security keys for authentication?",
options: ["Because they share passwords widely", "Because they never use cryptography", "Because security keys transmit no OTPs or authentication codes for attackers to steal or phish", "Because they display long OTPs", "Because they send SMS codes"],
answer: 2,
explain: "Codeless cryptographic authentication removes the phishable value that tokens and SMS expose.",
tags: ["tokens", "security-keys"]
},
{
type: "mcq",
q: "A buyer asks about a key pair burned into a security key at manufacture that is specific to the device model. What is this feature?",
options: ["Authorization", "Authentication", "Accountability", "Address allocation", "Attestation"],
answer: 4,
explain: "Attestation cryptographically proves the key came from a particular model when registering.",
tags: ["tokens", "security-keys"]
},
{
type: "mcq",
q: "What is a smart card and which standard covers US government employees?",
options: ["A credit-card-sized card holding authentication data, inserted into a reader or tapped contactlessly, under the Personal Identity Verification (PIV) standard", "A paper punch card with no electronics", "A magnetic hotel key with no standard", "A SIM card for calls only", "A gift card with no identity role"],
answer: 0,
explain: "Smart cards carry authentication information for reader-based or contactless verification.",
tags: ["tokens", "smart-cards"]
},
{
type: "mcq",
q: "How does retinal scanning authenticate, and how stable is the pattern?",
options: ["It photographs eye color with visible light", "All retinas are identical", "Patterns change daily", "Twins always match", "A hidden low-energy infrared beam maps capillary patterns that absorb more light, unique even between identical twins and generally lifelong except for diabetes, glaucoma, or retinal degeneration"],
answer: 4,
explain: "Posterior-layer vessel complexity makes retinal maps distinctive and durable.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "How do static and dynamic fingerprint scanners differ?",
options: ["Static means moving and dynamic means still", "Static uses slits and dynamic uses windows", "Both use infrared beams only", "A static scanner photographs the whole pressed finger on an oval window, while a dynamic scanner reads a swipe across a slit using capacitive technology likened to a carpenter's stud finder", "Both require no finger at all"],
answer: 3,
explain: "Placement versus swipe separates the two capture styles, with templates built from ridge endings or selected points.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "What do vein and gait recognition use for authentication?",
options: ["Passwords only", "Hair color only", "Palm or finger vein images on a scanning tablet, and walking manner measured by sub-inch floor sensors about 65 feet (20 meters) apart with over 99 percent reported accuracy, eyed for contactless transit passes", "Shoe size and height only", "Voice recordings only"],
answer: 2,
explain: "Circulation tubes and locomotion patterns both supply measurable identifiers.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "How does voice recognition authenticate and why is replay hard?",
options: ["It is identical to speech recognition", "A standard microphone templates voice traits such as head size and age, while phonetic cadence blending words together resists cut-and-paste recordings, with rarely spoken identification phrases as extra protection", "It accepts typed words as voice", "It matches isolated words only", "Any recording passes instantly"],
answer: 1,
explain: "Phrase-level patterns plus unusual challenge phrases defeat simple playback and mimicry.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "How does voice recognition differ from speech recognition?",
options: ["Voice recognition verifies who is speaking from vocal traits, while speech recognition converts spoken words into input as if typed", "They are the same technology", "Speech recognition verifies identity", "Voice recognition types documents", "Neither uses a microphone"],
answer: 0,
explain: "Identity versus dictation is the boundary between the two.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "How do iris and facial recognition authenticate with an ordinary webcam?",
options: ["Both read fingerprints instead", "Both need specialized lasers", "Iris color alone decides identity", "Faces have no measurable points", "Iris scanning reads unique random patterns in the thin circular muscle controlling pupil size, while facial software measures about 80 nodal points such as nose width, eye-socket depth, cheekbone shape, and jaw length into a faceprint"],
answer: 4,
explain: "Standard cameras suffice because iris randomness and facial geometry both encode numerically.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "Which human characteristic would NOT be found among biometric identifiers such as retina, iris, and fingerprint?",
options: ["Fingerprint", "Vein patterns", "Weight", "Retina", "Iris"],
answer: 2,
explain: "Retina, iris, and fingerprints are listed identifiers; weight is not a biometric method.",
tags: ["biometrics", "physiological"]
},
{
type: "mcq",
q: "Which biometric disadvantages are listed?",
options: ["Stolen templates reset like passwords", "No privacy questions exist", "Costly dedicated scanners, false negatives rejecting genuine users and false positives admitting impostors, lifts such as prints from water glasses, unresettable stolen templates, and the efficacy-rate privacy trade-off over who holds and uses the data", "Biometrics are free and perfect", "No attacker ever tricks scanners"],
answer: 2,
explain: "Expense, error rates, spoofing, permanence, and privacy costs bound biometric deployment, with device binding as one mitigation.",
tags: ["biometrics", "disadvantages"]
},
{
type: "mcq",
q: "What are cognitive biometrics, and how does Picture Password illustrate them?",
options: ["Scanning veins with tablets", "Authentication from perception, thought, and life experience, also called knowledge-based authentication; users mark at least 10 points of interest on a picture with taps, lines, or circles, forcing attackers to learn parts, order, direction, and endpoints, though many users just triple-tap a face's eyes, nose, or jaw", "Measuring skull size with calipers", "Reading fingerprints with lasers", "Typing rhythm with keyboards"],
answer: 1,
explain: "Experience-rooted gestures are memorable yet hard to imitate, with memorable-event questions as another example.",
tags: ["biometrics", "cognitive"]
},
{
type: "mcq",
q: "Which type of biometrics relates to a user's perception, thought processes, and understanding?",
options: ["Cognitive biometrics", "Standard biometrics", "Intelligence biometrics", "Behavioral biometrics", "Quantum biometrics"],
answer: 0,
explain: "Cognition covers perception and understanding rather than body or behavior.",
tags: ["biometrics", "cognitive"]
},
{
type: "mcq",
q: "How does keystroke-dynamics authentication work?",
options: ["It measures screen brightness", "It records only the password text", "It needs a fingerprint scanner", "It ignores typing rhythm", "After sampling, a template of dwell time from key-down to key-up plus flight time between keystrokes is compared at login, requiring both the correct password and the correct rhythm with no extra hardware"],
answer: 4,
explain: "What was typed plus how it was typed must both match for acceptance.",
tags: ["biometrics", "behavioral"]
},
{
type: "mcq",
q: "Which protection do salting and peppering each provide, and what is the golden rule?",
options: ["Both are stored in the same field publicly", "Salts are sequential numbers like 0001", "Pepper changes the hash function itself", "Salting adds a random unique per-user string before hashing so identical passwords differ and bulk attacks slow, stored openly beside the hash; peppering encrypts the finished digest with a global secret symmetric key kept outside the database; golden rule is salt first, then pepper", "Salting encrypts the digest and peppering is useless"],
answer: 3,
explain: "Non-secret per-user salts diversify hashes while secret peppers survive database theft; sequential salts are forbidden.",
tags: ["passwords", "salting"]
},
{
type: "mcq",
q: "Three claims are made: salting encrypts a password digest before storage; password expiration is not a best practice; length matters more than complexity. Which claim is wrong?",
options: ["All three claims are wrong", "None of the claims is wrong", "The salting claim is wrong, because salting adds randomness before hashing while peppering encrypts the finished digest", "The expiration claim is wrong", "The length claim is wrong"],
answer: 2,
explain: "Expiration avoidance and length priority match the chapter; digest encryption describes peppering, not salting.",
tags: ["passwords", "salting"]
},
{
type: "mcq",
q: "Why are MD5 and SHA unsuitable for password digests, and which key-stretching alternatives apply?",
options: ["Iterations are forbidden", "General-purpose hashes are built for speed that favors attackers, while bcrypt, PBKDF2 with configurable iteration rounds, and Argon2 with 8-to-16-character salts, default 3 iterations, and default memory 12 deliberately slow each candidate", "MD5 is slow and bcrypt is fast", "Speed never matters", "Argon2 has no parameters"],
answer: 1,
explain: "Slowness is a feature for password hashes: trivial login delay buys large cracking delays, such as 71,000 bcrypt candidates versus 95 to the 8th in the same 5.5 hours.",
tags: ["passwords", "key-stretching"]
},
{
type: "mcq",
q: "Which algorithm is NOT a key-stretching algorithm?",
options: ["MD5", "Argon2", "bcrypt", "PBKDF2", "scrypt"],
answer: 0,
explain: "Argon2, bcrypt, and PBKDF2 stretch keys; MD5 is a fast general-purpose hash.",
tags: ["passwords", "key-stretching"]
},
{
type: "mcq",
q: "Which enterprise password-vaulting capabilities go beyond storage?",
options: ["Only sticky notes", "No rotation ever", "Passwords always revealed", "Orphaned accounts deleted instantly with data loss", "Full administrator authority, rotation and randomization after privileged use, tiered asset access, documented access reasons, session-end revocation, and orphaned-account transfer without revealing passwords"],
answer: 4,
explain: "Vaulting governs the privileged-credential lifecycle, not just the secret strings.",
tags: ["passwords", "management"]
},
{
type: "mcq",
q: "How do user password managers and hardware password keys compare?",
options: ["Hardware keys are software-only", "Clipboards are never cleared", "Master passwords do not exist", "Managers keep many strong uniques in one master-password vault with drag-and-drop, encryption, in-memory protection, clipboard clearing, and optional key files, while hardware keys escape software malware as standalone stores, MFA keys, or file-encryption devices", "Managers store one weak password publicly"],
answer: 3,
explain: "Vault software centralizes strength behind one secret; hardware removes the software attack surface.",
tags: ["passwords", "management"]
},
{
type: "mcq",
q: "What do the password best practices for defaults, reuse, and expiration require?",
options: ["Expire passwords every hour", "Share passwords publicly", "Change standard preconfigured passwords before deployment, prohibit reuse across accounts so one compromise cannot spread, and do not use expiration as a best practice", "Keep factory defaults forever", "Reuse one password everywhere"],
answer: 2,
explain: "Defaults must change, reuse is banned, and expiration is rejected as a practice.",
tags: ["passwords", "best-practices"]
},
{
type: "mcq",
q: "What are password age, provisioning, and deprovisioning rules?",
options: ["No rules exist for leavers", "Age of at least 1 blocks instant return to an old password, provisioning sets minimum length with age and reuse policies, and deprovisioning suspends a departing employee account immediately and deletes it 30 days later", "Age means passwords never change", "Provisioning deletes all accounts", "Deprovisioning grants more access"],
answer: 1,
explain: "Age throttles cycling, provisioning standardizes creation, and deprovisioning retires leavers promptly.",
tags: ["passwords", "best-practices"]
},
{
type: "mcq",
q: "How did Microsoft, NIST, and PCI diverge on password expiration, and what modified approach is proposed?",
options: ["NIST in 2017 and Microsoft in 2019 dropped expiration, while PCI still demands 90-day changes; one modified scheme ties lifetime to length such as a 30-character password for 2 years, 15 to 25 characters annually, and under 15 every 90 days, cutting reset calls 70 percent", "All three demand daily changes", "Nobody ever changed guidance", "PCI bans all passwords", "Length never affects lifetime"],
answer: 0,
explain: "Modern guidance abandons routine expiry except PCI card handling, with length-scaled lifetimes as a compromise.",
tags: ["passwords", "best-practices"]
},
{
type: "mcq",
q: "Which statement about password expiration is NOT true?",
options: ["PCI still requires 90-day changes", "It should be set to at least one day", "NIST and Microsoft no longer support it", "It is not recommended for security", "It is the point when a password is no longer valid"],
answer: 1,
explain: "The one-day minimum belongs to password age, not expiration; expiration marks invalidity and is discouraged.",
tags: ["passwords", "best-practices"]
},
{
type: "mcq",
q: "Why is password length more critical than complexity, and how is the search space computed?",
options: ["Length never matters", "Fewer characters are stronger", "Math does not apply to passwords", "A longer password always beats a shorter one because possibilities equal keyboard keys to the power of length, so a standard 95-key board gives 95 raised to length with about half that as average break attempts", "Complexity always beats length"],
answer: 3,
explain: "Exponential growth with length dominates variation in composition.",
tags: ["passwords", "length"]
},
{
type: "mcq",
q: "For a 95-key keyboard and a 4-character password, how many combinations exist and what are the average break attempts?",
options: ["7 trillion possible with 7 trillion average", "Infinite possibilities with zero attempts", "81,450,625 possible passwords with 40,725,313 average attempts", "4,513 possible with 9,025 average", "9,025 possible with 40 million average"],
answer: 2,
explain: "The table gives 95 to the 4th as 81,450,625 with roughly half as the expected break count.",
tags: ["passwords", "length"]
},
{
type: "mcq",
q: "Why can an 18-character password with words or names fall in hours despite a 100-trillion-year claim?",
options: ["All claims are exact", "The claim assumes a computer-generated random string, but users memorize words or names reused across accounts, which attackers exploit", "Length never matters", "Random strings fall instantly", "Attackers cannot use words"],
answer: 1,
explain: "Memorable content collapses the theoretical random-string search space.",
tags: ["passwords", "length"]
},
{
type: "mcq",
q: "Why does managing many passwords drive users to reuse, and what is the SSO answer?",
options: ["Juggling unique logins across platforms pushes users to the least burdensome password everywhere; identity management with interoperability shares one credential across networks, and federation extends it across organizations with SSO reaching many accounts from one login", "More passwords always help memory", "Reuse is officially recommended", "SSO multiplies passwords", "Federation isolates every network"],
answer: 0,
explain: "One credential for many accounts removes the reuse incentive when networks interoperate.",
tags: ["sso", "concepts"]
},
{
type: "mcq",
q: "How is SAML used?",
options: ["It is a password-cracking tool", "It allows secure web domains to exchange user authentication and authorization data", "It serves as a backup to a directory server", "It is an authenticator in IEEE 802.1x", "It was replaced by LDAP and is unused"],
answer: 1,
explain: "SAML is the XML standard for cross-domain authentication and authorization exchange in B2B and B2C commerce.",
tags: ["sso", "saml"]
},
{
type: "mcq",
q: "What are the steps of a SAML transaction in order?",
options: ["The browser signs everything itself", "No verification ever occurs", "The identity provider never authenticates", "User reaches the service provider, provider builds an encoded request URL, browser carries it to the identity provider, identity provider authenticates and returns a signed response, browser forwards it, and the provider verifies the signature with the identity provider public key before login", "Login happens before any request"],
answer: 3,
explain: "Request, redirect, authenticate, signed response, forward, and verify is the eight-step flow.",
tags: ["sso", "saml"]
},
{
type: "mcq",
q: "What is LDAP and how does it enable SSO?",
options: ["A biometric scanner", "A firewall rule", "An open protocol letting almost any application on any platform query a directory-service database of users, devices, and privileges; developers use one login to open all databases, apps, and devices on that server", "A proprietary closed protocol for one vendor", "A password-cracking tool"],
answer: 2,
explain: "Directory information plus a single login grants server-wide resource access.",
tags: ["sso", "ldap"]
},
{
type: "mcq",
q: "Which statement about LDAP is NOT true?",
options: ["Almost any application on any platform can obtain directory information", "It is an open protocol", "It enables resource access through a directory service", "Developers use it to enable SSO logins", "It cannot be used with SSO"],
answer: 4,
explain: "Developers explicitly use LDAP for SSO with a single login.",
tags: ["sso", "ldap"]
},
{
type: "mcq",
q: "A consultant must recommend an open-source federation framework that supports developing authorization protocols. Which fits?",
options: ["OAuth", "OpenID", "Shibboleth", "NTLM", "Kerberos"],
answer: 0,
explain: "OAuth 2.0 is the framework for building authorization protocols with time-limited, resource-specific tokens.",
tags: ["sso", "federation"]
},
{
type: "mcq",
q: "How do OAuth tokens, OpenID, and Shibboleth compare?",
options: ["All three are password-cracking tools", "OpenID authorizes without authentication", "Shibboleth is a firewall", "OAuth shares raw passwords with third parties", "OAuth issues non-generic token credentials for specific resources and limited periods after the user authorizes a third-party server; OpenID is the decentralized authentication protocol usable inside OAuth 2.0; Shibboleth is open-source SSO software exchanging attributes via federation standards"],
answer: 4,
explain: "Framework, identity protocol, and SSO package each play distinct federation roles.",
tags: ["sso", "federation"]
},
{
type: "mcq",
q: "Which authentication credential uses one login for multiple accounts or applications?",
options: ["Federal login", "MFA fatigue", "SSO", "Credentialization", "Identification authentication"],
answer: 2,
explain: "Single sign-on carries one credential across accounts and applications.",
tags: ["sso", "concepts"]
},
{
type: "mcq",
q: "What are passkeys and why are they described as phishing-resistant?",
options: ["Static PINs shared by email", "Voice calls with support agents", "Hardware-stored authentication combining device and biometric factors under OS management, unlocked with the normal device gesture to replace passwords and MFA, discoverable by pushing through an encrypted tunnel to a signing-in device, and resistant to credential phishing and stuffing; Microsoft, Apple, Google, and partners unified on one standard in late 2022", "Passwords written on paper", "SMS codes forwarded to attackers"],
answer: 2,
explain: "Bound device-plus-biometric packages remove replayable secrets from the flow.",
tags: ["sso", "passkeys"]
},
{
type: "mcq",
q: "What is the principle of least privilege, and which everyday analogy illustrates it?",
options: ["Guards check nobody twice", "Authenticated users reach only what their work needs; like a building entrant who still needs a key card for each office", "Every user reaches every file", "Authentication grants total control", "Locks are unnecessary indoors"],
answer: 1,
explain: "Entry authentication never implies blanket resource authorization.",
tags: ["access", "concepts"]
},
{
type: "mcq",
q: "Which time-based access options can bound permissions?",
options: ["Just-in-time elevation that returns to normal after a task, time-of-day windows, and one-time temporal accounts", "Permanent elevation for everyone", "No time limits ever", "Lifetime administrator for guests", "Passwords that never expire"],
answer: 0,
explain: "Temporary and windowed access limits exposure while keeping work possible.",
tags: ["access", "concepts"]
},
{
type: "mcq",
q: "What do permission assignments and implications plus privileged access management (PAM) require?",
options: ["Granting everything to everyone", "Ignoring all impacts", "Inventing schemes per user", "Removing all administrators", "Weighing why each permission is granted, to whom, and with what impact, using PAM technologies and strategies for elevated access through schemes already embedded in software and hardware"],
answer: 4,
explain: "Access schemes are configured, not created, by custodians under PAM discipline.",
tags: ["access", "concepts"]
},
{
type: "mcq",
q: "What is Discretionary Access Control (DAC) and why is it weakest?",
options: ["A scheme with no permissions at all", "A biometric method", "A password vault", "The owner-controlled, least restrictive scheme on major operating systems for files and printers, weakened when owners misgrant access and when downloaded malware inherits the user's high privileges", "The most restrictive scheme with no owner role"],
answer: 3,
explain: "Owner discretion plus privilege inheritance makes DAC flexible but fragile.",
tags: ["access", "dac"]
},
{
type: "mcq",
q: "What is Mandatory Access Control (MAC) and how do labels and levels decide access?",
options: ["Users reassign any label freely", "Lower clearances open higher objects", "The custodian-run, most restrictive scheme where objects carry classification labels such as confidential, secret, or top secret and subjects carry clearances, granting access only at equal or greater level with no user changes allowed", "Owner-run with total user freedom", "Label-free with no levels"],
answer: 2,
explain: "Matching subject clearance against object classification enforces strict hierarchy.",
tags: ["access", "mac"]
},
{
type: "mcq",
q: "Under original numeric MAC levels, a user at level 600 faces EMPLOYEES.XLSX at 500 and SALARIES.XLSX at 700. What happens?",
options: ["Levels are ignored", "Access to EMPLOYEES.XLSX is granted and SALARIES.XLSX is denied", "Both are granted", "Both are denied", "Access depends on the file owner"],
answer: 1,
explain: "The subject level must exceed the object level, later restated with labels.",
tags: ["access", "mac"]
},
{
type: "mcq",
q: "How does Windows Mandatory Integrity Control (MIC) combine with DAC?",
options: ["Subjects link SIDs to low, medium, high, or system integrity levels, writes need equal or greater subject level, and Windows checks MIC first and DAC second", "MIC replaces SIDs entirely", "Low integrity writes to high freely", "DAC is checked first", "Levels do not exist"],
answer: 0,
explain: "Integrity gating precedes discretionary checks to protect securable objects.",
tags: ["access", "mac"]
},
{
type: "mcq",
q: "What is Role-Based Access Control (RBAC) and which example illustrates it?",
options: ["Permissions attach to random users only", "Roles never change", "It is the most restrictive scheme", "Owners decide everything", "Permissions attach to job roles and users join roles, called non-discretionary and the most real-world scheme; a Business_Manager role carries manager privileges for Ahmed and fellow managers instead of per-user grants"],
answer: 4,
explain: "Role membership inherits the right permission bundle for the job function.",
tags: ["access", "rbac"]
},
{
type: "mcq",
q: "What is Rule-Based Access Control, also called RB-RBAC?",
options: ["Label-based clearance matching", "Biometric verification", "Password rotation", "Automated provisioning that dynamically assigns roles from custodian rules, such as a router granting a Network A subject access to Network B objects by address or protocol, with users unable to change the rules", "Owner-discretionary sharing"],
answer: 3,
explain: "Business-triggered rules drive access as conditions change.",
tags: ["access", "rule-based"]
},
{
type: "mcq",
q: "What makes Attribute-Based Access Control (ABAC) the most flexible scheme?",
options: ["It uses roles only", "It forbids all policies", "Policies combine object, subject, and environment attributes in If-Then-Else rules such as manager-role access only during business hours, and can even enforce DAC and MAC schemes", "It uses labels only", "It uses owners only"],
answer: 2,
explain: "Multi-attribute policies adapt to who, what, and when simultaneously.",
tags: ["access", "abac"]
},
{
type: "mcq",
q: "Which access control scheme uses flexible policies that can combine attributes?",
options: ["RB-RBAC", "MAC", "DAC", "BAC", "ABAC"],
answer: 4,
explain: "ABAC merges subject, object, and environment attributes into flexible rules.",
tags: ["access", "abac"]
},
{
type: "mcq",
q: "How do the five access control schemes compare?",
options: ["MAC is most restrictive with no end-user control, DAC is least restrictive with owner control, RBAC is the real-world role approach, rule-based dynamically assigns by custodian rules, and ABAC is most flexible with combined attributes", "All five are identical", "DAC is most restrictive", "MAC is least restrictive", "ABAC is the oldest"],
answer: 0,
explain: "Restrictiveness, control locus, and flexibility separate the five schemes.",
tags: ["access", "schemes"]
},
{
type: "mcq",
q: "Three claims are made: access control gates resources after authentication; schemes live in software and hardware; DAC is the most restrictive scheme. Which claim is wrong?",
options: ["The access-control claim is wrong", "The schemes claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The DAC claim is wrong, because DAC is least restrictive while MAC is most restrictive"],
answer: 4,
explain: "Post-authentication gating and embedded schemes are correct; restrictiveness order is reversed in the wrong claim.",
tags: ["access", "schemes"]
},
{
type: "mcq",
q: "What is an access control list (ACL) and where did it originate?",
options: ["A password list with no objects", "A biometric template with no permissions", "A backup tape with no history", "Permissions attached to an object naming allowed subjects and operations, prominent in OS file systems and ported to SQL and relational databases, and the oldest most basic form from 1970s multiuser UNIX systems", "A firewall brand from the 1990s"],
answer: 3,
explain: "ACLs gate files, applications, OS functions, and database rows by stored entries.",
tags: ["access", "acl"]
},
{
type: "mcq",
q: "Which ACL limitations complicate enterprise use?",
options: ["Errors never happen", "Scale never matters", "Inefficiency from checking every file, application, and OS access, and management difficulty in selecting and changing many entries accurately across frequent updates", "ACLs are never checked", "Management is always trivial"],
answer: 2,
explain: "Per-access checks plus entry sprawl make large ACL estates error-prone.",
tags: ["access", "acl"]
},
{
type: "mcq",
q: "Which digital-legacy options handle account access after death?",
options: ["Doing nothing at all", "Google Inactive Account Manager for up to 10 designees with chosen data but no send-as, Meta memorialization or deletion, Apple legacy contact with an access key but no iCloud Keychain passwords, 1Password shared vaults with an Emergency Kit QR, and LastPass emergency access after a waiting period with holder notification", "Writing passwords on desk notes", "Sharing passwords by email", "Storing lists in a safe-deposit box"],
answer: 1,
explain: "Platform and manager workflows grant scoped heir access without sharing live passwords, unlike written lists.",
tags: ["iam", "digital-legacy"]
},
{
type: "mcq",
q: "A colleague asks which online tool cracks non-salted hashes and which two managers store credentials. What is the answer?",
options: ["CrackStation accepts up to 20 non-salted hashes per submission, while Bitwarden is web-based at vault.bitwarden.com and KeePass keeps a local database under a master password", "FileFormat.Info cracks everything", "No such tools exist", "Managers never use vaults", "Hashes cannot be submitted online"],
answer: 0,
explain: "Hash utilities, cracking services, and vault managers each fill distinct project roles.",
tags: ["iam", "tools"]
},
{
type: "multi",
q: "Which password-cracking tools come before brute force in the common attack sequence? (Select all that apply.)",
options: ["Dictionary attack", "Dictionary attack using rules", "Mask attack", "Password spraying", "Custom wordlist"],
answer: [0, 1, 2, 4],
explain: "Wordlists, dictionaries, rule refinements, hybrids, and masks precede the last-resort brute force effort.",
tags: ["passwords", "attacks"]
},
{
type: "multi",
q: "Which enterprise password-vaulting capabilities are listed? (Select all that apply.)",
options: ["Revoke access after a session", "Transfer orphaned accounts without revealing passwords", "Publish all passwords to every employee", "Rotate and randomize passwords after privileged use", "Require documented reasons for access"],
answer: [0, 1, 3, 4],
explain: "Rotation, justification, revocation, and silent transfer govern privileged credentials.",
tags: ["passwords", "management"]
},
{
type: "multi",
q: "Which items are listed physiological biometric methods? (Select all that apply.)",
options: ["Gait recognition", "Weight measurement", "Retinal scanning", "Fingerprint scanning", "Vein recognition"],
answer: [0, 2, 3, 4],
explain: "Retina, fingerprint, vein, voice, iris, face, and gait are listed; weight is not a biometric method.",
tags: ["biometrics", "physiological"]
},
{
type: "multi",
q: "Which key-stretching algorithms are named? (Select all that apply.)",
options: ["SHA-1", "bcrypt", "PBKDF2", "Argon2", "MD5"],
answer: [1, 2, 3],
explain: "bcrypt, PBKDF2, and Argon2 deliberately slow hashing; MD5 and SHA are fast general-purpose hashes.",
tags: ["passwords", "key-stretching"]
},
{
type: "multi",
q: "Which access control characteristics are correctly paired? (Select all that apply.)",
options: ["DAC gives owners discretion and is least restrictive", "MAC uses labels and clearances and is most restrictive", "RBAC assigns permissions to job roles", "ABAC combines attributes in flexible policies", "ACLs attach permissions to subjects instead of objects"],
answer: [0, 1, 2, 3],
explain: "The first four pairings match the scheme table; ACLs attach to objects, not subjects.",
tags: ["access", "schemes"]
},
{
type: "tf",
q: "Password crackers mathematically reverse a digest to reveal the underlying password.",
answer: false,
explain: "Crackers hash candidates and match digests; hashes are one-way and not unraveled.",
tags: ["passwords", "attacks"]
},
{
type: "tf",
q: "SMS text messages are considered a secure option for MFA authentication codes.",
answer: false,
explain: "SMS codes can be phished and intercepted, so SMS is called insecure for MFA.",
tags: ["tokens", "mfa"]
},
{
type: "tf",
q: "Dynamic code analysis examines software before compilation while static analysis tests the running program.",
answer: false,
explain: "Static analysis precedes compilation and dynamic analysis, or runtime verification, tests the running application.",
tags: ["biometrics", "testing"]
},
{
type: "tf",
q: "Password length is a more important strength factor than complexity.",
answer: true,
explain: "A longer password always beats a shorter one because the search space grows exponentially.",
tags: ["passwords", "length"]
},
{
type: "tf",
q: "DAC is the least restrictive access control scheme.",
answer: true,
explain: "Owner discretion defines DAC, while MAC is the most restrictive scheme.",
tags: ["access", "schemes"]
},
{
type: "tf",
q: "Rule attacks aim to crack literally every stolen password.",
answer: false,
explain: "Their purpose is the highest probable share cracked, not completeness.",
tags: ["passwords", "attacks"]
},
{
type: "fill",
q: "What is the process of proving that a claimed digital identity is genuine?",
answer: "authentication",
accepts: ["identity proofing"],
explain: "Identity proofing, also called authentication, verifies the user is not an impostor.",
tags: ["iam", "concepts"]
},
{
type: "fill",
q: "How many common passwords does a password spraying attack try against many accounts?",
answer: "one or a small number",
accepts: ["one", "a small number", "few"],
explain: "Spraying reuses one or few common passwords across accounts to stay quiet.",
tags: ["passwords", "attacks"]
},
{
type: "fill",
q: "Which one-time password type changes on a fixed clock such as every 30 to 60 seconds?",
answer: "TOTP",
accepts: ["time-based one-time password", "time based one-time password"],
explain: "Time-based OTPs expire with the clock, unlike event-driven HOTPs.",
tags: ["tokens", "otp"]
},
{
type: "fill",
q: "Which key-stretching algorithm supports salt length, iteration count, and memory usage parameters?",
answer: "Argon2",
explain: "Argon2 configures salt size, iterations, and memory to tune hashing cost.",
tags: ["passwords", "key-stretching"]
},
{
type: "fill",
q: "Which access control scheme assigns permissions to job functions and then assigns users to those functions?",
answer: "RBAC",
accepts: ["role-based access control", "role based access control"],
explain: "Role membership carries the permission bundle for that organizational role.",
tags: ["access", "rbac"]
},
{
type: "match",
q: "Match each authenticity element to its example.",
pairs: [
{ item: "Something you are", match: "Fingerprint at the entrance" },
{ item: "Something you have", match: "ID card at the desk" },
{ item: "Something you know", match: "Memorized locker combination" },
{ item: "Somewhere you are", match: "Restricted base location" }
],
explain: "Biology, possession, knowledge, and location each prove authenticity differently.",
tags: ["iam", "factors"]
},
{
type: "match",
q: "Match each password attack to its method.",
pairs: [
{ item: "Online brute force", match: "Every combination against one account" },
{ item: "Password spraying", match: "Few common passwords across many accounts" },
{ item: "Dictionary attack", match: "Common words as candidates" },
{ item: "Credential stuffing", match: "Stolen pairs replayed on other sites" },
{ item: "Rule attack", match: "Statistical masks of likely formats" }
],
explain: "Target breadth, candidate source, and statistical focus separate the five attacks.",
tags: ["passwords", "attacks"]
},
{
type: "match",
q: "Match each token type to its behavior.",
pairs: [
{ item: "TOTP", match: "Rotates every 30 to 60 seconds" },
{ item: "HOTP", match: "Rotates on an entered event" },
{ item: "Security key", match: "Cryptographic dongle with no OTPs" },
{ item: "Smart card", match: "Card data read by a reader" }
],
explain: "Clock, event, cryptographic hardware, and card storage cover possession options.",
tags: ["tokens", "concepts"]
},
{
type: "match",
q: "Match each biometric to its identifier.",
pairs: [
{ item: "Retina", match: "Capillary patterns under infrared" },
{ item: "Keystroke dynamics", match: "Dwell and flight timing" },
{ item: "Face", match: "About 80 nodal points" },
{ item: "Picture Password", match: "Gestures on image points" }
],
explain: "Vessels, rhythm, geometry, and gestures each supply a distinct template.",
tags: ["biometrics", "concepts"]
},
{
type: "match",
q: "Match each digest protection to its mechanism.",
pairs: [
{ item: "Salting", match: "Unique random string before hashing" },
{ item: "Peppering", match: "Symmetric encryption of the digest" },
{ item: "Key stretching", match: "Slower hash with iterations" }
],
explain: "Pre-hash randomness, post-hash secrecy, and deliberate slowness layer defenses.",
tags: ["passwords", "protection"]
},
{
type: "match",
q: "Match each federation technology to its role.",
pairs: [
{ item: "SAML", match: "XML cross-domain auth exchange" },
{ item: "LDAP", match: "Directory information protocol" },
{ item: "OAuth", match: "Authorization framework with tokens" },
{ item: "OpenID", match: "Decentralized authentication protocol" },
{ item: "Shibboleth", match: "Open-source SSO package" }
],
explain: "Exchange standard, directory access, framework, identity protocol, and SSO suite interoperate.",
tags: ["sso", "federation"]
},
{
type: "match",
q: "Match each access scheme to its control locus.",
pairs: [
{ item: "DAC", match: "Object owner decides" },
{ item: "MAC", match: "Custodian labels decide" },
{ item: "RBAC", match: "Job role decides" },
{ item: "Rule-based", match: "Custodian rules decide" },
{ item: "ABAC", match: "Combined attributes decide" }
],
explain: "Who or what decides access is the cleanest scheme separator.",
tags: ["access", "schemes"]
},
{
type: "match",
q: "Match each password-management practice to its rule.",
pairs: [
{ item: "Default passwords", match: "Change before deployment" },
{ item: "Password age", match: "At least 1 before changing" },
{ item: "Deprovisioning", match: "Suspend now, delete in 30 days" },
{ item: "Expiration", match: "Not used as a best practice" }
],
explain: "Change, throttle, retire, and avoid-expiry summarize the lifecycle rules.",
tags: ["passwords", "best-practices"]
},
{
type: "mcq",
q: "How does Google Inactive Account Manager handle access after death?",
options: ["Unlimited designees send email freely", "No setup is ever possible", "Data is deleted instantly with no access", "The user sets an inactivity period and up to 10 designees get an email with chosen data such as videos, photos, emails, and documents, but cannot send email as the holder; without setup, closing the account needs a death certificate and Google cooperation", "Designees get the live password"],
answer: 1,
explain: "Scoped heir access without password sharing or impersonation defines the workflow.",
tags: ["iam", "digital-legacy"]
},
{
type: "mcq",
q: "How does an Apple digital-legacy contact work?",
options: ["Facebook rules apply to Apple", "iPhone setup issues an access key, and after death plus a death-certificate upload the designee sees call history, health data, photos, notes, and backups but never iCloud Keychain passwords; with no designee Apple demands a court order", "The designee receives all stored passwords", "No key is ever issued", "Instagram always allows advance contacts"],
answer: 3,
explain: "Key-based scoped access excludes the password keychain and defaults to court order without designation.",
tags: ["iam", "digital-legacy"]
},
{
type: "mcq",
q: "What performance gap illustrates key stretching?",
options: ["bcrypt is faster than general hashes", "Both produce identical counts", "GPUs slow bcrypt down", "Iterations do not matter", "A general password algorithm could generate about 95 to the 8th candidate passwords in 5.5 hours, while bcrypt managed only 71,000 in the same time"],
answer: 0,
explain: "Deliberate slowness collapses attacker throughput while costing users only a brief login delay.",
tags: ["passwords", "key-stretching"]
},
{
type: "mcq",
q: "What must a Picture Password attacker learn, and which common choice did researchers find?",
options: ["Nothing, any gesture passes", "Only the picture filename", "The highlighted parts, gesture order and direction, and circle endpoints, with many users triple-tapping a face, most often the eyes, then the nose and jaw", "Only the username", "Only the screen brightness"],
answer: 2,
explain: "Gesture secrecy spans what, where, in which order, and how, but face triple-taps dominate practice.",
tags: ["biometrics", "cognitive"]
}
]
});
