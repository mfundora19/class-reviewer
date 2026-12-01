window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 4: Advanced Cryptography",
items: [
{
type: "mcq",
q: "A user receives an encrypted document that claims to be from a coworker. Anyone holding the recipient's public key could have produced the ciphertext. Which mechanism proves which private key actually produced the signature on the message?",
options: [ "A larger plaintext block size", "A compressed file header", "A longer symmetric key", "A digital signature made by encrypting a message digest with the sender's private key", "A second round of symmetric encryption" ],
answer: 3,
explain: "A digital signature encrypts a digest of the document with the sender's private key; the recipient decrypts it with the sender's public key to verify origin.",
tags: ["digital-signature", "asymmetric"]
},
{
type: "mcq",
q: "An attacker creates her own public/private key pair, claims to be a trusted sender, and sends a signed message using the imposter private key. The recipient checks the signature against the imposter public key and is fooled. What fundamental limitation does this demonstrate?",
options: [ "Signatures alone prove key possession but do not bind the key to a real identity", "Encryption algorithms are publicly known", "Symmetric keys are too short", "Hash digests are reversible", "Session keys expire too quickly" ],
answer: 0,
explain: "A signature proves control of a private key, but without a trusted binding of key to identity an imposter key can verify successfully.",
tags: ["digital-signature", "limitation"]
},
{
type: "mcq",
q: "Which technology binds a user's identity to a public key in a container signed by a trusted third party after identity verification?",
options: [ "A stream cipher", "A file checksum", "A substitution cipher", "A digital certificate", "A symmetric session key" ],
answer: 3,
explain: "A digital certificate is a trusted-third-party-signed binding between an identity and a public key.",
tags: ["digital-certificate", "definition"]
},
{
type: "mcq",
q: "Which items are normally found inside a digital certificate?",
options: [ "The key-exchange counter value", "The owner's private key and password", "The owner's name, the owner's public key, the issuer's name, the issuer's signature, the serial number, and the expiration date", "Only the symmetric session key", "Only the plaintext message" ],
answer: 2,
explain: "Certificates carry identity, the public key, issuer identity and signature, serial number, validity dates, plus optional contact details — never the private key.",
tags: ["digital-certificate", "contents"]
},
{
type: "mcq",
q: "Which item would never legitimately appear inside a digital certificate issued to someone?",
options: [ "Issuer's digital signature", "Owner's public key", "Owner's private key", "Expiration date", "Certificate serial number" ],
answer: 2,
explain: "The private key must remain confidential with its owner; the certificate carries only the public key.",
tags: ["digital-certificate", "contents"]
},
{
type: "mcq",
q: "A sender attaches a trusted-third-party-signed certificate to a message instead of asking the recipient to fetch a public key from a directory. What security benefit does this provide?",
options: [ "It shortens the cryptoperiod", "It removes the need for hashing", "It hides the public key from observers", "It lets the recipient rely on the issuer's verification binding identity to key, defeating imposter-key substitution", "It encrypts the message body automatically" ],
answer: 3,
explain: "Checking the trusted issuer's signature on the certificate lets the recipient trust the identity-to-key binding.",
tags: ["digital-certificate", "purpose"]
},
{
type: "mcq",
q: "In a car-title analogy used to explain certificate issuance, the applicant signs a title request and proves identity at a county office before the state motor-vehicle department issues the title. Which certificate entity corresponds to the county office that verifies credentials?",
options: [ "The certificate repository", "The registration authority (RA)", "The Online Certificate Status Protocol responder", "The cipher suite", "The root of trust" ],
answer: 1,
explain: "The RA verifies the applicant's credentials before the request passes to an intermediate CA and the CA.",
tags: ["csr", "ra"]
},
{
type: "mcq",
q: "Which entity in public-key certificate issuance processes requests and issues certificates on behalf of the certificate authority?",
options: [ "A sponge function", "A session key", "A checksum tool", "An intermediate certificate authority", "A tunnel endpoint" ],
answer: 3,
explain: "Intermediate CAs handle CA tasks such as processing certificate requests and verifying identities.",
tags: ["intermediate-ca", "pki"]
},
{
type: "mcq",
q: "Which term names the formal process in which an applicant generates a key pair, completes an identity request, attaches the public key, and submits it for verification and signing?",
options: [ "Packet sniffing", "Certificate signing request (CSR) generation", "Cipher block chaining", "Key stretching", "Port scanning" ],
answer: 1,
explain: "CSR generation is the formal request process for a digital certificate.",
tags: ["csr", "definition"]
},
{
type: "mcq",
q: "An applicant can be verified for a certificate by email address alone for basic use, by documents such as a birth certificate or employee badge, or in person with a government photo ID. Which entities may perform this authentication?",
options: [ "Sponge functions", "Tunnel endpoints", "Checksum utilities", "Compression tools", "Registration authorities and intermediate CAs" ],
answer: 4,
explain: "Depending on certificate type, the applicant may be authenticated by email, documents, or in-person proof via the RA/intermediate CA process.",
tags: ["authentication", "csr"]
},
{
type: "mcq",
q: "Which system is a publicly accessible, centralized directory of digital certificates used to view certificate status?",
options: [ "Checksum list", "Counter table", "Certificate repository (CR)", "Sponge register", "Session cache" ],
answer: 2,
explain: "A CR is a centralized public directory of certificates; it may be managed locally as storage attached to the CA server.",
tags: ["repository", "definition"]
},
{
type: "mcq",
q: "An employee leaves and no longer needs a certificate, an address changes, or a private key is stolen. What must the CA do promptly in the serious cases?",
options: [ "Publish revocation information so compromised certificates are rejected", "Delete all public keys worldwide", "Shorten every cryptoperiod to zero", "Switch all users to stream ciphers", "Disable tunneling everywhere" ],
answer: 0,
explain: "CAs must publish approved and revoked certificate lists promptly; a stolen private key lets an attacker impersonate the owner.",
tags: ["revocation", "purpose"]
},
{
type: "mcq",
q: "Which list contains the serial numbers of revoked certificates and can be queried by serial number or distributed through OS and browser updates?",
options: [ "Cipher suite menu", "Session ticket cache", "Checksum archive", "Certificate revocation list (CRL)", "Sponge absorption list" ],
answer: 3,
explain: "The CRL lists revoked certificate serial numbers for status checking.",
tags: ["crl", "definition"]
},
{
type: "mcq",
q: "Which request-response protocol performs a real-time status lookup for one individual certificate via a trusted responder?",
options: [ "Dynamic Host Configuration Protocol", "Online Certificate Status Protocol (OCSP)", "File Transfer Protocol", "Simple Mail Transfer Protocol", "Network Time Protocol" ],
answer: 1,
explain: "OCSP queries a trusted entity such as the CA's OCSP responder for one certificate's revocation state.",
tags: ["ocsp", "definition"]
},
{
type: "mcq",
q: "A web server queries the revocation responder at intervals, receives a signed time-stamped response, and attaches that response to the TLS handshake so browsers need not query the responder directly. What is this technique?",
options: [ "Key stretching", "Sponge squeezing", "Port forwarding", "Packet fragmentation", "OCSP stapling" ],
answer: 4,
explain: "OCSP stapling has the server staple a fresh signed OCSP response into the handshake for the browser to evaluate.",
tags: ["ocsp-stapling", "definition"]
},
{
type: "mcq",
q: "A browser cannot reach the revocation responder because the responder is down, receives a network error, and proceeds without revocation information. What is this failure condition called?",
options: [ "A cipher suite", "A root of trust", "A soft-fail", "A hard block", "A key space" ],
answer: 2,
explain: "A soft-fail occurs when the browser cannot reach the OCSP responder and the revocation check is ignored.",
tags: ["ocsp", "soft-fail"]
},
{
type: "mcq",
q: "Google Chrome pushes lists of CA-revoked certificates to the browser through software updates instead of relying solely on live lookups. What is this mechanism named?",
options: [ "CRLSet", "OneCRL", "Pinning", "Stapling", "Chaining" ],
answer: 0,
explain: "Chrome uses CRLSet, pushed through updates and viewable under chrome://components.",
tags: ["browser-revocation", "crlset"]
},
{
type: "mcq",
q: "Mozilla Firefox receives pushed lists of CA-revoked intermediate certificates through application updates but can also be configured to query responders directly. What is the Firefox push mechanism named?",
options: [ "Pinning", "Stapling", "Chaining", "OneCRL", "CRLSet" ],
answer: 3,
explain: "Firefox uses OneCRL for pushed revocation lists, with optional OCSP responder queries.",
tags: ["browser-revocation", "onecrl"]
},
{
type: "mcq",
q: "Apple collects revoked certificates from CAs for periodic retrieval by its devices, and Safari performs a responder check when a revoked-certificate request occurs. Which vendor approach is this?",
options: [ "Let's Encrypt issuance", "Apple's unnamed revocation collection with Safari OCSP confirmation", "Chrome CRLSet", "Firefox OneCRL", "Microsoft Active Directory" ],
answer: 1,
explain: "Apple gathers revoked certificates for device retrieval and Safari confirms with an OCSP check.",
tags: ["browser-revocation", "safari"]
},
{
type: "mcq",
q: "Microsoft Windows checks server-certificate revocation through the OS listing, and Edge relies on that listing. Which mechanism does Edge use?",
options: [ "OneCRL", "OCSP stapling", "Certificate pinning", "Sponge squeezing", "CRLSet via Windows settings" ],
answer: 4,
explain: "Edge relies on the Windows revocation listing described as CRLSet behavior in the material.",
tags: ["browser-revocation", "edge"]
},
{
type: "mcq",
q: "A path of signed certificates runs from an end-user certificate up through intermediate certificates to a trusted top-level authority. What is this structure called?",
options: [ "Port chaining", "Packet chaining", "Certificate chaining", "Key stretching", "Sponge squeezing" ],
answer: 2,
explain: "Certificate chaining traces trust from the user certificate through intermediates to the root.",
tags: ["chaining", "definition"]
},
{
type: "mcq",
q: "Which certificate sits at the top of its trust chain, is created and verified by a CA, depends on no higher authority, and is signed by itself?",
options: [ "A root digital certificate", "A session ticket", "A sponge digest", "A checksum record", "A counter nonce" ],
answer: 0,
explain: "The root digital certificate is self-signed and anchors the chain as the root of trust.",
tags: ["root-certificate", "definition"]
},
{
type: "mcq",
q: "In a certificate chain, which certificate is the endpoint that relies on the chain rather than anchoring it?",
options: [ "The revocation list", "The cipher suite", "The session key", "The user certificate", "The root certificate" ],
answer: 3,
explain: "The user certificate is the chain endpoint; the root anchors it.",
tags: ["chaining", "endpoint"]
},
{
type: "mcq",
q: "The nonprofit Internet Security Research Group created a free automated open certificate authority in 2016 to make the web more secure and privacy-respecting, reportedly protecting hundreds of millions of domains. What is it?",
options: [ "A tunnel broker", "Let's Encrypt", "A root AES cipher", "An OCSP responder", "A sponge function" ],
answer: 1,
explain: "Let's Encrypt is the free automated open CA described, with hundreds of millions of protected domains and billions of certificates issued.",
tags: ["lets-encrypt", "ca"]
},
{
type: "mcq",
q: "Approved root and intermediate certificates reach clients through OS updates, browser updates, and by embedding a specific certificate inside the application that uses it. What is the embedding method called?",
options: [ "Stapling", "Chaining", "Stretching", "Squeezing", "Pinning" ],
answer: 4,
explain: "Pinning hard-codes the certificate in the app, common in messaging apps and some web services.",
tags: ["pinning", "distribution"]
},
{
type: "mcq",
q: "A Windows certificate store shows categories including Trusted Root Certification Authorities, Intermediate Certification Authorities with a Certificate Revocation List, Untrusted Certificates, and Smart Card Trusted Roots. Which tool view is this?",
options: [ "A tunnel configuration", "A checksum report", "The Microsoft Management Console certificate snap-in (mmc.exe)", "A sponge function output", "A cipher suite menu" ],
answer: 2,
explain: "The MMC certificate snap-in organizes personal, trusted-root, intermediate, revoked, untrusted, and trusted-people stores.",
tags: ["certificate-store", "windows"]
},
{
type: "mcq",
q: "Why should a root CA be kept offline and powered down, brought online only for infrequent tasks such as authorizing intermediate CAs?",
options: [ "Because a compromised root taints every intermediate and certificate beneath it", "Because online roots consume too much bandwidth", "Because offline roots encrypt faster", "Because browsers reject online roots", "Because offline roots shorten cryptoperiods" ],
answer: 0,
explain: "Root compromise spreads distrust through the whole chain, so roots are isolated and rarely brought online.",
tags: ["root-ca", "protection"]
},
{
type: "mcq",
q: "A browser sends ClientHello with its supported algorithms, the server answers with ServerHello plus its certificate, the browser creates a random pre-master secret encrypted with the server's public key, and both sides derive matching master secrets and session keys. What process is this?",
options: [ "Key destruction", "Sponge squeezing", "CRL publishing", "The certificate-based key exchange handshake", "OCSP stapling" ],
answer: 3,
explain: "The four-step handshake uses the certificate's public key to agree on a pre-master secret, then master secret and session keys.",
tags: ["key-exchange", "handshake"]
},
{
type: "mcq",
q: "What is the first message of the certificate-based key exchange handshake?",
options: [ "The browser publishes a CRL", "The browser sends ClientHello with supported cryptographic information", "The server sends its private key", "The browser sends the master secret in cleartext", "The server revokes its own certificate" ],
answer: 1,
explain: "The handshake begins with ClientHello listing client capabilities before ServerHello, verification, and ClientKeyExchange.",
tags: ["key-exchange", "clienthello"]
},
{
type: "mcq",
q: "Which certificate type verifies only that an entity controls a domain name, without establishing the trustworthiness of the people behind the site, and can therefore be inexpensive or free and automated?",
options: [ "Extended Validation", "Code-signing", "Machine/computer", "Email", "Domain validation (DV)" ],
answer: 4,
explain: "DV checks domain control only, so issuance can be automated and cheap.",
tags: ["domain-certificates", "dv"]
},
{
type: "mcq",
q: "Which certificate type requires an independent audit of the issuer, verification of legal existence, physical address, operational presence, domain control, and an officer-signed application?",
options: [ "Machine/computer", "Self-signed token", "Extended Validation (EV)", "Domain validation", "Wildcard" ],
answer: 2,
explain: "EV imposes extensive business-legitimacy checks including audits and officer authorization.",
tags: ["domain-certificates", "ev"]
},
{
type: "mcq",
q: "A single certificate for *.example.com must cover www.example.com, mail.example.com, and ftp.example.com. Which type does this?",
options: [ "Wildcard", "Extended Validation", "Code-signing", "Machine/computer", "Email" ],
answer: 0,
explain: "A wildcard certificate validates a main domain and all its first-level subdomains.",
tags: ["domain-certificates", "wildcard"]
},
{
type: "mcq",
q: "A web server hosts several different domain names and multiple IP addresses but the administrator wants one certificate covering them instead of separate certificates and bindings. Which type is appropriate?",
options: [ "Domain validation", "Code-signing", "Machine/computer", "Subject Alternative Name (SAN)", "Wildcard" ],
answer: 3,
explain: "A SAN certificate lists multiple host names and can cover multiple IP addresses, simplifying server configuration.",
tags: ["domain-certificates", "san"]
},
{
type: "mcq",
q: "A network printer must prove to endpoints that it is an authentic authorized device during a network transaction. Which certificate type fits?",
options: [ "Email", "Machine/computer digital certificate", "Domain validation", "Extended Validation", "Code-signing" ],
answer: 1,
explain: "Machine/computer certificates verify device identity; many devices can even create self-signed ones.",
tags: ["device-certificates", "machine"]
},
{
type: "mcq",
q: "A developer wants installers to show Verified publisher instead of Publisher: Unknown and to prove no unauthorized party altered the program. Which certificate type fits?",
options: [ "Wildcard", "Domain validation", "Machine/computer", "Email", "Code-signing digital certificate" ],
answer: 4,
explain: "Code-signing certificates let developers sign software so installers verify publisher and integrity.",
tags: ["code-signing", "definition"]
},
{
type: "mcq",
q: "A user wants to digitally sign and encrypt email messages, supplying only a name and email address. Which certificate type fits?",
options: [ "Machine/computer", "Code-signing", "Email digital certificate", "Wildcard", "Extended Validation" ],
answer: 2,
explain: "Email certificates typically require only name and address and enable signed and encrypted mail.",
tags: ["email-certificate", "definition"]
},
{
type: "mcq",
q: "Which format is described as the most widely accepted digital-certificate format, with required fields such as validity period, end-host identity, encryption keys, issuing-CA signature, and common name?",
options: [ "X.509 Version 3", "PKCS#7 audio container", "MPEG video frame", "ZIP archive", "RTF document" ],
answer: 0,
explain: "X.509 Version 3 is the standardized certificate format with those required attributes.",
tags: ["x509", "format"]
},
{
type: "mcq",
q: "In an X.509 certificate, which attribute identifies the protected device, for example www.example.com or *.example.com, and is not the full https:// URL?",
options: [ "The counter nonce", "The session ticket", "The checksum seed", "The common name (CN)", "The sponge rate" ],
answer: 3,
explain: "The CN names the protected device or wildcard set; it is not the URL itself.",
tags: ["x509", "cn"]
},
{
type: "mcq",
q: "X.509 certificates may be stored as a binary file with one extension or as a Base64 binary-to-text encoding presenting binary data in ASCII string format. Which extension marks the binary form?",
options: [ ".bmp", ".cer", ".mp3", ".avi", ".rtf" ],
answer: 1,
explain: "Binary X.509 forms use .cer; Base64 forms present the same data as ASCII text.",
tags: ["x509", "format"]
},
{
type: "mcq",
q: "An enterprise with thousands of employees finds manual certificate requests, verification, processing, storage, and revocation overwhelming. Which infrastructure provides the software, hardware, processes, procedures, and policies to create, manage, distribute, use, store, and revoke certificates at scale?",
options: [ "A sponge function", "A tunnel broker", "A checksum archive", "A counter table", "Public Key Infrastructure (PKI)" ],
answer: 4,
explain: "PKI is digital-certificate management at scale; its goal is identity of people, devices, and services for access control, data protection, and accountability.",
tags: ["pki", "definition"]
},
{
type: "mcq",
q: "Two people trust each other directly because they know each other personally, without any intermediary. Which trust model is this?",
options: [ "Bridge trust", "Third-party trust", "Direct trust", "Hierarchical trust", "Distributed trust" ],
answer: 2,
explain: "Direct trust rests on personal knowledge, such as recognizing someone handing over a certificate.",
tags: ["trust-models", "direct"]
},
{
type: "mcq",
q: "A defendant and prosecutor distrust each other but both trust a judge to be fair. In PKI terms, Alice trusts Bob's certificate because both trust a common third party. Which trust concept is this?",
options: [ "Third-party trust", "Direct trust", "Web of trust", "Sponge trust", "Counter trust" ],
answer: 0,
explain: "Third-party trust uses a mutually trusted intermediary to vouch for otherwise untrusting parties.",
tags: ["trust-models", "third-party"]
},
{
type: "mcq",
q: "Users exchange and sign one another's certificates with no central authority, relying only on direct trust relationships. Which model is this, and how does it compare on security?",
options: [ "Bridge trust, most scalable", "Distributed trust, most audited", "Direct trust with a root CA", "Web of trust, less secure because it uses no third party", "Hierarchical trust, most secure" ],
answer: 3,
explain: "The web of trust has no third party and is described as a less secure model than third-party approaches.",
tags: ["trust-models", "web-of-trust"]
},
{
type: "mcq",
q: "An organization uses a single hierarchy with one master root CA whose key signs the other authorities, creating efficiency but also a single point whose compromise ruins every certificate and whose workload can backlog. Which PKI trust model is this?",
options: [ "Direct trust", "Hierarchical trust model", "Distributed trust model", "Bridge trust model", "Web of trust" ],
answer: 1,
explain: "The hierarchical model centers on one root signing authority.",
tags: ["trust-models", "hierarchical"]
},
{
type: "mcq",
q: "Internet certificate issuance spreads signing across multiple CAs that can delegate to intermediate CAs, so losing one CA's key compromises only its certificates. Which PKI trust model is this?",
options: [ "Hierarchical trust model", "Bridge trust model", "Web of trust", "Direct trust", "Distributed trust model" ],
answer: 4,
explain: "The distributed model uses multiple CAs and underlies most Internet certificates.",
tags: ["trust-models", "distributed"]
},
{
type: "mcq",
q: "A facilitator links a hierarchical PKI and a distributed PKI without issuing end certificates itself. Which PKI trust model is this?",
options: [ "Web of trust", "Direct trust", "Bridge trust model", "Hierarchical trust model", "Distributed trust model" ],
answer: 2,
explain: "The bridge CA connects different trust structures but does not issue the end certificates.",
tags: ["trust-models", "bridge"]
},
{
type: "mcq",
q: "Which PKI governance document publishes the baseline rules for operating CAs, covering CA and user obligations, confidentiality, operational requirements, and training?",
options: [ "Certificate policy (CP)", "Certificate Practice Statement", "Session ticket", "Cipher suite", "Sponge schedule" ],
answer: 0,
explain: "The CP sets recommended operational rules and baseline security requirements.",
tags: ["pki-management", "cp"]
},
{
type: "mcq",
q: "Which PKI document is the more technical companion describing how a CA registers users, issues and revokes certificates, controls procedures, generates and installs key pairs, and protects private keys?",
options: [ "Session ticket", "Cipher suite", "Checksum log", "Certificate Practice Statement (CPS)", "Certificate policy" ],
answer: 3,
explain: "The CPS details day-to-day CA operations beneath the CP's rules.",
tags: ["pki-management", "cps"]
},
{
type: "mcq",
q: "An X.509 extension field holds a dotted-number identifier such as 1.2.840.113585 that names an object in a hierarchical tree, including certificate policies. What is this identifier?",
options: [ "Checksum seed", "Object identifier (OID)", "Counter nonce", "Sponge rate", "Session ticket" ],
answer: 1,
explain: "OIDs are dot-separated hierarchical identifiers; enterprises can hold a root OID and create sub-OIDs like subdomains.",
tags: ["oid", "x509"]
},
{
type: "mcq",
q: "Which field in an X.509 certificate can signal how the certificate should be used and can reference the associated certificate policy?",
options: [ "Sponge capacity", "Counter window", "Session lifetime", "Checksum width", "Extended Key Usage" ],
answer: 4,
explain: "Extended Key Usage extensions, including OIDs, indicate permitted uses and can link to the CP.",
tags: ["x509", "key-usage"]
},
{
type: "mcq",
q: "A certificate's life cycle lists creation, suspension, revocation, and expiration. An employee goes on leave and temporarily may not use a certificate, with possible later reinstatement or revocation. Which stage is this?",
options: [ "Expiration", "Destruction", "Suspension", "Creation", "Revocation" ],
answer: 2,
explain: "Suspension is temporary invalidation, potentially lifted later, unlike permanent revocation.",
tags: ["life-cycle", "suspension"]
},
{
type: "mcq",
q: "A user's private key is lost, so the CA updates its records and signs a published list carrying the certificate information and timestamp. Which life-cycle stage is this?",
options: [ "Revocation", "Creation", "Suspension", "Expiration", "Renewal" ],
answer: 0,
explain: "Revocation ends validity before normal expiration; the CA records it on the CRL with certificate data and timestamp.",
tags: ["life-cycle", "revocation"]
},
{
type: "mcq",
q: "A CA-issued certificate passes its end date and can no longer be used for authentication, so the user must repeat issuance for a new certificate. Which stage is this?",
options: [ "Revocation", "Creation", "Escrow", "Expiration", "Suspension" ],
answer: 3,
explain: "Every CA certificate carries an expiration date; after it, a fresh issuance is required.",
tags: ["life-cycle", "expiration"]
},
{
type: "mcq",
q: "Before a certificate is created and issued, the user must be positively identified at a level matching the certificate type and policy, then the CA applies its signing key and may publish the result. Which stage is this?",
options: [ "Destruction", "Creation", "Suspension", "Revocation", "Expiration" ],
answer: 1,
explain: "Creation covers identity proofing, CA signing, local retention, and optional directory publication.",
tags: ["life-cycle", "creation"]
},
{
type: "mcq",
q: "Public keys may sit inside certificates while private keys sit on a local system, smart card, or token. Why is hardware storage often preferred over software storage on a user system?",
options: [ "Because hardware keys never need protection", "Because software keys cannot be encrypted", "Because smart cards eliminate cryptoperiods", "Because tokens remove the need for revocation", "Because client OS vulnerabilities can expose software-stored keys to attack" ],
answer: 4,
explain: "Software storage inherits host vulnerabilities; specialized devices, smart cards, and tokens isolate root, intermediate, and private keys.",
tags: ["key-storage", "hardware"]
},
{
type: "mcq",
q: "An organization uses one key pair for encryption with a backed-up public key and a separate pair only for digital signatures whose public key is never backed up. What key-management principle does this illustrate?",
options: [ "Expired keys should be reused", "Revoked keys can be reinstated", "Different uses can justify separate key pairs with different handling", "All keys must share one cryptoperiod", "Private keys should be shared in plaintext" ],
answer: 2,
explain: "Multiple pairs may serve different purposes; signature-only keys in particular should not have their public keys backed up elsewhere.",
tags: ["key-usage", "separation"]
},
{
type: "mcq",
q: "A trusted CA holds a private key split into two encrypted halves stored in separate locations; the user retrieves and recombines them when needed. Which key-handling procedure is this, and what is its trade-off?",
options: [ "Key escrow, reducing loss risk while a reconstructed copy may be vulnerable", "Key destruction, removing all audit traces", "Key suspension, pausing use during leave", "Key renewal, extending exposure", "Key revocation, ending use permanently" ],
answer: 0,
explain: "Escrow uses a third party to safeguard split key material; convenience comes with reconstruction risk.",
tags: ["key-management", "escrow"]
},
{
type: "mcq",
q: "A key carries an authorized lifetime after which it stops working. Which procedure is this, and what protection does it give?",
options: [ "Renewal, reusing the pair", "Suspension, pausing the key", "Destruction, erasing audit data", "Expiration, limiting how long a stolen key remains useful and bounding cryptanalysis time", "Escrow, splitting the key" ],
answer: 3,
explain: "Expiration bounds exposure; some systems enforce a default key lifetime.",
tags: ["key-management", "expiration"]
},
{
type: "mcq",
q: "Instead of creating a fresh pair, an administrator extends an existing public/private pair's usable life. Which procedure is this, and what is its risk?",
options: [ "Recovery, splitting the key", "Renewal, increasing exposure to theft or misuse through repeated reuse", "Revocation, permanently invalidating the key", "Destruction, erasing CA records", "Suspension, pausing the key" ],
answer: 1,
explain: "Renewal reuses the same pair without new generation, compounding exposure over time.",
tags: ["key-management", "renewal"]
},
{
type: "mcq",
q: "An employee is terminated and the key must be permanently invalidated before expiration, with the CA notified and the status entered on the revocation list. Which procedure is this?",
options: [ "Renewal", "Suspension", "Escrow", "Creation", "Revocation" ],
answer: 4,
explain: "Revocation is permanent and irreversible; the key can never be reinstated.",
tags: ["key-management", "revocation"]
},
{
type: "mcq",
q: "An organization must access an unavailable employee's keys. A highly trusted designated person recovers archived certificates containing the private key. What role is this?",
options: [ "Bridge CA", "Cipher suite", "Key recovery agent (KRA)", "Registration authority", "OCSP responder" ],
answer: 2,
explain: "A KRA is designated in some CA systems to recover lost or damaged certificates archived with private keys.",
tags: ["key-management", "kra"]
},
{
type: "mcq",
q: "A private key is encrypted, split into parts distributed across six people with overlapping holdings, and a smaller subset must meet and agree to reconstruct it, so one absence does not block recovery. Which technique is this?",
options: [ "M-of-N control", "OCSP stapling", "Certificate pinning", "Cipher block chaining", "Sponge squeezing" ],
answer: 0,
explain: "M-of-N control distributes key parts across the N group; the M subset reconstructs the key by agreement.",
tags: ["key-management", "m-of-n"]
},
{
type: "mcq",
q: "A key is temporarily disabled while an employee is on extended medical leave, with the CA notified and status checked on the revocation list, and it can later be reinstated. Which procedure is this?",
options: [ "Destruction", "Expiration", "Escrow", "Suspension", "Revocation" ],
answer: 3,
explain: "Suspension is temporary, unlike permanent revocation, and the key may return to service.",
tags: ["key-management", "suspension"]
},
{
type: "mcq",
q: "All public and private keys plus user identification are removed from the CA, leaving no audit record, unlike revocation or expiration which retain user information. Which procedure is this?",
options: [ "Key recovery", "Key destruction", "Key suspension", "Key renewal", "Key escrow" ],
answer: 1,
explain: "Destruction erases keys and identity data from the CA entirely.",
tags: ["key-management", "destruction"]
},
{
type: "mcq",
q: "Cryptographic algorithms protect data in transit, also called transport or communication encryption, often by encapsulating transmitted data inside another structure. What does encapsulation add, and why not encrypt the routing header too?",
options: [ "A longer password, because users forget short ones", "A second plaintext copy, because receivers lose packets", "A checksum only, because encryption is unnecessary", "A counter only, because addresses never change", "An outer routable header carrying encrypted inner data, because routers could not forward fully encrypted packets without the key" ],
answer: 4,
explain: "Tunneling encrypts data then wraps it in unencrypted routing headers; encrypting the header would leave routers unable to forward.",
tags: ["tunneling", "encapsulation"]
},
{
type: "mcq",
q: "Which term names the full process of encapsulation, transmission, and de-encapsulation used to carry protected data across a public network?",
options: [ "Chaining", "Stretching", "Tunneling", "Stapling", "Pinning" ],
answer: 2,
explain: "Tunneling is the complete process; encapsulation is only one step, though the terms are sometimes used interchangeably.",
tags: ["tunneling", "definition"]
},
{
type: "mcq",
q: "Netscape's 1994 protocol aimed to create an encrypted client-server data path on any platform but proved vulnerable. Transport Layer Security later replaced it with stronger protection. Which deprecated protocol is this?",
options: [ "Secure Sockets Layer (SSL)", "Secure Shell", "Secure Real-time Transport Protocol", "Online Certificate Status Protocol", "Internet Security Association and Key Management Protocol" ],
answer: 0,
explain: "SSL was the early widespread protocol; TLS replaced it and the two must not be treated as interchangeable.",
tags: ["tls", "ssl"]
},
{
type: "mcq",
q: "TLS version 1.3 removed support for MD5 and SHA-224, requires Perfect Forward Secrecy for public-key-based key exchange, and encrypts handshake messages after the ServerHello exchange. What does this describe?",
options: [ "An OCSP stapling procedure", "A CRL distribution method", "A key destruction workflow", "A significant TLS 1.3 upgrade over TLS 1.2", "A downgrade to SSL 2.0" ],
answer: 3,
explain: "Those three changes mark TLS 1.3 as a significant upgrade over TLS 1.2.",
tags: ["tls", "tls13"]
},
{
type: "mcq",
q: "A TLS cipher suite string reads TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256. What does each segment identify?",
options: [ "File, volume, partition, and disk", "Protocol, ephemeral elliptic-curve Diffie-Hellman key exchange, AES-128 in Galois/Counter Mode, SHA-256 hashing", "Sender, receiver, port, and checksum", "CA, RA, CR, and CRL", "User, group, mode, and owner" ],
answer: 1,
explain: "The suite names the protocol, key-exchange method, bulk encryption algorithm and mode, and hash.",
tags: ["cipher-suite", "tls"]
},
{
type: "mcq",
q: "The browser and server negotiate an agreed combination of encryption, authentication, and message authentication code algorithms during the initial TLS handshake. What is this combination called?",
options: [ "A certificate policy", "A sponge rate", "A counter nonce", "A checksum seed", "A cipher suite" ],
answer: 4,
explain: "A cipher suite is the named negotiated combination used with TLS.",
tags: ["cipher-suite", "definition"]
},
{
type: "mcq",
q: "Which suite of protocols encrypts and authenticates each IP packet in a session between devices, operating as a framework of protocols, encryption methods, authentication processes, and cryptographic algorithms rather than a single protocol?",
options: [ "Domain validation", "Key escrow", "Internet Protocol Security (IPSec)", "Secure Shell", "Online Certificate Status Protocol" ],
answer: 2,
explain: "IPSec is a framework securing IP communications per packet.",
tags: ["ipsec", "definition"]
},
{
type: "mcq",
q: "IPSec is described as transparent to applications, users, and local software. What does this transparency mean in practice?",
options: [ "Programs need no modification, users need no special encryption training, and no application-software changes are required locally", "Packets need no encryption at all", "Keys need no management", "Certificates need no validation", "Headers need no addresses" ],
answer: 0,
explain: "Transparency means IPSec works beneath existing applications without retraining or rewrites.",
tags: ["ipsec", "transparency"]
},
{
type: "mcq",
q: "Which IPSec component authenticates that packets came from the claimed source using packet-header information to detect tampering?",
options: [ "ISAKMP/Oakley", "Cipher Block Chaining", "Galois/Counter Mode", "Authentication Header (AH)", "Encapsulating Security Payload" ],
answer: 3,
explain: "AH provides authentication of source and integrity of packet contents.",
tags: ["ipsec", "ah"]
},
{
type: "mcq",
q: "Which IPSec component encrypts packet contents against observers and also supports sender authentication?",
options: [ "Counter mode", "Encapsulating Security Payload (ESP)", "Authentication Header", "ISAKMP/Oakley", "Electronic Code Book" ],
answer: 1,
explain: "ESP provides confidentiality and can also authenticate the sender.",
tags: ["ipsec", "esp"]
},
{
type: "mcq",
q: "Two devices must share a key without interception or unauthorized use, using techniques such as digital certificates. Which IPSec component handles this?",
options: [ "Authentication Header", "Encapsulating Security Payload", "Electronic Code Book", "Cipher Block Chaining", "Internet Security Association and Key Management Protocol/Oakley (ISAKMP/Oakley)" ],
answer: 4,
explain: "ISAKMP/Oakley generates keys and authenticates users to prevent interception or misuse.",
tags: ["ipsec", "isakmp"]
},
{
type: "mcq",
q: "An IPSec mode encrypts only the packet's data portion and leaves the header unencrypted so devices can read addresses to route. Which mode is this?",
options: [ "Sponge mode", "Staple mode", "Transport mode", "Tunnel mode", "Bridge mode" ],
answer: 2,
explain: "Transport mode protects the payload while preserving the header for routing.",
tags: ["ipsec", "transport-mode"]
},
{
type: "mcq",
q: "An IPSec mode encrypts both the header and data, adds new headers, and makes the entire original packet the data portion of a new packet. Which mode is this, and where is it generally used?",
options: [ "Tunnel mode, generally for network-to-network communication", "Transport mode, generally for backbone links", "Bridge mode, generally for dial-up", "Sponge mode, generally for voice", "Staple mode, generally for email" ],
answer: 0,
explain: "Tunnel mode protects the whole original packet and suits gateway-to-gateway links.",
tags: ["ipsec", "tunnel-mode"]
},
{
type: "mcq",
q: "A comparison table places IPSec at OSI Layer 3 with generic full-client installation, complex configuration, and protection for all IP-based applications, while TLS sits at Layers 4-7 with browser-integrated capabilities, basic configuration, and narrower coverage. Which statement best matches this comparison?",
options: [ "IPSec requires no client while TLS does", "TLS operates at Layer 3", "Both require identical application changes", "IPSec is more robust because protecting IP protects the traffic of the other TCP/IP protocols above it", "TLS protects more applications than IPSec" ],
answer: 3,
explain: "Securing IP covers everything above it, making IPSec broader than TLS web, file-sharing, and email coverage.",
tags: ["ipsec", "tls-comparison"]
},
{
type: "mcq",
q: "An administrator must secure legacy network equipment at an old plant with many devices. A hardware appliance will add IPSec to outbound data and strip it from inbound data. Which implementation is this?",
options: [ "Certificate pinning", "Bump in the wire (BITW)", "Bump in the stack (BITS)", "Transport Layer Security", "OCSP stapling" ],
answer: 1,
explain: "BITW uses a hardware device to serve legacy network equipment.",
tags: ["ipsec", "bitw"]
},
{
type: "mcq",
q: "An administrator must secure legacy hosts by inserting an IPSec layer between IP and the OSI Data Link layer that intercepts passing data, secures it, and hands it down. Which implementation is this?",
options: [ "Bump in the wire (BITW)", "Transport Layer Security", "OCSP stapling", "Certificate pinning", "Bump in the stack (BITS)" ],
answer: 4,
explain: "BITS adds a stack layer for legacy hosts; BITW serves legacy network equipment instead.",
tags: ["ipsec", "bits"]
},
{
type: "mcq",
q: "IPv6 integrates IPSec features while IPv4 requires changes to the IP implementation on each device. What deployment point does this contrast illustrate?",
options: [ "Elimination of certificate validation", "Merging of tunnel and transport modes", "Integration of IPSec directly into IP/TCP/IP", "Replacement of IPSec with TLS", "Removal of key management" ],
answer: 2,
explain: "Ideal deployment builds IPSec into IP so modes work transparently; IPv6 does this natively.",
tags: ["ipsec", "deployment"]
},
{
type: "mcq",
q: "Installing IPSec on every device gives end-to-end protection at high management cost on large networks, while installing it only on routers leaves router-to-device traffic unprotected. What deployment trade-off is this?",
options: [ "Device-wide versus router-only IPSec coverage", "TLS versus SSL versioning", "Stapling versus pinning", "Escrow versus destruction", "ECB versus CBC speed" ],
answer: 0,
explain: "Full-device coverage maximizes security effort-wide; router-only coverage protects just the external path.",
tags: ["ipsec", "deployment"]
},
{
type: "mcq",
q: "Which protocol secures HTTP browser-to-server communication as plain HTTP carried over TLS or SSL, uses port 443 instead of port 80, and appears as https:// in the URL?",
options: [ "Secure Shell", "Secure Real-time Transport Protocol", "Online Certificate Status Protocol", "Hypertext Transport Protocol Secure (HTTPS)", "Secure Hypertext Transport Protocol (SHTTP)" ],
answer: 3,
explain: "HTTPS is HTTP over TLS/SSL on port 443.",
tags: ["https", "definition"]
},
{
type: "mcq",
q: "An older HTTP cryptographic protocol proved less secure than HTTPS and is now obsolete. Which protocol is this?",
options: [ "Internet Protocol Security", "Secure Hypertext Transport Protocol (SHTTP)", "Hypertext Transport Protocol Secure", "Secure Shell", "Transport Layer Security" ],
answer: 1,
explain: "SHTTP is the obsolete less-secure HTTP cryptographic protocol.",
tags: ["shttp", "obsolete"]
},
{
type: "mcq",
q: "Browsers once showed a prominent green padlock for secure connections but now mostly show a gray padlock and warn only when a connection is not secure. What changed in browser security indicators?",
options: [ "Browsers stopped using TLS entirely", "Browsers began issuing their own root certificates", "Browsers removed all revocation checking", "Browsers replaced HTTPS with SHTTP", "Emphasis shifted from positive secure signals to warnings for insecure connections as HTTPS became widespread" ],
answer: 4,
explain: "Like a car dashboard quiet when all is well, browsers now flag attention-needed insecure states.",
tags: ["https", "indicators"]
},
{
type: "mcq",
q: "An administrator needs an encrypted Linux/UNIX command-line alternative to Telnet for remote access, with both ends authenticated by certificate, passwords encrypted, and support for secure backups. Which protocol fits?",
options: [ "Simple Mail Transfer Protocol", "Trivial File Transfer Protocol", "Secure Shell (SSH)", "Secure Hypertext Transport Protocol", "Online Certificate Status Protocol" ],
answer: 2,
explain: "SSH is the encrypted Telnet alternative with mutual authentication and encrypted passwords.",
tags: ["ssh", "definition"]
},
{
type: "mcq",
q: "Multipurpose Internet Mail Extensions describes how an electronic message is organized; its secure variant adds encryption information and a digital certificate to the body for signed and encrypted mail. Which secure variant is this?",
options: [ "Secure/Multipurpose Internet Mail Extensions (S/MIME)", "Secure Real-time Transport Protocol", "Secure Hypertext Transport Protocol", "Internet Protocol Security", "Transport Layer Security" ],
answer: 0,
explain: "S/MIME secures email just as MIME structures it.",
tags: ["smime", "definition"]
},
{
type: "mcq",
q: "Voice over IP conversations need message authentication and confidentiality added to Real-Time Transport Protocol streams. Which secure extension provides this?",
options: [ "Secure Hypertext Transport Protocol", "Online Certificate Status Protocol", "Certificate Practice Statement", "Secure Real-time Transport Protocol (SRTP)", "Secure/Multipurpose Internet Mail Extensions" ],
answer: 3,
explain: "SRTP protects VoIP over RTP the way S/MIME protects email.",
tags: ["srtp", "definition"]
},
{
type: "mcq",
q: "A cryptographic key is a random bit string fed into an algorithm to transform plaintext to ciphertext and back, serving as input to hash, symmetric, and asymmetric algorithms. How does it differ from a password?",
options: [ "Passwords are never secret", "Keys are used by hardware or software running the algorithm and need not be human-readable, while passwords are made to be created and remembered by humans", "Keys must be spoken aloud but passwords must not", "Keys are always shorter than passwords", "Keys cannot be random" ],
answer: 1,
explain: "Keys serve machines and can be long random values; passwords serve human memory.",
tags: ["key", "password"]
},
{
type: "mcq",
q: "Three characteristics determine a key's resiliency to attack: unpredictability of values, authorized lifetime, and bit size. What are these three called?",
options: [ "Stapling, pinning, and chaining", "Padding, framing, and squeezing", "Port, protocol, and address", "User, group, and owner", "Randomness, cryptoperiod, and key length" ],
answer: 4,
explain: "Key strength rests on randomness, cryptoperiod, and key length.",
tags: ["key-strength", "characteristics"]
},
{
type: "mcq",
q: "Using a 26-character alphabet, a key of length 3 has a key space of 26^3 = 17,576 values, needing about 8,788 tries on average, while length 4 gives 456,976 values and about 228,488 average tries. What does key space mean, and what does the example prove?",
options: [ "The number of users sharing a key; more users mean more safety", "The age of a key; older keys are stronger", "All possible values for a key; small length increases sharply raise brute-force effort", "The disk space keys occupy; longer keys compress better", "The network path keys travel; more hops mean more security" ],
answer: 2,
explain: "Key space is the full value set; on average half must be searched, so length growth multiplies work.",
tags: ["key-space", "math"]
},
{
type: "mcq",
q: "In 1883 Auguste Kerckhoffs published six design standards for military ciphers, including that secrecy of the system must not be required and compromise must not be a problem. How is this applied in modern cryptography?",
options: [ "By separating public algorithms from private keys: algorithms are public while keys stay private", "By keeping both algorithms and keys permanently secret", "By publishing private keys openly", "By changing algorithms daily and reusing keys forever", "By banning public security review" ],
answer: 0,
explain: "Kerckhoffs's principle holds that systems must survive enemy capture of the method; only keys remain secret.",
tags: ["kerckhoffs", "principle"]
},
{
type: "mcq",
q: "Historically, hiding how encryption devices worked failed because military users all needed to know the system, so too many people knew the secret. By contrast, keeping one password confidential may need only one person. What lesson does this teach about secret algorithms?",
options: [ "Public algorithms are always broken", "Keys should be published", "Encryption should be avoided", "Concealing an algorithm does not create strong security; widespread use makes secrecy impractical", "Longer passwords always fail" ],
answer: 3,
explain: "Algorithm secrecy cannot scale; Kerckhoffs instead keeps keys secret and algorithms public.",
tags: ["secret-algorithms", "definition"]
},
{
type: "mcq",
q: "Plaintext is split into fixed-length blocks for a cipher that encrypts one whole block at a time. Which statement about block cipher modes of operation is correct?",
options: [ "Modes convert ciphertext back to cleartext automatically", "A block cipher mode of operation specifies how a block cipher handles blocks using a symmetric-key algorithm", "A block cipher mode specifies how stream ciphers handle streams", "Modes apply only to hash digests", "Modes eliminate the need for keys" ],
answer: 1,
explain: "Modes define block handling for confidentiality, authentication, or combined services.",
tags: ["block-modes", "definition"]
},
{
type: "mcq",
q: "A basic block-cipher mode encrypts each plaintext block independently, so identical plaintext blocks yield identical ciphertext blocks, exposing repetition that attackers can exploit by modifying or reshuffling blocks. Which mode is this, and what is the verdict on it?",
options: [ "Cipher Block Chaining, recommended for all uses", "Counter mode, immune to desynchronization", "Galois/Counter Mode, lacking authentication", "Cipher Feedback, requiring no key", "Electronic Code Book (ECB), not considered suitable for use" ],
answer: 4,
explain: "ECB's independent deterministic blocks leak patterns, like code words from a codebook; it should be avoided.",
tags: ["block-modes", "ecb"]
},
{
type: "mcq",
q: "Each ciphertext block is fed back into encryption of the next plaintext block, with every plaintext block XORed with the previous ciphertext block before encryption, so output depends on history as well as key and data. Which mode is this?",
options: [ "Key escrow", "OCSP stapling", "Cipher Block Chaining (CBC)", "Electronic Code Book", "Counter" ],
answer: 2,
explain: "CBC chains blocks through feedback and XOR, making it harder to break than ECB.",
tags: ["block-modes", "cbc"]
},
{
type: "mcq",
q: "Sender and receiver share a counter that calculates a fresh value for each exchanged ciphertext block, but both ends must keep it synchronized. Which mode is this?",
options: [ "Counter (CTR)", "Electronic Code Book", "Cipher Block Chaining", "Key escrow", "OCSP stapling" ],
answer: 0,
explain: "CTR encrypts counter values; its weakness is the synchronization requirement.",
tags: ["block-modes", "ctr"]
},
{
type: "mcq",
q: "A mode encrypts plaintext while computing a message authentication code proving sender origin and untampered transit, uses a counter like CTR, and adds a plaintext string carrying network addresses and parameters. Which mode and extra string are these?",
options: [ "Cipher Block Chaining with a sponge", "Counter with a checksum", "Key escrow with a counter", "Galois/Counter Mode (GCM) with additional authentication data (AAD)", "Electronic Code Book with a codebook" ],
answer: 3,
explain: "GCM combines encryption with a MAC and binds AAD such as protocol addresses into the authentication.",
tags: ["block-modes", "gcm"]
},
{
type: "multi",
q: "Which items are normally contained in a digital certificate? Select all that apply.",
options: ["Owner's name or alias", "Owner's public key", "Issuer's name and digital signature", "Certificate serial number and expiration date", "Owner's private key"],
answer: [0, 1, 2, 3],
explain: "Certificates bind identity to the public key with issuer signature, serial, and validity; the private key is never included.",
tags: ["digital-certificate", "contents"]
},
{
type: "multi",
q: "Which methods can authenticate a person requesting a digital certificate? Select all that apply.",
options: ["Email address verification", "Documents such as a birth certificate or employee badge", "In-person appearance with a government photo ID", "Anonymous self-assertion with no evidence", "Guessing the CA's private key"],
answer: [0, 1, 2],
explain: "The module lists email, documentary evidence, and in-person government-ID proof as authentication means.",
tags: ["csr", "authentication"]
},
{
type: "multi",
q: "Which statements about certificate revocation checking are correct? Select all that apply.",
options: ["CRLs list revoked serial numbers for lookup", "OCSP performs real-time per-certificate lookups via a responder", "OCSP stapling lets the server attach a signed time-stamped response to the handshake", "Revoked certificates never need publication", "Browsers all still rely solely on live OCSP lookups"],
answer: [0, 1, 2],
explain: "CRL, OCSP, and stapling are the described mechanisms; modern browsers also push harvested revocation lists rather than using live lookups alone.",
tags: ["revocation", "crl-ocsp"]
},
{
type: "multi",
q: "Which statements about certificate chains and roots are correct? Select all that apply.",
options: ["Each certificate is signed by the next higher certified entity toward the root", "The root certificate is self-signed with no higher authority", "The user certificate is the chain endpoint", "The root certificate is the chain endpoint", "The CRL signs each certificate in the chain"],
answer: [0, 1, 2],
explain: "Trust traces upward to the self-signed root; the user certificate terminates the path.",
tags: ["chaining", "root"]
},
{
type: "multi",
q: "Which statements correctly distinguish PKI trust models? Select all that apply.",
options: ["Hierarchical uses one master root CA", "Distributed uses multiple CAs that can delegate to intermediates", "Bridge links different trust structures without issuing end certificates", "Web of trust relies on a central CA", "Hierarchical uses no CA at all"],
answer: [0, 1, 2],
explain: "Only the web-of-trust option is wrong: it uses no central third party.",
tags: ["trust-models", "comparison"]
},
{
type: "multi",
q: "Which key-handling procedures match their descriptions? Select all that apply.",
options: ["Escrow: third party manages split encrypted key halves", "Revocation: permanent invalidation before expiration, never reinstated", "Suspension: temporary disablement with later reinstatement possible", "Destruction: total removal of keys and identity data with no audit remainder", "Creation: temporary disablement with later reinstatement possible"],
answer: [0, 1, 2, 3],
explain: "All four pairings match the module's procedure definitions.",
tags: ["key-management", "procedures"]
},
{
type: "tf",
q: "A digital signature alone establishes the true real-world identity of the sender without any trusted third party.",
answer: false,
explain: "A signature proves private-key control only; binding the key to an identity needs a trusted third party such as a certificate issuer.",
tags: ["digital-signature", "identity"]
},
{
type: "tf",
q: "Root digital certificates are self-signed and depend on no higher-level authority.",
answer: true,
explain: "With no superior authority, the CA signs the root with its own key.",
tags: ["root-certificate", "self-signed"]
},
{
type: "tf",
q: "SSL and TLS are interchangeable names for the same protocol and can be written together without distinction.",
answer: false,
explain: "SSL is deprecated and replaced by TLS; they are different protocols.",
tags: ["tls", "ssl"]
},
{
type: "tf",
q: "IPSec tunnel mode encrypts the entire original packet including its header, while transport mode encrypts only the data portion.",
answer: true,
explain: "Tunnel wraps header plus payload with new headers; transport leaves the header visible for routing.",
tags: ["ipsec", "modes"]
},
{
type: "tf",
q: "A block cipher mode of operation specifies how stream ciphers should handle streams.",
answer: false,
explain: "It specifies how a block cipher handles blocks, not how stream ciphers handle streams.",
tags: ["block-modes", "definition"]
},
{
type: "tf",
q: "Under Kerckhoffs's principle, cryptographic algorithms may be public as long as keys remain private.",
answer: true,
explain: "Systems must not require secrecy of the method; security rests on secret keys.",
tags: ["kerckhoffs", "principle"]
},
{
type: "fill",
q: "What is the publicly accessible centralized directory of digital certificates called?",
answer: "Certificate repository",
accepts: ["CR", "certificate repository (CR)"],
explain: "A certificate repository (CR) is the public directory used to view certificate status.",
tags: ["repository", "acronym"]
},
{
type: "fill",
q: "Which protocol performs a real-time revocation lookup for a single certificate through a trusted responder?",
answer: "Online Certificate Status Protocol",
accepts: ["OCSP"],
explain: "OCSP queries a responder such as the CA for one certificate's status.",
tags: ["ocsp", "acronym"]
},
{
type: "fill",
q: "Which single certificate covers a domain and all its first-level subdomains, such as *.example.com?",
answer: "Wildcard",
accepts: ["Wildcard certificate", "wildcard digital certificate"],
explain: "A wildcard certificate validates the main domain and its subdomains.",
tags: ["wildcard", "definition"]
},
{
type: "fill",
q: "Which certificate type allows one certificate to list multiple host names and cover multiple IP addresses?",
answer: "Subject Alternative Name",
accepts: ["SAN", "SAN certificate"],
explain: "A SAN certificate carries multiple names and addresses, avoiding separate certificates and bindings.",
tags: ["san", "definition"]
},
{
type: "fill",
q: "Which widely used certificate format, version 3, standardizes fields such as validity, identity, keys, issuer signature, and common name?",
answer: "X.509",
accepts: ["X.509 Version 3", "X509"],
explain: "X.509 Version 3 is the accepted certificate format described.",
tags: ["x509", "format"]
},
{
type: "match",
q: "Match each certificate-management term to its role.",
pairs: [
{ item: "Registration authority (RA)", match: "Verifies applicant credentials" },
{ item: "Intermediate CA", match: "Processes requests on behalf of the CA" },
{ item: "Certificate authority (CA)", match: "Party responsible for digital certificates" },
{ item: "Certificate repository (CR)", match: "Public directory for viewing certificate status" }
],
explain: "Applicants prove identity to the RA, intermediates process for the CA, and the CR publishes certificates for status checks.",
tags: ["csr", "management"]
},
{
type: "match",
q: "Match each revocation concept to its description.",
pairs: [
{ item: "CRL", match: "List of revoked serial numbers queried by number" },
{ item: "OCSP", match: "Request-response real-time lookup for one certificate" },
{ item: "OCSP stapling", match: "Server attaches a signed time-stamped response to the handshake" },
{ item: "Soft-fail", match: "Browser proceeds when the responder cannot be reached" }
],
explain: "CRLs publish lists, OCSP answers live queries, stapling front-loads the response, and soft-fail describes ignored checks.",
tags: ["revocation", "ocsp-crl"]
},
{
type: "match",
q: "Match each browser to its revocation approach.",
pairs: [
{ item: "Google Chrome", match: "CRLSet pushed through software updates" },
{ item: "Mozilla Firefox", match: "OneCRL pushed through updates, OCSP query optional" },
{ item: "Apple Safari", match: "Apple-collected revocations with OCSP confirmation" },
{ item: "Microsoft Edge", match: "Relies on the Windows server-certificate revocation listing" }
],
explain: "Each vendor harvests or pushes CA revocation data rather than depending only on live lookups.",
tags: ["browser-revocation", "comparison"]
},
{
type: "match",
q: "Match each domain certificate type to its coverage.",
pairs: [
{ item: "Domain validation (DV)", match: "Confirms control of the domain only" },
{ item: "Extended Validation (EV)", match: "Extensive business-legitimacy verification" },
{ item: "Wildcard", match: "One domain plus all its subdomains" },
{ item: "Subject Alternative Name (SAN)", match: "Multiple host names and IP addresses in one certificate" }
],
explain: "DV is minimal, EV is rigorous, wildcard spans subdomains, and SAN spans names and addresses.",
tags: ["domain-certificates", "comparison"]
},
{
type: "match",
q: "Match each specialized certificate to its purpose.",
pairs: [
{ item: "Machine/computer certificate", match: "Proves device identity in a network transaction" },
{ item: "Code-signing certificate", match: "Proves software came from the signer unaltered" },
{ item: "Email certificate", match: "Signs and encrypts email messages" },
{ item: "X.509 common name", match: "Names the protected device, not the URL" }
],
explain: "Devices, software publishers, and mail users each use tailored certificates under the X.509 format.",
tags: ["certificates", "types"]
},
{
type: "match",
q: "Match each PKI trust model to its structure.",
pairs: [
{ item: "Hierarchical", match: "One master root CA signs the hierarchy" },
{ item: "Distributed", match: "Multiple CAs with delegation to intermediates" },
{ item: "Bridge", match: "Hub linking trust systems without issuing end certificates" },
{ item: "Web of trust", match: "No third party; users sign one another's certificates" }
],
explain: "One root, many CAs, a linking hub, or no center at all distinguish the four models.",
tags: ["trust-models", "comparison"]
},
{
type: "match",
q: "Match each PKI governance or life-cycle item to its meaning.",
pairs: [
{ item: "Certificate policy (CP)", match: "Published baseline rules for PKI operations" },
{ item: "Certificate Practice Statement (CPS)", match: "Technical detail of CA registration, issuance, and protection" },
{ item: "Object identifier (OID)", match: "Dotted hierarchical number naming an X.509 object" },
{ item: "Creation stage", match: "Identity proofing, CA signing, and optional publication" }
],
explain: "The CP governs, the CPS implements, OIDs name objects, and creation starts the life cycle.",
tags: ["pki-management", "life-cycle"]
},
{
type: "match",
q: "Match each key-handling procedure to its effect.",
pairs: [
{ item: "Escrow", match: "Third party holds split encrypted key halves" },
{ item: "Revocation", match: "Permanent invalidation, never reinstated" },
{ item: "Suspension", match: "Temporary disablement with reinstatement possible" },
{ item: "Destruction", match: "Complete removal of keys and identity data" }
],
explain: "Escrow safeguards, revocation ends, suspension pauses, and destruction erases.",
tags: ["key-management", "procedures"]
},
{
type: "match",
q: "Match each IPSec element to its function.",
pairs: [
{ item: "Authentication Header (AH)", match: "Authenticates source and packet integrity" },
{ item: "Encapsulating Security Payload (ESP)", match: "Encrypts contents, supports sender authentication" },
{ item: "ISAKMP/Oakley", match: "Generates keys and authenticates users" },
{ item: "Transport mode", match: "Encrypts payload only, header stays visible" }
],
explain: "AH authenticates, ESP encrypts, ISAKMP manages keys, and transport mode preserves routing headers.",
tags: ["ipsec", "components"]
},
{
type: "match",
q: "Match each secure protocol to what it protects.",
pairs: [
{ item: "HTTPS", match: "HTTP browser-server traffic over TLS on port 443" },
{ item: "SSH", match: "Encrypted remote-computer command access" },
{ item: "S/MIME", match: "Signed and encrypted email message bodies" },
{ item: "SRTP", match: "Authenticated and confidential VoIP over RTP" }
],
explain: "Each protocol applies cryptography to one traffic class: web, shell, mail, or voice.",
tags: ["protocols", "comparison"]
},
{
type: "match",
q: "Match each block cipher mode to its behavior.",
pairs: [
{ item: "ECB", match: "Independent per-block encryption leaking repeated patterns" },
{ item: "CBC", match: "Each plaintext block XORed with prior ciphertext before encryption" },
{ item: "CTR", match: "Counter-derived values requiring synchronized ends" },
{ item: "GCM", match: "Encryption plus authentication code with additional authentication data" }
],
explain: "ECB stands alone, CBC chains, CTR counts, and GCM authenticates.",
tags: ["block-modes", "comparison"]
},
{
type: "match",
q: "Match each key-strength idea to its meaning.",
pairs: [
{ item: "Randomness", match: "Unpredictable values frustrating analysis" },
{ item: "Cryptoperiod", match: "Authorized key lifetime bounding exposure" },
{ item: "Key space", match: "All possible values, searched halfway on average" },
{ item: "Kerckhoffs's principle", match: "Algorithms public, keys private" }
],
explain: "Strength combines unpredictability, limited lifetime, large search space, and public-method discipline.",
tags: ["key-strength", "comparison"]
}
]
});
