window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 3: Fundamentals of Cryptography",
items: [
{
front: "Steganography versus cryptography in one sentence?",
back: "Steganography hides the existence of a message in a carrier; cryptography hides the meaning so interceptors cannot read it.",
tags: ["security-plus", "steganography"]
},
{
front: "Greek wax-tablet example of steganography?",
back: "Invasion warning written in ink on wooden tablets, covered with wax bearing an innocuous message.",
tags: ["security-plus", "steganography"]
},
{
front: "Three carrier locations modern steganography uses?",
back: "File-header fields, spaces between metadata sections, and portions of a file holding content.",
tags: ["security-plus", "steganography"]
},
{
front: "Steganography as obfuscation plus two sibling forms?",
back: "Steganography hides existence; siblings are data masking (unintelligible copy) and tokenization (random token replaces sensitive data).",
tags: ["security-plus", "obfuscation"]
},
{
front: "Transposition with an example?",
back: "Rearranging letters, such as ran becoming arn; the recipient must know how to unscramble them.",
tags: ["security-plus", "transposition"]
},
{
front: "ROT13 substitution example?",
back: "Alphabet rotated 13 positions (A becomes N), so security becomes frphevgl; numbers can also substitute (A=1 gives 1804022017081924).",
tags: ["security-plus", "substitution"]
},
{
front: "XOR cipher rule?",
back: "Returns 1 when two bits differ and 0 when identical; encrypting security with flapjack is the example.",
tags: ["security-plus", "xor"]
},
{
front: "Plaintext, ciphertext, and cleartext?",
back: "Plaintext is unencrypted input to encryption; ciphertext is scrambled unreadable output; cleartext stays unencrypted in the clear.",
tags: ["security-plus", "terminology"]
},
{
front: "Cryptographic algorithm (cipher) and key?",
back: "The algorithm is public mathematical procedures; the key is the secret mathematical value that locks data.",
tags: ["security-plus", "algorithm"]
},
{
front: "What must stay secret when algorithms are public?",
back: "The individualized key; algorithms are designed to be public and well known.",
tags: ["security-plus", "key"]
},
{
front: "Confidentiality from cryptography?",
back: "Only authorized parties given the key can view the encrypted information.",
tags: ["security-plus", "confidentiality"]
},
{
front: "Integrity from cryptography?",
back: "Information stays correct; only authorized key holders can change it.",
tags: ["security-plus", "integrity"]
},
{
front: "Authentication and nonrepudiation from cryptography?",
back: "Authentication proves the sender is genuine; nonrepudiation proves the user acted and blocks later denial, as with a signed repair estimate.",
tags: ["security-plus", "authentication"]
},
{
front: "Repudiation versus nonrepudiation?",
back: "Repudiation is denial; nonrepudiation is the inability to deny, proven cryptographically.",
tags: ["security-plus", "nonrepudiation"]
},
{
front: "Security through obscurity and its flaw?",
back: "Protecting something only by keeping it unknown; flawed because secrecy cannot be kept from everyone indefinitely.",
tags: ["security-plus", "obscurity"]
},
{
front: "Guidance on proprietary military-grade ciphers?",
back: "Avoid them; unvetted secret algorithms likely hide flaws, so use publicly vetted competitive standards.",
tags: ["security-plus", "proprietary"]
},
{
front: "1470 cipher disk design and use span?",
back: "Two concentric plates with alphabets on each edge, turned to align letters; used almost 500 years including the U.S. Civil War.",
tags: ["security-plus", "cipher-disk"]
},
{
front: "Enigma machine design and role?",
back: "Keyboard plus disk scrambling unit plus lamp display board over Morse; Germany's primary World War II device.",
tags: ["security-plus", "enigma"]
},
{
front: "One-time pad (OTP) method and rule?",
back: "Hand-calculated pad combining plaintext with random key; recipient holds a pad copy; use once, then destroy; mathematically unbreakable.",
tags: ["security-plus", "otp"]
},
{
front: "OTP worked example: s plus c?",
back: "s is 19, pad c is 3: 19 + 3 - 1 = 21, giving u; results above 26 wrap to the alphabet start.",
tags: ["security-plus", "otp"]
},
{
front: "Stream cipher versus block cipher?",
back: "Stream replaces one character at a time; block manipulates an 8 to 16-byte block independently.",
tags: ["security-plus", "ciphers"]
},
{
front: "Which is more secure, stream or block, and why?",
back: "Block ciphers: output is more random and the cipher resets after each block; stream engines do not vary.",
tags: ["security-plus", "ciphers"]
},
{
front: "Sponge function in one sentence?",
back: "Takes any-length input, pads and absorbs it, and returns any requested output length.",
tags: ["security-plus", "sponge"]
},
{
front: "Hash algorithm and digest purpose?",
back: "One-way algorithm creating a unique digital fingerprint (digest) for comparison and integrity, not later decryption.",
tags: ["security-plus", "hashing"]
},
{
front: "Checksum versus hash?",
back: "Checksum verifies data and transmission errors; hash creates a unique fingerprint of the data.",
tags: ["security-plus", "hashing"]
},
{
front: "Four secure-hash characteristics?",
back: "Fixed size, unique (one-letter change gives a new digest), original (no forging a target hash), secure (irreversible).",
tags: ["security-plus", "hashing"]
},
{
front: "Sunday versus sunday digest example proves what?",
back: "Uniqueness: Sunday hashes to 0d716e73... while sunday gives 3464eb71..., an entirely different digest.",
tags: ["security-plus", "hashing"]
},
{
front: "MD family and MD5 status?",
back: "One of the earliest hash families; MD5 has serious weaknesses and is no longer suitable.",
tags: ["security-plus", "md5"]
},
{
front: "SHA-1 status?",
back: "Developed in 1993 and no longer considered suitable.",
tags: ["security-plus", "sha1"]
},
{
front: "SHA-2 family and number meanings?",
back: "Current secure standard with SHA-256, SHA-384, SHA-512; numbers are digest lengths in bits.",
tags: ["security-plus", "sha2"]
},
{
front: "SHA-3 origin and design goal?",
back: "2015 standard after eight years and 51 entries; designed to differ from earlier hashes against follow-on attacks.",
tags: ["security-plus", "sha3"]
},
{
front: "RipeMD design and versions?",
back: "Two independent parallel chains combined at the end; versions include RipeMD-160, 256, and 320 by digest bits.",
tags: ["security-plus", "ripemd"]
},
{
front: "Whirlpool traits?",
back: "Block-cipher hash for messages under 2^256 bits returning 512 bits; free and never patented.",
tags: ["security-plus", "whirlpool"]
},
{
front: "Bits-to-characters rule with SHA-256 and SHA-384?",
back: "One hex character is 4 bits, so characters equal bits divided by 4: SHA-256 gives 64, SHA-384 gives 96.",
tags: ["security-plus", "digests"]
},
{
front: "Download verification with digests?",
back: "Compute the file digest and compare with the posted value; a match means contents did not change, as with KeePass-2.53.zip.",
tags: ["security-plus", "digests"]
},
{
front: "Linux and Windows SHA-256 commands?",
back: "Linux: sha256sum file.zip, verify with sha256sum -c SHA256SUMS. Windows: Get-FileHash .\\file.zip -Algorithm SHA256.",
tags: ["security-plus", "sha256"]
},
{
front: "Symmetric (private key) cryptography definition?",
back: "Same key encrypts and decrypts; the key stays secret among sender and recipients and protects confidentiality.",
tags: ["security-plus", "symmetric"]
},
{
front: "AES block, steps, and rounds?",
back: "Three steps per 128-bit block; 9 rounds for 128-bit keys, 11 for 192-bit, 13 for 256-bit keys; no successful attacks.",
tags: ["security-plus", "aes"]
},
{
front: "Blowfish and Twofish traits?",
back: "Blowfish: 64-bit blocks, 32 to 448-bit keys, no significant weaknesses. Twofish: later derivation, strong but less used.",
tags: ["security-plus", "symmetric"]
},
{
front: "Deprecated symmetric algorithms?",
back: "DES, Triple DES (3DES), and Rivest Cipher (RC) should no longer be used.",
tags: ["security-plus", "deprecated"]
},
{
front: "Core weakness of symmetric encryption?",
back: "Key distribution: securely sharing one key among separated users, since sending it openly exposes it.",
tags: ["security-plus", "symmetric"]
},
{
front: "Asymmetric (public key) cryptography definition?",
back: "Mathematically related key pair: public key known to all and freely distributed, private key kept confidential.",
tags: ["security-plus", "asymmetric"]
},
{
front: "Asymmetric keys work in both directions meaning?",
back: "Public-encrypted data decrypts with private, and private-encrypted data decrypts with public.",
tags: ["security-plus", "asymmetric"]
},
{
front: "RSA publication, formula, and keys?",
back: "Published 1977; n = p x q with public key (n, e) and private key (n, d); p and q can be discarded.",
tags: ["security-plus", "rsa"]
},
{
front: "Small RSA numbers p=7, q=19?",
back: "n = 133 and m = (p-1)(q-1) = 108; with e = 5 the example computes d = 2875.",
tags: ["security-plus", "rsa"]
},
{
front: "RSA weakness from faster computers?",
back: "Security rests on factoring; faster computers increasingly crack RSA by computing prime factors.",
tags: ["security-plus", "rsa"]
},
{
front: "ECC basis versus RSA?",
back: "ECC uses sloping elliptic curves and point relationships, not large prime numbers and factoring.",
tags: ["security-plus", "ecc"]
},
{
front: "Why ECC suits mobile devices?",
back: "Comparable security with smaller keys, faster computation, and lower power use.",
tags: ["security-plus", "ecc"]
},
{
front: "RSA versus ECC sizes for equal security?",
back: "1024:160, 2048:224, 3072:256, 7680:384, 15360:521 bits RSA to ECC.",
tags: ["security-plus", "ecc"]
},
{
front: "Teaspoon versus oceans energy comparison?",
back: "Breaking 228-bit RSA took teaspoon-of-water energy; 228-bit ECC needed more than boiling all Earth's water.",
tags: ["security-plus", "ecc"]
},
{
front: "Why encryption alone does not prove sender?",
back: "A recipient's public key is widely available, so anyone could encrypt a fake message; key alone cannot verify identity.",
tags: ["security-plus", "signatures"]
},
{
front: "Three things a digital signature provides?",
back: "Sender verification, nonrepudiation against later denial, and proof the message is unaltered.",
tags: ["security-plus", "signatures"]
},
{
front: "Digital signing steps 1-3 (sender)?",
back: "Hash the memo, encrypt the digest with the sender's private key as the signature, then send memo plus signature.",
tags: ["security-plus", "signatures"]
},
{
front: "Digital verification steps 4-5 (receiver)?",
back: "Decrypt the signature with the sender's public key, hash the memo with the same algorithm, and compare digests.",
tags: ["security-plus", "signatures"]
},
{
front: "Does a signature encrypt the message?",
back: "No; for privacy separately encrypt the message with the recipient's public key.",
tags: ["security-plus", "signatures"]
},
{
front: "DSA and DSS origin?",
back: "Digital Signature Algorithm is the U.S. government signature standard, proposed by NIST in 1991 for the DSS and royalty-free worldwide.",
tags: ["security-plus", "dsa"]
},
{
front: "Table 3-5 key-use rules (send, read, sign, verify)?",
back: "Send encrypted with recipient's public key; read with recipient's private key; sign hash with sender's private key; verify with sender's public key.",
tags: ["security-plus", "key-use"]
},
{
front: "Diffie-Hellman (DH) in one sentence?",
back: "Agree publicly on a large prime and integer, exchange intermediates, and each compute the same key.",
tags: ["security-plus", "diffie-hellman"]
},
{
front: "DHE versus DH?",
back: "DH reuses keys; DHE uses fresh ephemeral keys once and discards them.",
tags: ["security-plus", "dhe"]
},
{
front: "ECDH and perfect forward secrecy?",
back: "ECDH runs Diffie-Hellman with ECC; perfect forward secrecy uses per-session random public keys so one compromise exposes at most one message.",
tags: ["security-plus", "ecdh"]
},
{
front: "File-level encryption and example tools?",
back: "Encrypts files one by one, though cumbersome; tools include GnuPG, AxCrypt, Folder Lock, and VeraCrypt.",
tags: ["security-plus", "file-encryption"]
},
{
front: "EFS versus FileVault?",
back: "Microsoft EFS uses Windows NTFS; Apple's FileVault is the counterpart; both make folder encryption transparent to the user.",
tags: ["security-plus", "efs"]
},
{
front: "FDE, volume, and partition?",
back: "FDE such as BitLocker guards the whole drive including the OS against boot-around reads; a volume is one accessible area with one file system; a partition is a logical disk division.",
tags: ["security-plus", "fde"]
},
{
front: "Database plug-in versus TDE?",
back: "Plug-in attaches an encryption module to the DBMS; transparent data encryption (TDE) works inside the engine with no extra packages.",
tags: ["security-plus", "database"]
},
{
front: "Record-level and cell-level encryption cost?",
back: "Per-row and per-element granularity with careful key management and significant database performance cost.",
tags: ["security-plus", "database"]
},
{
front: "USB device encryption abilities?",
back: "Auto-encrypts all written data without separate software; admins may track, disable, lock out, or self-destruct a lost drive.",
tags: ["security-plus", "usb"]
},
{
front: "SED and cryptographic erase?",
back: "Self-encrypting drives auto-protect all data, authenticate at power-up, and on failure deny access or delete keys so data is unrecoverable.",
tags: ["security-plus", "sed"]
},
{
front: "HSM in one sentence?",
back: "Removable external cryptographic device with its own randomness and key storage, accelerating encryption in malware-proof hardware.",
tags: ["security-plus", "hsm"]
},
{
front: "TEE, TPM, and secure enclave?",
back: "TEE is an internal tamper-resistant cryptoprocessor; TPM is its international standard with boot measurement and key generation; secure enclave is the Apple/Android counterpart.",
tags: ["security-plus", "tpm"]
},
{
front: "Blockchain definition and hash basis?",
back: "Shared immutable peer-to-peer ledger recording each transaction once after consensus; relies heavily on SHA-256.",
tags: ["security-plus", "blockchain"]
},
{
front: "Public, private, and federated blockchains?",
back: "Public (open public ledger) lets anyone join for coins and mining; private runs closed for internal use; federated (consortium) uses preselected multi-organization nodes.",
tags: ["security-plus", "blockchain"]
},
{
front: "Resource-versus-security constraint with numbers?",
back: "Time and energy versus protection: a 0.001-watt sensor versus a 60-watt laptop strains heavy cryptography.",
tags: ["security-plus", "constraints"]
},
{
front: "Lightweight cryptography purpose?",
back: "New subfield bringing protection to low-power devices that cannot afford full cryptographic cost.",
tags: ["security-plus", "lightweight"]
},
{
front: "Key size, reuse, and entropy limits?",
back: "Encrypted files grow up to one-third; same-key reuse widens attacker data; low entropy and weak generators make outputs predictable.",
tags: ["security-plus", "constraints"]
},
{
front: "Known ciphertext and downgrade attacks?",
back: "Known ciphertext (ciphertext-only) mines captured ciphertext, threatening wireless most; downgrade forces fallback to an older weaker mode.",
tags: ["security-plus", "attacks"]
},
{
front: "Misconfiguration attack example?",
back: "Correct core but wrong choice, such as picking SHA-256 when SHA3-512 is offered, or keeping DES or SHA-1.",
tags: ["security-plus", "misconfiguration"]
},
{
front: "Collision and collision attack?",
back: "Two files with the same digest; the attack finds two inputs producing one hash, letting a malicious file pose as legitimate.",
tags: ["security-plus", "collision"]
},
{
front: "Birthday attack numbers 253 versus 23?",
back: "253 people give 50 percent odds of matching your birthday; only 23 give over 50 percent odds that any two share one, so any-pair collisions beat targeted ones.",
tags: ["security-plus", "birthday"]
},
{
front: "Bit versus qubit and quantum threat?",
back: "A bit is 0 or 1; a qubit is both at once for parallel calculation, letting quantum machines factor primes and break current asymmetric algorithms.",
tags: ["security-plus", "quantum"]
},
{
front: "Post-quantum cryptography?",
back: "Algorithms designed to resist quantum-computer attacks; arrival estimates range from about 10 to at least 30 years.",
tags: ["security-plus", "quantum"]
}
]
});
