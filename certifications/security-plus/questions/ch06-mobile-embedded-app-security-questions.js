window.ReviewApp.content.register({
type: "questions",
cert: "security-plus",
chapter: "Chapter 6: Mobile, Embedded, and Application Security",
items: [
{
type: "mcq",
q: "Which mobile device category is described as thinner and lighter than other computers, lacking a built-in keyboard, and relying on a touchscreen with gesture input?",
options: ["Web-based computer", "Feature phone", "Portable computer", "Tablet", "Convertible"],
answer: 3,
explain: "Tablets are thin, light touchscreen devices without built-in keyboards, and some support a stylus for drawing and markup.",
tags: ["mobile", "tablets"]
},
{
type: "mcq",
q: "Which tablet screen-size categories and weight limits are given for tablets?",
options: ["5-7 inch screens weighing under 3 pounds", "7-8.5 inch and 8.5-10 inch screens weighing under 1.5 pounds", "10-13 inch screens weighing under 1 pound", "12-15 inch screens weighing under 2 pounds", "4-6 inch screens weighing under 1 pound"],
answer: 1,
explain: "Tablets are classed as 7-8.5 inch (17.8-21.5 cm) and 8.5-10 inch (21.5-25.4 cm), generally under 1.5 pounds and under half an inch thick.",
tags: ["mobile", "tablets"]
},
{
type: "mcq",
q: "Which tablet sensor detects vibration and movement so the screen image stays upright?",
options: ["Barometer", "Proximity sensor", "Magnetometer", "Gyroscope lock", "Accelerometer"],
answer: 4,
explain: "The accelerometer senses vibrations and movement to determine device orientation.",
tags: ["mobile", "tablets"]
},
{
type: "mcq",
q: "Which three operating systems are listed as common tablet operating systems?",
options: ["DOS, OS/2, and BeOS", "Apple iPadOS, Google Android, and Microsoft Windows", "BlackBerry OS, Symbian, and Palm OS", "Ubuntu Touch, Sailfish, and Tizen only", "Chrome OS, Fire OS, and KaiOS only"],
answer: 1,
explain: "The chapter names Apple iPadOS, Google Android, and Microsoft Windows as common tablet operating systems.",
tags: ["mobile", "tablets"]
},
{
type: "mcq",
q: "How does a modern smartphone differ from the earlier feature phone?",
options: ["A feature phone runs a full OS and a smartphone does not", "A smartphone can only make calls and a feature phone browses the web", "Both are identical except for screen size", "A feature phone supports app stores and a smartphone does not", "A smartphone runs an OS supporting installable apps and Internet access, while a feature phone offered limited built-in functions"],
answer: 4,
explain: "Smartphones run an operating system with apps and Internet access; feature phones typically offered one extra function such as a camera or MP3 player.",
tags: ["mobile", "smartphones"]
},
{
type: "mcq",
q: "Which wearable capability is described as a modern smartwatch function?",
options: ["Only measuring room temperature", "Only storing files on a USB drive", "Only displaying the time", "Receiving calls and texts, managing media playback, contactless payment, and fall-detected emergency calls", "Only counting steps"],
answer: 3,
explain: "Modern smartwatches handle calls and texts, media control, contactless payment, and emergency calls when a fall is detected.",
tags: ["mobile", "wearables"]
},
{
type: "mcq",
q: "Which fitness-tracker functions show how the devices evolved beyond step counting?",
options: ["Continuous heart-rate monitoring, GPS tracking, oxygen-consumption measurement, repetition counting, and sleep monitoring", "Only step counting", "Only displaying text messages", "Only FM radio playback", "Only calculator functions"],
answer: 0,
explain: "Fitness trackers now provide continuous heart-rate monitoring, GPS tracking, oxygen measurement, repetition counting, and sleep monitoring.",
tags: ["mobile", "wearables"]
},
{
type: "mcq",
q: "In wrist-worn heart-rate sensing, green LEDs are used during exercise and red LEDs at rest. Why?",
options: ["Green LEDs measure temperature and red LEDs measure altitude", "Both colors are decorative and unused", "Green LEDs transmit Wi-Fi and red LEDs transmit Bluetooth", "Green LEDs flash hundreds of times per second because blood absorbs green light, giving accurate rapid heart-rate readings via photoplethysmography, while red LEDs flash less often to save battery at rest", "Red LEDs are more accurate during exercise and green saves battery"],
answer: 3,
explain: "Blood absorbs green light so rapid green flashes measure exercising heart rate accurately (photoplethysmography); reflected red light with slower flashes saves battery at rest.",
tags: ["mobile", "wearables"]
},
{
type: "mcq",
q: "What distinguishes a notebook computer from a laptop as described?",
options: ["A notebook is always larger than a laptop", "A notebook is a smaller, lighter version of a laptop that fits easily in a briefcase", "A notebook has no battery and a laptop does", "A notebook is a desktop replacement tower", "A notebook cannot run an OS"],
answer: 1,
explain: "A notebook is a smaller, lightweight personal computer, lighter than a laptop and sized to fit in a briefcase.",
tags: ["mobile", "portable-computers"]
},
{
type: "mcq",
q: "What is a convertible (2-in-1) computer?",
options: ["A desktop with two power supplies", "A phone with two SIM slots", "A server with two processors", "A tablet with no screen", "A device that folds into laptop, tablet, stand, or tent configurations"],
answer: 4,
explain: "A convertible folds into laptop, tablet, stand, or tent physical forms.",
tags: ["mobile", "portable-computers"]
},
{
type: "mcq",
q: "What defines a web-based computer as described?",
options: ["It is a synonym for a mainframe", "It runs only from a USB flash drive with no OS", "It runs a limited OS plus a browser and media player, cannot install traditional apps, keeps limited local storage, and uses online apps and web file storage, with examples Google Chrome OS and Microsoft Windows in S Mode", "It is a full desktop with unlimited local software", "It has no network access at all"],
answer: 2,
explain: "Web-based computers are Internet-focused with a limited OS and browser, online apps, limited local storage, such as Chrome OS and Windows in S Mode.",
tags: ["mobile", "portable-computers"]
},
{
type: "mcq",
q: "The first laptop-class machine, the 1981 Osborne 1, is cited with which weight, power, and screen facts?",
options: ["24.5 pounds (11.1 kg), no battery, and a 5-inch (13 cm) CRT screen", "2 pounds with a 15-inch LCD and all-day battery", "40 pounds with no screen", "1 pound with a touchscreen", "8 pounds with a 10-hour battery"],
answer: 0,
explain: "The Osborne 1 was a 24.5-pound luggable with no battery and a 5-inch CRT screen.",
tags: ["mobile", "portable-computers"]
},
{
type: "mcq",
q: "In a cellular network, what are cells and what does the MTSO do?",
options: ["Cells are SIM cards and the MTSO prints them", "Cells are phone cases and the MTSO sells them", "Cells are satellites and the MTSO launches them", "Cells are hexagon-shaped areas each with a transmitter, and the mobile telecommunications switching office controls the transmitters and links the cellular network to other networks", "Cells are batteries and the MTSO charges them"],
answer: 3,
explain: "Each hexagon-shaped cell has a transmitter communicating with devices, and the MTSO controls the transmitters and connects to other networks.",
tags: ["mobile", "connectivity"]
},
{
type: "mcq",
q: "Which statement about the fifth-generation (5G) cellular technology is given?",
options: ["5G has no transmitters", "5G provides higher speeds but has a smaller cell footprint", "5G is slower than 4G with larger cells", "5G uses only wired connections", "5G replaces all Wi-Fi permanently"],
answer: 1,
explain: "5G provides higher speeds with a smaller cell footprint.",
tags: ["mobile", "connectivity"]
},
{
type: "mcq",
q: "How are Wi-Fi and Bluetooth distinguished as connectivity methods?",
options: ["Wi-Fi is short-range pairing and Bluetooth is a wired LAN", "Both are identical satellite systems", "Wi-Fi is cellular and Bluetooth is fiber-optic", "Wi-Fi requires a cable and Bluetooth requires a satellite", "Wi-Fi is a wireless LAN replacing or supplementing a wired LAN, while Bluetooth uses short-range radio transmissions with rapid device pairings"],
answer: 4,
explain: "Wi-Fi is a wireless LAN for network access; Bluetooth is short-range radio for rapid pairing with nearby devices.",
tags: ["mobile", "connectivity"]
},
{
type: "mcq",
q: "What is the standard USB connection type on modern mobile devices, and what EU rule applies to it?",
options: ["No standard exists", "Parallel ports required in 2025", "USB Type-C, required by the EU on mobile phones, tablets, and cameras by end of 2024 and laptop computers in early 2026 to cut e-waste", "USB Type-A required only in 2030", "Mini-USB required in 2020"],
answer: 2,
explain: "USB Type-C is the standard mobile connector; the EU mandated it for phones, tablets, and cameras by end of 2024, extending to laptops in early 2026.",
tags: ["mobile", "connectivity"]
},
{
type: "mcq",
q: "An employee uses her own personal smartphone for company work, choosing and supporting the device herself. Which enterprise deployment model is this?",
options: ["Bring your own device (BYOD)", "Corporate-owned", "Choose your own device (CYOD)", "Corporate owned, personally enabled (COPE)", "Site-owned kiosk"],
answer: 0,
explain: "BYOD means users supply their own personal devices for business use with full employee responsibility for the device.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "Employees pick from company-approved devices that the company pays for and supplies, but may also use them personally. Which model is this?",
options: ["CYOD", "Corporate-owned only", "Public kiosk", "BYOD", "Corporate owned, personally enabled (COPE)"],
answer: 4,
explain: "COPE supplies a company-paid device from an approved selection that the employee may also use personally; the company sets the choice level.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "Employees choose from a limited approved list, pay the upfront device cost themselves while the business owns the contract, and often receive a stipend for carrier fees. Which model is this?",
options: ["Guest loaner", "BYOD", "COPE", "Choose your own device (CYOD)", "Corporate-owned"],
answer: 3,
explain: "CYOD offers an approved suite, employee-paid upfront cost, business-owned contract, often with a monthly stipend.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "The company buys the phone, the employee uses it only for company business, and the enterprise handles all aspects. Which model is this?",
options: ["COPE", "CYOD", "Corporate-owned", "Contractor-owned", "BYOD"],
answer: 2,
explain: "In the corporate-owned model the enterprise purchases and fully manages the device for business-only use.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "A job candidate is told she may pick from approved phones, pay for the phone herself, and receive a monthly stipend while the company owns the contract. Which model does the company use?",
options: ["Corporate-owned only", "COPE", "BYOD", "DYOD", "CYOD"],
answer: 4,
explain: "Employee-paid device plus business-owned contract plus stipend is CYOD.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "Which enterprise benefits of BYOD, COPE, and CYOD are listed?",
options: ["Management flexibility, less oversight, cost savings, simplified IT infrastructure, reduced internal service, and increased employee performance", "Mandatory two-device carry and higher carrier bills", "More server rooms and more help-desk calls", "Longer procurement cycles only", "Elimination of all security policies"],
answer: 0,
explain: "Listed benefits include management flexibility, less oversight, cost savings, simplified IT infrastructure using cellular networks, reduced help-desk strain, and productivity on familiar devices.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "A survey of mobile-device reliance reported which figures?",
options: ["Only 1% rated them important", "Mobile use declined 90%", "No employees work remotely", "4 in 10 work from home or on the road, over 58% of organizations reported more mobile-device users, and 91% rated mobile devices 7 or higher out of 10 for operational importance", "Nobody uses mobile devices"],
answer: 3,
explain: "The survey cites 4 in 10 remote/road workers, 58%-plus growth in mobile-device users, and 91% rating importance at 7 or above.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "The survey on mobile-device attacks reported which impact figures?",
options: ["Only one company affected worldwide", "45% of organizations suffered a mobile-device compromise, 14% compound annual growth of attacks, 73% called the impact major, and over 2 in 5 reported lasting repercussions", "Zero compromises ever reported", "Attacks shrinking 50% yearly", "No major impacts"],
answer: 1,
explain: "45% admitted a compromise, attacks grew 14% annually, 73% described major impact, and over two in five saw lasting repercussions.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "Which loss and theft figures illustrate mobile physical-security risk?",
options: ["No devices are ever lost", "One phone lost per decade", "Lost devices cannot hold data", "Theft is impossible outdoors", "About one laptop stolen every 53 seconds and 70 million smartphones lost annually, with a lost device able to expose data or become a corporate-network entry point"],
answer: 4,
explain: "A laptop is stolen about every 53 seconds and 70 million smartphones are lost yearly; a lost device risks data exposure and network entry.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "How do Apple iOS and Google Android security updates reach devices, and what support windows are given?",
options: ["Updates do not exist", "Only in repair shops after five years", "Over-the-air (OTA) updates that can modify firmware and OS software: Apple commits to at least four years after the OS release, Google devices get three years, and other OEMs must provide at least two years", "Only by mailed DVDs with one month of support", "By fax with lifetime support"],
answer: 2,
explain: "Patches arrive via OTA updates; Apple commits four-plus years, Google hardware gets three years, and other OEMs owe at least two years.",
tags: ["mobile", "updates"]
},
{
type: "mcq",
q: "Why do many Android manufacturers hesitate to distribute updates after two years?",
options: ["Updates would make products look alike and limit differentiation, and selling new devices matters more than updating old ones users keep indefinitely", "Updates are too small to notice", "Phones physically reject all updates", "Carriers delete all updates instantly", "Google forbids all updates"],
answer: 0,
explain: "OEMs fear losing differentiation if Android versions converge and have little incentive to prolong devices users would otherwise replace.",
tags: ["mobile", "updates"]
},
{
type: "mcq",
q: "What are geolocation, GPS tagging (geotagging), and their risks?",
options: ["Both are types of encryption", "Both speed up processors", "Geotagging removes all metadata", "Geolocation identifies a device's geographical position via GPS satellites; geotagging adds location metadata to media such as photos, which can reveal private locations or enable targeted physical attacks", "Geolocation erases all maps and geotagging deletes photos"],
answer: 3,
explain: "GPS-based geolocation supports navigation and fraud checks but can expose whereabouts; geotagged photos posted online can reveal private locations.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "A bank compares a phone's location with a card purchase location, rejecting a Tampa purchase when the phone is in Nashville. Which concept does this illustrate?",
options: ["Fuzzing", "Geolocation used for fraud validation", "QR code payment", "Jailbreaking", "Containerization"],
answer: 1,
explain: "Matching authorized phone location against purchase location to validate payment is a geolocation fraud check.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "How can attackers abuse video cameras and microphones on mobile devices?",
options: ["By polishing the lens", "By turning up screen brightness", "By replacing the battery", "By enabling airplane mode", "By infecting the device with malware that secretly records conversations or video"],
answer: 4,
explain: "Malware can hijack webcams and microphones to spy on victims and record them secretly.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "A mobile device with an active Internet connection shares it with other devices over Bluetooth or Wi-Fi. What is this, and what is its risk?",
options: ["Sideloading; it updates firmware", "Fuzzing; it tests code", "Tethering; an unsecured sharing device may infect other tethered devices or the corporate network", "Geofencing; it erases all data", "Containerization; it slows charging"],
answer: 2,
explain: "Tethering shares connectivity via Bluetooth or Wi-Fi; an unsecured device can spread infection to tethered devices or the network.",
tags: ["mobile", "connection-vulns"]
},
{
type: "mcq",
q: "What is USB On-the-Go (OTG) and what are its two infection paths?",
options: ["A mode where the phone acts as host for a flash drive or as a peripheral to another host; an infected flash drive can infect the phone, or a phone connected to an infected computer can receive malware", "A charging-only cable with no data", "A satellite uplink", "A printer driver", "A screen protector"],
answer: 0,
explain: "USB OTG lets the device host external media or act as a peripheral; malware flows either from an infected drive or an infected host computer.",
tags: ["mobile", "connection-vulns"]
},
{
type: "mcq",
q: "What makes a malicious USB cable dangerous?",
options: ["It is too short", "It only carries audio", "It cannot connect to anything", "It hides a Wi-Fi controller that takes commands from a nearby device and sends malicious commands, recognized as a human interface device like a mouse or keyboard with enough permissions to exploit the system", "It charges too slowly"],
answer: 3,
explain: "A malicious cable poses as a keyboard or mouse (HID) while a hidden Wi-Fi controller feeds it attack commands.",
tags: ["mobile", "connection-vulns"]
},
{
type: "mcq",
q: "Why is public Wi-Fi listed as a connection vulnerability?",
options: ["It has no users", "It is beyond organizational control, so attackers can eavesdrop on transmissions and view sensitive information", "It is always encrypted with corporate keys", "It blocks all attackers automatically", "It requires a corporate VPN to exist"],
answer: 1,
explain: "Free public Wi-Fi in restaurants and airports sits outside organizational control, enabling eavesdropping on data.",
tags: ["mobile", "connection-vulns"]
},
{
type: "mcq",
q: "What are jailbreaking, rooting, and sideloading?",
options: ["Three types of screen locks", "Three cellular generations", "Three backup methods", "Three biometric sensors", "Jailbreaking (iOS) and rooting (Android) bypass built-in limits for full OS and file-system access; sideloading installs apps from unofficial, unvetted third-party stores that may carry malware"],
answer: 4,
explain: "Jailbreaking and rooting defeat platform restrictions, and sideloading pulls unvetted apps that can bypass smartphone protections.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "The EU's 2022 Digital Markets Act, applicable in May 2023, requires Apple and similar providers to offer alternative third-party app stores. What concern did Apple raise?",
options: ["That prices would fall to zero", "That Bluetooth would stop working", "That iPhones could face high infection risk because Apple could no longer vet apps for malware", "That batteries would last longer", "That screens would get bigger"],
answer: 2,
explain: "Apple argued that forced alternative stores would prevent vetting apps, raising malware infection risk.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "How do SMS, MMS, and RCS differ as messaging threat vectors?",
options: ["SMS carries up to 160 text characters, MMS adds pictures, video, or audio, and RCS turns texting into a live chat platform with pictures, videos, locations, stickers, and emojis; crafted messages or media can deliver malware", "All three are identical voice calls", "SMS is video, MMS is voice, RCS is power charging", "None can carry any content", "They are all hardware ports"],
answer: 0,
explain: "SMS is 160-character text, MMS adds media, and RCS adds live-chat features; threat actors use links or crafted media to plant malware.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "An employee circumvents built-in limits on an Android phone to gain full OS and file-system access. What is this called?",
options: ["Geofencing", "Containerization", "Tethering", "Rooting", "Sideloading"],
answer: 3,
explain: "Rooting bypasses Android restrictions for full privileged access; jailbreaking is the iOS equivalent.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "What is a Quick Response (QR) code and what is its capacity?",
options: ["A hologram with no data", "A matrix barcode of black modules on white storing URLs, text, phone numbers, or email up to 4,296 characters, decoded by a device camera", "A magnetic stripe holding 4 digits", "A paper punch card holding 80 columns", "An audio tone holding 1 second"],
answer: 1,
explain: "QR codes are square matrix barcodes storing up to 4,296 alphanumeric characters for cameras to decode.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "How can an attacker weaponize a QR code in an advertisement for a reputable bank?",
options: ["By making the code larger", "By printing it in color", "By placing it outdoors", "QR codes cannot be abused", "By encoding a malicious URL so scanning phones open an impostor site or download malware"],
answer: 4,
explain: "The visible ad looks trustworthy but the encoded URL directs scanners to an impostor site or malware download.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "Which mobile-device passcode option is called the most secure, and why do users avoid it?",
options: ["No passcode, avoided for convenience", "A voice memo, avoided for sound quality", "A password, avoided because it takes time to enter and is hard to type on a small on-screen keyboard", "A 4-digit PIN, avoided for being too long", "A swipe pattern, avoided for being too secure"],
answer: 2,
explain: "Passwords are the most secure option but slow entry and tiny keyboards discourage users from configuring them.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "A study of 3.4 million compromised four-digit PINs found which pattern?",
options: ["1234 appeared in over 1 in 10 PINs, and the top 20 PINs covered 26.83% of all PINs", "All PINs were equally random", "No PIN repeated ever", "0000 never appeared", "Longer PINs were weaker"],
answer: 0,
explain: "1234 had 10.71% frequency and guessing the top 20 PINs succeeds 26.83% of the time.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "Which PIN was the least common in the 3.4-million-PIN study, appearing in only 25 PINs?",
options: ["0000", "8068", "1212", "1234", "1111"],
answer: 1,
explain: "8068 was the rarest PIN with just 25 occurrences out of 3.4 million.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "What is the risk of swipe-pattern screen locks?",
options: ["They work only with gloves", "Watchers can copy the drawn pattern and lingering screen smears can reveal it", "They cannot be drawn", "They require a keyboard", "They erase the phone instantly"],
answer: 1,
explain: "Shoulder surfers can observe the pattern and smudge traces on the screen can disclose it.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "How do screen locks and Google Smart Lock behave?",
options: ["Locks never engage and Smart Lock deletes data", "Locks engage only after 24 hours", "Smart Lock disables all authentication forever", "Locks require a reboot every minute", "Locks re-require authentication after 5 seconds to 50 minutes of inactivity; Smart Lock can keep the device unlocked in a pocket or bag, near a trusted device, or in a trusted place"],
answer: 4,
explain: "Inactivity locks range from 5 seconds to 50 minutes; Smart Lock relaxes locking in safe contexts like a trusted place or device.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "What does containerization do for BYOD, COPE, and CYOD devices?",
options: ["It removes all personal apps", "It merges all data into one folder", "It segments business apps and data from personal apps and data into separate containers so firms can wipe only business data without touching personal data", "It encrypts the screen brightness", "It doubles processor speed"],
answer: 2,
explain: "Containerization separates business and personal areas, avoiding data-ownership and privacy issues and enabling selective business-data wipes.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "Which lost-or-stolen-device features are listed, and what is the last resort?",
options: ["Alarm, last known location, locate via GPS, remote lockout with a custom message, and thief picture after three bad passcodes; remote wipe erasing sensitive data if the device cannot be recovered", "Only a louder ringtone; no wipe exists", "Only a new wallpaper; data is kept", "Only airplane mode; nothing else", "Only a factory sticker; no tracking"],
answer: 0,
explain: "The five locate-and-limit features precede remote wipe, which erases sensitive data when recovery fails.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "If a theft occurs, what response is advised besides technical controls?",
options: ["Delete all backups", "Post passwords publicly", "Ignore the incident", "Do not resist or chase the thief; note the suspect's description, call authorities, contact the organization or carrier, and change all passwords for accounts used on the device", "Chase the thief immediately"],
answer: 3,
explain: "Safety first without resistance, then report with a suspect description and rotate every credential used on the device.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "Which statement about mobile-management tools is correct?",
options: ["MAM is a screen-lock type", "MDM gives high device control with lower app control, while MAM gives higher app control with less device control", "MDM and MAM are identical", "MAM manages hardware repairs", "MDM only sells phones"],
answer: 1,
explain: "MDM emphasizes the device and MAM emphasizes application distribution and access control.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "Which MDM capabilities are listed?",
options: ["Only wallpaper changes", "Only calculator updates", "Only FM radio tuning", "Only battery replacement", "OTA updates and configuration for one, groups, or all devices, email and Wi-Fi profiles, jailbreak detection, acceptable-use consent, app distribution, encryption and patch enforcement, geofencing, document sharing, selective corporate wipe, and push-notification SMS"],
answer: 4,
explain: "MDM spans default settings, quarantine, profiles, jailbreak detection, policy consent, apps, encryption, geofencing, sharing, selective wipe, and push SMS.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "What is geofencing as enforced through MDM?",
options: ["Tagging photos manually", "Encrypting text messages", "Using the device GPS to define geographical boundaries where an app can be used", "Fencing off server rooms with wire", "Blocking all GPS signals"],
answer: 2,
explain: "Geofencing ties app usability to GPS-defined geographic boundaries.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "What do MAM, MCM, and UEM each manage?",
options: ["MAM distributes and controls app access, MCM manages collaborative digital-content creation with version control and search, and UEM unifies MDM, MAM, and MCM device, application, and content management in one interface", "All three replace batteries", "All three are antivirus brands", "MAM cooks meals and MCM drives cars", "UEM only manages printers"],
answer: 0,
explain: "MAM covers apps, MCM covers content with history and indexing for large fleets, and UEM combines all three under one console.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "A company wants one console to manage mobile devices, applications, and content together. Which tool fits?",
options: ["MCM alone", "MAM alone", "Smart Lock", "UEM", "MDM alone"],
answer: 3,
explain: "Unified endpoint management supports MDM, MAM, and MCM capabilities through a single management interface.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "What is an embedded system?",
options: ["A standalone smartphone app", "Computer hardware and software contained within a larger system designed for a specific function", "A desktop used for email", "A cloud data center", "A paper manual"],
answer: 1,
explain: "Embedded systems integrate computing into a host device for one dedicated purpose.",
tags: ["embedded", "concepts"]
},
{
type: "mcq",
q: "Which hardware description matches the Raspberry Pi?",
options: ["An 8-bit controller with no OS", "A pure software library", "A satellite", "A paper notebook", "A low-cost credit-card-sized single-board computer that browses the web, plays HD video, and runs apps, with a 40-pin GPIO header, Broadcom BCM2711 CPU, 8 GB RAM, 2.4/5 GHz Wi-Fi, Bluetooth 5.0, microSD, USB-C 5V/3A power, dual micro-HDMI up to 4K60P, Gigabit Ethernet, USB 3.0/2.0, and PoE HAT header"],
answer: 4,
explain: "The Raspberry Pi is a full single-board computer with the listed ports, radios, memory, and media interfaces.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "How does an Arduino differ from a Raspberry Pi?",
options: ["The Arduino has more RAM than any server", "The Arduino is a cellular tower", "The Arduino is a controller with an 8-bit microcontroller, limited RAM, and no OS, programmed mostly in C++ for interacting with devices such as robots, weather stations, FM broadcasters, and plant waterers", "The Arduino is a faster 64-bit computer", "The Arduino runs Windows desktop apps"],
answer: 2,
explain: "Arduino controls attached devices with a small microcontroller and no OS, better suited to device interaction than general computing.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "An engineer needs a credit-card-sized board with a microcontroller rather than a microprocessor to control factory equipment. Which fits?",
options: ["Arduino", "SoC datasheet", "Raspberry Pi", "FPGA catalog", "MTSO switch"],
answer: 0,
explain: "Arduino provides an 8-bit microcontroller controller, while the Raspberry Pi uses a 64-bit microprocessor.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "What is a field-programmable gate array (FPGA)?",
options: ["A power cable", "A paper schematic", "A cloud subscription", "A hardware chip whose internal blocks and interconnects the user programs for logical operations, with software that loads onto the chip and can later be replaced or deleted", "A fixed plastic case"],
answer: 3,
explain: "FPGAs are user-programmable integrated circuits customized per application, used from aerospace to data centers such as Microsoft Bing search.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "What are a system on a chip (SoC) and a real-time operating system (RTOS)?",
options: ["Both are cable types", "An SoC combines all required computer circuits on one chip, and an RTOS is tuned for it to process huge volumes of data immediately for critical decisions, called high availability", "An SoC is a phone case and an RTOS is a wallpaper", "An SoC is a battery and an RTOS is a charger", "Both are desktop applications"],
answer: 1,
explain: "Tiny boards contain an SoC, and its RTOS handles bursty high-volume inputs such as an aircraft landing for immediate decisions.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "How does the agile model address waterfall disadvantages?",
options: ["Developers finish every stage with no feedback ever", "All planning happens only after release", "Testing is forbidden until retirement", "Sprints last exactly five years with no review", "Developers start from a simple design, build small modules in short weekly or monthly sprints, re-evaluate priorities after each sprint, and fold feedback into the design before the next sprint"],
answer: 4,
explain: "Agile is incremental with short sprints, testing, reprioritization, and feedback between sprints.",
tags: ["appsec", "lifecycle"]
},
{
type: "mcq",
q: "What is SecDevOps, and which names and traits are associated with it?",
options: ["A biometric sensor", "A messaging protocol", "Also called DevSecOps or DevOpsSec, it follows agile with secure coding baked into development and deployment, promoted for elasticity (flexibility) and scalability (expandability)", "A waterfall-only method banning all security", "A hardware cable standard"],
answer: 2,
explain: "SecDevOps integrates security techniques into agile development and deployment for flexible, expandable delivery.",
tags: ["appsec", "secdevops"]
},
{
type: "mcq",
q: "Which automation outcomes does SecDevOps enable through automatic code creation and testing?",
options: ["Continuous monitoring of processes in real time, continuous integration of security features at each stage, continuous delivery of completed code, and continuous deployment of implementation", "Manual testing only at the very end", "No monitoring at any stage", "Delivery once per decade", "Deployment by postal mail"],
answer: 0,
explain: "Automation replaces slow manual security tasks with continuous monitoring, integration, delivery, and deployment.",
tags: ["appsec", "secdevops"]
},
{
type: "mcq",
q: "What do immutable systems, infrastructure as code (IaC), baselining, and version control mean in SecDevOps?",
options: ["Infrastructure is never managed", "No starting points are ever set", "Old versions are unrecoverable", "Immutable values are never modified in place; IaC manages infrastructure with code practices; baselining sets a starting point for targets and success; version control records changes and rolls back when needed", "All values change constantly with no records"],
answer: 3,
explain: "These practices freeze deployed values, codify infrastructure, measure from a baseline, and track or revert changes.",
tags: ["appsec", "secdevops"]
},
{
type: "mcq",
q: "A developer writing an application with SecDevOps wants to prevent cross-site scripting (XSS) and cross-site request forgery (CSRF). Which coding technique applies?",
options: ["Dead code", "Input validation", "Obfuscation", "Code signing", "Normalization"],
answer: 1,
explain: "The secure-coding table states input validation accounts for bad input and can prevent XSS and CSRF attacks.",
tags: ["appsec", "secure-coding"]
},
{
type: "mcq",
q: "What are normalization and stored procedures as secure-coding techniques?",
options: ["Normalization deletes all databases and procedures add vulnerabilities", "Both are types of malware", "Both disable input checks", "Normalization slows queries deliberately", "Normalization organizes database data to minimize redundancy and exposed footprint; a stored procedure is a vetted database subroutine that avoids writing new vulnerable code"],
answer: 4,
explain: "Normalization shrinks exposed data and stored procedures reuse safe database subroutines.",
tags: ["appsec", "secure-coding"]
},
{
type: "mcq",
q: "What do code signing and obfuscation (camouflaged code) achieve?",
options: ["Both publish private keys", "Signing slows networks and obfuscation adds malware", "Code signing digitally signs applications to confirm the author and unaltered code; obfuscation hides inner functionality so attackers struggle to understand the program", "Signing infects code and obfuscation deletes it", "Both remove all authentication"],
answer: 2,
explain: "Signing proves authorship and integrity; camouflaged code resists reverse engineering.",
tags: ["appsec", "secure-coding"]
},
{
type: "mcq",
q: "What is dead code and why does it matter?",
options: ["A section that executes but performs no meaningful function, giving attackers an unnecessary attack vector", "Code that never runs and is harmless", "Code tagged for promotion", "A branch that always returns null and is safe", "Deleted code that cannot matter"],
answer: 0,
explain: "Dead code runs pointlessly yet still exposes attack surface, so it should be removed.",
tags: ["appsec", "secure-coding"]
},
{
type: "mcq",
q: "How are server-side versus client-side execution and validation, and third-party code reuse, described?",
options: ["Client checks replace all server checks", "Libraries always add vulnerabilities", "SDKs are banned", "Input validation generally uses the server but the browser can add another client-side check; reusing vetted third-party libraries and SDKs avoids writing new code that could hold vulnerabilities", "Validation must never happen twice and reuse is forbidden"],
answer: 3,
explain: "An extra client-side check supplements server validation, and vetted reuse beats new custom code.",
tags: ["appsec", "secure-coding"]
},
{
type: "mcq",
q: "Which software-engineering observation is attributed to Edsger W. Dijkstra?",
options: ["Bugs do not exist", "Program testing can show the presence of bugs, but never their absence", "Testing proves code has zero bugs", "Code reviews are useless", "All software is bug-free"],
answer: 1,
explain: "Dijkstra noted testing reveals bugs present but cannot certify none remain.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "What are static code analysis and manual peer review?",
options: ["Testing only after release", "Skipping all source review", "Compiling without any checks", "Reviewing only the user manual", "Analysis and testing from a security perspective before source compilation, optionally with developers jointly examining each source line for vulnerabilities"],
answer: 4,
explain: "Static analysis precedes compilation and may include team line-by-line peer reviews.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "What is dynamic code analysis, also called runtime verification?",
options: ["Counting lines of code", "Checking spelling in comments", "Security testing after compilation while the application runs, using attack or testing suites that watch for memory corruption, privilege issues, and other critical problems", "Testing before compilation", "Reading requirements documents"],
answer: 2,
explain: "Dynamic analysis exercises the compiled, running application for runtime security flaws.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "What are the parts of a fuzz test and what does it record?",
options: ["An execution engine plus an input generator with configurable input types; it feeds random input to trigger exceptions and records the input that caused each one for reproduction", "A keyboard and a mouse with no records", "A printer and paper output only", "A fixed input set that never changes", "No recording of any kind"],
answer: 0,
explain: "Fuzzing mutates random inputs through an engine and generator, logging culprit inputs so faults can be reproduced.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "Why does fuzzing require multiple trials and statistical tests?",
options: ["Fuzzers never use randomness", "Inputs are never mutated", "Exceptions cannot be recorded", "One fuzzer pass is unlikely to find all exceptions because the process is random; rules decide where and what to mutate", "One pass always finds everything"],
answer: 3,
explain: "Random mutation coverage means single passes miss faults, so repeated statistical trials are required.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "Three claims are made: MDM tools allow remote management; COPE means employees use their own personal devices for business; jailbreaking circumvents iPhone limits. Which claim is wrong?",
options: ["None of the claims is wrong", "The COPE claim is wrong, because using an employee-owned personal device is BYOD while COPE supplies an organization-owned device usable personally", "The MDM claim is wrong", "The jailbreaking claim is wrong", "All three claims are wrong"],
answer: 1,
explain: "MDM remote management and iPhone jailbreaking are correct; personal-device business use defines BYOD, not COPE.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "Three claims are made: multiple SCADAs are controlled by one ICS; power, compute, and availability constrain embedded devices; an RTOS handles huge immediate data volumes. Which claim is wrong?",
options: ["The second claim is wrong", "The third claim is wrong", "All three claims are wrong", "None of the claims is wrong", "The first claim is wrong, because multiple ICSs are managed by a larger SCADA system, not the reverse"],
answer: 4,
explain: "The ICS-to-SCADA direction is reversed in the wrong statement; the constraints and RTOS claims match the chapter.",
tags: ["embedded", "ics-scada"]
},
{
type: "mcq",
q: "Three claims are made: waterfall is sequential; dynamic analysis happens before compilation; SecDevOps offers elasticity and scalability. Which claim is wrong?",
options: ["All three claims are wrong", "None of the claims is wrong", "The dynamic-analysis claim is wrong, because dynamic analysis runs after compilation while the application executes", "The waterfall claim is wrong", "The SecDevOps claim is wrong"],
answer: 2,
explain: "Waterfall sequentiality and SecDevOps traits are correct; pre-compilation testing is static analysis, not dynamic.",
tags: ["appsec", "testing"]
},
{
type: "mcq",
q: "How do MDM and MAM trade off control?",
options: ["MDM gives high device control with lower app control, while MAM gives higher app control with less device control", "Both control nothing", "MDM controls apps and MAM controls hardware repairs", "MAM manages only batteries", "MDM is a screen lock"],
answer: 0,
explain: "Device management centralizes the handset; application management centralizes app distribution and access.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "What does OTA stand for in mobile updates, and what can it change?",
options: ["On-time arrival of packages", "Office telephone access", "Optical tape archive", "Over-the-air, delivering firmware and OS software updates that can modify device firmware", "Over-the-antenna television only"],
answer: 3,
explain: "OTA updates arrive wirelessly and can modify firmware plus OS software.",
tags: ["mobile", "updates"]
},
{
type: "mcq",
q: "Which employee-side benefits of BYOD, COPE, and CYOD are listed?",
options: ["Longer commutes", "Choice of device type, choice of wireless carrier, and carrying one device instead of separate personal and corporate phones", "Mandatory two phones and higher bills", "No carrier choice", "Forced unfamiliar devices"],
answer: 1,
explain: "Users keep preferred devices and carriers with the convenience of a single handset.",
tags: ["mobile", "deployment-models"]
},
{
type: "mcq",
q: "What did a 2021 Mexican regulation require of financial institutions?",
options: ["Banning all location data", "Sharing passwords publicly", "Closing all digital platforms", "Ending fraud checks", "Collecting and storing customer geolocation data for digital account opening and transactions, with access denied unless the customer consents"],
answer: 4,
explain: "Mexico required geolocation collection and storage with consent as a condition of digital service.",
tags: ["mobile", "risks"]
},
{
type: "mcq",
q: "What reason did the EU give for mandating USB Type-C charging ports?",
options: ["Slowing charging speeds", "Banning wireless charging", "Reducing e-waste and encouraging more sustainable manufacturer choices", "Increasing charger variety", "Raising phone prices"],
answer: 2,
explain: "The stated purpose is less e-waste and more sustainable design decisions.",
tags: ["mobile", "connectivity"]
},
{
type: "mcq",
q: "Which PIN facts are given?",
options: ["A smartphone PIN uses only numbers with 4 to 16 digits, and users often pick a short four-digit PIN like an ATM code, which provides limited security", "PINs include letters and symbols up to 100 digits", "Four-digit PINs are unbreakable", "PINs cannot be configured", "PINs are only for voicemail"],
answer: 0,
explain: "Numeric-only PINs span 4-16 digits, but short familiar four-digit choices are weak.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "Accessing a phone by fingerprint, face, or voice is an example of what, and where is it covered?",
options: ["Geofencing in Module 3", "Fuzzing in Module 1", "Sideloading in Module 9", "Biometrics, covered in Module 7", "Containerization in Module 2"],
answer: 3,
explain: "Fingerprint, face, and voice access are biometrics, deferred to Module 7.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "What is a remote wipe?",
options: ["Installing a new wallpaper", "Erasing sensitive data stored on a lost or stolen mobile device so a thief gains no usable data", "Wiping the screen with a cloth", "Deleting the carrier account", "Charging the battery remotely"],
answer: 1,
explain: "Remote wipe is the last resort when a lost device cannot be located, removing sensitive data.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "What are push notification services in MDM?",
options: ["Pushing phones off desks", "Physical mail delivery", "Loudspeaker announcements", "Pop-up advertisements only", "Sending SMS texts to selected users or groups through push services"],
answer: 4,
explain: "MDM can push SMS texts to chosen users or groups via notification services.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "What does a mobile content management (MCM) system provide?",
options: ["Only wallpaper galleries", "Only calculator apps", "Content creation and editing support for large fleets with editing-history tracking, version control with rollback, and indexing and searching", "Only battery charging", "Only phone sales"],
answer: 2,
explain: "MCM serves hundreds or thousands of employee devices with history, versioning, and search.",
tags: ["mobile", "management"]
},
{
type: "mcq",
q: "Which Microsoft use of FPGAs is cited?",
options: ["Running Bing search algorithms in Microsoft data centers", "Baking bread", "Printing books", "Washing cars", "Flying airplanes"],
answer: 0,
explain: "Microsoft programs data-center FPGAs to run Bing search, alongside aerospace, medical, and wireless uses.",
tags: ["embedded", "hardware"]
},
{
type: "mcq",
q: "What is a smart meter's last-gasp notification?",
options: ["A shutdown of all power forever", "A marketing email", "A weather forecast", "An emergency message transmitted to the utility when a problem occurs", "A final electricity bill"],
answer: 3,
explain: "Unlike analog meters with no emergency channel, smart meters transmit last-gasp problem alerts.",
tags: ["embedded", "smart-meters"]
},
{
type: "mcq",
q: "Which competition facts surround the Ascon selection?",
options: ["CAESAR rejected Ascon", "NIST received 57 submissions, named ten finalists after public cryptographer review, and chose Ascon, already the 2019 CAESAR pick for lightweight authenticated encryption", "One submission with no review", "Selection by coin flip", "No finalists named"],
answer: 1,
explain: "The multiround review narrowed 57 proposals to ten finalists before Ascon won, building on its 2019 CAESAR selection.",
tags: ["embedded", "cryptography"]
},
{
type: "mcq",
q: "Is Ascon meant to replace standard cryptography or to provide post-quantum cryptography?",
options: ["Yes to both", "It replaces all cryptography immediately", "It is purely a quantum computer", "It bans standard algorithms", "Neither: it is not a standard-cryptography replacement and not primarily post-quantum, though one variant showed some resistance to powerful quantum-computer attacks, which was not an evaluation criterion"],
answer: 4,
explain: "Lightweight Ascon targets tiny devices, not general replacement or primary quantum resistance.",
tags: ["embedded", "cryptography"]
},
{
type: "mcq",
q: "What is latency in the resource-versus-security discussion?",
options: ["The price of the chip", "The length of the warranty", "The time between a byte entering a cryptographic algorithm and the output being obtained", "The weight of the device", "The color of the case"],
answer: 2,
explain: "Latency measures algorithm delay; extra cycles cut latency only by spending more power.",
tags: ["embedded", "constraints"]
},
{
type: "mcq",
q: "A technician asks a colleague which USB OTG claim is an advantage. Which listed statement is NOT an advantage?",
options: ["Connecting a mobile device to an infected computer so malware reaches the device", "Acting as a host for external media access", "Acting as a peripheral to another host", "Reading an uninfected flash drive as a host", "Transferring user files to a trusted computer"],
answer: 0,
explain: "Infection from an attached computer is a stated USB OTG vulnerability, not an advantage; host and peripheral roles are the advantages.",
tags: ["mobile", "connection-vulns"]
},
{
type: "mcq",
q: "An executive asks why wireless carriers delay Android OTA updates, citing bandwidth consumption on carrier networks. How should the team respond?",
options: ["Carriers never test anything", "Updates are enormous and Wi-Fi cannot carry them", "Carriers block all updates permanently", "Bandwidth is not the listed reason: update packages are small and usually download over Wi-Fi, while the real carrier delays come from lengthy certification and network-compatibility testing", "Bandwidth is the only reason and testing never happens"],
answer: 3,
explain: "Small OTA packages favor Wi-Fi delivery; carrier-side certification and compatibility testing drive the delays.",
tags: ["mobile", "updates"]
},
{
type: "mcq",
q: "Which lost-device feature is NOT listed for locating a lost or stolen mobile device?",
options: ["Thief picture", "Last known good configuration", "Alarm", "Locate", "Remote lockout"],
answer: 1,
explain: "Alarm, last known location, locate, remote lockout, and thief picture are the listed features.",
tags: ["mobile", "protection"]
},
{
type: "mcq",
q: "Which messaging option is NOT a means of delivering untrusted content to a mobile device?",
options: ["SMS", "MMS", "RCS", "A crafted MMS video", "XRX"],
answer: 4,
explain: "SMS, MMS, and RCS messaging can introduce malware; XRX is not an identified messaging service.",
tags: ["mobile", "untrusted-content"]
},
{
type: "mcq",
q: "Which tool manages the distribution and control of mobile applications?",
options: ["Smart Lock", "OTA", "MAM", "MDM", "MCM"],
answer: 2,
explain: "Mobile application management handles app distribution and access control.",
tags: ["mobile", "management"]
},
{
type: "multi",
q: "Which MDM capabilities are listed? (Select all that apply.)",
options: ["Apply default device settings over the air", "Detect and restrict jailbroken and rooted devices", "Enforce geofencing boundaries for app use", "Perform hardware screen replacement", "Bake bread in the data center"],
answer: [0, 1, 2],
explain: "OTA settings, jailbreak detection, and geofencing are listed MDM capabilities; the other options are not management functions.",
tags: ["mobile", "management"]
},
{
type: "multi",
q: "Which items are listed security constraints for embedded and specialized devices? (Select all that apply.)",
options: ["Inability to patch devices", "Unlimited free energy", "Infinite processing capacity", "Power limits on low-draw devices", "Compute limits on small devices"],
answer: [0, 3, 4],
explain: "Power, compute, and inability to patch are listed constraints; unlimited resources contradict the constraint model.",
tags: ["embedded", "constraints"]
},
{
type: "multi",
q: "Which statements about enterprise deployment models are correct? (Select all that apply.)",
options: ["BYOD users supply their own personal devices", "COPE devices are organization-owned and usable personally", "CYOD employees pay upfront while the business owns the contract", "Corporate-owned devices are employee-owned", "COPE lets employees use any unapproved device with no company involvement"],
answer: [0, 1, 2],
explain: "BYOD is employee-owned, COPE is organization-owned with personal use, and CYOD splits upfront employee payment with business-owned contracts.",
tags: ["mobile", "deployment-models"]
},
{
type: "multi",
q: "Which secure-coding techniques and effects are correctly paired? (Select all that apply.)",
options: ["Code signing confirms authorship and unaltered code", "Dead code adds an unnecessary attack vector", "Obfuscation guarantees bug-free code", "Normalization deletes all backups", "Input validation helps prevent XSS and CSRF"],
answer: [0, 1, 4],
explain: "Validation, signing, and dead-code removal match the secure-coding table; the other pairings are unsupported.",
tags: ["appsec", "secure-coding"]
},
{
type: "multi",
q: "Which ICS and SCADA hardening steps are listed? (Select all that apply.)",
options: ["Disconnect unnecessary connections to the SCADA network", "Remove or disable unnecessary services", "Implement internal and external intrusion detection with incident monitoring", "Rely solely on proprietary protocols for protection", "Keep all default vendor passwords unchanged on every device"],
answer: [0, 1, 2],
explain: "Cutting unneeded links and services plus detection and monitoring are listed; relying on protocol secrecy is explicitly rejected.",
tags: ["embedded", "ics-scada"]
},
{
type: "tf",
q: "In the waterfall model, quality assurance occurs only after testing and just before production.",
answer: true,
explain: "QA sits at the end of the sequential process, so late findings are difficult to address.",
tags: ["appsec", "lifecycle"]
},
{
type: "tf",
q: "Dynamic code analysis should occur before the source code is compiled.",
answer: false,
explain: "Dynamic analysis runs after compilation while the application executes; pre-compilation testing is static analysis.",
tags: ["appsec", "testing"]
},
{
type: "tf",
q: "Geolocation is the process of identifying the geographical location of a mobile device.",
answer: true,
explain: "GPS-enabled devices support geolocation for navigation, social, weather, and fraud-check uses.",
tags: ["mobile", "risks"]
},
{
type: "tf",
q: "Multiple SCADA systems are controlled by a single ICS.",
answer: false,
explain: "The relationship is reversed: multiple ICSs are managed by a larger SCADA system.",
tags: ["embedded", "ics-scada"]
},
{
type: "tf",
q: "Circumventing built-in limitations on an Android smartphone to gain full access is called jailbreaking.",
answer: false,
explain: "Android circumvention is rooting; jailbreaking is the iPhone equivalent.",
tags: ["mobile", "untrusted-content"]
},
{
type: "tf",
q: "A password is described as the strongest type of passcode for a mobile device.",
answer: true,
explain: "Passwords top PINs, biometrics convenience, and swipe patterns in strength.",
tags: ["mobile", "protection"]
},
{
type: "fill",
q: "How many characters long can a text sent by Short Message Service (SMS) be?",
answer: "160",
accepts: ["160 characters"],
explain: "SMS messages carry a maximum of 160 characters.",
tags: ["mobile", "messaging"]
},
{
type: "fill",
q: "What is the maximum number of alphanumeric characters a Quick Response (QR) code can store?",
answer: "4296",
accepts: ["4,296", "4296 characters"],
explain: "QR codes hold website URLs, text, phone numbers, or email up to 4,296 characters.",
tags: ["mobile", "qr"]
},
{
type: "fill",
q: "What is the term for the process of identifying the geographical location of a mobile device?",
answer: "geolocation",
explain: "GPS-enabled geolocation supports navigation, social apps, weather, and fraud detection.",
tags: ["mobile", "risks"]
},
{
type: "fill",
q: "What is it called when a user downloads a mobile app from an unofficial, unapproved third-party store?",
answer: "sideloading",
explain: "Sideloaded apps skip store vetting and may carry malware past smartphone protections.",
tags: ["mobile", "untrusted-content"]
},
{
type: "fill",
q: "Which dynamic analysis technique feeds random input to a program to trigger exceptions such as crashes or memory corruption?",
answer: "fuzzing",
explain: "Fuzzing records the triggering input so the fault can be reproduced and fixed.",
tags: ["appsec", "testing"]
},
{
type: "match",
q: "Match each enterprise deployment model to its description.",
pairs: [
{ item: "BYOD", match: "Employee-owned personal device used for business" },
{ item: "COPE", match: "Organization-owned device also usable personally" },
{ item: "CYOD", match: "Approved choice, employee-paid, business-owned contract" },
{ item: "Corporate-owned", match: "Enterprise-owned device for business only" }
],
explain: "Ownership, payment, and personal-use rules separate the four models.",
tags: ["mobile", "deployment-models"]
},
{
type: "match",
q: "Match each connection method to its vulnerability.",
pairs: [
{ item: "Tethering", match: "Unsecured sharing device infects tethered devices or network" },
{ item: "USB OTG", match: "Infected drive or host computer passes malware to the device" },
{ item: "Malicious USB cable", match: "Hidden Wi-Fi controller poses as keyboard or mouse" },
{ item: "Public Wi-Fi", match: "Attackers eavesdrop beyond organizational control" }
],
explain: "Each sharing or connection path opens a distinct malware or eavesdropping route.",
tags: ["mobile", "connection-vulns"]
},
{
type: "match",
q: "Match each management tool to its focus.",
pairs: [
{ item: "MDM", match: "Remote management of the device itself" },
{ item: "MAM", match: "Distribution and access control for apps" },
{ item: "MCM", match: "Collaborative digital-content creation and versioning" },
{ item: "UEM", match: "Unified device, app, and content management" }
],
explain: "MDM covers devices, MAM covers apps, MCM covers content, and UEM unifies all three.",
tags: ["mobile", "management"]
},
{
type: "match",
q: "Match each embedded-device constraint to its meaning.",
pairs: [
{ item: "Power", match: "Low-draw design cannot support strong security" },
{ item: "Compute", match: "Small size limits complex protections" },
{ item: "Cost", match: "Cheap products ship without protections" },
{ item: "Availability", match: "Timely reliable access hampered by limits" }
],
explain: "Energy, processing, price pressure, and access reliability each bound security choices.",
tags: ["embedded", "constraints"]
},
{
type: "match",
q: "Match each secure-coding technique to its security advantage.",
pairs: [
{ item: "Input validation", match: "Prevents XSS and CSRF attacks" },
{ item: "Code signing", match: "Confirms author and unaltered code" },
{ item: "Obfuscation", match: "Hides inner functionality from attackers" },
{ item: "Stored procedure", match: "Avoids writing new vulnerable subroutines" }
],
explain: "Each technique maps to its table-listed defensive effect.",
tags: ["appsec", "secure-coding"]
},
{
type: "match",
q: "Match each mobile device type to its trait.",
pairs: [
{ item: "Tablet", match: "Touchscreen device without built-in keyboard" },
{ item: "Smartphone", match: "OS with installable apps and Internet access" },
{ item: "Wearable", match: "Worn device such as a smartwatch or tracker" },
{ item: "Web-based computer", match: "Limited OS with browser and online apps only" }
],
explain: "Form, input, OS, and software model separate the four categories.",
tags: ["mobile", "devices"]
},
{
type: "match",
q: "Match each messaging or code format to its capacity or content.",
pairs: [
{ item: "SMS", match: "Text up to 160 characters" },
{ item: "MMS", match: "Text plus pictures, video, or audio" },
{ item: "RCS", match: "Live chat platform with locations and stickers" },
{ item: "QR code", match: "Matrix barcode up to 4,296 characters" }
],
explain: "Capacity and media richness rise from SMS through MMS and RCS, with QR as the printed-data format.",
tags: ["mobile", "messaging"]
},
{
type: "match",
q: "Match each application attack to its defense.",
pairs: [
{ item: "Executable-files attack", match: "Block app from creating or modifying executables" },
{ item: "System tampering", match: "Bar app from modifying special OS areas" },
{ item: "Process-spawning control", match: "Remove the app's process-spawning ability" }
],
explain: "Each defense denies the specific capability the attack abuses.",
tags: ["appsec", "attacks"]
}
]
});
