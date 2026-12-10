/* ReviewApp content manifest — the ONLY file to update when adding content */
window.ReviewApp.content.setManifest({
  contentVersion: "1.34.0",
  certs: [
    { id: "linux-plus", name: "CompTIA Linux+", color: "#35c26e" },
    { id: "network-plus", name: "CompTIA Network+", color: "#f8a63b" },
    { id: "security-plus", name: "CompTIA Security+", color: "#3b82f6" },
  ],
  files: [
    // ++++++++++++++++ TEMPLATE +++++++++++++++++++++++
    // ====================  Class  ====================
    // ----------------- Flashcards -----------------
    // ----------------- Questions -----------------
    // ----------------- Notes -----------------



    // ====================  Linux+  ====================
        // ----------------- Flashcards -----------------
    "linux-plus/flashcards/ch01-exploring-linux-flashcards.js",
    "linux-plus/flashcards/ch02-servers-services-security-flashcards.js",
    "linux-plus/flashcards/ch03-directories-flashcards.js",
    "linux-plus/flashcards/ch04-filtering-redirecting-editing-flashcards.js",


    // ----------------- Questions -----------------
    "linux-plus/questions/ch01-exploring-linux-questions.js",
    "linux-plus/questions/ch02-servers-services-security-questions.js",
    "linux-plus/questions/ch03-files-directories-search-questions.js",
    "linux-plus/questions/ch04-filtering-redirecting-editing-flashcards.js",



    // ----------------- Notes -----------------
    "linux-plus/notes/ch01-notes.js",
    "linux-plus/notes/ch02-notes.js",
    "linux-plus/notes/ch03-notes.js", 
    "linux-plus/notes/ch04-notes.js", 



    // ====================  Network+  ====================
    // ----------------- Flashcards -----------------
    "network-plus/flashcards/ch01-intro-to-networking-flashcards.js",
    "network-plus/flashcards/ch02-infrastructure-documentation-flashcards.js",
    "network-plus/flashcards/ch03-addressing-ports-dns-troubleshooting-flashcards.js",
    "network-plus/flashcards/ch04-protocols-flashcards.js",
    "network-plus/flashcards/ch05-cabling-flashcards.js",
    "network-plus/flashcards/ch06-wireless-networking-flashcards.js",
    "network-plus/flashcards/ch07-network-architecture-flashcards.js",
    "network-plus/flashcards/ch08-network-segmentation-flashcards.js",
    "network-plus/flashcards/ch09-wide-area-network-flashcards.js",
    "network-plus/flashcards/ch10-risk-management-flashcards.js",
    "network-plus/flashcards/ch11-access-control-flashcards.js",
    "network-plus/flashcards/ch12-performance-recovery-flashcards.js",

    // ----------------- Questions -----------------
    "network-plus/questions/ch01-intro-to-networking-questions.js",
    "network-plus/questions/ch02-infrastructure-documentation-questions.js",
    "network-plus/questions/ch03-addressing-ports-dns-troubleshooting-questions.js",
    "network-plus/questions/ch04-protocols-questions.js",
    "network-plus/questions/ch05-cabling-questions.js",
    "network-plus/questions/ch06-wireless-networking-questions.js",
    "network-plus/questions/ch07-network-architecture-questions.js",
    "network-plus/questions/ch08-network-segmentation-questions.js",
    "network-plus/questions/ch09-wide-area-network-questions.js",
    "network-plus/questions/ch10-risk-management-questions.js",
    "network-plus/questions/ch11-access-control-questions.js",
    "network-plus/questions/ch12-performance-recovery-questions.js",
    // ----------------- Notes -----------------
    "network-plus/notes/ch01-intro-to-networking-notes.js",
    "network-plus/notes/ch02-infrastructure-documentation-notes.js",
    "network-plus/notes/ch03-addressing-ports-dns-troubleshooting-notes.js",
    "network-plus/notes/ch04-protocols-notes.js",
    "network-plus/notes/ch05-cabling-notes.js",
    "network-plus/notes/ch06-wireless-networking-notes.js",
    "network-plus/notes/ch07-network-architecture-notes.js",
    "network-plus/notes/ch08-network-segmentation-notes.js",
    "network-plus/notes/ch09-wide-area-network-notes.js",
    "network-plus/notes/ch10-risk-management-notes.js",
    "network-plus/notes/ch11-access-control-notes.js",
    "network-plus/notes/ch12-performance-recovery-notes.js",

    // ====================  Security+  ====================
    // ----------------- Flashcards -----------------
    "security-plus/flashcards/ch01-intro-to-info-sec-flashcards.js",
    "security-plus/flashcards/ch02-attack-surfaces-controls-flashcards.js",
    "security-plus/flashcards/ch03-fundamentals-of-cryptography-flashcards.js",
    "security-plus/flashcards/ch04-advanced-cryptography-flashcards.js",
    "security-plus/flashcards/ch05-endpoint-vulns-attacks-defenses-flashcards.js",
    "security-plus/flashcards/ch06-mobile-embedded-app-security-flashcards.js",
    "security-plus/flashcards/ch07-identity-access-management-flashcards.js",
    "security-plus/flashcards/ch08-infra-threats-monitoring-flashcards.js",
    "security-plus/flashcards/ch09-infrastructure-security-flashcards.js",
    "security-plus/flashcards/ch10-wireless-security-flashcards.js",
    "security-plus/flashcards/ch11-cloud-virtualization-security-flashcards.js",
    "security-plus/flashcards/ch12-vulnerability-management-flashcards.js",
    "security-plus/flashcards/ch13-incident-prep-investigation-flashcards.js",
    "security-plus/flashcards/ch14-oversight-operations-flashcards.js",
    "security-plus/flashcards/ch15-information-security-management-flashcards.js",
    // ----------------- Questions -----------------
    "security-plus/questions/ch01-intro-to-info-sec-questions.js",
    "security-plus/questions/ch02-attack-surfaces-controls-questions.js",
    "security-plus/questions/ch03-fundamentals-of-cryptography-questions.js",
    "security-plus/questions/ch04-advanced-cryptography-questions.js",
    "security-plus/questions/ch05-endpoint-vulns-attacks-defenses-questions.js",
    "security-plus/questions/ch06-mobile-embedded-app-security-questions.js",
    "security-plus/questions/ch07-identity-access-management-questions.js",
    "security-plus/questions/ch08-infra-threats-monitoring-questions.js",
    "security-plus/questions/ch09-infrastructure-security-questions.js",
    "security-plus/questions/ch10-wireless-security-questions.js",
    "security-plus/questions/ch11-cloud-virtualization-security-questions.js",
    "security-plus/questions/ch12-vulnerability-management-questions.js",
    "security-plus/questions/ch13-incident-prep-investigation-questions.js",
    "security-plus/questions/ch14-oversight-operations-questions.js",
    "security-plus/questions/ch15-information-security-management-questions.js",
    // ----------------- Notes -----------------
    "security-plus/notes/ch01-notes.js",
    "security-plus/notes/ch02-notes.js",
    "security-plus/notes/ch03-notes.js",
    "security-plus/notes/ch04-notes.js",
    "security-plus/notes/ch05-notes.js",
    "security-plus/notes/ch06-notes.js",
    "security-plus/notes/ch07-notes.js",
    "security-plus/notes/ch08-notes.js",
    "security-plus/notes/ch09-notes.js",
    "security-plus/notes/ch10-notes.js",
    "security-plus/notes/ch11-notes.js",
    "security-plus/notes/ch12-notes.js",
    "security-plus/notes/ch13-notes.js",
    "security-plus/notes/ch14-notes.js",
    "security-plus/notes/ch15-notes.js",
 



  ]
});
