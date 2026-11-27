/* ═══════════════════════════════════════════════════════════
   ReviewApp · tools.js
   Subnet calculator, number converter, port ref, Linux cmds
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var App = window.ReviewApp;
  var utils = App.core.utils;
  var el = utils.el;

  /* ── Subnet calculator ──────────────────────────────────── */
  function ipToInt(ip) {
    var parts = ip.split('.').map(Number);
    if (parts.length !== 4 || parts.some(function (p) { return isNaN(p) || p < 0 || p > 255; })) return null;
    return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
  }

  function intToIp(n) {
    return [
      (n >>> 24) & 255,
      (n >>> 16) & 255,
      (n >>> 8) & 255,
      n & 255
    ].join('.');
  }

  function cidrToMask(cidr) {
    if (cidr < 0 || cidr > 32) return null;
    if (cidr === 0) return 0;
    return (0xFFFFFFFF << (32 - cidr)) >>> 0;
  }

  function calcSubnet(ipStr, cidr) {
    var ip = ipToInt(ipStr);
    if (ip == null) return { error: 'Invalid IP address' };
    cidr = Number(cidr);
    if (isNaN(cidr) || cidr < 0 || cidr > 32) return { error: 'Invalid CIDR (0-32)' };

    var mask = cidrToMask(cidr);
    var network = (ip & mask) >>> 0;
    var wildcard = (~mask) >>> 0;
    var broadcast = (network | wildcard) >>> 0;
    var hosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr) - 2;
    var first = cidr >= 31 ? network : (network + 1) >>> 0;
    var last = cidr >= 31 ? broadcast : (broadcast - 1) >>> 0;

    var firstOctet = (network >>> 24) & 255;
    var cls = firstOctet < 128 ? 'A' : firstOctet < 192 ? 'B' : firstOctet < 224 ? 'C' : firstOctet < 240 ? 'D' : 'E';
    var isPrivate =
      (firstOctet === 10) ||
      (firstOctet === 172 && ((network >>> 16) & 255) >= 16 && ((network >>> 16) & 255) <= 31) ||
      (firstOctet === 192 && ((network >>> 16) & 255) === 168);

    return {
      ip: ipStr,
      cidr: cidr,
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      firstUsable: intToIp(first),
      lastUsable: intToIp(last),
      usableHosts: hosts,
      mask: intToIp(mask),
      wildcard: intToIp(wildcard),
      class: cls,
      scope: isPrivate ? 'Private' : 'Public',
      networkInt: network,
      maskInt: mask
    };
  }

  function splitSubnets(networkInt, currentCidr, newCidr) {
    if (newCidr <= currentCidr || newCidr > 32) return [];
    var count = Math.pow(2, newCidr - currentCidr);
    var size = Math.pow(2, 32 - newCidr);
    var list = [];
    for (var i = 0; i < count; i++) {
      var net = (networkInt + i * size) >>> 0;
      var bcast = (net + size - 1) >>> 0;
      list.push({
        network: intToIp(net) + '/' + newCidr,
        broadcast: intToIp(bcast),
        first: intToIp(newCidr >= 31 ? net : (net + 1) >>> 0),
        last: intToIp(newCidr >= 31 ? bcast : (bcast - 1) >>> 0),
        hosts: newCidr >= 31 ? (newCidr === 32 ? 1 : 2) : size - 2
      });
    }
    return list;
  }

  /* ── Number converter ───────────────────────────────────── */
  function convertNumber(value, fromBase) {
    var n = parseInt(String(value).replace(/\s/g, ''), fromBase);
    if (isNaN(n)) return null;
    return {
      decimal: String(n),
      hex: n.toString(16).toUpperCase(),
      octal: n.toString(8),
      binary: n.toString(2)
    };
  }

  /* ── Port reference ─────────────────────────────────────── */
  // Each entry: one primary service per row. `cat` groups services for the
  // "by category" sort. `alt` lists other important services sharing the
  // SAME port (same row, separate column). `detail` is optional Markdown
  // shown when the row is opened (click) — supports **bold**, *italic*,
  // `code`, ```blocks```, lists, tables and links via App.markdown.
  var PORT_CATEGORIES = [
    'Remote Access', 'Mail', 'Web', 'File Transfer', 'Network Services',
    'Directory & Auth', 'Databases', 'File Sharing', 'VPN & Routing', 'Voice & News'
  ];

  var BASE_PORTS = [
    { port: '20-21', name: 'FTP', desc: 'File Transfer Protocol (control 21 / data 20)', cat: 'File Transfer',
      alt: [{ name: 'FTPS', desc: 'FTP over TLS — same ports, explicit TLS upgrade' }],
      detail: '**FTP** uses two channels: **21** for commands and **20** for active-mode data.\n\n- Credentials and data travel in **cleartext** — prefer SFTP/FTPS.\n- Passive mode opens a dynamic data port chosen by the server.\n\n```\nftp files.example.com\n```' },
    { port: '22', name: 'SSH', desc: 'Secure Shell', cat: 'Remote Access',
      alt: [{ name: 'SFTP', desc: 'SSH File Transfer — file transfer subsystem inside SSH' }, { name: 'SCP', desc: 'Legacy secure copy over SSH (deprecated in favor of SFTP)' }],
      detail: '**SSH** gives encrypted remote login, tunneling and file transfer on a **single port**.\n\n- **SFTP** and **SCP** reuse this port — no extra firewall rule needed.\n- Harden it: disable `PasswordAuthentication`, use keys.\n\n```\nssh user@host\nsftp user@host\n```' },
    { port: '23', name: 'Telnet', desc: 'Unencrypted remote login', cat: 'Remote Access', alt: [],
      detail: '**Telnet** is the cleartext ancestor of SSH — everything (including passwords) travels readable.\n\n- Only acceptable on isolated lab/legacy gear.\n- Replace with **SSH (22)** everywhere else.\n\n```\ntelnet 192.168.1.1\n```' },
    { port: '25', name: 'SMTP', desc: 'Simple Mail Transfer Protocol', cat: 'Mail',
      alt: [{ name: 'SMTP relay', desc: 'Server-to-server mail relay between MTAs' }],
      detail: '**SMTP (25)** moves mail **between servers**. Clients should submit via **587**, not 25.\n\n- Many ISPs/clouds **block outbound 25** to fight spam.\n- Authenticate relays; open relays get blocklisted.\n\n```\ntelnet mail.example.com 25\nEHLO client\n```' },
    { port: '53', name: 'DNS', desc: 'Domain Name System', cat: 'Network Services',
      alt: [{ name: 'DNS (TCP)', desc: 'Same port over TCP for zone transfers and large responses' }],
      detail: '**DNS (53)** resolves names — mostly **UDP**, falling back to **TCP** for zone transfers (`AXFR`) and responses over 512 bytes.\n\n- Encrypted variants live elsewhere: **DoT on 853**, **DoH on 443**.\n\n```\nnslookup example.com\ndig @8.8.8.8 example.com\n```' },
    { port: '67/68', name: 'DHCP', desc: 'Dynamic Host Configuration Protocol', cat: 'Network Services',
      alt: [{ name: 'BOOTP', desc: 'Legacy bootstrap protocol — same ports, DHCP predecessor' }],
      detail: '**DHCP** leases IPs automatically: client broadcasts from **68**, server answers from **67** (**UDP**).\n\n- Remember **DORA**: Discover → Offer → Request → ACK.\n- Rogue DHCP servers are a classic MITM vector.\n\n```\nipconfig /renew\ndhclient -v eth0\n```' },
    { port: '69', name: 'TFTP', desc: 'Trivial File Transfer Protocol', cat: 'File Transfer', alt: [],
      detail: '**TFTP (UDP 69)** is a minimal, **unauthenticated** file transfer used for PXE boot and pushing configs to switches/phones.\n\n- No login, no encryption — never expose it past the LAN.\n\n```\ntftp 192.168.1.1\nget running-config\n```' },
    { port: '80', name: 'HTTP', desc: 'Hypertext Transfer Protocol', cat: 'Web',
      alt: [{ name: 'WebSocket (ws)', desc: 'Upgrades from HTTP on the same port for live duplex channels' }, { name: 'ACME HTTP-01', desc: 'Certificate validation challenges served over port 80' }],
      detail: '**HTTP (80)** is cleartext web traffic. Use it to **redirect to 443**, not to serve content.\n\n- **WebSocket (`ws://`)** starts as an HTTP upgrade on this port.\n- Let\u2019s Encrypt HTTP-01 challenges validate here.\n\n```\ncurl -I http://example.com\n```' },
    { port: '110', name: 'POP3', desc: 'Post Office Protocol v3', cat: 'Mail', alt: [],
      detail: '**POP3 (110)** downloads mail and (usually) **deletes it from the server** — one device, offline reading.\n\n- Cleartext by default; the TLS variant is **POP3S (995)**.\n- Prefer IMAP when several devices share the mailbox.\n\n```\ntelnet mail.example.com 110\nUSER alice\n```' },
    { port: '123', name: 'NTP', desc: 'Network Time Protocol', cat: 'Network Services', alt: [],
      detail: '**NTP (UDP 123)** keeps clocks in sync — critical for Kerberos, TLS certs and logs.\n\n- Stratum hierarchy: stratum 0 (atomic clock) → 1 → 2…\n- Open NTP servers get abused for **amplification DDoS** — restrict queries.\n\n```\nntpq -p\nchronyc sources\n```' },
    { port: '143', name: 'IMAP', desc: 'Internet Message Access Protocol', cat: 'Mail', alt: [],
      detail: '**IMAP (143)** keeps mail **on the server**, synced across all devices (unlike POP3).\n\n- Cleartext by default; use **IMAPS (993)** or StartTLS.\n\n```\ntelnet mail.example.com 143\na001 LOGIN alice secret\n```' },
    { port: '161/162', name: 'SNMP', desc: 'Simple Network Management Protocol', cat: 'Network Services',
      alt: [{ name: 'SNMP Trap', desc: 'Agent-initiated alerts sent to the manager on port 162' }],
      detail: '**SNMP** monitors devices: managers poll agents on **161 (UDP)**, agents push alerts (**traps**) to **162**.\n\n- v1/v2c use **community strings** (`public`/`private`) in cleartext.\n- Use **SNMPv3** (auth + privacy) in production.\n\n```\nsnmpwalk -v2c -c public router1\n```' },
    { port: '389', name: 'LDAP', desc: 'Lightweight Directory Access Protocol', cat: 'Directory & Auth',
      alt: [{ name: 'LDAP + StartTLS', desc: 'Opportunistic TLS upgrade on the same port 389' }],
      detail: '**LDAP (389)** queries directories (users, groups, hosts) — cleartext unless upgraded.\n\n- **StartTLS** encrypts on 389; **LDAPS (636)** is TLS from the first byte.\n\n```\nldapsearch -x -H ldap://dc.example.com -b "dc=example,dc=com"\n```' },
    { port: '443', name: 'HTTPS', desc: 'HTTP Secure (TLS)', cat: 'Web',
      alt: [{ name: 'DoH', desc: 'DNS over HTTPS — encrypted DNS queries inside HTTPS' }, { name: 'HTTP/3 (QUIC)', desc: 'Next-gen HTTP over QUIC, also on UDP 443' }],
      detail: '**HTTPS (443)** is HTTP inside **TLS** — the default port of the modern web.\n\n- It also carries **DoH** (encrypted DNS) and **HTTP/3 over QUIC (UDP 443)**.\n- Freeing 443 in a firewall breaks far more than browsing.\n\n```\ncurl -I https://example.com\nopenssl s_client -connect example.com:443\n```' },
    { port: '445', name: 'SMB', desc: 'Server Message Block', cat: 'File Sharing',
      alt: [{ name: 'CIFS', desc: 'Older SMB dialect name — same protocol family, same port' }],
      detail: '**SMB (445)** shares files/printers on Windows networks (direct TCP; the old NetBIOS ports 137-139 are legacy).\n\n- Exposed 445 drove **WannaCry/EternalBlue** — never publish it to the internet.\n- Disable **SMBv1**; require signing.\n\n```\nsmbclient -L //server\nnet use Z: \\\\server\\share\n```' },
    { port: '514', name: 'Syslog', desc: 'System logging', cat: 'Network Services',
      alt: [{ name: 'RSyslog (TCP)', desc: 'Reliable TCP forwarding on the same port 514' }],
      detail: '**Syslog (514)** centralizes logs — classic **UDP**, reliable forwarders use **TCP 514**.\n\n- Forward everything to a SIEM; local-only logs die with the host.\n\n```\nlogger -n loghost "test event"\n*.* @@loghost:514\n```' },
    { port: '587', name: 'SMTP Sub', desc: 'SMTP message submission', cat: 'Mail', alt: [],
      detail: '**Submission (587)** is where **clients** send mail — requires **auth + STARTTLS**, unlike port 25.\n\n- Point MUAs here, keep 25 for server-to-server relay.\n- SMTPS (implicit TLS) uses **465**.\n\n```\nopenssl s_client -starttls smtp -connect mail.example.com:587\n```' },
    { port: '636', name: 'LDAPS', desc: 'LDAP over TLS', cat: 'Directory & Auth', alt: [],
      detail: '**LDAPS (636)** is LDAP with **TLS from the first byte** (vs StartTLS upgrade on 389).\n\n- Preferred for AD/LDAP binds carrying credentials.\n\n```\nldapsearch -H ldaps://dc.example.com -b "dc=example,dc=com"\n```' },
    { port: '993', name: 'IMAPS', desc: 'IMAP over TLS', cat: 'Mail', alt: [],
      detail: '**IMAPS (993)** is IMAP wrapped in **TLS** — the secure default for reading mail on all devices.\n\n```\nopenssl s_client -connect mail.example.com:993\n```' },
    { port: '995', name: 'POP3S', desc: 'POP3 over TLS', cat: 'Mail', alt: [],
      detail: '**POP3S (995)** is POP3 wrapped in **TLS** — download-and-delete, but encrypted.\n\n- Still single-device semantics; IMAPS syncs everywhere.\n\n```\nopenssl s_client -connect mail.example.com:995\n```' },
    { port: '1433', name: 'MSSQL', desc: 'Microsoft SQL Server', cat: 'Databases', alt: [],
      detail: '**MSSQL (1433/TCP)** serves SQL Server instances.\n\n- Never expose to the internet — brute-force and worm target.\n- Named instances may also use **UDP 1434** (browser service).\n\n```\nsqlcmd -S dbhost,1433 -U sa\n```' },
    { port: '1521', name: 'Oracle', desc: 'Oracle database listener', cat: 'Databases', alt: [],
      detail: '**Oracle listener (1521/TCP)** routes clients to database services/SIDs.\n\n```\nsqlplus user/pass@dbhost:1521/ORCL\n```' },
    { port: '3306', name: 'MySQL', desc: 'MySQL / MariaDB', cat: 'Databases',
      alt: [{ name: 'MariaDB', desc: 'Drop-in MySQL fork — listens on the same 3306' }],
      detail: '**MySQL/MariaDB (3306/TCP)** — the classic LAMP database port.\n\n- Bind to localhost or a private net; require TLS for remote apps.\n\n```\nmysql -h dbhost -P 3306 -u app -p\n```' },
    { port: '3389', name: 'RDP', desc: 'Remote Desktop Protocol', cat: 'Remote Access', alt: [],
      detail: '**RDP (3389)** is Windows graphical remote access.\n\n- Top ransomware vector — put it behind **VPN + MFA** and **NLA**.\n- Never port-forward 3389 to the internet.\n\n```\nxfreerdp /v:server /u:admin\n```' },
    { port: '5060', name: 'SIP', desc: 'Session Initiation Protocol', cat: 'Voice & News',
      alt: [{ name: 'SIP (TCP)', desc: 'Same port over TCP for large/trunked signaling (UDP is the default)' }],
      detail: '**SIP (5060, UDP/TCP)** sets up VoIP calls; voice itself flows over negotiated **RTP** ports.\n\n- Encrypted signaling variant **SIPS uses 5061 (TLS)**.\n\n```\nsngrep port 5060\n```' },
    { port: '5432', name: 'PostgreSQL', desc: 'PostgreSQL database', cat: 'Databases', alt: [],
      detail: '**PostgreSQL (5432/TCP)** — restrict with `pg_hba.conf`, enforce **SCRAM + TLS** for remote apps.\n\n```\npsql -h dbhost -p 5432 -U app\n```' },
    { port: '5900', name: 'VNC', desc: 'Virtual Network Computing', cat: 'Remote Access', alt: [],
      detail: '**VNC (5900+)** mirrors a desktop; display `:1` is 5901, `:2` is 5902, and so on.\n\n- Classic VNC auth is weak — tunnel through **SSH** or a VPN.\n\n```\nvncviewer host:5900\nssh -L 5900:localhost:5900 user@host\n```' },
    { port: '6379', name: 'Redis', desc: 'Redis key-value store', cat: 'Databases', alt: [],
      detail: '**Redis (6379/TCP)** is an in-memory store — historically **no auth by default**.\n\n- Unprotected instances get cryptomined within minutes online.\n- Bind to localhost, set `requirepass`, or use a socket.\n\n```\nredis-cli -h cachehost -p 6379 ping\n```' },
    { port: '8080', name: 'HTTP-Alt', desc: 'Alternative HTTP / proxies', cat: 'Web',
      alt: [{ name: 'Proxy', desc: 'Forward/reverse proxies commonly listen here' }, { name: 'Admin consoles', desc: 'App servers and admin UIs often bind here by default' }],
      detail: '**8080** is the conventional **alternate HTTP** port — proxies, dev servers, admin consoles.\n\n```\npython3 -m http.server 8080\nhttp_proxy=http://proxy:8080\n```' },
    { port: '8443', name: 'HTTPS-Alt', desc: 'Alternative HTTPS', cat: 'Web',
      alt: [{ name: 'Admin consoles (TLS)', desc: 'TLS admin UIs commonly bind here' }],
      detail: '**8443** is the conventional **alternate HTTPS** port — same TLS semantics as 443.\n\n```\ncurl -k https://host:8443/\n```' },
    { port: '27017', name: 'MongoDB', desc: 'MongoDB database', cat: 'Databases', alt: [],
      detail: '**MongoDB (27017/TCP)** — old versions shipped **open with no auth**.\n\n- Enable access control, bind to private nets, encrypt in transit.\n\n```\nmongosh mongodb://dbhost:27017\n```' },
    { port: '11211', name: 'Memcached', desc: 'Memcached cache', cat: 'Databases', alt: [],
      detail: '**Memcached (11211)** is a plain-text cache with **no authentication**.\n\n- Never expose it; abused for **UDP amplification DDoS**.\n- Firewall it to app servers only (UDP especially).\n\n```\ntelnet cachehost 11211\nstats\n```' },
    { port: '2049', name: 'NFS', desc: 'Network File System', cat: 'File Transfer',
      alt: [{ name: 'NFS helpers', desc: 'v2/v3 mountd, lockd and rpcbind use extra dynamic ports' }],
      detail: '**NFS (2049)** shares Unix filesystems — **v4 needs only this TCP port**, v2/v3 need helper ports too.\n\n- Export read-only where possible; use `root_squash` + Kerberos (`sec=krb5p`).\n\n```\nshowmount -e nfshost\nmount nfshost:/data /mnt\n```' },
    { port: '88', name: 'Kerberos', desc: 'Kerberos authentication', cat: 'Directory & Auth', alt: [],
      detail: '**Kerberos (88, UDP/TCP)** is the ticket-based auth behind **Active Directory** and single sign-on.\n\n- Needs working **DNS + NTP** (clock skew over ~5 min breaks tickets).\n\n```\nkinit alice@EXAMPLE.COM\nklist\n```' },
    { port: '119', name: 'NNTP', desc: 'Network News Transfer Protocol', cat: 'Voice & News', alt: [],
      detail: '**NNTP (119)** serves Usenet/newsgroups; the TLS variant **NNTPS uses 563**.\n\n- Rare today outside providers and archives.' },
    { port: '179', name: 'BGP', desc: 'Border Gateway Protocol', cat: 'VPN & Routing', alt: [],
      detail: '**BGP (179/TCP)** exchanges routes **between autonomous systems** — the protocol that holds the internet together.\n\n- Misconfigurations/leaks can hijack traffic globally; MD5/TTL-auth peerings.\n\n```\nshow ip bgp summary\n```' },
    { port: '500', name: 'ISAKMP', desc: 'IPsec key exchange (IKE)', cat: 'VPN & Routing',
      alt: [{ name: 'NAT-T', desc: 'IKE NAT traversal floats to UDP 4500 when NAT is detected' }],
      detail: '**IKE (UDP 500)** negotiates **IPsec** tunnels (phase 1/2).\n\n- Behind NAT it migrates to **UDP 4500 (NAT-T)**.\n\n```\nike-scan vpn.example.com\n```' },
    { port: '1701', name: 'L2TP', desc: 'Layer 2 Tunneling Protocol', cat: 'VPN & Routing',
      alt: [{ name: 'L2TP/IPsec', desc: 'Usually bundled with IPsec (UDP 500 + 4500) since L2TP alone is unencrypted' }],
      detail: '**L2TP (UDP 1701)** tunnels PPP but provides **no encryption itself** — always pair with **IPsec**.\n\n```\nWatch for UDP 500 + 4500 + 1701 together.\n```' },
    { port: '1723', name: 'PPTP', desc: 'Point-to-Point Tunneling Protocol', cat: 'VPN & Routing',
      alt: [{ name: 'GRE', desc: 'Companion protocol 47 carries the tunneled data alongside TCP 1723' }],
      detail: '**PPTP (TCP 1723 + GRE 47)** is a legacy VPN — **cryptographically broken**, lab-only.\n\n- Migrate to WireGuard or IKEv2/IPsec.' },
    { port: '1812/1813', name: 'RADIUS', desc: 'Remote Authentication Dial-In User Service', cat: 'Directory & Auth',
      alt: [{ name: 'RADIUS Acct', desc: 'Accounting records flow on 1813 while auth/authz uses 1812' }],
      detail: '**RADIUS** centralizes **AAA**: authentication on **1812 (UDP)**, accounting on **1813**.\n\n- Carries Wi-Fi/VPN/switch logins to a central credential store.\n\n```\nradtest alice secret radius 0 testing123\n```' }
  ];

  // ── Custom ports (user additions + deletions of built-ins) ──
  // Persisted in localStorage so they survive reloads without touching
  // certification content or the IndexedDB study-data schema.
  var CUSTOM_KEY = 'reviewapp.v1.ports.custom';
  var DELETED_KEY = 'reviewapp.v1.ports.deleted';

  function readJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (raw == null) return fallback;
      var value = JSON.parse(raw);
      return value == null ? fallback : value;
    } catch (e) { return fallback; }
  }

  function writeJson(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function portId(p) { return String(p.port) + '|' + String(p.name); }

  function portNumOf(portStr) {
    var m = String(portStr || '').match(/\d+/);
    return m ? parseInt(m[0], 10) : 999999;
  }

  function getCustomPorts() {
    var list = readJson(CUSTOM_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function getDeletedPortIds() {
    var list = readJson(DELETED_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function getPortCategories() { return PORT_CATEGORIES.slice(); }

  function getPorts() {
    var deleted = {};
    getDeletedPortIds().forEach(function (id) { deleted[id] = true; });
    var out = [];
    BASE_PORTS.forEach(function (p) {
      if (deleted[portId(p)]) return;
      out.push(p);
    });
    getCustomPorts().forEach(function (p) {
      var entry = Object.assign({}, p);
      entry.custom = true;
      out.push(entry);
    });
    return out;
  }

  function addCustomPort(entry) {
    entry = entry || {};
    var port = String(entry.port == null ? '' : entry.port).trim();
    var name = String(entry.name == null ? '' : entry.name).trim();
    var desc = String(entry.desc == null ? '' : entry.desc).trim();
    if (!port || !name || !desc) return { error: 'Port, service and description are required.' };
    if (!/\d/.test(port)) return { error: 'Port must contain a number (e.g. 8080 or 20-21).' };
    var cat = String(entry.cat == null ? '' : entry.cat).trim() || 'Other';
    var alt = Array.isArray(entry.alt) ? entry.alt.filter(function (a) {
      return a && String(a.name || '').trim() && String(a.desc || '').trim();
    }).map(function (a) { return { name: String(a.name).trim(), desc: String(a.desc).trim() }; }) : [];
    var detail = String(entry.detail == null ? '' : entry.detail);
    var list = getCustomPorts();
    var id = port + '|' + name;
    var exists = list.some(function (p) { return portId(p) === id; }) ||
      BASE_PORTS.some(function (p) { return portId(p) === id && getDeletedPortIds().indexOf(id) < 0; });
    if (exists) return { error: 'That port + service already exists.' };
    var record = { port: port, name: name, desc: desc, cat: cat, alt: alt, detail: detail, custom: true, addedAt: Date.now() };
    list.push(record);
    writeJson(CUSTOM_KEY, list);
    return { entry: record };
  }

  function deletePort(id) {
    id = String(id);
    var customs = getCustomPorts();
    var kept = customs.filter(function (p) { return portId(p) !== id; });
    if (kept.length !== customs.length) {
      writeJson(CUSTOM_KEY, kept);
      return true;
    }
    var deleted = getDeletedPortIds();
    if (deleted.indexOf(id) < 0) {
      deleted.push(id);
      writeJson(DELETED_KEY, deleted);
      return true;
    }
    return false;
  }

  function resetPorts() {
    try {
      window.localStorage.removeItem(CUSTOM_KEY);
      window.localStorage.removeItem(DELETED_KEY);
    } catch (e) {}
  }

  function hasPortCustomizations() {
    return getCustomPorts().length > 0 || getDeletedPortIds().length > 0;
  }

  /* ── Linux command reference ────────────────────────────── */
  var COMMANDS = [
    { cmd: 'ls', desc: 'List directory contents', example: 'ls -la /etc' },
    { cmd: 'cd', desc: 'Change directory', example: 'cd /var/log' },
    { cmd: 'pwd', desc: 'Print working directory', example: 'pwd' },
    { cmd: 'cp', desc: 'Copy files/directories', example: 'cp -r src/ dest/' },
    { cmd: 'mv', desc: 'Move or rename', example: 'mv old.txt new.txt' },
    { cmd: 'rm', desc: 'Remove files/directories', example: 'rm -rf temp/' },
    { cmd: 'mkdir', desc: 'Create directory', example: 'mkdir -p a/b/c' },
    { cmd: 'rmdir', desc: 'Remove empty directory', example: 'rmdir empty_dir' },
    { cmd: 'touch', desc: 'Create empty file or update timestamp', example: 'touch file.txt' },
    { cmd: 'cat', desc: 'Concatenate and display file', example: 'cat /etc/passwd' },
    { cmd: 'less', desc: 'Page through a file', example: 'less /var/log/syslog' },
    { cmd: 'head', desc: 'Show first lines of file', example: 'head -n 20 file.log' },
    { cmd: 'tail', desc: 'Show last lines of file', example: 'tail -f /var/log/syslog' },
    { cmd: 'grep', desc: 'Search text with patterns', example: 'grep -rn "error" /var/log' },
    { cmd: 'find', desc: 'Search for files', example: 'find / -name "*.conf" 2>/dev/null' },
    { cmd: 'chmod', desc: 'Change file permissions', example: 'chmod 755 script.sh' },
    { cmd: 'chown', desc: 'Change file owner/group', example: 'chown user:group file' },
    { cmd: 'chgrp', desc: 'Change group ownership', example: 'chgrp developers file' },
    { cmd: 'ps', desc: 'List processes', example: 'ps aux | grep nginx' },
    { cmd: 'top', desc: 'Interactive process viewer', example: 'top' },
    { cmd: 'htop', desc: 'Enhanced process viewer', example: 'htop' },
    { cmd: 'kill', desc: 'Send signal to process', example: 'kill -9 1234' },
    { cmd: 'killall', desc: 'Kill processes by name', example: 'killall firefox' },
    { cmd: 'df', desc: 'Disk free space', example: 'df -h' },
    { cmd: 'du', desc: 'Disk usage', example: 'du -sh /var/*' },
    { cmd: 'free', desc: 'Memory usage', example: 'free -h' },
    { cmd: 'uname', desc: 'System information', example: 'uname -a' },
    { cmd: 'uptime', desc: 'System uptime and load', example: 'uptime' },
    { cmd: 'whoami', desc: 'Current username', example: 'whoami' },
    { cmd: 'id', desc: 'User and group IDs', example: 'id' },
    { cmd: 'su', desc: 'Switch user', example: 'su - root' },
    { cmd: 'sudo', desc: 'Run as another user (usually root)', example: 'sudo systemctl restart ssh' },
    { cmd: 'passwd', desc: 'Change password', example: 'passwd username' },
    { cmd: 'useradd', desc: 'Create a user', example: 'useradd -m -s /bin/bash alice' },
    { cmd: 'userdel', desc: 'Delete a user', example: 'userdel -r alice' },
    { cmd: 'groupadd', desc: 'Create a group', example: 'groupadd developers' },
    { cmd: 'systemctl', desc: 'Control systemd services', example: 'systemctl status nginx' },
    { cmd: 'journalctl', desc: 'Query systemd journal', example: 'journalctl -u ssh -f' },
    { cmd: 'ip', desc: 'Network interface configuration', example: 'ip addr show' },
    { cmd: 'ss', desc: 'Socket statistics', example: 'ss -tulpn' },
    { cmd: 'ping', desc: 'Test network connectivity', example: 'ping -c 4 8.8.8.8' },
    { cmd: 'traceroute', desc: 'Trace packet route', example: 'traceroute example.com' },
    { cmd: 'curl', desc: 'Transfer data from URLs', example: 'curl -I https://example.com' },
    { cmd: 'wget', desc: 'Download files', example: 'wget https://example.com/file.tar.gz' },
    { cmd: 'scp', desc: 'Secure copy over SSH', example: 'scp file.txt user@host:/path/' },
    { cmd: 'rsync', desc: 'Fast file synchronization', example: 'rsync -avz src/ user@host:dest/' },
    { cmd: 'tar', desc: 'Archive files', example: 'tar -czvf archive.tar.gz dir/' },
    { cmd: 'gzip', desc: 'Compress files', example: 'gzip large.log' },
    { cmd: 'gunzip', desc: 'Decompress gzip files', example: 'gunzip large.log.gz' },
    { cmd: 'ln', desc: 'Create links', example: 'ln -s /path/to/target linkname' },
    { cmd: 'mount', desc: 'Mount filesystems', example: 'mount /dev/sdb1 /mnt' },
    { cmd: 'umount', desc: 'Unmount filesystems', example: 'umount /mnt' },
    { cmd: 'fdisk', desc: 'Partition table manipulator', example: 'sudo fdisk -l' },
    { cmd: 'lsblk', desc: 'List block devices', example: 'lsblk -f' },
    { cmd: 'apt', desc: 'Package manager (Debian/Ubuntu)', example: 'sudo apt update && sudo apt upgrade' },
    { cmd: 'yum', desc: 'Package manager (RHEL/CentOS)', example: 'sudo yum install vim' },
    { cmd: 'dnf', desc: 'Modern package manager (Fedora)', example: 'sudo dnf install htop' },
    { cmd: 'systemctl', desc: 'Manage services', example: 'sudo systemctl enable --now nginx' },
    { cmd: 'crontab', desc: 'Edit scheduled tasks', example: 'crontab -e' },
    { cmd: 'history', desc: 'Command history', example: 'history | tail -20' },
    { cmd: 'man', desc: 'Manual pages', example: 'man ls' },
    { cmd: 'which', desc: 'Locate a command', example: 'which python3' },
    { cmd: 'echo', desc: 'Display a line of text', example: 'echo $PATH' },
    { cmd: 'export', desc: 'Set environment variable', example: 'export PATH=$PATH:/opt/bin' },
    { cmd: 'env', desc: 'Show environment', example: 'env | grep PATH' },
    { cmd: 'tee', desc: 'Read stdin, write to stdout and files', example: 'echo hi | tee -a log.txt' },
    { cmd: 'awk', desc: 'Pattern scanning and processing', example: "awk '{print $1}' file.txt" },
    { cmd: 'sed', desc: 'Stream editor', example: "sed -i 's/old/new/g' file.txt" },
    { cmd: 'cut', desc: 'Remove sections from lines', example: 'cut -d: -f1 /etc/passwd' },
    { cmd: 'sort', desc: 'Sort lines', example: 'sort -n numbers.txt' },
    { cmd: 'uniq', desc: 'Report or omit repeated lines', example: 'sort file | uniq -c' },
    { cmd: 'wc', desc: 'Word, line, character count', example: 'wc -l file.txt' },
    { cmd: 'diff', desc: 'Compare files', example: 'diff -u old.txt new.txt' },
    { cmd: 'chmod', desc: 'Change mode (permissions)', example: 'chmod u+x script.sh' },
    { cmd: 'getfacl', desc: 'Get file ACL', example: 'getfacl /shared' },
    { cmd: 'setfacl', desc: 'Set file ACL', example: 'setfacl -m u:alice:rwx /shared' }
  ];

  /* ── Linux permissions calculator ──────────────────────── */
  var COMMON_MODES = [
    { mode: '644', name: 'Regular files', note: 'Owner rw · group/other read-only. Typical default.' },
    { mode: '755', name: 'Scripts & directories', note: 'Owner rwx · group/other rx. Classic executable.' },
    { mode: '700', name: 'Private directory', note: 'Only the owner has any access.' },
    { mode: '600', name: 'Private file', note: 'Owner rw only — SSH keys, configs with secrets.' },
    { mode: '666', name: 'World-writable file', note: 'Everyone can read/write. Restricted by umask.' },
    { mode: '777', name: 'World-writable everything', note: 'Security risk — avoid on shared systems.' },
    { mode: '4755', name: 'setuid', note: 'Runs with the file owner’s privileges (e.g. /usr/bin/passwd).' },
    { mode: '2755', name: 'setgid', note: 'New files in a directory inherit the directory’s group.' },
    { mode: '1777', name: 'Sticky (e.g. /tmp)', note: 'Only a file’s owner can delete it, even with write on the dir.' }
  ];

  // special: { suid, sgid, sticky } · user/group/other: { r, w, x } — all booleans
  function permsFromMode(special, user, group, other) {
    function num(p) { return (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0); }
    function sym(p, extra) {
      var s = (p.r ? 'r' : '-') + (p.w ? 'w' : '-') + (p.x ? 'x' : '-');
      if (extra) s = s.slice(0, 2) + (p.x ? extra : extra.toUpperCase());
      return s;
    }
    var u = num(user), g = num(group), o = num(other);
    var sp = (special.suid ? 4 : 0) + (special.sgid ? 2 : 0) + (special.sticky ? 1 : 0);
    var octal = (sp ? String(sp) : '') + u + g + o;
    return {
      octal: octal,
      symbolic: sym(user, special.suid ? 's' : null) + sym(group, special.sgid ? 's' : null) + sym(other, special.sticky ? 't' : null),
      user: u, group: g, other: o, special: sp,
      command: 'chmod ' + octal + ' <file>'
    };
  }

  function parseMode(octal) {
    var m = String(octal || '').trim();
    if (!/^[0-7]{3,4}$/.test(m)) return null;
    var special = m.length === 4 ? Number(m.charAt(0)) : 0;
    function bits(n) { return { r: !!(n & 4), w: !!(n & 2), x: !!(n & 1) }; }
    return {
      special: { suid: !!(special & 4), sgid: !!(special & 2), sticky: !!(special & 1) },
      user: bits(Number(m.charAt(m.length - 3))),
      group: bits(Number(m.charAt(m.length - 2))),
      other: bits(Number(m.charAt(m.length - 1)))
    };
  }

  // Parse a symbolic permission string into the same shape as parseMode.
  // Accepts the 9-char form (rwxr-xr--) with an optional leading type char
  // (-, d, l, ...), special bits rendered as s/S/t/T in the execute slots,
  // and the chmod-style comma form u=rwx,g=rx,o=rx.
  function permsFromSymbolic(sym) {
    var s = String(sym == null ? '' : sym).trim().replace(/\s+/g, '');
    if (!s) return null;

    // chmod-style comma form: u=rwx,g=rx,o=rx (multiple clauses per class are
    // allowed, e.g. u=rwx,u=s — rwx bits accumulate and special bits set flags)
    if (s.indexOf('=') !== -1) {
      var classes = { u: 'user', g: 'group', o: 'other' };
      var out = { special: { suid: false, sgid: false, sticky: false }, user: null, group: null, other: null };
      var parts = s.split(',');
      if (parts.length < 1 || parts.length > 6) return null;
      for (var i = 0; i < parts.length; i++) {
        var m = /^([ugo])=(.*)$/.exec(parts[i].trim());
        if (!m) return null;
        var cls = m[1];
        var cur = out[classes[cls]];
        if (!cur) { cur = { r: false, w: false, x: false }; out[classes[cls]] = cur; }
        var chars = m[2].split('');
        for (var j = 0; j < chars.length; j++) {
          var ch = chars[j];
          if (ch === 'r') cur.r = true;
          else if (ch === 'w') cur.w = true;
          else if (ch === 'x') cur.x = true;
          else if (ch === 's' || ch === 'S') {
            if (cls === 'u') out.special.suid = true;
            else if (cls === 'g') out.special.sgid = true;
            else return null;
          } else if (ch === 't' || ch === 'T') {
            if (cls !== 'o') return null;
            out.special.sticky = true;
          } else return null;
        }
      }
      if (!out.user || !out.group || !out.other) return null;
      return out;
    }

    // 9-char body, optionally prefixed by a single file-type character
    var body = null;
    if (/^[rwxsStT-]{9}$/.test(s)) body = s;
    else if (s.length === 10 && /^[dlbcps-]/.test(s.charAt(0)) && /^[rwxsStT-]{9}$/.test(s.slice(1))) body = s.slice(1);
    if (!body) return null;

    var special = { suid: false, sgid: false, sticky: false };
    function slot(seg, isUser, isGroup) {
      var ch = seg.charAt(2);
      var x = ch === 'x';
      if (ch === 's' || ch === 'S') {
        x = ch === 's';
        if (isUser) special.suid = true;
        else if (isGroup) special.sgid = true;
        else return null;
      } else if (ch === 't' || ch === 'T') {
        x = ch === 't';
        if (isUser || isGroup) return null;
        special.sticky = true;
      }
      return { r: seg.charAt(0) === 'r', w: seg.charAt(1) === 'w', x: x };
    }
    var u = slot(body.slice(0, 3), true, false);
    var g = slot(body.slice(3, 6), false, true);
    var o = slot(body.slice(6, 9), false, false);
    if (!u || !g || !o) return null;
    return { special: special, user: u, group: g, other: o };
  }

  // Apply a symbolic chmod expression (e.g. 'u+x', 'g-w,o+r', 'a-x', 'u=rwx',
  // 'g+s', 'o+t') to a permission state and return the new state, or null if
  // the expression is not valid. `state` uses the parseMode shape:
  // { special: {suid,sgid,sticky}, user:{r,w,x}, group:{...}, other:{...} }.
  //
  // Semantics follow chmod: 'a' or a missing who means all classes; '=' sets
  // the listed bits exactly (clearing the rest of the class); '+' adds and
  // '-' removes. Special bits apply to their class: s (setuid/user, setgid/
  // group), t (sticky/other). 's'/'t' imply execute when set, 'S'/'T' set the
  // special bit without execute.
  function applyChmodExpr(state, expr) {
    if (!state || !state.user || !state.group || !state.other) return null;
    var out = {
      special: { suid: !!state.special.suid, sgid: !!state.special.sgid, sticky: !!state.special.sticky },
      user: { r: !!state.user.r, w: !!state.user.w, x: !!state.user.x },
      group: { r: !!state.group.r, w: !!state.group.w, x: !!state.group.x },
      other: { r: !!state.other.r, w: !!state.other.w, x: !!state.other.x }
    };
    var s = String(expr == null ? '' : expr).trim().replace(/\s+/g, '');
    if (!s) return null;
    var parts = s.split(',');
    if (parts.length < 1 || parts.length > 6) return null;
    for (var i = 0; i < parts.length; i++) {
      var m = /^([augo]*)([+=-])([rwxXstST]*)$/.exec(parts[i]);
      if (!m) return null;
      var who = m[1] || 'a';
      var op = m[2];
      var bits = m[3];
      var cls = [];
      if (who.indexOf('a') !== -1) cls = ['user', 'group', 'other'];
      else {
        if (who.indexOf('u') !== -1) cls.push('user');
        if (who.indexOf('g') !== -1) cls.push('group');
        if (who.indexOf('o') !== -1) cls.push('other');
      }
      if (!cls.length) return null;
      for (var c = 0; c < cls.length; c++) {
        var key = cls[c];
        if (op === '=') { out[key].r = false; out[key].w = false; out[key].x = false; }
        for (var b = 0; b < bits.length; b++) {
          var ch = bits.charAt(b);
          var set = op !== '-';
          if (ch === 'r') out[key].r = set;
          else if (ch === 'w') out[key].w = set;
          else if (ch === 'x' || ch === 'X') out[key].x = set;
          else if (ch === 's' || ch === 'S') {
            if (key === 'user') out.special.suid = set;
            else if (key === 'group') out.special.sgid = set;
            else return null;
            out[key].x = ch === 's' && set;
          } else if (ch === 't' || ch === 'T') {
            if (key !== 'other') return null;
            out.special.sticky = set;
            out[key].x = ch === 't' && set;
          } else return null;
        }
      }
    }
    return out;
  }

  // Trim and normalize an octal mode: strips redundant leading zeros while
  // keeping at least three digits (0644 -> 644, 000 -> 000). Returns null
  // for anything that is not 3-4 octal digits.
  function normalizeMode(mode) {
    var m = String(mode == null ? '' : mode).trim().replace(/\s+/g, '');
    if (!/^[0-7]+$/.test(m) || m.length < 3 || m.length > 4) return null;
    var stripped = m.replace(/^0+/, '');
    return stripped.length >= 3 ? stripped : m.slice(-3);
  }

  function getCommonModes() { return COMMON_MODES; }

  var highlightPort = null;
  var highlightCmd = null;
  var highlightTool = null;

  function getCommands() { return COMMANDS; }

  function setHighlightPort(p) { highlightPort = p; }
  function setHighlightCommand(c) { highlightCmd = c; }
  function setHighlightTool(t) { highlightTool = t; }

  App.tools = {
    calcSubnet: calcSubnet,
    splitSubnets: splitSubnets,
    convertNumber: convertNumber,
    getPorts: getPorts,
    getPortCategories: getPortCategories,
    addCustomPort: addCustomPort,
    deletePort: deletePort,
    resetPorts: resetPorts,
    hasPortCustomizations: hasPortCustomizations,
    portIdOf: portId,
    portNumOf: portNumOf,
    getCommands: getCommands,
    permsFromMode: permsFromMode,
    parseMode: parseMode,
    permsFromSymbolic: permsFromSymbolic,
    applyChmodExpr: applyChmodExpr,
    normalizeMode: normalizeMode,
    getCommonModes: getCommonModes,
    highlightPort: setHighlightPort,
    highlightCommand: setHighlightCommand,
    highlightTool: setHighlightTool,
    getHighlightPort: function () { return highlightPort; },
    getHighlightCommand: function () { return highlightCmd; },
    getHighlightTool: function () { return highlightTool; },
    ipToInt: ipToInt,
    intToIp: intToIp
  };
})();
