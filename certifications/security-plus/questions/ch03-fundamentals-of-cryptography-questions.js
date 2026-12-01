window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 3: Fundamentals of Cryptography",
items: [
{
type: "mcq",
q: "A sender wants outsiders to not even know a message exists while it travels inside an image file. Which technique is this?",
options: [ "Digital signing", "Key exchange","Steganography", "Symmetric encryption", "Hashing"],
answer: 2,
explain: "Steganography hides the very existence of a message, for example by embedding data in a carrier image file.",
tags: ["steganography", "definition"]
},
{
type: "mcq",
q: "In early fifth-century BC Greece, a warning of invasion was written in ink on wooden tablets and covered with wax bearing an innocuous message. Which technique does this illustrate?",
options: ["Transposition", "Steganography", "Hashing", "Key exchange", "Collision resistance"],
answer: 1,
explain: "Disguising a written dispatch, such as ink under wax, hides the existence of the message, which is steganography.",
tags: ["steganography", "history"]
},
{
type: "mcq",
q: "Modern steganography divides data into pieces placed in invisible portions of a carrier file. Which locations can hold the hidden pieces?",
options: [ "Partition boot sectors only", "DNS root hints", "Firewall rule tables","File-header fields and spaces between metadata sections", "CPU registers only"],
answer: 3,
explain: "Hidden data can sit in file-header fields, spaces between metadata sections, or portions of a file holding content.",
tags: ["steganography", "carrier"]
},
{
type: "mcq",
q: "Which group lists only forms of obfuscation described with steganography?",
options: [ "Padding and framing","Data masking and tokenization", "Hashing and signing", "Encryption and decryption", "Factoring and hashing"],
answer: 1,
explain: "Steganography is one form of obfuscation; data masking and tokenization are other forms that make data unintelligible or replace sensitive elements with tokens.",
tags: ["obfuscation", "definition"]
},
{
type: "mcq",
q: "Rearranging the letters of a message, such as turning ran into arn, is which classical method?",
options: [ "Transposition", "Hashing", "Key exchange", "Tokenization","Substitution"],
answer: 0,
explain: "Transposition rearranges message letters; the recipient must know how to unscramble them.",
tags: ["transposition", "classical"]
},
{
type: "mcq",
q: "A cipher rotates each alphabet letter 13 positions, so security becomes frphevgl. Which method is this?",
options: [ "Sponge squeezing", "Key stretching","ROT13 substitution", "One-time pad", "Block chaining"],
answer: 2,
explain: "ROT13 rotates the alphabet 13 positions (A becomes N), a type of substitution.",
tags: ["substitution", "rot13"]
},
{
type: "mcq",
q: "A binary cipher returns 1 when two compared bits differ and 0 when they are identical. Encrypting the word security with the word flapjack under this rule is an example of which cipher?",
options: ["Caesar shift", "XOR cipher", "Enigma rotor", "Vigenere table", "Rail fence"],
answer: 1,
explain: "The XOR (eXclusive OR) cipher outputs 1 for differing bits and 0 for identical bits.",
tags: ["xor", "classical"]
},
{
type: "mcq",
q: "Unencrypted data fed into an encryption algorithm, or produced as the output of decryption, is called what?",
options: [ "Digest", "Token", "Signature","Plaintext", "Ciphertext"],
answer: 3,
explain: "Plaintext is unencrypted data input to encryption or output from decryption.",
tags: ["plaintext", "terminology"]
},
{
type: "mcq",
q: "The scrambled, unreadable output of an encryption algorithm is called what?",
options: [ "Ledger","Cleartext", "Plaintext", "Ciphertext", "Metadata"],
answer: 3,
explain: "Ciphertext is the scrambled, unreadable output of encryption.",
tags: ["ciphertext", "terminology"]
},
{
type: "mcq",
q: "Unencrypted data that is not intended to be encrypted and stays in the clear is called what?",
options: [ "Digest", "Cleartext", "Signature", "Token","Ciphertext"],
answer: 1,
explain: "Cleartext is unencrypted data not intended for encryption; it remains in the clear.",
tags: ["cleartext", "terminology"]
},
{
type: "mcq",
q: "Procedures based on a mathematical formula that transform plaintext, plus a secret mathematical value that locks the data, are which pair?",
options: [ "Sensor and alarm", "Volume and partition","Ledger and block", "Algorithm/cipher and key", "Token and vault"],
answer: 3,
explain: "A cryptographic algorithm (cipher) plus a key transforms plaintext into ciphertext and back.",
tags: ["algorithm", "key"]
},
{
type: "mcq",
q: "Modern cryptographic algorithms are publicly known. Which element must be kept secret for security?",
options: ["The key", "The algorithm name", "The ciphertext length", "The file name", "The digest length"],
answer: 0,
explain: "Algorithms are designed to be public; the individualized key must be kept secret.",
tags: ["key", "secrecy"]
},
{
type: "mcq",
q: "Encrypted information can be viewed only by those given the key. Which cryptographic protection is this?",
options: [ "Nonrepudiation", "Availability", "Durability","Integrity", "Confidentiality"],
answer: 4,
explain: "Confidentiality ensures only authorized parties with the key can view information.",
tags: ["confidentiality", "benefits"]
},
{
type: "mcq",
q: "Encrypted information cannot be changed except by authorized key holders, keeping it correct and unaltered. Which protection is this?",
options: [ "Redundancy","Integrity", "Obfuscation", "Availability", "Compression"],
answer: 1,
explain: "Integrity ensures information is correct and no unauthorized party has altered it.",
tags: ["integrity", "benefits"]
},
{
type: "mcq",
q: "A system provides proof that a message sender is genuine and not an impostor. Which protection is this?",
options: [ "Compression", "Segmentation", "Archiving", "Caching","Authentication"],
answer: 4,
explain: "Authentication provides proof of a sender's genuineness.",
tags: ["authentication", "benefits"]
},
{
type: "mcq",
q: "A signed repair estimate is later used to prove a car owner authorized the work when the owner denies it. Which protection is this?",
options: [ "Segmentation", "Fragmentation","Nonrepudiation", "Repudiation", "Obfuscation"],
answer: 2,
explain: "Nonrepudiation proves a user performed an action so the user cannot fraudulently deny it; repudiation means denial.",
tags: ["nonrepudiation", "benefits"]
},
{
type: "mcq",
q: "Making information obscure so the original cannot be determined is listed as which cryptographic protection?",
options: ["Obfuscation", "Replication", "Migration", "Virtualization", "Containerization"],
answer: 0,
explain: "Obfuscation makes something obscure or unclear so the original information cannot be determined.",
tags: ["obfuscation", "benefits"]
},
{
type: "mcq",
q: "An approach tries to stay secure purely by keeping its method unknown to outsiders, with secrecy as its only protection. Why is this approach considered flawed?",
options: [ "It requires quantum hardware", "It always produces collisions", "It only works on weekdays","It cannot be kept hidden from everyone indefinitely", "It uses keys that are too long"],
answer: 3,
explain: "Security through obscurity is flawed because the secret cannot be kept hidden indefinitely, and once discovered the security is compromised.",
tags: ["obscurity", "limitations"]
},
{
type: "mcq",
q: "A vendor markets a secret proprietary cipher as military-grade and refuses outside analysis. What is the correct guidance about this product?",
options: [ "Combine it with ROT13 for safety","Adopt it because secrecy adds strength", "Avoid it and use publicly vetted algorithms", "Use it only for hashes", "Use it only for signatures"],
answer: 2,
explain: "Proprietary algorithms are not properly analyzed by the cryptographic community and likely contain flaws; modern vetted algorithms selected by competition should be used instead.",
tags: ["proprietary", "guidance"]
},
{
type: "mcq",
q: "A cipher device from 1470 uses two concentric plates with the alphabet around each edge, turned to align letters. What is it?",
options: [ "Enigma machine", "One-time pad", "Sponge function", "Hardware security module","Cipher disk"],
answer: 4,
explain: "The cipher disk, developed in 1470, uses a larger stationary plate and a smaller moving plate to encrypt and decrypt.",
tags: ["cipher-disk", "history"]
},
{
type: "mcq",
q: "Germany's primary World War II cryptographic device connected a keyboard, a scrambling unit of disks, and a display board of lights using Morse code. What was it?",
options: [ "Sponge function", "Trusted platform module","Enigma machine", "Cipher disk", "One-time pad"],
answer: 2,
explain: "Enigma was the mechanical replacement for the cipher disk and Germany's primary cryptography device in World War II.",
tags: ["enigma", "history"]
},
{
type: "mcq",
q: "A hand-calculated method combines plaintext with a random key where the recipient holds a copy of the pad. What is it?",
options: ["One-time pad (OTP)", "Block cipher", "Sponge function", "Digital signature", "Blockchain"],
answer: 0,
explain: "The one-time pad combines plaintext with a random key pad; the recipient needs a copy of the pad to reverse the process.",
tags: ["otp", "definition"]
},
{
type: "mcq",
q: "Using a one-time pad, the first plaintext letter s (position 19) combines with pad letter c (position 3) as 19 + 3 - 1 = 21. Which ciphertext letter results?",
options: [ "u", "w", "i","f", "a"],
answer: 0,
explain: "Position 21 corresponds to u, the first ciphertext letter in the worked s/c example.",
tags: ["otp", "calculation"]
},
{
type: "mcq",
q: "Which statement about a one-time pad is correct?",
options: [ "It was never used in wartime","It should be used only once and then destroyed", "It must be reused for every message", "It requires a mechanical cipher disk", "It is mathematically breakable with ease"],
answer: 1,
explain: "An OTP should be used once and destroyed; it is hand-calculated and the only method that cannot be broken mathematically, used in World War II and the Cold War.",
tags: ["otp", "rules"]
},
{
type: "mcq",
q: "A cipher replaces one character with one character at a time. What is it?",
options: [ "Stream cipher", "Sponge function", "Hash function", "Ledger function","Block cipher"],
answer: 0,
explain: "A stream cipher takes one character and replaces it with one character.",
tags: ["stream-cipher", "definition"]
},
{
type: "mcq",
q: "A cipher divides plaintext into blocks of 8 to 16 bytes and encrypts each block independently. What is it?",
options: [ "Cipher disk", "Checksum","Stream cipher", "Block cipher", "One-time pad"],
answer: 3,
explain: "A block cipher manipulates an entire block of plaintext at once, with blocks of 8 to 16 bytes.",
tags: ["block-cipher", "definition"]
},
{
type: "mcq",
q: "Which cipher type is considered more secure, and why?",
options: ["Stream cipher, because its engine never varies", "Block cipher, because output is more random and resets after each block", "Stream cipher, because it uses larger blocks", "Block cipher, because it encrypts one character at a time", "Neither; they are identical"],
answer: 1,
explain: "Block ciphers are considered more secure because the output is more random and the cipher resets to its original state after each block.",
tags: ["block-cipher", "security"]
},
{
type: "mcq",
q: "A function takes an input string of any length, pads it, repeatedly absorbs it, and returns a string of any requested length. What is it?",
options: [ "Stream cipher", "Cipher disk", "Volume function","Sponge function", "Block cipher"],
answer: 3,
explain: "A sponge function absorbs input of any length and returns output of any requested variable length.",
tags: ["sponge", "definition"]
},
{
type: "mcq",
q: "A one-way cryptographic algorithm creates a unique digital fingerprint of data for comparison rather than later decryption. What is it?",
options: [ "Cipher disk","Hash algorithm", "Stream cipher", "Block cipher", "Key exchange"],
answer: 1,
explain: "Hashing creates a digest used primarily for comparison and integrity, not for decryption back to plaintext.",
tags: ["hashing", "definition"]
},
{
type: "mcq",
q: "A value verifies file contents and catches transmission errors, while a different value creates a unique fingerprint of data. Which pair is in the correct order?",
options: [ "Checksum then hash", "Digest then pad", "Pad then digest", "Token then mask","Hash then checksum"],
answer: 0,
explain: "A checksum verifies data and transmission errors; a hash creates a unique digital fingerprint.",
tags: ["hashing", "checksum"]
},
{
type: "mcq",
q: "A hash of the single letter a and a hash of one million repetitions of a have the same length. Which secure-hash characteristic is this?",
options: [ "Plaintext recovery", "Variable output","Fixed size", "Reversibility", "Key escrow"],
answer: 2,
explain: "Fixed size means a short input and a long input produce digests of the same length.",
tags: ["hashing", "characteristics"]
},
{
type: "mcq",
q: "Changing one letter from Sunday to sunday produces an entirely different digest. Which secure-hash characteristic is this?",
options: ["Originality", "Uniqueness", "Reversibility", "Key sharing", "Compression"],
answer: 1,
explain: "Unique means different data sets produce different digests; even one changed letter yields an entirely different digest.",
tags: ["hashing", "characteristics"]
},
{
type: "mcq",
q: "Which widely used early hash family is no longer considered suitable, including its MD5 version?",
options: [ "SHA-3", "RipeMD with long digests", "Whirlpool","Message Digest (MD)", "SHA-2"],
answer: 3,
explain: "MD is one of the earliest hash families; serious weaknesses were found in MD5 and it is no longer suitable.",
tags: ["md5", "deprecated"]
},
{
type: "mcq",
q: "SHA-1 was developed in 1993. What is its current status?",
options: [ "Block cipher mode","Current standard", "No longer considered suitable", "Newest 2015 standard", "Free unpatented cipher"],
answer: 2,
explain: "SHA-1 is no longer considered suitable for use.",
tags: ["sha1", "deprecated"]
},
{
type: "mcq",
q: "Which SHA family is the current secure standard with SHA-256, SHA-384, and SHA-512 variants named for digest length in bits?",
options: [ "SHA-1", "SHA-2", "MD5", "RipeMD-128","SHA-0"],
answer: 1,
explain: "SHA-2 has six variations; SHA-256, SHA-384, and SHA-512 are common and considered secure, with numbers indicating digest bits.",
tags: ["sha2", "standard"]
},
{
type: "mcq",
q: "A hash standard announced in 2015 after an eight-year competition with 51 entries was designed to differ from earlier hashes. Which is it?",
options: [ "MD5", "DES","SHA-1", "SHA-2", "SHA-3"],
answer: 4,
explain: "SHA-3 was announced in 2015 after competition; one goal was to differ from earlier hashes so attackers could not build on prior compromises.",
tags: ["sha3", "standard"]
},
{
type: "mcq",
q: "Which hash family uses two different independent parallel computation chains whose results are combined at the end?",
options: ["RipeMD", "MD5", "SHA-1", "DES", "AES"],
answer: 0,
explain: "RACE Integrity Primitives Evaluation Message Digest (RipeMD) uses two parallel chains combined at the end, with lengths such as 160, 256, and 320 bits.",
tags: ["ripemd", "design"]
},
{
type: "mcq",
q: "Which hash accepts a message of any length under 2^256 bits, returns a 512-bit digest, and may be used free of charge because it is unpatented?",
options: [ "SHA-1", "DES", "RC4","Whirlpool", "MD5"],
answer: 3,
explain: "Whirlpool uses a block cipher, returns a 512-bit digest, and its authors stated it is and will never be patented.",
tags: ["whirlpool", "design"]
},
{
type: "mcq",
q: "A SHA-256 digest is written in hexadecimal, where each character represents 4 bits. How many characters does a SHA-256 digest contain?",
options: [ "128","32", "48", "64", "96"],
answer: 3,
explain: "256 bits divided by 4 bits per hexadecimal character equals 64 characters.",
tags: ["sha256", "math"]
},
{
type: "mcq",
q: "An algorithm name ends in 384, meaning a 384-bit digest in hexadecimal. How many characters does the digest contain?",
options: [ "128", "96", "384", "48","64"],
answer: 1,
explain: "384 divided by 4 equals 96 hexadecimal characters, as in SHA-384.",
tags: ["digest-length", "math"]
},
{
type: "mcq",
q: "After downloading KeePass-2.53.zip, a user computes SHA-256 as DCA1B970...E40AD and compares it with the posted value. A match proves what?",
options: [ "The file is encrypted", "The key was exchanged","The file did not change during download", "The file name is correct", "The sender is authenticated"],
answer: 2,
explain: "Digests posted beside downloads let users verify contents did not change; a match indicates no change during download.",
tags: ["digest", "verification"]
},
{
type: "mcq",
q: "On Linux, which command calculates a SHA-256 digest of file.zip, and which verifies against a checksum file?",
options: ["sha256sum file.zip and sha256sum -c SHA256SUMS", "Get-FileHash and Compare-Object", "md5sum --decrypt and sha1sum --sign", "7z a and 7z x", "gpg --list and gpg --verify"],
answer: 0,
explain: "On Linux, sha256sum computes the digest and sha256sum -c verifies against a checksum file.",
tags: ["sha256", "linux"]
},
{
type: "mcq",
q: "On Windows PowerShell, which command computes a SHA-256 hash of a file?",
options: [ "cmp hash1.txt hash2.txt", "certutil -store root", "format fs=ntfs quick","Get-FileHash .\\file.zip -Algorithm SHA256", "sha256sum -c SHA256SUMS"],
answer: 3,
explain: "Get-FileHash with -Algorithm SHA256 calculates the digest on Windows PowerShell.",
tags: ["sha256", "windows"]
},
{
type: "mcq",
q: "Bob encrypts data with a key and Alice decrypts it with the same key, which must stay secret between them. Which cryptography is this?",
options: [ "Tokenization","Asymmetric cryptography", "Symmetric (private key) cryptography", "Hashing", "Steganography"],
answer: 2,
explain: "Symmetric cryptography uses the same key to encrypt and decrypt and is also called private key cryptography.",
tags: ["symmetric", "definition"]
},
{
type: "mcq",
q: "Which element must be kept secret in symmetric cryptography?",
options: [ "The key", "The ciphertext length", "The file name", "The digest length","The algorithm"],
answer: 0,
explain: "In symmetric cryptography the shared key must remain secret between sender and recipients.",
tags: ["symmetric", "key"]
},
{
type: "mcq",
q: "A symmetric standard processes every 128-bit block in three steps, with 9 rounds for 128-bit keys, 11 for 192-bit keys, and 13 for 256-bit keys. Which is it?",
options: [ "DES", "RC4","Blowfish", "Twofish", "AES"],
answer: 4,
explain: "AES performs three steps per 128-bit block with rounds tied to key size: 9, 11, and 13 for 128, 192, and 256-bit keys.",
tags: ["aes", "rounds"]
},
{
type: "mcq",
q: "Which symmetric cipher operates on 64-bit blocks with keys from 32 to 448 bits and has no significant identified weaknesses?",
options: ["AES", "Blowfish", "DES", "3DES", "RC2"],
answer: 1,
explain: "Blowfish is a 64-bit block cipher with 32 to 448-bit keys and no significant identified weaknesses.",
tags: ["blowfish", "properties"]
},
{
type: "mcq",
q: "A later derivation of Blowfish is also considered strong but has not been used as widely. Which is it?",
options: [ "3DES", "MD5", "SHA-1","Twofish", "DES"],
answer: 3,
explain: "Twofish derives from Blowfish, is considered strong, but has not been used as widely as Blowfish.",
tags: ["twofish", "properties"]
},
{
type: "mcq",
q: "Which set lists only deprecated symmetric algorithms that should no longer be used?",
options: [ "EFS, FileVault, and BitLocker","AES, Blowfish, and Twofish", "DES, 3DES, and RC", "SHA-256, SHA-384, and SHA-512", "RSA, ECC, and DSA"],
answer: 2,
explain: "DES, Triple DES (3DES), and Rivest Cipher (RC) are deprecated and should no longer be used.",
tags: ["deprecated", "symmetric"]
},
{
type: "mcq",
q: "Bob must send Alice a key but has no secure channel, since sending it by email exposes it. Which core weakness of symmetric encryption does this show?",
options: [ "Digest comparison", "Block size", "Carrier capacity", "Ledger consensus","Key distribution"],
answer: 4,
explain: "Securely distributing and maintaining one key among separated users is a primary weakness of symmetric encryption.",
tags: ["symmetric", "key-distribution"]
},
{
type: "mcq",
q: "Bob encrypts a message with Alice's widely shared key so only Alice can decrypt it with her secret counterpart. Which cryptography is this?",
options: [ "Steganography", "Checksum comparison","Symmetric cryptography", "Asymmetric (public key) cryptography", "Hashing"],
answer: 3,
explain: "Asymmetric cryptography uses mathematically related public and private keys; the public key encrypts and the private key decrypts.",
tags: ["asymmetric", "definition"]
},
{
type: "mcq",
q: "Which key in asymmetric cryptography can be freely distributed or posted on the Internet?",
options: ["Private key", "Public key", "Session token", "One-time pad", "Master boot key"],
answer: 1,
explain: "The public key is designed to be public and needs no protection.",
tags: ["asymmetric", "public-key"]
},
{
type: "mcq",
q: "Which element must be kept confidential and never shared in asymmetric cryptography?",
options: [ "Algorithm name", "Digest length", "Ciphertext","Public key", "Private key"],
answer: 4,
explain: "The private key belongs to one individual and must remain confidential.",
tags: ["asymmetric", "private-key"]
},
{
type: "mcq",
q: "A document encrypted with a public key is decrypted with the matching private key, and a document encrypted with a private key is decrypted with its public key. What does this show?",
options: [ "Blockchains need no consensus","Asymmetric keys work in both directions", "Symmetric keys need no distribution", "Hashes are reversible", "Steganography needs no carrier"],
answer: 1,
explain: "Asymmetric key pairs work in both directions: public-to-private and private-to-public.",
tags: ["asymmetric", "bidirectional"]
},
{
type: "mcq",
q: "An asymmetric algorithm published in 1977 multiplies large primes p and q into n = p x q, with public key (n, e) and private key (n, d). Which is it?",
options: [ "DSA", "RSA", "Diffie-Hellman", "SHA-256","ECC"],
answer: 1,
explain: "RSA was published in 1977 and bases keys on multiplying large prime numbers.",
tags: ["rsa", "definition"]
},
{
type: "mcq",
q: "In a small RSA example with p = 7 and q = 19, what is n, and what is m = (p - 1)(q - 1)?",
options: [ "n = 114 and m = 96", "n = 152 and m = 140","n = 133 and m = 108", "n = 26 and m = 12", "n = 35 and m = 24"],
answer: 2,
explain: "7 x 19 = 133, and (7 - 1)(19 - 1) = 6 x 18 = 108 in the worked RSA example.",
tags: ["rsa", "math"]
},
{
type: "mcq",
q: "What growing threat to RSA comes from faster computers?",
options: ["They make factoring its prime-based values easier", "They make digests longer", "They make carriers larger", "They make pads reusable", "They make ledgers centralized"],
answer: 0,
explain: "RSA security rests on factoring; faster computers increase the ability to crack RSA by computing factors.",
tags: ["rsa", "weakness"]
},
{
type: "mcq",
q: "An asymmetric method uses sloping curves and point relationships instead of large prime numbers. Which is it?",
options: [ "SHA-2", "MD5", "DES","RSA", "Elliptic Curve Cryptography (ECC)"],
answer: 4,
explain: "ECC uses elliptic curves rather than large prime numbers as in RSA.",
tags: ["ecc", "definition"]
},
{
type: "mcq",
q: "A phone with limited computing power needs asymmetric-grade security with small keys, fast computation, and low power use. Which method fits best?",
options: [ "ROT13","RSA-15360", "Elliptic Curve Cryptography (ECC)", "DES", "MD5"],
answer: 2,
explain: "ECC provides comparable security with smaller key sizes, faster computations, and lower power consumption, suiting mobile devices.",
tags: ["ecc", "use-case"]
},
{
type: "mcq",
q: "For an equal security level, a 2048-bit RSA key corresponds to which ECC key size?",
options: [ "224 bits", "256 bits", "384 bits", "521 bits","160 bits"],
answer: 0,
explain: "The comparison table pairs 2048-bit RSA with 224-bit ECC.",
tags: ["rsa-ecc", "key-length"]
},
{
type: "mcq",
q: "For an equal security level, a 3072-bit RSA key corresponds to which ECC key size?",
options: [ "256 bits", "521 bits","160 bits", "224 bits", "384 bits"],
answer: 0,
explain: "The comparison table pairs 3072-bit RSA with 256-bit ECC.",
tags: ["rsa-ecc", "key-length"]
},
{
type: "mcq",
q: "A study compared breaking 228-bit keys: one needed less energy than boiling a teaspoon of water, the other more energy than boiling all Earth's water. Which pairing is correct?",
options: ["RSA is the teaspoon, ECC is the oceans", "ECC is the teaspoon, RSA is the oceans", "SHA-256 is both", "MD5 is both", "DES is both"],
answer: 0,
explain: "Breaking the 228-bit RSA key took teaspoon-scale energy while the 228-bit ECC key took planetary-scale energy, showing ECC strength per bit.",
tags: ["ecc", "strength"]
},
{
type: "mcq",
q: "Alice receives an encrypted memo claiming to be from Bob, but anyone could have used her widely shared key. What is still unproven?",
options: [ "The file size", "The carrier type", "The ledger order","Confidentiality", "The sender's identity"],
answer: 4,
explain: "Wide availability of a public key means encryption alone does not verify the sender; a digital signature is needed to prove identity.",
tags: ["signature", "sender"]
},
{
type: "mcq",
q: "Which three things can a digital signature provide together?",
options: [ "Partitioning, formatting, and mounting","Sender verification, nonrepudiation, and message-integrity proof", "Confidentiality, compression, and archiving", "Speed, size reduction, and deduplication", "Carrier hiding, masking, and tokenizing"],
answer: 1,
explain: "A digital signature can verify the sender, prevent later denial, and prove the message was not altered.",
tags: ["signature", "benefits"]
},
{
type: "mcq",
q: "To digitally sign a memo for Alice, what does Bob encrypt with his private key?",
options: [ "A digest (hash) of the memo", "Alice's public key", "A sponge function", "A carrier image","The full memo text"],
answer: 0,
explain: "Bob generates a digest of the memo and encrypts that digest with his private key; the result is the signature.",
tags: ["signature", "creation"]
},
{
type: "mcq",
q: "Alice receives a signed memo and a signature. She decrypts the signature with Bob's public key and hashes the memo herself. What does she compare?",
options: [ "The two ledgers", "The two sensors","The two digests", "The two carriers", "The two partitions"],
answer: 2,
explain: "Alice compares the decrypted digest from Bob with her own hash of the memo; matching digests mean no change since signing.",
tags: ["signature", "verification"]
},
{
type: "mcq",
q: "A signed message arrives intact, but its contents are readable by anyone who intercepts it. Why?",
options: ["A digital signature does not encrypt the message itself", "A signature always uses ROT13", "A signature replaces encryption keys", "A signature hides the carrier", "A signature shortens digests"],
answer: 0,
explain: "A digital signature proves sender and integrity but does not encrypt; Bob must separately encrypt with Alice's public key for privacy.",
tags: ["signature", "privacy"]
},
{
type: "mcq",
q: "The U.S. government standard for digital signatures was proposed by NIST in 1991, patented but made available worldwide royalty-free. Which is it?",
options: [ "Data Encryption Standard (DES)", "Message Digest 5 (MD5)", "Whirlpool patent","Digital Signature Algorithm (DSA)", "Rivest Cipher (RC)"],
answer: 3,
explain: "DSA is the NIST-proposed standard for the Digital Signature Standard (DSS), royalty-free worldwide.",
tags: ["dsa", "standard"]
},
{
type: "mcq",
q: "Bob wants to send Alice an encrypted message with asymmetric cryptography. Whose key and which key does he use?",
options: [ "A shared sponge key","Bob's private key", "Alice's public key", "Bob's public key", "Alice's private key"],
answer: 2,
explain: "Use the recipient's key, not the sender's, when sending an encrypted message: Alice's public key.",
tags: ["key-use", "encrypt"]
},
{
type: "mcq",
q: "Alice receives an encrypted message from Bob. Which key does she use to read it?",
options: [ "Bob's public key", "Bob's private key", "Alice's sponge key", "A shared pad copy","Alice's private key"],
answer: 4,
explain: "The recipient reads an encrypted message only with the recipient's private key.",
tags: ["key-use", "decrypt"]
},
{
type: "mcq",
q: "Bob wants to send Alice a digitally signed message. Which key encrypts the memo's hash?",
options: [ "Alice's private key", "A carrier key","Bob's private key", "Alice's public key", "Bob's public key"],
answer: 2,
explain: "Bob's private key encrypts the hash when signing; Alice later uses Bob's public key to check it.",
tags: ["key-use", "sign"]
},
{
type: "mcq",
q: "Alice wants to verify Bob's digital signature. Which key does she use on the signature?",
options: ["Bob's public key", "Alice's private key", "Bob's one-time pad", "Alice's public key", "A shared volume key"],
answer: 0,
explain: "Because key pairs work in both directions, Alice uses Bob's public key to decrypt the hash Bob made with his private key.",
tags: ["key-use", "verify"]
},
{
type: "mcq",
q: "Two parties agree on a large prime and related integer publicly, then exchange intermediate values so each computes the same secret key. Which mechanism is this?",
options: [ "Sponge function", "Cipher disk", "Checksum","Diffie-Hellman (DH)", "ROT13"],
answer: 3,
explain: "Diffie-Hellman lets Alice and Bob agree on public values and, through exchanges, each create the same key.",
tags: ["diffie-hellman", "key-exchange"]
},
{
type: "mcq",
q: "Standard DH reuses keys each session, while a variant uses a fresh temporary key once and discards it. Which variant is it?",
options: [ "Closed TPM","Diffie-Hellman Ephemeral (DHE)", "Static DES", "Plain MD5", "Carrier EFS"],
answer: 1,
explain: "DHE uses different ephemeral keys used only once and then discarded, unlike DH reusing keys.",
tags: ["dhe", "key-exchange"]
},
{
type: "mcq",
q: "A Diffie-Hellman variant performs its computation with elliptic curves instead of prime numbers. Which is it?",
options: [ "DHE", "EFS", "TDE", "SED","ECDH"],
answer: 4,
explain: "Elliptic Curve Diffie-Hellman (ECDH) uses ECC instead of prime numbers in its computation.",
tags: ["ecdh", "key-exchange"]
},
{
type: "mcq",
q: "A public-key system generates different random public keys each session so a compromised secret key exposes at most one message. Which property is this?",
options: [ "Collision matching", "Ledger duplication","Perfect forward secrecy", "Security through obscurity", "Carrier hiding"],
answer: 2,
explain: "Perfect forward secrecy means systems with per-session random public keys limit a compromise to one message.",
tags: ["forward-secrecy", "definition"]
},
{
type: "mcq",
q: "Farah needs to encrypt only a few files without encrypting the whole disk. Which approach fits?",
options: ["Full-disk encryption", "File-level encryption", "Volume formatting", "Partition deletion", "Ledger consensus"],
answer: 1,
explain: "File-level encryption protects one file at a time, avoiding full-disk encryption when only a few files need it.",
tags: ["file-encryption", "use-case"]
},
{
type: "mcq",
q: "Microsoft's Encrypting File System (EFS) and Apple's FileVault share which trait?",
options: [ "They require a cipher disk", "They are external USB dongles", "They are public blockchains","They use the Windows NTFS file system only", "Encryption is transparent via the OS file system"],
answer: 4,
explain: "EFS uses Windows NTFS and FileVault is Apple's equivalent; both integrate with the file system so encryption and decryption are transparent.",
tags: ["efs", "filevault"]
},
{
type: "mcq",
q: "Which technology encrypts the entire disk, including the Windows Registry and temporary files, and blocks reading the drive by booting another OS?",
options: [ "Carrier steganography","Full-disk encryption such as BitLocker", "File-level GnuPG note", "Sponge squeezing", "ROT13 memo"],
answer: 1,
explain: "Full-disk encryption protects the entire drive including the OS, Registry, and temporary files, stopping boot-around or drive-removal access.",
tags: ["fde", "definition"]
},
{
type: "mcq",
q: "A single accessible storage area with a single file system is called what?",
options: [ "Partition", "Ledger", "Digest", "Carrier","Volume"],
answer: 4,
explain: "A volume is a section of a drive accessible to a user and associated with a file system.",
tags: ["volume", "definition"]
},
{
type: "mcq",
q: "A logical division of a hard drive that is a chunk of disk, not necessarily formatted or holding a file system, is called what?",
options: [ "Ledger", "Sponge","Volume", "Partition", "Digest"],
answer: 3,
explain: "A partition is a logical division of a hard drive that may not contain a file system or be formatted.",
tags: ["partition", "definition"]
},
{
type: "mcq",
q: "A database team can attach an encryption module to its DBMS, or encrypt inside the engine with no extra packages. Which pair is in that order?",
options: ["Plug-in method then transparent data encryption (TDE)", "TDE then plug-in method", "FDE then EFS", "EFS then FDE", "OTP then pad"],
answer: 0,
explain: "The plug-in method attaches a module to the DBMS; TDE executes encryption within the database engine without extra packages.",
tags: ["database-encryption", "methods"]
},
{
type: "mcq",
q: "Encrypting every database row or each individual data element gives fine control but demands careful key management and slows the database. Which granularities are these?",
options: [ "Volume-level and disk-level", "Carrier-level and ledger-level", "Stream-level and block-level","File-level and folder-level", "Record-level and cell-level"],
answer: 4,
explain: "Record-level encrypts per row and cell-level per data element, with significant performance cost and strict key management.",
tags: ["database-encryption", "granularity"]
},
{
type: "mcq",
q: "Lost USB flash drives often leak data. Which built-in drive feature addresses this without separate software, including remote disable or self-destruct?",
options: [ "Partition hiding","Automatic USB device encryption", "ROT13 labeling", "Carrier watermarking", "Checksum printing"],
answer: 1,
explain: "Cryptographic features built into USB devices automatically encrypt written data and may allow remote tracking, disabling, lockout, or self-destruct.",
tags: ["usb", "encryption"]
},
{
type: "mcq",
q: "A drive authenticates with its host at power-up; on failure it denies access or deletes decryption keys so data cannot be recovered, even in another computer. Which is it?",
options: [ "Standard cipher disk", "One-time pad sheet", "Public ledger node", "Sponge pad","Self-encrypting drive (SED) with cryptographic erase"],
answer: 4,
explain: "SEDs protect all written data automatically and can perform cryptographic erase by deleting keys, blocking drive-transplant reads.",
tags: ["sed", "erase"]
},
{
type: "mcq",
q: "A removable external device with its own random number generator and key storage accelerates encryption in hardware so malware cannot compromise the operations. Which is it?",
options: [ "One-time pad", "Sponge file","Hardware security module (HSM)", "Self-encrypting drive (SED)", "Cipher disk"],
answer: 2,
explain: "An HSM is a removable external cryptographic device with onboard randomness and key storage, operating in hardware beyond malware reach.",
tags: ["hsm", "definition"]
},
{
type: "mcq",
q: "A tamper-resistant motherboard chip, rather than software or an external device, guards code and data confidentiality and integrity. Which is it?",
options: ["Trusted execution environment (TEE)", "Public blockchain", "One-time pad", "Cipher disk", "Checksum file"],
answer: 0,
explain: "A TEE is a secure cryptoprocessor internal to the computer with tamper-resistant hardware.",
tags: ["tee", "definition"]
},
{
type: "mcq",
q: "An international cryptoprocessor standard includes a random number generator, supports asymmetric encryption, generates keys, and can block boot when startup files changed. Which is it?",
options: [ "VeraCrypt volume", "OpenPuff carrier", "7-Zip archive","Trusted Platform Module (TPM)", "FileVault folder"],
answer: 3,
explain: "The TPM provides cryptographic services and measures startup components, preventing boot when system files or data were altered.",
tags: ["tpm", "definition"]
},
{
type: "mcq",
q: "Apple and Android devices provide technology similar to a TPM under which name?",
options: [ "Token vault","Secure enclave", "Open ledger", "Cipher wheel", "Sponge pool"],
answer: 1,
explain: "Apple and Android devices use similar technology known as a secure enclave.",
tags: ["secure-enclave", "definition"]
},
{
type: "mcq",
q: "A shared, immutable ledger across peer-to-peer computers records each transaction once after all parties reach consensus. Which is it?",
options: [ "One-time pad", "Cipher disk", "Checksum list", "Sponge pool","Blockchain"],
answer: 4,
explain: "A blockchain is a shared, immutable ledger for transactions and assets across a peer-to-peer business network.",
tags: ["blockchain", "definition"]
},
{
type: "mcq",
q: "Blockchain relies heavily on which hash algorithm to make replacing or inserting blocks without approval computationally infeasible?",
options: [ "DES", "ROT13","MD5", "SHA-1", "SHA-256"],
answer: 4,
explain: "Blockchain relies heavily on SHA-256 to record transactions securely.",
tags: ["blockchain", "sha256"]
},
{
type: "mcq",
q: "A cryptocurrency network lets anyone join and mine coins. Which blockchain type is it?",
options: ["Private blockchain", "Public (open public ledger) blockchain", "Federated blockchain", "Carrier blockchain", "Sponge blockchain"],
answer: 1,
explain: "A public blockchain, also called an open public ledger, lets anyone join; common uses include cryptocurrencies and mining.",
tags: ["blockchain", "public"]
},
{
type: "mcq",
q: "An enterprise runs a blockchain only inside its closed internal network. Which type is it?",
options: [ "Federated blockchain", "Open ledger", "Consortium ledger","Public blockchain", "Private blockchain"],
answer: 4,
explain: "A private blockchain operates in a closed network and suits internal enterprise use.",
tags: ["blockchain", "private"]
},
{
type: "mcq",
q: "Several organizations need both public and private traits, with preselected nodes for reading, writing, and auditing. Which type fits?",
options: [ "Cipher disk","Federated (consortium) blockchain", "Purely public blockchain", "Purely private disk", "One-time pad"],
answer: 1,
explain: "A federated (consortium) blockchain has multiple organizations providing preselected nodes when both traits are needed.",
tags: ["blockchain", "federated"]
},
{
type: "mcq",
q: "A wireless sensor drawing 0.001 watt versus a 60-watt laptop both need cryptography, but algorithms cost time and energy in short supply. What is this tension called?",
options: [ "Public-versus-private ledger", "Stream-versus-block war", "Pad-versus-disk debate", "Volume-versus-partition split","Resource-versus-security constraint"],
answer: 4,
explain: "The resource-versus-security constraint balances available time and energy against the security that cryptography provides.",
tags: ["constraints", "resources"]
},
{
type: "mcq",
q: "Which emerging subfield targets cryptography for very-low-power sensors and IoT devices?",
options: [ "Ledger mining", "Sponge padding","Lightweight cryptography", "Quantum factoring", "Carrier steganography"],
answer: 2,
explain: "Lightweight cryptography is being developed because protection matters even for low-power devices.",
tags: ["lightweight", "iot"]
},
{
type: "mcq",
q: "An encrypted file can be as much as one-third larger than its plaintext. Which cryptographic limitation is this?",
options: ["Speed", "Size", "Reuse", "Entropy", "Longevity"],
answer: 1,
explain: "Size is listed as a limitation: encrypted files can grow up to one-third larger than plaintext.",
tags: ["constraints", "size"]
},
{
type: "mcq",
q: "Reusing the same key for every encryption is risky because it gives attackers what advantage?",
options: [ "Smaller carriers", "Faster consensus", "Fewer partitions","A larger data footprint to analyze", "Shorter digests"],
answer: 3,
explain: "Reuse gives attackers a larger data footprint to analyze while attempting to break the encryption.",
tags: ["constraints", "reuse"]
},
{
type: "mcq",
q: "Low values from a data-generating function make future outputs easier to predict. Which limitation is this?",
options: [ "Partition","Entropy", "Speed", "Size", "Volume"],
answer: 1,
explain: "Entropy measures randomness; low-entropy ciphers make future values easier to predict, often tied to weak random-number generators.",
tags: ["constraints", "entropy"]
},
{
type: "mcq",
q: "Sensors and IoT devices often cannot handle cryptography's demands. Which limitation names this directly?",
options: [ "Carrier capacity", "Ledger consensus", "Digest length", "Pad reuse","Computational overhead"],
answer: 4,
explain: "Computational overhead is listed because sensors and IoT devices often lack capacity for it.",
tags: ["constraints", "overhead"]
},
{
type: "multi",
q: "Which protections does cryptography provide for data at rest, in use, and in transit?",
options: [ "Packet sniffing", "Nonrepudiation","Confidentiality", "Integrity", "Authentication"],
answer: [1, 2, 3, 4],
explain: "Cryptography protects confidentiality, integrity, authentication, and nonrepudiation; packet sniffing is an attack, not a protection.",
tags: ["benefits", "multi"]
},
{
type: "multi",
q: "Which are characteristics of a secure hashing algorithm?",
options: ["Fixed size for short and long inputs", "Unique digests for different data", "Original: no forging a chosen hash", "Secure: hash cannot reveal plaintext", "Reversible to plaintext on demand"],
answer: [0, 1, 2, 3],
explain: "Secure hashes are fixed-size, unique, original (unforgeable to a target), and irreversible; reversibility contradicts hashing.",
tags: ["hashing", "characteristics"]
},
{
type: "multi",
q: "Which algorithms are described as secure or strong choices for new use?",
options: [ "SHA3-512", "MD5", "SHA-1","AES", "SHA-256"],
answer: [0, 3, 4],
explain: "AES, SHA-2 family members like SHA-256, and SHA-3 are secure; MD5 and SHA-1 are obsolete and unsuitable.",
tags: ["algorithms", "selection"]
},
{
type: "multi",
q: "Which capabilities does a digital signature provide?",
options: [ "Distribute public keys","Verify the sender", "Prevent later denial by the signer", "Prove the message is unaltered", "Hide the message contents"],
answer: [1, 2, 3],
explain: "Digital signatures verify the sender, give nonrepudiation, and prove integrity; they do not encrypt or hide contents.",
tags: ["signature", "capabilities"]
},
{
type: "multi",
q: "Which are hardware-based cryptographic protections?",
options: [ "Hardware security module (HSM)", "Trusted Platform Module (TPM)", "ROT13 memo", "Plaintext carrier","Self-encrypting drive (SED)"],
answer: [0, 1, 4],
explain: "SEDs, HSMs, and TPMs embed cryptography in hardware; ROT13 and plaintext carriers are not hardware protections.",
tags: ["hardware", "multi"]
},
{
type: "multi",
q: "Which are listed limitations of cryptography?",
options: [ "Diminishing useful lifetime as computers improve", "Unlimited free energy for all devices","Speed of encryption and decryption", "Weak keys causing unpredictable behavior", "Short key length weakening security"],
answer: [0, 2, 3, 4],
explain: "Speed, weak keys, short key length, and longevity are listed constraints; unlimited free energy is not.",
tags: ["constraints", "multi"]
},
{
type: "fill",
q: "A hand-calculated pad method that is unbreakable mathematically and must be used once then destroyed is called a ___",
answer: "one-time pad",
accepts: ["OTP", "one time pad"],
explain: "The one-time pad (OTP) combines plaintext with a random key, is used once, and cannot be broken mathematically.",
tags: ["otp", "fill"]
},
{
type: "fill",
q: "AES processes data in blocks of ___ bits.",
answer: "128",
explain: "AES performs its steps on every 128-bit block of plaintext, with rounds varying by key size.",
tags: ["aes", "fill"]
},
{
type: "fill",
q: "The quantum computing basis that can be 0 and 1 at the same time is called a ___",
answer: "qubit",
explain: "A qubit can be both 0 and 1 simultaneously, letting quantum computers run parallel calculations; a bit is only 0 or 1.",
tags: ["quantum", "fill"]
},
{
type: "fill",
q: "The blockchain basis technology in this chapter relies heavily on the hash algorithm ___",
answer: "SHA-256",
accepts: ["SHA256", "SHA 256"],
explain: "Blockchain relies heavily on SHA-256 to record transactions and block tampering without approval.",
tags: ["blockchain", "fill"]
},
{
type: "fill",
q: "Full-disk encryption protecting the whole drive including the OS is abbreviated ___",
answer: "FDE",
accepts: ["full-disk encryption", "full disk encryption"],
explain: "Full-disk encryption (FDE) protects the entire drive, including the installed operating system.",
tags: ["fde", "fill"]
},
{
type: "tf",
q: "Steganography hides the existence of a message, while cryptography hides the meaning of a message.",
answer: true,
explain: "Steganography conceals existence in a carrier; cryptography scrambles meaning so interceptors cannot read it.",
tags: ["stego-crypto", "distinction"]
},
{
type: "tf",
q: "Stream ciphers are considered more secure than block ciphers.",
answer: false,
explain: "Block ciphers are considered more secure because their output is more random and resets after each block.",
tags: ["stream-block", "security"]
},
{
type: "tf",
q: "MD5 remains a suitable hash choice for new secure applications.",
answer: false,
explain: "Serious weaknesses were found in MD5 and it is no longer considered suitable.",
tags: ["md5", "status"]
},
{
type: "tf",
q: "A digital signature by itself encrypts and hides the signed message contents.",
answer: false,
explain: "A signature does not encrypt the message; separate encryption with the recipient's public key is needed for privacy.",
tags: ["signature", "privacy"]
},
{
type: "tf",
q: "Full-disk encryption (FDE) protects all drive data except the installed operating system.",
answer: false,
explain: "FDE also protects the installed operating system, including the Registry and temporary files.",
tags: ["fde", "scope"]
},
{
type: "tf",
q: "The basis of a quantum computer is an ordinary bit that is either 0 or 1.",
answer: false,
explain: "The basis is a qubit, which can be both 0 and 1 at the same time.",
tags: ["quantum", "qubit"]
},
{
type: "match",
q: "Match each cryptographic protection to what it guarantees.",
pairs: [
{ item: "Confidentiality", match: "Only key holders can view the information" },
{ item: "Integrity", match: "Information is correct and unaltered by outsiders" },
{ item: "Authentication", match: "Proof that a sender is genuine, not an impostor" },
{ item: "Nonrepudiation", match: "A user cannot deny performing an action" },
{ item: "Obfuscation", match: "Information is made obscure or unclear" }
],
explain: "The five listed protections are confidentiality, integrity, authentication, nonrepudiation, and obfuscation.",
tags: ["benefits", "match"]
},
{
type: "match",
q: "Match each hash family to its status.",
pairs: [
{ item: "MD5", match: "Earliest family, obsolete with serious weaknesses" },
{ item: "SHA-1", match: "1993 standard, no longer suitable" },
{ item: "SHA-2", match: "Current secure standard such as SHA-256 and SHA-512" },
{ item: "SHA-3", match: "2015 standard designed to differ from earlier hashes" },
{ item: "Whirlpool", match: "512-bit digest, free and unpatented" }
],
explain: "MD5 and SHA-1 are obsolete; SHA-2 is the secure standard, SHA-3 is the newest design, and Whirlpool gives 512 bits freely.",
tags: ["hashing", "match"]
},
{
type: "match",
q: "Match each symmetric algorithm to its description.",
pairs: [
{ item: "AES", match: "128-bit blocks with 9, 11, or 13 rounds by key size" },
{ item: "Blowfish", match: "64-bit blocks with 32 to 448-bit keys" },
{ item: "Twofish", match: "Later Blowfish derivation, strong but less used" },
{ item: "DES", match: "Deprecated and no longer to be used" },
{ item: "3DES", match: "Deprecated triple version no longer to be used" }
],
explain: "AES, Blowfish, and Twofish are strong; DES and 3DES (plus RC) are deprecated.",
tags: ["symmetric", "match"]
},
{
type: "match",
q: "Match each asymmetric concept to its basis.",
pairs: [
{ item: "RSA", match: "Difficulty of factoring large prime products" },
{ item: "ECC", match: "Relationships among points on elliptic curves" },
{ item: "DSA", match: "Standard for creating and verifying digital signatures" },
{ item: "Diffie-Hellman", match: "Public prime agreement plus exchanged intermediates" },
{ item: "ECDH", match: "Diffie-Hellman computation using ECC" }
],
explain: "RSA rests on factoring, ECC on curves, DSA on signatures, DH on prime agreement, and ECDH on ECC-based exchange.",
tags: ["asymmetric", "match"]
},
{
type: "match",
q: "Match each asymmetric key-use situation to the correct key.",
pairs: [
{ item: "Bob sends Alice an encrypted message", match: "Alice's public key" },
{ item: "Alice reads Bob's encrypted message", match: "Alice's private key" },
{ item: "Bob signs a message for Alice", match: "Bob's private key encrypts the hash" },
{ item: "Alice verifies Bob's signature", match: "Bob's public key decrypts the hash" },
{ item: "Susan reads Alice's forwarded reply", match: "Susan's public key, read with her private key" }
],
explain: "Encrypt for the recipient with their public key, decrypt with their private key, sign with the sender's private key, and verify with the sender's public key.",
tags: ["key-use", "match"]
},
{
type: "match",
q: "Match each storage-encryption scope to its meaning.",
pairs: [
{ item: "File-level encryption", match: "Protects individual files one by one" },
{ item: "Full-disk encryption (FDE)", match: "Protects the entire drive including the OS" },
{ item: "Volume-level encryption", match: "Protects one accessible storage area with one file system" },
{ item: "Partition-level encryption", match: "Protects a formatted logical division holding a file system" },
{ item: "Transparent data encryption (TDE)", match: "Encrypts inside the database engine with no extra package" },
{ item: "Plug-in method", match: "Attaches an encryption module to the DBMS" }
],
explain: "File, disk, volume, and partition scopes differ, while databases use plug-in modules or in-engine TDE.",
tags: ["storage", "match"]
},
{
type: "match",
q: "Match each hardware protector to its trait.",
pairs: [
{ item: "SED", match: "Auto-encrypts drive data with possible cryptographic erase" },
{ item: "HSM", match: "Removable external device with key storage, safe from malware" },
{ item: "TEE", match: "Internal tamper-resistant motherboard cryptoprocessor" },
{ item: "TPM", match: "Standard chip that checks boot files and generates keys" },
{ item: "Secure enclave", match: "Apple and Android counterpart to a TPM" }
],
explain: "SEDs guard drives, HSMs are external, TEEs are internal chips, TPMs are the standard, and secure enclaves are the mobile counterpart.",
tags: ["hardware", "match"]
},
{
type: "match",
q: "Match each blockchain type to who may join.",
pairs: [
{ item: "Public blockchain", match: "Anyone can join, as with cryptocurrencies" },
{ item: "Private blockchain", match: "Closed network for internal enterprise use" },
{ item: "Federated (consortium) blockchain", match: "Preselected nodes across organizations" }
],
explain: "Public is open, private is closed and internal, and federated mixes traits with preselected organizational nodes.",
tags: ["blockchain", "match"]
},
{
type: "match",
q: "Match each cryptographic limitation to its meaning.",
pairs: [
{ item: "Speed", match: "Hardware and software factors can make operation too slow" },
{ item: "Size", match: "Encrypted file up to one-third larger than plaintext" },
{ item: "Reuse", match: "Same key every time gives attackers more data to study" },
{ item: "Entropy", match: "Low randomness makes future values predictable" },
{ item: "Computational overhead", match: "Sensors and IoT often lack capacity for it" }
],
explain: "Listed constraints include speed, size growth, key reuse, low entropy, and overhead too heavy for small devices.",
tags: ["constraints", "match"]
},
{
type: "match",
q: "Match each attack on cryptography to its method.",
pairs: [
{ item: "Known ciphertext (ciphertext-only)", match: "Analyze captured ciphertext patterns for clues" },
{ item: "Downgrade", match: "Force fallback to an older weaker mode" },
{ item: "Misconfiguration", match: "Choose a weak option such as SHA-1 over SHA3-512" },
{ item: "Collision", match: "Find two inputs with the same digest" },
{ item: "Birthday attack", match: "Find any colliding pair, easier than matching one target" }
],
explain: "Ciphertext-only analysis, forced downgrade, weak configuration, same-digest collisions, and birthday statistics are the listed attack paths.",
tags: ["attacks", "match"]
},
{
type: "match",
q: "Match each basic term to its definition.",
pairs: [
{ item: "Plaintext", match: "Unencrypted input to encryption" },
{ item: "Ciphertext", match: "Scrambled unreadable output" },
{ item: "Cleartext", match: "Unencrypted data never intended for encryption" },
{ item: "Key", match: "Mathematical value locking data in the algorithm" },
{ item: "Digest", match: "Unique fingerprint used for comparison" }
],
explain: "Plaintext goes in, ciphertext comes out, cleartext stays clear, the key locks data, and the digest fingerprints it.",
tags: ["terminology", "match"]
},
{
type: "match",
q: "Match each cryptographic number to its fact.",
pairs: [
{ item: "ROT13", match: "Alphabet rotated 13 positions" },
{ item: "AES block", match: "128 bits per block" },
{ item: "Sensor versus laptop", match: "0.001 watt versus 60 watts" },
{ item: "Specific-birthday match", match: "253 people for 50 percent odds" },
{ item: "Any-pair birthday match", match: "23 people for over 50 percent odds" }
],
explain: "ROT13 shifts 13, AES blocks are 128 bits, sensors sip power, and birthday odds are 253 for a target versus 23 for any pair.",
tags: ["numbers", "match"]
}
]
});
