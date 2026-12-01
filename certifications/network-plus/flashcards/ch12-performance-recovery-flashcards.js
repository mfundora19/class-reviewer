window.ReviewApp.content.register({
type: "flashcards",
cert: "network-plus",
chapter: "Chapter 12: Performance and Recovery",
items: [
{
front: "What is network management?",
back: "Assessing, monitoring, and maintaining all network aspects: access control, baselines, hardware faults, critical-app optimization, asset and configuration records, and upgrade timing.",
tags: ["network-plus", "network-management"]
},
{
front: "Environmental monitoring tracks what (groups)?",
back: "Temperature, humidity, dew point, pressure; flooding/liquid, smoke/fire; airflow, vibration, motion; lights, doors; power (voltage, battery, outages, consumption).",
tags: ["network-plus", "environmental-monitoring"]
},
{
front: "Environmental dashboard capabilities?",
back: "Viewable over network/Internet/smartphone; shows current conditions, adjusts alarm thresholds, analyzes history, responds to alerts. Example hardware: ENVIROMUX with dual power, USB console, web config.",
tags: ["network-plus", "dashboard"]
},
{
front: "Alert vs log?",
back: "Alert: real-time message on a predefined event (room temp, rack power, CPU use) triggering notification or automation. Log: historical activity/state record for retrospective analysis; never the primary alert source.",
tags: ["network-plus", "alert", "log"]
},
{
front: "PRTG Network Monitor: protocols and outputs?",
back: "Collects via ICMP, SNMP, WMI, HTTPS; dashboards device data (e.g. server CPU temp); alerts by email, SMS, phone, push, audible, SNMP traps; some installs remotely control room temperature.",
tags: ["network-plus", "prtg"]
},
{
front: "Network monitor vs protocol analyzer?",
back: "Monitor (Spiceworks): multiple devices and network-wide patterns. Analyzer (Wireshark): one device's interface traffic. Coverage differs though terms mix.",
tags: ["network-plus", "network-monitor", "protocol-analyzer"]
},
{
front: "Four ways to access more traffic?",
back: "In-line TAP (two traffic ports plus monitoring ports, promiscuous software); SPAN port mirroring; wireless promiscuous-mode capture of all in-range frames; device reporting via syslog and SNMP.",
tags: ["network-plus", "tap", "span"]
},
{
front: "Promiscuous mode: what and where enabled?",
back: "Adapter passes all in-range wireless frames (not just addressed/broadcast) to OS and software; usually enabled in the monitoring app, sometimes also in OS NIC properties (Windows Device Manager).",
tags: ["network-plus", "promiscuous"]
},
{
front: "Monitoring tool core functions?",
back: "Promiscuous capture, per-node and per-segment capture, continuous monitoring, condition reproduction with chosen data, statistics (broadcast share); plus node discovery, baselines, resource graphs, stored reports, threshold alarms (e.g. 60 percent), top talkers/listeners.",
tags: ["network-plus", "monitoring-tools"]
},
{
front: "Top talkers vs top listeners?",
back: "Talkers send unusually large amounts; listeners receive unusually large amounts. Big downloads make a top listener; big uploads make a top talker.",
tags: ["network-plus", "top-talkers"]
},
{
front: "Traffic analysis vs packet analysis?",
back: "Traffic: flow patterns and deviations (bottlenecks, under-resourced services). Packet: individual packets for protocols, errors, misconfigurations.",
tags: ["network-plus", "traffic-analysis", "packet-analysis"]
},
{
front: "Runts, giants, jabber, ghosts?",
back: "Runt: under minimum (Ethernet below 64 bytes). Giant: over maximum (Ethernet above 1,518, or 1,522 with VLAN). Jabber: bad electrical handling with endless retransmission (bad NIC, interference). Ghost: stray-voltage aberration with invalid leading pattern.",
tags: ["network-plus", "runts", "giants", "jabber"]
},
{
front: "Packet loss vs discarded packets vs interface resets?",
back: "Loss: never arrives (unknown protocol/port, noise). Discarded: arrives too late, dropped (buffer overflow, latency, bottleneck, congestion). Resets: repeated reconnections from misconfiguration hurting quality.",
tags: ["network-plus", "packet-loss"]
},
{
front: "Map a PID to a process and force-stop it?",
back: "`netstat -o` lists PIDs per connection; Task Manager Details with PID column (or slower `netstat -b`) names it; Services stops normal ones; `taskkill /f /pid:2212` forces; `takeown /f <file>` seizes the binary if needed.",
tags: ["network-plus", "netstat"]
},
{
front: "Event Viewer severities and sizing?",
back: "Critical, Error, Warning, Information, Audit Success, Audit Failure with 24-hour and 7-day counts; drill into repeats, judge alert-worthiness on General tab; cap System log size (e.g. 16000 KB) and enforce after clearing.",
tags: ["network-plus", "event-viewer"]
},
{
front: "Syslog three components and two roles?",
back: "Format, transmission (port 514; 6514 with TLS), handling. Generator: monitored device issuing events. Collector: server gathering them. Set with `logging <server IP>`; check with `show logging`.",
tags: ["network-plus", "syslog"]
},
{
front: "Syslog severity levels 0-7?",
back: "0 Emergency (unusable), 1 Alert (act now), 2 Critical, 3 Error, 4 Warning, 5 Notice (normal significant), 6 Informational, 7 Debugging. Send a level and above; `logging trap debugging` means everything.",
tags: ["network-plus", "syslog", "severity"]
},
{
front: "Syslog facilities to memorize?",
back: "Kernel 0, users 1, mail 2, daemons 3, security/authorization 4 (also 10), syslog 5, printer 6, news 7, UUCP 8, clock 9/15, FTP 11, NTP 12, log audit 13, log alert 14, local0-7 on 16-23.",
tags: ["network-plus", "syslog", "facility"]
},
{
front: "Syslog on Linux: paths and caution?",
back: "Data in `/var/log`, rules in `/etc/syslog.conf` (or rsyslog variants); `*.*` means all events to that destination. Caution: syslog never alerts by itself; monitor, review, and filter for patterns. Wrong passwords log without proving attacks.",
tags: ["network-plus", "syslog", "linux"]
},
{
front: "Audit log purpose and forensic question?",
back: "Consistent records proving compliance and user actions retroactively, usable in forensic reconstruction. Filters must preserve required detail. Ask: who did what activity, when, and in what way?",
tags: ["network-plus", "audit-log"]
},
{
front: "NMS architecture: four entities?",
back: "NMS server polls at intervals; managed devices/nodes hold managed objects; agents gather cheaply (users, CPU); MIB hierarchically organizes objects, descriptions, and performance data. Each object gets a standardized OID.",
tags: ["network-plus", "nms", "mib", "oid"]
},
{
front: "SNMP vs syslog capability?",
back: "SNMP gives real-time device state, health, performance, config plus reconfiguration; syslog gives message history for later analysis.",
tags: ["network-plus", "snmp", "syslog"]
},
{
front: "SNMP ports and directions?",
back: "Manager to agent on UDP 161 (TCP 10161 optional); agent to manager on UDP 162 (TCP 10162). Agents listen on 161.",
tags: ["network-plus", "snmp", "ports"]
},
{
front: "SNMP versions and exam tip?",
back: "v1 (1988, limited, rare, CVE request-handling flaws); v2c (community `c`, standardized, faster, still widespread despite flaws); v3 (auth, validation, encryption, SNMP-engine term, RBAC-capable; most secure, most complex).",
tags: ["network-plus", "snmp"]
},
{
front: "Legacy SNMP precautions?",
back: "Disable where unneeded; limit sources; read-only mode; strong community strings (SNMP passwords); different strings per device type so a UPS breach does not expose routers.",
tags: ["network-plus", "snmp", "community-string"]
},
{
front: "SNMP messages: Get family vs Trap?",
back: "Get Request asks, Get Response answers, Get Next/Walk traverses rows; Trap is unsolicited on configured conditions (dead services, power, heat, breakers, link failure via `snmp trap Link-status`, off with `no snmp trap link-status`).",
tags: ["network-plus", "snmp", "trap"]
},
{
front: "Smart SNMP polling example?",
back: "Skip I'm-alive floods (dozens of routers every 5 seconds); alert CPU over 75 percent and sample NIC traffic every 5 minutes. Status maps read green/yellow/red.",
tags: ["network-plus", "snmp", "polling"]
},
{
front: "NetFlow in one paragraph?",
back: "Cisco-proprietary IP conversation tracker: each conversation aggregates into a cached flow record, exports to a (usually software) collector revealing patterns, congestion causes, changes, and cross-traffic effects with less overhead than full packet capture.",
tags: ["network-plus", "netflow"]
},
{
front: "NetFlow sampling trade-off and sFlow contrast?",
back: "Track nearly 100 percent but exporting everything hurts the network, so sample representatively. sFlow: multi-platform, hardware-chip offload sparing CPU/memory, layers 2-7; NetFlow is IP-only.",
tags: ["network-plus", "netflow", "sflow"]
},
{
front: "Tool table in brief?",
back: "Monitor: whole net (Spiceworks). Analyzer: one interface (Wireshark). TAP: in-line hardware (copper/fiber). SPAN: switch port copy. Wireless: promiscuous capture. SNMP: live polling (161/162). Syslog: event history (514/6514). Flow: conversations (NetFlow).",
tags: ["network-plus", "monitoring-tools"]
},
{
front: "Cloud observability trio plus dashboards?",
back: "CloudTrail logs API calls (key changes, S3 deletes, route adds; also alarms, instances, NACLs). VPC Flow Logs capture VPC traffic (on-prem Wireshark/NetFlow equivalent). CloudWatch does real-time metrics and auto-actions (notify, reboot, recover, stop, terminate with replacement). Dashboards split executive (business) from admin (early technical warnings).",
tags: ["network-plus", "cloudtrail", "cloudwatch"]
},
{
front: "Baseline definition and example metrics?",
back: "Report of normal operation with acceptable ranges: backbone utilization, users per day/hour, protocol count, error stats (runts, jabbers, giants), app-use frequency, top bandwidth users. Diagnoses issues, intrusions, hogs; validates upgrades; each network needs its own on a review schedule.",
tags: ["network-plus", "baseline"]
},
{
front: "Baseline capacity math example?",
back: "500 users breach 50 percent backbone at 10 a.m. and 2 p.m.; 200 similar users (+40 percent) imply ~40 percent more backbone. Varies by day/week/season (holiday retail) and unpredictable network changes.",
tags: ["network-plus", "baseline", "capacity"]
},
{
front: "Baselining tools by network size?",
back: "Small net with one critical app: CLI iPerf host-to-host, TotuSoft LAN Speed Test, TamoSoft Throughput Test. Multi-link WAN: comprehensive per-node, per-protocol/error-filtered, multi-segment tools.",
tags: ["network-plus", "iperf", "baseline"]
},
{
front: "Six KPIs in brief?",
back: "Device availability/performance (CPU, memory, temp, speed, health); interface counters (fault hints like power-cycling uptime); utilization (percent of capacity with headroom); error rate (EMI damage, retransmits); packet drops (unusable/expired/disallowed); jitter (latency variation, out-of-order).",
tags: ["network-plus", "kpi"]
},
{
front: "Contention?",
back: "Too many devices on one segment at once shrink each device's bandwidth, creating a bottleneck; bandwidth is whole-network potential capacity, not one number.",
tags: ["network-plus", "contention"]
},
{
front: "Bandwidth management trio?",
back: "Flow control (one sender-receiver pair locally), congestion control (network-wide overload response), QoS (priority so important traffic survives).",
tags: ["network-plus", "flow-control", "congestion-control", "qos"]
},
{
front: "Rate-based vs feedback-based flow control?",
back: "Rate-based caps higher-layer volume with no sender feedback (excess lost). Feedback-based data-link control signals the sender when receiver capacity is exceeded. Common feedback forms: Stop-and-Wait plus two sliding windows.",
tags: ["network-plus", "flow-control"]
},
{
front: "Stop-and-Wait vs Go-Back-N vs Selective Repeat?",
back: "Stop-and-Wait: one frame, ACK, next; simple, accurate, slow. Go-Back-N: window of N; any missing ACK resends the whole window. Selective Repeat: SACK marks arrivals; resend only the missing frame; receiver buffers out-of-order frames.",
tags: ["network-plus", "flow-control"]
},
{
front: "Most efficient large-volume data-link method?",
back: "Selective Repeat: SACK plus continued later frames beats full-window Go-Back-N resends and single-frame Stop-and-Wait pacing.",
tags: ["network-plus", "selective-repeat"]
},
{
front: "Open-loop congestion policies (5)?",
back: "Retransmission timers, Selective-Repeat window mandates, one-ACK-per-many-frames, discard less-sensitive frames, admission rejection of new congestion-causing traffic. All prevent before start.",
tags: ["network-plus", "congestion-control"]
},
{
front: "Closed-loop congestion signals (5)?",
back: "Implicit (missed ACKs tell sender), backward/forward explicit packet marking, choke packets ordering sources to slow, backpressure nodes refusing intake upstream. All react after congestion; resends otherwise worsen it.",
tags: ["network-plus", "congestion-control"]
},
{
front: "Delay-sensitive vs loss-sensitive traffic examples?",
back: "Voice/video: delay-sensitive (choppy, buffering), loss-tolerant (skipped frames OK). Email: delay-tolerant, loss-sensitive (loss corrupts). QoS prioritizes VoIP over email to cut delay and jitter; devices and clients must share protocols.",
tags: ["network-plus", "qos", "jitter"]
},
{
front: "Traffic shaping actions and policing difference?",
back: "Shaping (packet shaping): buffer/delay low traffic, boost important traffic, cap volume per period or momentary rate; goals are on-time important delivery and overall optimization. Policing: the caps, enforced by dropping not delaying.",
tags: ["network-plus", "traffic-shaping", "policing"]
},
{
front: "ISP traffic policing purpose and options?",
back: "Caps keep one customer off all WAN capacity, letting ISPs predict purchases and hold costs; customers may pick daily volume limits or pay for bursts, with adaptive headroom when others idle.",
tags: ["network-plus", "policing", "isp"]
},
{
front: "Shaping priority inputs and classes?",
back: "Router/gateway/server/workstation software prioritizes by protocol, IP, user group, DiffServ flag, VLAN tag, service, or app; classes high/normal/low/slow or 0-7 (7 top). VoIP-high vs gaming-low depends on policy; priority shows under load.",
tags: ["network-plus", "traffic-shaping"]
},
{
front: "DiffServ vs CoS vs shaping?",
back: "DiffServ: layer 3, all traffic; IPv4 DiffServ field (DSCP first 6 of 8 bits), IPv6 Traffic Class; simple low-overhead for big nets. CoS: layer 2 tagged Ethernet (VLANs); 3-bit PCP 0-7; waits cached or discarded. Shaping: any layer, rate limits with buffering, no priority field.",
tags: ["network-plus", "diffserv", "cos"]
},
{
front: "Incident vs disaster?",
back: "Incident: any availability/resource harming event (breach, worm, fire/flood). Disaster: extreme incident with outage beyond one system or small group. Both need advance plans against confusion, chaos, mistakes.",
tags: ["network-plus", "incident", "disaster"]
},
{
front: "Six incident-response stages?",
back: "Preparation (brainstorm, backups, passwords/configs/vendors/SLAs/sites/contacts/laws), detection/identification (educate, route alerts, escalation chains), containment (isolate, call staff), remediation (cause, stop spread), recovery (repair, operate), review (learn, prevent).",
tags: ["network-plus", "incident-response"]
},
{
front: "Incident-response team roles?",
back: "Dispatcher: on-call first contact logging start/symptoms, staying available. Specialist: fixes fast, documents, plans prevention (may multiply). Manager: resources, outside help, policy, updates, PR liaison. PR: official spokesperson.",
tags: ["network-plus", "incident-response"]
},
{
front: "Forensic preservation: first three steps?",
back: "Secure the area (disconnect network, leave running with apps open, expert shutdowns, back-of-machine unplug only against active wiping, rooms as crime scenes). Document everything (audit trail of actions/times/reasons, persons present, guarded area). Monitor collection (itemize, preserve state, never open evidence files).",
tags: ["network-plus", "forensics"]
},
{
front: "Chain of custody, transport, report?",
back: "Custody: what, when, who, condition, securing, signed handoffs, never leaving official hands. Transport: document exact configs; hot-seize across power sources when shutdown loses memory or locked data. Report: notes during, full write-up immediately after.",
tags: ["network-plus", "chain-of-custody", "forensics"]
},
{
front: "BCP vs DR plan and DR contents?",
back: "BCP keeps service running through disaster; DR restores critical function/data after multi-system outage (systems, power, phones, paper; worst cases). DR lists contacts/roles, backup scope/frequency/locations/recovery, topology/redundancy/carrier agreements, testing, crisis comms with alternates for days/weeks offline.",
tags: ["network-plus", "bcp", "dr-plan"]
},
{
front: "Tabletop vs simulation vs validation?",
back: "Tabletop: discuss a crisis, clarify roles, build plan. Simulation: replicate conditions, walk the response. Validation: confirm as many DR components as possible actually work. Together they reassure customers and insurers.",
tags: ["network-plus", "dr-plan", "tabletop"]
},
{
front: "Cold vs warm vs hot vs cloud recovery sites?",
back: "Cold: gear present but unconfigured/unconnected; weeks; cheapest. Warm: partly ready gear; monthly dup servers plus latest backup; hours-days; mid cost. Hot: live mirror; immediate; priciest. Cloud/DRaaS: scalable cheap cloud, partly running plus IaC scripts; ensure disaster cannot block cloud.",
tags: ["network-plus", "dr-site"]
},
{
front: "AC vs DC and house wiring?",
back: "DC flows steadily one way (flashlight battery). AC alternates for efficient long-haul high-voltage travel, stepped down near use (laptop brick rectifies to DC). House: hot carries in, neutral returns unused, ground shunts shorts; circuits need closed loops.",
tags: ["network-plus", "power", "ac-dc"]
},
{
front: "Surge, noise, brownout, blackout?",
back: "Surge: momentary over-voltage (lightning/solar/faults, thousandths of a second); protector shunts to ground. Noise: EMI fluctuation (dimming fluorescents); filter for clean power. Brownout/sag: under-voltage; apps fail, data corrupts. Blackout: total loss; NOS may need reinstall, so bridge for graceful shutdown.",
tags: ["network-plus", "surge", "brownout", "blackout"]
},
{
front: "PDU and intelligent extras?",
back: "PDU brings outlet/generator/UPS power to rack gear at rack loads where wall outlets fall short; intelligent units add SNMP monitoring, remote power-cycling, alerts, and alarm config to find hogs.",
tags: ["network-plus", "pdu"]
},
{
front: "Standby vs online UPS?",
back: "Standby/SPS/offline: near-instant wall-to-battery switch with a gap that can still crash gear; cheaper; fine for many servers/routers. Online: device always runs off the battery, zero transfer, built-in noise/surge/sag conditioning; pricier. Cover closets/racks plus critical workstations.",
tags: ["network-plus", "ups"]
},
{
front: "UPS sizing math and buying rules?",
back: "VA = volts x amps; 1.4 VA = 1 W (200 W desktop needs 280 VA; 402 W server needs 562 VA). Bigger/longer runtime needs bigger units (500 VA/20 min vs 1500 VA/90 min; research local outages). Higher dB at rated KHz/MHz = more filtering. Costs: $100-300 small, $5000+ long-router, hundreds of thousands datacenter; verify with gear, retest monthly/quarterly.",
tags: ["network-plus", "ups"]
},
{
front: "Switch power check and redundancy layers?",
back: "`show power` (plus `show power detail` for voltage, use, airflow) verifies dual supplies each carrying full load; add redundant circuits against tripped breakers and multiple rack UPSs.",
tags: ["network-plus", "cisco", "redundancy"]
},
{
front: "Backup design: what, methods, types?",
back: "What: user/app data plus profiles and device configs (TFTP a router startup-config). Methods: cloud (pricier, reliable, offsite-safe) vs proven onsite (compatible, error-checking, room to grow, cost/impact-aware, offsite media; DVDs need more handling than tape/disks; disks local/WAN/attached/SAN). Types: full (everything), incremental (since any last backup), differential (since last full).",
tags: ["network-plus", "backup"]
},
{
front: "Backup frequency, schedule, verification?",
back: "After ~4 hours of entry; daily/nightly typical, hourly Windows incremental default, quiet nights preferred. Example: Thursday full, daily incremental, Friday offsite, 6-month rotation, logged owners/retention, regulation-aware. Verify by restoring critical files; dead backup systems leave nothing. Archive bits (Windows) or timestamps track changes.",
tags: ["network-plus", "backup"]
},
{
front: "3-2-1-1 rule and HIPAA floor?",
back: "Three copies, two media types, one offsite, one offline (ransomware-proof air gap). HIPAA: medical records seven years from last service.",
tags: ["network-plus", "3-2-1-1", "hipaa"]
},
{
front: "RTO vs RPO with backup effects?",
back: "RTO: tolerable downtime until full function returns (incremental chains lengthen it; full-plus-one-differential is quick). RPO: tolerable data loss backward to the recovery point (weekly fulls risk days; daily incrementals/differentials shrink under a day). SLAs often set both.",
tags: ["network-plus", "rto", "rpo"]
},
{
front: "SPAN session commands?",
back: "`monitor session 1 source int fa0/1 - 3` (multiple sources) plus `monitor session 1 destination int fa0/24` (single destination), verified with `do show monitor`; sniffer then confirms copied ICMP in simulation.",
tags: ["network-plus", "cisco", "span"]
},
{
front: "Rogue-device story resolution?",
back: "Latency with clean malware/user checks: compare traffic to baseline, match MACs against asset inventory, build a wireless allow list of corporate MACs, enforce 802.1X with device certificates on wired switches, confirm with a fresh traffic file. Password rotation alone fails since users reconnect personal gear.",
tags: ["network-plus", "baseline", "rogue-device"]
},
{
front: "Syslog ports and Linux log activity?",
back: "Port 514 plaintext, 6514 with TLS. On Ubuntu: read `/etc/syslog.conf` or rsyslog variants, `tail`/`grep` `/var/log/syslog` (sudo when denied), check rotated `syslog.1.gz` archives for older entries.",
tags: ["network-plus", "syslog", "ports"]
},
{
front: "Which SNMP message pulls the next data row?",
back: "Get Next (Walk chains them). Contrast inbound manager polls on UDP 161 with unsolicited agent Traps on UDP 162.",
tags: ["network-plus", "snmp"]
},
{
front: "NetFlow vs SNMP focus in one line?",
back: "SNMP watches individual device state; NetFlow watches how bandwidth is used and how communications relate, exporting flow records to a central collector.",
tags: ["network-plus", "netflow", "snmp"]
},
{
front: "CloudWatch alarm actions on EC2?",
back: "Notify admins, reboot, recover, stop, or terminate the instance (termination may auto-create a replacement); constraints include instance type, backing volume, and termination protection.",
tags: ["network-plus", "cloudwatch"]
},
{
front: "Cold site weeks vs warm site staleness?",
back: "Cold: all gear present but unconfigured/unconnected, weeks to rebuild. Warm: partly-ready gear running but backups applied at intervals, so the latest daily/weekly backup must be applied (hours to days).",
tags: ["network-plus", "cold-site", "warm-site"]
}
]
});
