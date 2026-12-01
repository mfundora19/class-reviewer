window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 4: Advanced Cryptography",
items: [
{
front: "Digital signature in one sentence?",
back: "A message digest encrypted with the sender's private key; the recipient decrypts it with the sender's public key to verify origin.",
tags: ["security-plus", "signature"]
},
{
front: "Why can anyone encrypt to Alice yet signatures still matter?",
back: "Anyone with Alice's public key can encrypt, so encryption alone never proves who sent a message.",
tags: ["security-plus", "signature"]
},
{
front: "Imposter-public-key attack in one sentence?",
back: "An attacker substitutes her own key pair for the real sender's, signs a forged message, and fools a recipient who trusts the wrong public key.",
tags: ["security-plus", "imposter"]
},
{
front: "Digital certificate in one sentence?",
back: "A trusted-third-party-signed container binding a user's identity to a public key after identity verification.",
tags: ["security-plus", "certificate"]
},
{
front: "Typical digital certificate contents?",
back: "Owner name, owner public key, issuer name, issuer signature, serial number, expiration date, plus optional contact details.",
tags: ["security-plus", "certificate"]
},
{
front: "What never belongs in a digital certificate?",
back: "The owner's private key, which must stay confidential with its owner.",
tags: ["security-plus", "certificate"]
},
{
front: "How does attaching a certificate defeat imposter keys?",
back: "The recipient checks the trusted issuer's signature and relies on the verified identity-to-key binding.",
tags: ["security-plus", "certificate"]
},
{
front: "Certificate signing request (CSR) generation?",
back: "Create a key pair, complete an identity request, attach the public key, and submit it for verification and CA signing.",
tags: ["security-plus", "csr"]
},
{
front: "Registration authority (RA) role?",
back: "Verifies the certificate applicant's credentials before the request goes to an intermediate CA.",
tags: ["security-plus", "ra"]
},
{
front: "Intermediate CA role?",
back: "Subordinate entity that processes certificate requests and verifies identities on behalf of the CA.",
tags: ["security-plus", "intermediate-ca"]
},
{
front: "Certificate authority (CA) role?",
back: "The party responsible for digital certificates, including signing and issuance.",
tags: ["security-plus", "ca"]
},
{
front: "Three ways applicants prove identity for certificates?",
back: "Email address alone, documents such as a birth certificate or badge, or in-person proof with a government photo ID.",
tags: ["security-plus", "authentication"]
},
{
front: "Certificate repository (CR)?",
back: "A publicly accessible centralized directory of digital certificates for viewing certificate status.",
tags: ["security-plus", "repository"]
},
{
front: "Why revoke certificates before expiration?",
back: "Needs end, details change, or private keys are stolen; thieves could otherwise impersonate owners or issue trusted certificates.",
tags: ["security-plus", "revocation"]
},
{
front: "Certificate revocation list (CRL)?",
back: "A list of revoked certificate serial numbers, queryable by number or pushed through OS and browser updates.",
tags: ["security-plus", "crl"]
},
{
front: "Online Certificate Status Protocol (OCSP)?",
back: "A request-response protocol doing real-time status lookup for one certificate via a trusted OCSP responder.",
tags: ["security-plus", "ocsp"]
},
{
front: "OCSP stapling?",
back: "The server periodically fetches a signed time-stamped OCSP response and staples it into the TLS handshake for browsers to evaluate.",
tags: ["security-plus", "ocsp-stapling"]
},
{
front: "OCSP soft-fail?",
back: "When the browser cannot reach the responder, it receives a network error and proceeds with the revocation check ignored.",
tags: ["security-plus", "ocsp"]
},
{
front: "Chrome CRLSet?",
back: "Revoked certificates found in CA-published CRLs are pushed to Chrome through software updates.",
tags: ["security-plus", "crlset"]
},
{
front: "Firefox OneCRL?",
back: "CA-revoked intermediate lists pushed through Firefox updates; Firefox can also query OCSP responders.",
tags: ["security-plus", "onecrl"]
},
{
front: "Apple/Safari revocation approach?",
back: "Apple collects CA revocations for device retrieval; Safari runs an OCSP check when a revoked-certificate request occurs.",
tags: ["security-plus", "safari"]
},
{
front: "Edge revocation approach?",
back: "Windows checks server-certificate revocation and Edge relies on that OS listing.",
tags: ["security-plus", "edge"]
},
{
front: "Certificate chaining?",
back: "A path from the user certificate through intermediate certificates to a trusted root, each signed by the next higher entity.",
tags: ["security-plus", "chaining"]
},
{
front: "Root digital certificate?",
back: "A CA-created top-level certificate with no higher authority, self-signed, anchoring trust as the root of trust.",
tags: ["security-plus", "root"]
},
{
front: "Root of trust?",
back: "The highest trusted CA level to which certificate trust is traced.",
tags: ["security-plus", "root-of-trust"]
},
{
front: "Chain endpoint versus chain anchor?",
back: "The user certificate is the endpoint; the self-signed root certificate is the anchor.",
tags: ["security-plus", "chaining"]
},
{
front: "Let's Encrypt in one sentence?",
back: "A free automated open CA created in 2016 by the Internet Security Research Group to secure the web.",
tags: ["security-plus", "lets-encrypt"]
},
{
front: "Three certificate distribution methods?",
back: "Operating-system updates, web-browser updates, and pinning a certificate inside the app that uses it.",
tags: ["security-plus", "distribution"]
},
{
front: "Certificate pinning?",
back: "Hard-coding a digital certificate inside the app or program that uses it, common in messaging apps.",
tags: ["security-plus", "pinning"]
},
{
front: "Why keep the root CA offline?",
back: "A compromised root taints every intermediate and certificate below it, so it stays powered down except for rare tasks.",
tags: ["security-plus", "root-ca"]
},
{
front: "Four-step certificate key exchange?",
back: "ClientHello, ServerHello plus certificate, ClientKeyExchange with encrypted pre-master secret, then matching master secrets and session keys.",
tags: ["security-plus", "handshake"]
},
{
front: "Pre-master secret versus master secret versus session keys?",
back: "The browser's random pre-master secret seeds an identical master secret on both ends, which produces symmetric session keys.",
tags: ["security-plus", "handshake"]
},
{
front: "Domain validation (DV) certificate?",
back: "Verifies control of a domain only, not the trustworthiness of its people; often automated, cheap, or free.",
tags: ["security-plus", "dv"]
},
{
front: "Extended Validation (EV) certificate?",
back: "Requires an issuer audit plus legal existence, address, operational presence, domain control, and officer-signed application checks.",
tags: ["security-plus", "ev"]
},
{
front: "Wildcard certificate?",
back: "Validates one main domain and all its subdomains, such as *.example.com covering www, mail, and ftp.",
tags: ["security-plus", "wildcard"]
},
{
front: "Subject Alternative Name (SAN) certificate?",
back: "Lists multiple host names and can cover multiple IP addresses in one certificate, simplifying server configuration.",
tags: ["security-plus", "san"]
},
{
front: "Machine/computer certificate?",
back: "Verifies a device's identity in a network transaction, such as an authorized printer; devices may self-sign them.",
tags: ["security-plus", "machine"]
},
{
front: "Code-signing certificate?",
back: "Lets a developer sign software to prove origin and integrity; installers show Verified publisher instead of Publisher: Unknown.",
tags: ["security-plus", "code-signing"]
},
{
front: "Email certificate?",
back: "Allows signing and encrypting email, typically requiring only the user's name and address.",
tags: ["security-plus", "email"]
},
{
front: "X.509 Version 3?",
back: "The widely accepted certificate format with validity, identity, keys, issuer signature, and common name fields.",
tags: ["security-plus", "x509"]
},
{
front: "X.509 common name (CN)?",
back: "Identifies the protected device such as www.example.com or *.example.com; it is not the https:// URL.",
tags: ["security-plus", "cn"]
},
{
front: "X.509 storage forms?",
back: "Binary .cer files or Base64 binary-to-text encoding presenting binary data as ASCII text.",
tags: ["security-plus", "x509"]
},
{
front: "Public Key Infrastructure (PKI)?",
back: "Software, hardware, processes, procedures, and policies for creating, managing, distributing, using, storing, and revoking certificates at scale.",
tags: ["security-plus", "pki"]
},
{
front: "PKI goal in one sentence?",
back: "Establish identity of people, devices, and services to control access, protect data, and provide accountability.",
tags: ["security-plus", "pki"]
},
{
front: "Direct trust?",
back: "Trust from personally knowing someone, such as recognizing a person handing over a certificate.",
tags: ["security-plus", "trust"]
},
{
front: "Third-party trust?",
back: "Two parties trust each other because both trust a common intermediary, like litigants trusting a judge.",
tags: ["security-plus", "trust"]
},
{
front: "Web of trust?",
back: "No third party; users exchange certificates directly and sign one another's, a less secure model.",
tags: ["security-plus", "web-of-trust"]
},
{
front: "Hierarchical trust model?",
back: "One master root CA signs the hierarchy; efficient but its compromise ruins everything and work can backlog.",
tags: ["security-plus", "hierarchical"]
},
{
front: "Distributed trust model?",
back: "Multiple CAs sign certificates and delegate to intermediates; one loss compromises only its certificates; underlies most Internet use.",
tags: ["security-plus", "distributed"]
},
{
front: "Bridge trust model?",
back: "One hub CA links hierarchical and distributed systems without issuing end certificates itself.",
tags: ["security-plus", "bridge"]
},
{
front: "Certificate policy (CP)?",
back: "Published baseline rules for PKI operations: CA, intermediate, user, confidentiality, operational, and training obligations.",
tags: ["security-plus", "cp"]
},
{
front: "Certificate Practice Statement (CPS)?",
back: "Technical companion to the CP detailing registration, issuance, revocation, controls, key generation, installation, and private-key protection.",
tags: ["security-plus", "cps"]
},
{
front: "Object identifier (OID)?",
back: "A dotted hierarchical number such as 1.2.840.113585 naming an object in X.509, including policies via Extended Key Usage.",
tags: ["security-plus", "oid"]
},
{
front: "Certificate life-cycle stages?",
back: "Creation, suspension, revocation, and expiration.",
tags: ["security-plus", "life-cycle"]
},
{
front: "Certificate creation stage?",
back: "Positive identity proofing, CA signing-key application, local retention, and optional public-directory publication.",
tags: ["security-plus", "creation"]
},
{
front: "Certificate suspension?",
back: "Temporary invalidation, such as during employee leave, with possible reinstatement or later revocation.",
tags: ["security-plus", "suspension"]
},
{
front: "Certificate revocation?",
back: "Permanent pre-expiration invalidation for loss or compromise, recorded with timestamp on the CA-signed CRL.",
tags: ["security-plus", "revocation"]
},
{
front: "Certificate expiration?",
back: "Normal end of validity; the certificate cannot authenticate afterward and fresh issuance is required.",
tags: ["security-plus", "expiration"]
},
{
front: "Software versus hardware key storage?",
back: "Software keeps private keys on the local system, exposed to OS flaws; hardware uses specialized devices, smart cards, or tokens.",
tags: ["security-plus", "key-storage"]
},
{
front: "Separate key pairs for encryption versus signing?",
back: "One pair may encrypt with a backed-up public key while a second pair signs only and its public key is never backed up.",
tags: ["security-plus", "key-usage"]
},
{
front: "Key escrow with trade-off?",
back: "A trusted third party holds a private key split into encrypted halves; it prevents loss but reconstructed copies may be attacked.",
tags: ["security-plus", "escrow"]
},
{
front: "Key expiration benefit?",
back: "Keys stop working after their lifetime, limiting how long a stolen key decrypts messages or faces cryptanalysis.",
tags: ["security-plus", "expiration"]
},
{
front: "Key renewal risk?",
back: "Reusing the same pair instead of generating a new one increases exposure to theft or misuse.",
tags: ["security-plus", "renewal"]
},
{
front: "Key revocation properties?",
back: "Permanent pre-expiration invalidation, such as on termination; the CA is notified, the CRL updated, and it can never be reinstated.",
tags: ["security-plus", "revocation"]
},
{
front: "Key recovery agent (KRA)?",
back: "A highly trusted person designated to recover archived certificates holding private keys when users are unavailable.",
tags: ["security-plus", "kra"]
},
{
front: "M-of-N control?",
back: "An encrypted private key split into overlapping parts across an N group; a smaller M subset must agree to reconstruct it.",
tags: ["security-plus", "m-of-n"]
},
{
front: "Key suspension versus revocation?",
back: "Suspension is temporary and reinstatable, such as during medical leave; revocation is permanent.",
tags: ["security-plus", "suspension"]
},
{
front: "Key destruction?",
back: "Complete removal of all keys and user identification from the CA, leaving no audit remainder.",
tags: ["security-plus", "destruction"]
},
{
front: "Tunneling versus encapsulation?",
back: "Tunneling is the full encapsulate-transmit-de-encapsulate process; encapsulation adds the outer header and is only one step.",
tags: ["security-plus", "tunneling"]
},
{
front: "Why leave routing headers unencrypted?",
back: "Routers lack decryption keys and could not forward fully encrypted packets, so encrypted data rides inside routable headers.",
tags: ["security-plus", "tunneling"]
},
{
front: "SSL versus TLS?",
back: "SSL was Netscape's vulnerable 1994 protocol; TLS replaced it and they must not be called interchangeable.",
tags: ["security-plus", "tls"]
},
{
front: "Three TLS 1.3 upgrades over 1.2?",
back: "Dropped MD5 and SHA-224, required Perfect Forward Secrecy for public-key exchange, and encrypted post-ServerHello handshake messages.",
tags: ["security-plus", "tls13"]
},
{
front: "Parse TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256?",
back: "TLS protocol, ephemeral elliptic-curve Diffie-Hellman exchange, AES-128 in GCM, and SHA-256 hashing.",
tags: ["security-plus", "cipher-suite"]
},
{
front: "Cipher suite?",
back: "A named combination of TLS encryption, authentication, and MAC algorithms negotiated in the handshake.",
tags: ["security-plus", "cipher-suite"]
},
{
front: "IPSec in one sentence?",
back: "A framework of protocols, encryption, authentication, and key-management algorithms securing each IP packet in a session.",
tags: ["security-plus", "ipsec"]
},
{
front: "IPSec transparency meaning?",
back: "Applications, users, and local software need no changes, retraining, or rewrites to run under IPSec.",
tags: ["security-plus", "ipsec"]
},
{
front: "IPSec AH versus ESP versus ISAKMP/Oakley?",
back: "AH authenticates source and integrity, ESP encrypts contents plus sender authentication, and ISAKMP/Oakley manages keys with certificate-backed authentication.",
tags: ["security-plus", "ipsec"]
},
{
front: "IPSec transport versus tunnel mode?",
back: "Transport encrypts only the payload for routability; tunnel encrypts header plus payload into a new packet for network-to-network links.",
tags: ["security-plus", "ipsec"]
},
{
front: "Why call IPSec more robust than TLS?",
back: "Protecting IP, the basis of the other TCP/IP protocols, protects all traffic above it, beyond TLS web, file-sharing, and email coverage.",
tags: ["security-plus", "ipsec"]
},
{
front: "Bump in the wire (BITW)?",
back: "A hardware device adding IPSec to outbound data and removing it inbound, used for legacy network equipment.",
tags: ["security-plus", "bitw"]
},
{
front: "Bump in the stack (BITS)?",
back: "An IPSec layer between IP and the Data Link layer securing passing data, used for legacy hosts.",
tags: ["security-plus", "bits"]
},
{
front: "HTTPS in one sentence?",
back: "Plain HTTP carried over TLS or SSL on port 443, shown as https:// rather than port-80 http://.",
tags: ["security-plus", "https"]
},
{
front: "SHTTP fate?",
back: "An older less-secure HTTP cryptographic protocol, now obsolete next to HTTPS.",
tags: ["security-plus", "shttp"]
},
{
front: "SSH in one sentence?",
back: "An encrypted certificate-authenticated Linux/UNIX command-line Telnet alternative with encrypted passwords and secure-backup use.",
tags: ["security-plus", "ssh"]
},
{
front: "S/MIME versus MIME?",
back: "MIME organizes message structure; S/MIME adds encryption data and certificates for signed and encrypted email.",
tags: ["security-plus", "smime"]
},
{
front: "SRTP in one sentence?",
back: "A secure extension adding authentication and confidentiality to VoIP carried over Real-Time Transport Protocol.",
tags: ["security-plus", "srtp"]
},
{
front: "Cryptographic key versus password?",
back: "Keys are random bit strings used by hardware or software and need not be readable; passwords are made for humans to create and remember.",
tags: ["security-plus", "key"]
},
{
front: "Three key-strength characteristics?",
back: "Randomness of values, cryptoperiod of authorized lifetime, and key length in bits.",
tags: ["security-plus", "key-strength"]
},
{
front: "Key space with the 26-letter example?",
back: "All possible key values: length 3 gives 17,576 with about 8,788 average tries; length 4 gives 456,976 with about 228,488 average tries.",
tags: ["security-plus", "key-space"]
},
{
front: "Kerckhoffs's principle applied?",
back: "Separated public algorithms from private keys: compromise of the method must not matter because only keys stay secret.",
tags: ["security-plus", "kerckhoffs"]
},
{
front: "Block cipher mode of operation?",
back: "A rule for how a block cipher handles fixed-length blocks with a symmetric-key algorithm, adding authentication or confidentiality services.",
tags: ["security-plus", "block-modes"]
},
{
front: "ECB weakness and verdict?",
back: "Independent per-block encryption repeats identical ciphertext for identical plaintext, inviting modification; unsuitable for use.",
tags: ["security-plus", "ecb"]
},
{
front: "CBC chaining rule?",
back: "Each plaintext block is XORed with the previous ciphertext block before encryption, so output depends on history.",
tags: ["security-plus", "cbc"]
},
{
front: "CTR weakness?",
back: "Both ends share a counter producing fresh values per block, but they must keep it synchronized.",
tags: ["security-plus", "ctr"]
},
{
front: "GCM plus AAD?",
back: "Counter-based encryption computing a message authentication code of sender origin and integrity, binding plaintext additional authentication data such as addresses.",
tags: ["security-plus", "gcm"]
}
]
});
