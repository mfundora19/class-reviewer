window.ReviewApp.content.register({
type: "questions",
cert: "network-plus",
chapter: "Chapter 12: Performance and Recovery",
items: [
{
type: "mcq",
q: "What does network management broadly cover?",
options: ["Only replacing cables after failures", "Assessing, monitoring, and maintaining all aspects of the network, from access control to baselines, faults, optimization, asset records, and upgrade timing", "Only resetting user passwords", "Only cleaning equipment dust", "Only negotiating vendor contracts"],
answer: 1,
explain: "Network management assesses, monitors, and maintains everything: user access, performance baselines, hardware faults, critical-application optimization, asset and configuration records, and upgrade timing.",
tags: ["network-management"]
},
{
type: "multi",
q: "Which conditions does environmental monitoring track?",
options: ["Temperature, humidity, dew point, and barometric pressure", "Flooding via liquid sensors, plus smoke or fire", "Airflow, vibration, and motion", "Lights on or off and doors open or closed", "The color scheme of the company logo"],
answer: [0, 1, 2, 3],
explain: "Sensors track temperature, humidity, dew point, pressure, flooding, smoke/fire, airflow, vibration, motion, lights, doors, and power (voltage, battery, outages, consumption); logo colors are not monitored.",
tags: ["environmental-monitoring"]
},
{
type: "mcq",
q: "Sensor readings flow to a device monitored through an administrative dashboard. What can the dashboard do?",
options: ["Only display the time of day", "Show current conditions, adjust alarm thresholds, analyze historical data, and respond to alerts over the network, Internet, or smartphone", "Replace all UPS units", "Decrypt user passwords", "Write the disaster recovery plan automatically"],
answer: 1,
explain: "The dashboard presents current conditions and lets admins adjust thresholds, analyze history, and respond to alerts remotely; hardware like the ENVIROMUX monitor feeds it via dual power, USB console, web interface, modem/flash USB ports, and wireless sensors.",
tags: ["environmental-monitoring", "dashboard"]
},
{
type: "match",
q: "Match each notification concept to its behavior.",
pairs: [
{ item: "Alert", match: "Real-time message on a predefined event triggering notification or automated response" },
{ item: "Log", match: "Historical record of activities or state changes for retrospective analysis" }
],
explain: "Alerts reflect live data (room temperature, rack power, server CPU) and may be email, SMS, calls, push, audible alarms, or SNMP traps; logs hold history and should not be the primary alert source because analysis lags. Alerts themselves can be logged.",
tags: ["alert", "log"]
},
{
type: "mcq",
q: "PRTG Network Monitor collects device data using ICMP, SNMP, WMI, and HTTPS. What else can such a solution do with the data?",
options: ["Replace every router with a switch", "Display server CPU temperature on a dashboard and send alerts while optionally controlling room temperature remotely", "Decrypt all syslog messages", "Eliminate the need for backups", "Assign OIDs to managed objects"],
answer: 1,
explain: "Tools like PRTG organize monitored data on dashboards and deliver alerts through many channels; some can even remotely control environmental factors such as room temperature.",
tags: ["prtg", "monitoring"]
},
{
type: "mcq",
q: "A protocol analyzer examines traffic at one connection while a network monitor watches the whole network. Which pairing is correct?",
options: ["Wireshark is a network monitor and Spiceworks is a protocol analyzer", "Wireshark is a protocol analyzer for a single interface and Spiceworks is a network monitor for multiple devices and patterns", "Both only monitor wireless traffic", "Both require a mantrap to operate", "Neither can capture frames"],
answer: 1,
explain: "A protocol analyzer (Wireshark) examines traffic encountered by one device on its interface; a network monitor (Spiceworks) tracks multiple devices and traffic patterns across the network, though the terms are sometimes mixed.",
tags: ["protocol-analyzer", "network-monitor"]
},
{
type: "match",
q: "Match each traffic-access method to how it works.",
pairs: [
{ item: "Network TAP", match: "In-line hardware between devices (e.g. switch and router) mirroring traffic to monitoring ports in promiscuous mode" },
{ item: "Port mirroring (SPAN)", match: "Switch copies traffic from ports to a mirrored monitoring port" },
{ item: "Wireless monitoring", match: "Promiscuous-mode adapter captures all wireless frames in range for the OS and software" },
{ item: "Reporting", match: "Devices send statistics to a monitor via syslog and SNMP" }
],
explain: "Switched networks hide unicast traffic, so monitors tap the line, mirror ports, sniff wireless promiscuously, or collect configured device reports.",
tags: ["tap", "span", "promiscuous"]
},
{
type: "mcq",
q: "A TAP placed between a switch and a router typically has two traffic ports plus what?",
options: ["One or two Ethernet or USB monitoring ports mirroring traffic to software in promiscuous mode, plus a rear configuration port", "A built-in mantrap for technicians", "A DHCP server for clients", "A paper shredder", "A wireless badge reader"],
answer: 0,
explain: "A TAP (packet sniffer in this context) passes traffic through two ports while one or two monitoring ports mirror it to analysis software; a rear port handles configuration, and TAPs exist for copper and fiber.",
tags: ["tap"]
},
{
type: "mcq",
q: "Which tool enables a promiscuous-mode wireless adapter, and where is the mode set?",
options: ["The mantrap controller, set in the badge database", "Monitoring software (sometimes also the OS, e.g. Windows network-interface properties via Device Manager)", "The UPS display panel", "The syslog facility table", "The backup schedule"],
answer: 1,
explain: "The device driver passes all wireless frames (not just addressed or broadcast ones) to the OS and software; promiscuous mode is usually enabled in the monitoring application, sometimes also in the OS.",
tags: ["promiscuous", "wireless-monitoring"]
},
{
type: "multi",
q: "Which functions can network monitoring tools perform?",
options: ["Set a NIC to promiscuous mode and capture node or segment frames continuously", "Reproduce network conditions by transmitting selected data volumes and types", "Generate statistics such as the broadcast-frame percentage", "Store traffic data and generate reports", "Physically repair a cut fiber cable"],
answer: [0, 1, 2, 3],
explain: "Monitors capture, reproduce, measure, store, and report on traffic; they also discover nodes (scheduled or ad hoc), establish baselines, track resources in graphs and tables, trigger threshold alarms (e.g. utilization over 60 percent), and flag top talkers and top listeners.",
tags: ["monitoring-tools"]
},
{
type: "mcq",
q: "A coworker's large video downloads land the machine on a monitor list. Which one, and why?",
options: ["Top talkers, because downloads transmit the most", "Top listeners, because the host receives unusually large amounts of data", "Giants, because videos are large files", "Jabbers, because video causes retransmission", "Ghosts, because the traffic is invisible"],
answer: 1,
explain: "Top talkers send unusually large amounts while top listeners receive them; a download is inbound, so the downloader is a top listener (an upload would make a top talker).",
tags: ["top-talkers", "monitoring"]
},
{
type: "mcq",
q: "To troubleshoot a slowdown, an admin captures five minutes of traffic, sorts nodes by volume, and hunts a workstation with many bad transmissions. If the sample is inconclusive, what next?",
options: ["Replace every cable immediately", "Run a longer capture, then focus troubleshooting on the identified device or service", "Delete all logs", "Disable the baseline", "Unplug the UPS"],
answer: 1,
explain: "Short captures may miss intermittent causes, so extend the capture until the source (bad-transmission workstation, flooding compromised server) stands out, then target that device or service.",
tags: ["packet-analysis", "troubleshooting"]
},
{
type: "match",
q: "Match each transmission problem to its signature.",
pairs: [
{ item: "Runt", match: "Packet smaller than the minimum, e.g. Ethernet under 64 bytes" },
{ item: "Giant", match: "Packet over the maximum, e.g. Ethernet over 1,518 bytes (1,522 with VLAN)" },
{ item: "Jabber", match: "Faulty electrical handling with continual retransmission, often a bad NIC or interference" },
{ item: "Ghost", match: "Stray-voltage aberration with an invalid pattern at the frame start" },
{ item: "Discarded packet", match: "Arrived too late and dropped after buffer overflow, latency, bottleneck, or congestion" }
],
explain: "Interface counters plus inspection separate size violations (runts, giants), electrical faults (jabber, ghosts), delivery failures (loss from unknown protocols, ports, or noise), stale arrivals (discards), and repeated resets from misconfiguration.",
tags: ["runts", "giants", "jabber", "transmission"]
},
{
type: "mcq",
q: "Which log would an admin check first for high dropped-packet counts?",
options: ["System log", "Audit log", "Traffic log", "A jitter log", "A syslog facility"],
answer: 2,
explain: "Historical traffic logs investigate performance issues; a system log covers one device before it is identified, an audit log proves compliance actions, and no jitter log exists among the described categories.",
tags: ["traffic-log", "packet-loss"]
},
{
type: "mcq",
q: "An admin maps a PID from `netstat -o` to a process name, then force-stops it. Which commands fit?",
options: ["`netstat -b` to resolve names, Task Manager Details tab with PID column, `taskkill /f /pid:2212` to stop, `takeown /f` if ownership blocks it", "`format /q` on the system drive", "`delete *.*` in the log folder", "`shutdown /s` with no investigation", "`ping -t` until it stops"],
answer: 0,
explain: "`netstat -o` lists PIDs per connection, `-b` resolves names (slower), Task Manager Details matches PID to process after enabling the column, Services stops well-behaved processes, `taskkill /f /pid:` force-stops, and `takeown /f <file>` seizes the program file when needed.",
tags: ["netstat", "troubleshooting"]
},
{
type: "mcq",
q: "In Event Viewer, which severities and actions apply?",
options: ["Only Critical events are ever shown", "Logs cannot be sized or cleared", "Critical, Error, Warning, Information, Audit Success, and Audit Failure with 24-hour and 7-day counts; System-log size capped (e.g. 16000 KB) with enforce-after-clear when over the max", "Event Viewer only monitors printers", "Warnings are deleted automatically every minute"],
answer: 2,
explain: "The administrative summary counts each severity for the last day and week; drilling into repeated entries plus General-tab details decides whether managers need alerts, while System properties cap size and enforce limits after clearing.",
tags: ["event-viewer", "logging"]
},
{
type: "fill",
q: "What switch feature copies traffic from source ports to one monitoring destination?",
answer: "SPAN",
accepts: ["port mirroring", "Port Mirroring", "Switched Port Analyzer", "switched port analyzer"],
explain: "Port mirroring, also called SPAN (Switched Port Analyzer), copies switch traffic to a monitoring port so the analyzer sees otherwise hidden frames.",
tags: ["span"]
},
{
type: "fill",
q: "What hosts send unusually large amounts of data called, and what are heavy receivers called?",
answer: "top talkers and top listeners",
accepts: ["top talkers", "Top talkers", "top listeners", "Top listeners"],
explain: "Top talkers send unusually large amounts of data; top listeners receive unusually large amounts.",
tags: ["top-talkers"]
},
{
type: "match",
q: "Match each analysis approach to its focus.",
pairs: [
{ item: "Traffic analysis", match: "Flow information patterns and deviations like bottlenecks or under-resourced services" },
{ item: "Packet analysis", match: "Individual packets for protocols, errors, and misconfigurations" }
],
explain: "Match the lens to the suspicion: flows for systemic slowdowns, packets for protocol-level faults.",
tags: ["traffic-analysis", "packet-analysis"]
},
{
type: "mcq",
q: "What are the three primary components of the syslog standard?",
options: ["Mantrap, badge, and camera", "CPU, memory, and disk", "Event message format, transmission over the network, and handling by devices and servers", "Hot, warm, and cold sites", "Stop, wait, and retransmit"],
answer: 2,
explain: "Syslog standardizes message format (defined contents with flexibility), transmission (port 514, or 6514 with TLS), and handling (how devices and the server create, analyze, and store events) between generators and collectors.",
tags: ["syslog"]
},
{
type: "mcq",
q: "Which syslog ports carry plaintext versus TLS-secured messages?",
options: ["Port 161 plaintext and 162 TLS", "Port 514 plaintext and 6514 with TLS", "Port 389 plaintext and 636 TLS", "Port 80 plaintext and 443 TLS", "Port 49 for both"],
answer: 1,
explain: "Syslog transmits on port 514, or port 6514 when secured with TLS; the router destination is set with `logging <server IP address>` and verified with `show logging`.",
tags: ["syslog", "ports"]
},
{
type: "match",
q: "Match each syslog severity level to its meaning.",
pairs: [
{ item: "Level 0 Emergency", match: "System unusable" },
{ item: "Level 2 Critical", match: "Critical condition" },
{ item: "Level 4 Warning", match: "Warning condition" },
{ item: "Level 5 Notice", match: "Normal but significant condition" },
{ item: "Level 7 Debugging", match: "Detailed information useful for debugging" }
],
explain: "Levels run 0 Emergency, 1 Alert (immediate action), 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debugging; devices send a selected level and above (`logging trap debugging` requests level 7, i.e. everything).",
tags: ["syslog", "severity"]
},
{
type: "mcq",
q: "A filter keeps only security and authorization events. Which syslog facility is this?",
options: ["Kernel (facility 0)", "Users (facility 1)", "Security/Authorization (facility 4)", "Line printer (facility 6)", "Local7 (facility 23)"],
answer: 2,
explain: "Facilities name the creating process: kernel 0, users 1, mail 2, daemons 3, security/authorization 4 (and 10), syslog 5, printer 6, news 7, UUCP 8, clock 9/15, FTP 11, NTP 12, log audit 13, log alert 14, local0-7 for 16-23; filters also select severity level and above.",
tags: ["syslog", "facility"]
},
{
type: "mcq",
q: "On Linux, syslog data commonly lives in `/var/log` with rules in `/etc/syslog.conf` or `/etc/rsyslog.conf`. What limitation must admins respect?",
options: ["Syslog automatically pages on-call staff", "Syslog encrypts every message by default", "Syslog itself does not alert; admins must monitor, review, and filter logs for missed problems and patterns", "Syslog replaces all dashboards", "Syslog cannot record failed logons"],
answer: 2,
explain: "Syslog only records; it never alerts. Admins must review regularly or filter entries for developing patterns, keep compliance-level detail (audit logs prove who did what for forensics), and ask the forensic question: who did what activity, when, and in what way.",
tags: ["syslog", "audit-log"]
},
{
type: "mcq",
q: "Which log proves who did what and when for compliance?",
options: ["Traffic log", "System log", "Syslog", "Audit log (audit trail)", "A firewall rule"],
answer: 3,
explain: "An audit log records activity consistently enough to retroactively demonstrate compliance and support defensible evidence of user actions, including forensic reconstruction of incidents.",
tags: ["audit-log"]
},
{
type: "mcq",
q: "An NMS polls managed devices at intervals. Which component does what?",
options: ["The agent polls, the NMS stores OIDs, and the MIB sends traps", "The NMS server collects via polling, each managed object carries a standardized OID, agents gather data cheaply, and the MIB organizes objects hierarchically for analysis", "The MIB polls, the OID collects, and the agent analyzes", "Polling reconfigures syslog facilities", "Agents assign IP addresses to the NMS"],
answer: 1,
explain: "The NMS console polls managed devices (servers to workstations); agents on each device measure users, CPU, and more with minimal resources; every managed object (processor, memory, NIC, interface) gets an OID; the MIB database structures it all top-down.",
tags: ["nms", "snmp", "mib", "oid"]
},
{
type: "mcq",
q: "Which managed object would carry an OID?",
options: ["An NMS server itself", "A UDP port number", "A switch's interface", "A written policy", "A mantrap door"],
answer: 2,
explain: "Each managed object — an interface or any monitored device characteristic — receives a standardized OID across NMS platforms.",
tags: ["oid", "snmp"]
},
{
type: "mcq",
q: "SNMP supports real-time monitoring and reconfiguration while syslog provides message history. Which ports carry each direction?",
options: ["Port 514 both directions", "Port 636 both directions", "Port 161 manager to agent, port 162 agent to manager, both UDP with TCP 10161/10162 alternatives", "Port 49 both directions", "Port 80 both directions"],
answer: 2,
explain: "SNMP managers reach agents on UDP 161 (TCP 10161 optional) and agents answer or trap back on UDP 162 (TCP 10162 optional); unlike history-only syslog, SNMP can also reconfigure devices.",
tags: ["snmp", "ports"]
},
{
type: "match",
q: "Match each SNMP version to its standing.",
pairs: [
{ item: "SNMPv1", match: "1988 original with limited features, rarely used, vulnerable request handling" },
{ item: "SNMPv2c", match: "Standardized community-string version, better performance, still widely used despite flaws" },
{ item: "SNMPv3", match: "Adds authentication, validation, and encryption with SNMP-engine terminology and RBAC support; most secure but complex" }
],
explain: "Objectives list v2c and v3: v3's auth and encryption cost complexity, so v2c persists; the `c` means community, and community strings act as SNMP passwords.",
tags: ["snmp"]
},
{
type: "multi",
q: "Which precautions apply when older SNMP versions are in use?",
options: ["Disable SNMP where unneeded and limit approved message sources", "Require read-only mode so messages cannot reconfigure devices", "Use strong community strings, different per device type so a UPS breach does not expose routers", "Publish all community strings in the employee handbook", "Enable write access for every host"],
answer: [0, 1, 2],
explain: "Harden legacy SNMP by disabling it, sourcing restrictions, read-only mode, and strong per-type community strings; CVE notes remote DoS or privilege gain via GetRequest, GetNextRequest, or SetRequest handling.",
tags: ["snmp", "community-string"]
},
{
type: "match",
q: "Match each SNMP message to its behavior.",
pairs: [
{ item: "Get Request", match: "NMS requests data from a managed-device agent" },
{ item: "Get Response", match: "Agent replies with the requested information" },
{ item: "Get Next / Walk", match: "Request the next data row, or walk whole sequences of rows" },
{ item: "Trap", match: "Agent sends unsolicited data when a configured condition occurs" }
],
explain: "Most exchanges start with NMS requests, but traps fire on their own: unresponsive services, power issues, high temperatures, tripped breakers, or link failure (`snmp trap Link-status`; disable with `no snmp trap link-status`).",
tags: ["snmp", "trap"]
},
{
type: "mcq",
q: "A tripped breaker trap arrives before anyone notices the outage. Why is this valuable?",
options: ["It repairs the breaker physically", "It replaces the baseline", "It eliminates investigation into why the device is unresponsive and can trigger remote restarts of services like DHCP", "It rewrites the audit log", "It reboots the NMS"],
answer: 2,
explain: "Traps report conditions proactively (unresponsive services or devices, power, heat, breakers), so a breaker trap explains the silence and an unresponsive DHCP service may restart remotely; status maps read green/yellow/red for functional/partial/failed.",
tags: ["snmp", "trap"]
},
{
type: "mcq",
q: "Polling dozens of routers every five seconds for I'm-alive messages floods the NMS. What is the smarter approach?",
options: ["Poll harder with more messages", "Collect only useful data: alert over 75 percent CPU or sample NIC traffic every five minutes", "Disable all polling forever", "Delete the MIB", "Log everything at debugging level permanently"],
answer: 1,
explain: "Sophisticated monitors need care: representative samples (five-minute NIC collections) and threshold messages (CPU over 75 percent) beat chatty routine polls for analysis value per overhead.",
tags: ["snmp", "nms", "polling"]
},
{
type: "mcq",
q: "NetFlow tracks IP conversations into flow records exported to a collector, while SNMP watches device state. What is the key trade-off?",
options: ["NetFlow cannot track any traffic", "SNMP exports flow records", "NetFlow can track nearly all interface messages but exporting every record can itself degrade performance, so sample representatively", "Collectors create the traffic they analyze", "NetFlow requires a mantrap"],
answer: 2,
explain: "Each conversation aggregates into one cached flow record, then exports to a hardware or (usually software) collector revealing patterns, congestion causes, and cross-traffic effects; because it inspects flow info rather than full packets, it handles volumes packet capture cannot.",
tags: ["netflow"]
},
{
type: "mcq",
q: "How does sFlow differ from NetFlow?",
options: ["sFlow only works on printers", "NetFlow is open and sFlow is Cisco-only", "sFlow captures nothing", "sFlow samples OSI layers 2-7 on many platforms with a dedicated hardware chip avoiding CPU/memory load, while NetFlow is Cisco-proprietary IP-only", "They are identical"],
answer: 3,
explain: "sFlow's chip offloads sampling across layers 2 through 7; NetFlow stays IP-focused on Cisco gear.",
tags: ["sflow", "netflow"]
},
{
type: "match",
q: "Match each monitoring tool to its scope and example.",
pairs: [
{ item: "Network monitor", match: "Whole-network devices and patterns, e.g. Spiceworks" },
{ item: "Protocol analyzer", match: "Single device or interface capture, e.g. Wireshark" },
{ item: "Network TAP", match: "In-line hardware copy port for copper or fiber" },
{ item: "Syslog", match: "Centralized event messages, UDP 514 / TLS 6514" },
{ item: "NetFlow / sFlow", match: "Conversation and bandwidth tracking, e.g. Cisco NetFlow" }
],
explain: "Pick the lens: network-wide (monitor), single-point (analyzer), physical copy (TAP), port copy (SPAN), wireless frames (promiscuous), device reports (SNMP), event history (syslog), or conversations (flow).",
tags: ["monitoring-tools"]
},
{
type: "mcq",
q: "Which tool examines TCP messages between a server and client for a recurring problem?",
options: ["Spiceworks", "iPerf", "NetFlow", "A syslog server", "Wireshark"],
answer: 4,
explain: "Wireshark as protocol analyzer inspects interface traffic including server-client TCP exchanges; Spiceworks watches network-wide, iPerf measures throughput, NetFlow summarizes conversations.",
tags: ["wireshark", "protocol-analyzer"]
},
{
type: "mcq",
q: "AWS CloudTrail records API calls such as key changes, S3 deletes, and route additions. What kind of service is this?",
options: ["A logging service capturing cloud activities like sign-ins, config changes, and flows", "An alerting service rebooting instances", "A data analysis service shaping traffic", "A notification service sending SMS only", "A power distribution unit"],
answer: 0,
explain: "Logs retrospectively capture what happened (CloudTrail for API calls, VPC Flow Logs for VPC traffic like on-prem Wireshark or NetFlow); real-time services like CloudWatch detect capacity crunches (post-ad traffic spikes) and notify or auto-act.",
tags: ["cloudtrail", "cloud"]
},
{
type: "mcq",
q: "A CloudWatch alarm on an EC2 instance can notify, reboot, recover, stop, or terminate. What may termination trigger?",
options: ["Deletion of all CloudTrail history", "A mantrap lockdown", "Permanent loss of the VPC", "Automatic creation of a replacement instance", "Disabling of every alarm"],
answer: 3,
explain: "Alarm actions (recover, stop, terminate, reboot subject to type, volume, and termination protection) let sick instances recycle into fresh replacements with or without human action.",
tags: ["cloudwatch", "cloud"]
},
{
type: "mcq",
q: "Which cloud view shows web-server traffic over 30 days as a line chart?",
options: ["Notification", "Alert", "Dashboard", "Log", "A trap message"],
answer: 2,
explain: "Dashboards stream real-time and log data into role-tailored views: executives see business performance, admins see early technical warnings; notifications merely deliver alerts, which fire on predefined events.",
tags: ["dashboard", "cloud"]
},
{
type: "fill",
q: "What server collects polled data from managed devices in an enterprise monitoring architecture?",
answer: "NMS",
accepts: ["network management system", "NMS server", "network management system server"],
explain: "The NMS (network management system) server polls managed devices whose agents, OIDs, and MIB entries describe health and performance.",
tags: ["nms"]
},
{
type: "fill",
q: "What Cisco proprietary protocol tracks IP traffic into flow records for a centralized collector?",
answer: "NetFlow",
explain: "NetFlow records per-conversation IP flows on enabled interfaces and exports them for pattern, congestion, and change analysis.",
tags: ["netflow"]
},
{
type: "match",
q: "Match each Cisco monitoring command to its purpose.",
pairs: [
{ item: "`snmp trap Link-status`", match: "Send a trap when an interface fails" },
{ item: "`no snmp trap link-status`", match: "Disable the interface-status trap" },
{ item: "`logging trap debugging`", match: "Request level 7 and above, i.e. all severity levels" },
{ item: "`debug ip icmp`", match: "Enable debugging for ICMP messages" },
{ item: "`show logging`", match: "Display the syslog configuration" }
],
explain: "Router observability pairs SNMP traps for link state with syslog destinations and debug toggles, verified through show commands (`show debugging` confirms ICMP debugging).",
tags: ["cisco", "snmp", "syslog"]
},
{
type: "match",
q: "Match each baseline metric to what it captures.",
pairs: [
{ item: "Backbone utilization rate", match: "Share of capacity in use over time" },
{ item: "Users per day or hour", match: "Logged-on population patterns" },
{ item: "Error statistics", match: "Runts, jabbers, and giants frequency" },
{ item: "Application use frequency", match: "How often networked apps run" },
{ item: "Top bandwidth consumers", match: "Users using the most capacity" }
],
explain: "Baselines also count running protocols; together the metrics define normal so later deviations stand out.",
tags: ["baseline"]
},
{
type: "multi",
q: "What does a network baseline help administrators do?",
options: ["Diagnose problems by comparing future to past performance", "Identify possible intrusions and excessive use", "Assess whether an upgrade improved performance", "Predict replacement timing for every employee", "Eliminate all future outages"],
answer: [0, 1, 2],
explain: "Baselines diagnose, expose intruders and hogs (as in the rogue-device story: baseline vs asset inventory vs MAC allow list plus 802.1X and certificates), and validate upgrades; each network needs its own baseline on a reliable review schedule.",
tags: ["baseline"]
},
{
type: "mcq",
q: "A 500-user network exceeds 50 percent backbone capacity at 10 a.m. and 2 p.m. daily. Adding 200 similar users suggests what capacity change?",
options: ["No change, because baselines never predict", "Double the UPS battery count instead", "Remove all switches", "About 40 percent more backbone capacity, assuming similar usage patterns", "Disable syslog"],
answer: 3,
explain: "200 new users are a 40 percent population increase, so capacity should rise about 40 percent to hold service levels — valid only if new users behave like current ones, since daily, seasonal (holiday retail), and change-driven variations shift patterns.",
tags: ["baseline", "capacity"]
},
{
type: "mcq",
q: "A small network needs host-to-host throughput while a multi-link WAN needs per-node, per-protocol, multi-segment measurement. Which tools fit?",
options: ["A mantrap for both", "Syslog for both", "A UPS for both", "CLI iPerf or LAN Speed Test / TamoSoft Throughput Test for the small net; a comprehensive multi-segment tool for the WAN", "Paper maps for both"],
answer: 3,
explain: "Choose baselining tools by use: free iPerf between two hosts or TotuSoft/TamoSoft throughput tests for simple cases; WANs with critical links need tools measuring per-node traffic, filtering by protocol and error, across segments simultaneously.",
tags: ["baseline", "iperf"]
},
{
type: "match",
q: "Match each KPI to what it measures.",
pairs: [
{ item: "Device availability and performance", match: "CPU, memory, temperature, speed, health, and uptime" },
{ item: "Interface counters and statistics", match: "Interface feedback revealing faults like power-cycling low uptime" },
{ item: "Utilization", match: "Throughput used as a percentage of capacity" },
{ item: "Error rate", match: "Bits damaged in transit by EMI causing corruption and retransmission" },
{ item: "Packet drops", match: "Unusable, expired, or disallowed packets forcing waits and resends" },
{ item: "Jitter", match: "Variation in packet latency arriving out of order" }
],
explain: "Track all six: headroom for legitimate spikes matters, rising drops flag trouble, and jitter plus loss shape user experience that traffic management must fix.",
tags: ["kpi"]
},
{
type: "mcq",
q: "Too many devices share one segment and each gets less bandwidth. What is this?",
options: ["A mantrap failure", "A trap storm", "A hot seizure", "Contention causing a bottleneck", "A clean power event"],
answer: 3,
explain: "Contention means insufficient capacity shared across too many simultaneous devices, throttling each one below its needs.",
tags: ["contention", "bandwidth"]
},
{
type: "match",
q: "Match each bandwidth method to its scope.",
pairs: [
{ item: "Flow control", match: "Sender-receiver volume on a local two-device connection" },
{ item: "Congestion control", match: "Network-wide responses to traffic overload without worsening it" },
{ item: "QoS", match: "Prioritizing important traffic so it survives congestion" }
],
explain: "Flow control protects one receiver, congestion control steadies the whole network, and QoS picks winners when capacity runs short.",
tags: ["flow-control", "congestion-control", "qos"]
},
{
type: "mcq",
q: "How do rate-based and feedback-based flow control differ?",
options: ["Rate-based is always faster", "Feedback-based never acknowledges", "Rate-based works only on mantraps", "Rate-based caps higher-layer volume without sender feedback (excess is lost); feedback-based data-link control tells the sender when it exceeds receiver capacity", "They are the same mechanism"],
answer: 3,
explain: "Feedback approaches include Stop-and-Wait and two sliding windows; rate-based limits simply drop what exceeds the cap.",
tags: ["flow-control"]
},
{
type: "match",
q: "Match each flow-control method to its retransmission behavior.",
pairs: [
{ item: "Stop-and-Wait", match: "One frame in flight; retransmit it if unacknowledged. Simple, accurate, slow" },
{ item: "Go-Back-N", match: "Window of N frames; any missing ACK retransmits the whole window" },
{ item: "Selective Repeat", match: "SACK identifies arrivals; retransmit only the missing frame while later frames continue" }
],
explain: "Windows beat one-at-a-time throughput; Selective Repeat wins efficiency by sparing good frames but demands out-of-order buffering and reassembly when an early frame lags.",
tags: ["flow-control", "sliding-window"]
},
{
type: "mcq",
q: "Which data-link method is most efficient for large volumes, and why?",
options: ["Stop-and-Wait, because it never buffers", "Go-Back-N, because it resends everything", "Selective Repeat, because only the unacknowledged frame is resent while later frames continue", "Choke packet, because it is smallest", "Backpressure, because it stops everything"],
answer: 2,
explain: "Selective Repeat's SACK pinpoints the gap so one frame is resent and the window keeps moving, unlike full-window Go-Back-N resends or single-frame Stop-and-Wait pacing.",
tags: ["flow-control", "selective-repeat"]
},
{
type: "match",
q: "Match each open-loop (preventive) congestion policy to its action.",
pairs: [
{ item: "Retransmission policy", match: "Time resends to avoid amplifying congestion" },
{ item: "Window policy", match: "Require Selective Repeat so fewer frames resend after errors" },
{ item: "Acknowledgment policy", match: "One ACK covers multiple received frames" },
{ item: "Discarding policy", match: "Drop less-sensitive frames so important traffic survives" },
{ item: "Admission policy", match: "Temporarily reject new traffic that would cause congestion" }
],
explain: "Open-loop acts before congestion starts; admission control is the preventive gatekeeper among them.",
tags: ["congestion-control"]
},
{
type: "match",
q: "Match each closed-loop (reactive) congestion signal to its path.",
pairs: [
{ item: "Implicit signaling", match: "Sender infers congestion from missed acknowledgments" },
{ item: "Backward signaling", match: "Congested device alters packets to warn the sender" },
{ item: "Forward signaling", match: "Congested device alters packets to warn the receiver" },
{ item: "Choke packet", match: "Router creates a packet telling the source to slow down" },
{ item: "Backpressure", match: "Node stops accepting traffic, pushing congestion upstream" }
],
explain: "Closed-loop methods notify after congestion exists; retransmissions otherwise add traffic and deepen the jam they were meant to fix. Backpressure fits only specific topologies.",
tags: ["congestion-control"]
},
{
type: "mcq",
q: "Which technique limits traffic on one specific sender-receiver pair?",
options: ["Congestion control", "Traffic shaping", "Quality of service", "Backpressure", "Flow control"],
answer: 4,
explain: "Flow control balances one sender against one receiver end to end; congestion control spans the network, QoS prioritizes classes, and shaping is a QoS technique applied more broadly.",
tags: ["flow-control"]
},
{
type: "mcq",
q: "Movie streaming tolerates an occasional skipped frame but stutters when delayed, while email tolerates delay but corrupts on loss. What does this show?",
options: ["Both need identical treatment", "Email needs more bandwidth than video", "QoS cannot help either", "Video is delay-sensitive and loss-tolerant; email is loss-sensitive and delay-tolerant, so QoS prioritizes voice/video like VoIP over email", "Loss never matters"],
answer: 3,
explain: "QoS understands applications, protocols, and bandwidth needs to cut variable delay and jitter for audio/video and responsive gaming; every connectivity device and client must share the protocol set, often combining techniques.",
tags: ["qos", "jitter"]
},
{
type: "mcq",
q: "A router buffers low-priority packets, boosts important ones, and caps interface volume and momentary rate. Which techniques are these?",
options: ["All three are mantrap controls", "All three are backup types", "All three are syslog facilities", "Traffic shaping for the first two; the caps are traffic policing, which drops rather than delays excess", "All three are UPS modes"],
answer: 3,
explain: "Shaping (packet shaping) smooths and prioritizes on time; policing enforces rate limits by dropping. ISPs cap customers to stop one network hogging WAN capacity, predict purchased capacity, and hold costs (daily volume choices, paid bursts, adaptive headroom when idle).",
tags: ["traffic-shaping", "policing"]
},
{
type: "mcq",
q: "A roommate hogs router bandwidth. What caps the roommate's computer at any moment?",
options: ["Power management", "Congestion control", "Traffic shaping", "Flow control", "Syslog"],
answer: 2,
explain: "Traffic shaping limits interface volume or momentary throughput; flow control governs one sender-receiver pair and congestion control manages network-wide overload.",
tags: ["traffic-shaping"]
},
{
type: "mcq",
q: "Shaping software on routers or gateways prioritizes by protocol, IP, group, DiffServ flag, VLAN tag, service, or app. Which class setup is valid?",
options: ["Only one class for everything", "Colors instead of numbers", "Odd numbers only", "High, normal, low, and slow, or a 0-to-7 scale with 7 highest", "Classes change every packet randomly"],
answer: 3,
explain: "Time-sensitive VoIP may outrank gaming or vice versa by policy; priority matters most under load while light loads hide the difference.",
tags: ["traffic-shaping", "qos"]
},
{
type: "match",
q: "Match each QoS mechanism to its layer and field.",
pairs: [
{ item: "DiffServ", match: "Layer 3 for all traffic; IPv4 DiffServ field (DSCP = first 6 of 8 bits) or IPv6 Traffic Class; simple low-overhead" },
{ item: "CoS", match: "Layer 2 for tagged Ethernet (often VLANs); 3-bit PCP field, levels 0-7; wait cached or discarded by class" },
{ item: "Traffic shaping", match: "Any layer by implementation; no priority field, uses configured rate/bandwidth limits with buffering" }
],
explain: "QoS names the end (priority under load); DiffServ and CoS are layer-specific means, shaping is rate control. Streaming video outranks lunch-hour browsing under DiffServ.",
tags: ["diffserv", "cos", "qos"]
},
{
type: "mcq",
q: "Which IPv4 field prioritizes video over web surfing at layer 3?",
options: ["Traffic Class", "Priority Code Point", "Time to Live", "A syslog facility", "DiffServ (DSCP in its first 6 bits)"],
answer: 4,
explain: "DiffServ marks the IPv4 DiffServ field (Traffic Class is IPv6's equivalent, PCP is layer-2 CoS); routers forward by these marks.",
tags: ["diffserv", "dscp"]
},
{
type: "mcq",
q: "What separates an incident from a disaster?",
options: ["They are identical terms", "Incidents only involve printers", "Disasters never involve networks", "An incident adversely affects availability or resources (breach, worm, fire); a disaster is an extreme incident with an outage beyond one system or small group", "Only disasters need any plan"],
answer: 3,
explain: "Both demand advance plans to cut confusion, chaos, and mistakes; disasters escalate scope, not kind.",
tags: ["incident", "disaster"]
},
{
type: "match",
q: "Match each incident-response stage to its work.",
pairs: [
{ item: "Preparation", match: "Brainstorm incidents; install backups; gather passwords, configs, vendors, SLAs, backup sites, contacts, privacy laws" },
{ item: "Detection and identification", match: "Educate staff, route alerts to assignees, apply escalation and notification chains" },
{ item: "Containment", match: "Isolate systems and call responders" },
{ item: "Remediation", match: "Find the cause and stop further damage" },
{ item: "Recovery", match: "Repair systems and restore operations" },
{ item: "Review", match: "Learn lessons to improve preparation and prevent recurrence" }
],
explain: "The six stages start before anything happens; named team members with explicit duties rehearse them in security-threat drills.",
tags: ["incident-response"]
},
{
type: "match",
q: "Match each response-team role to its job.",
pairs: [
{ item: "Dispatcher", match: "On-call first noticer; contacts tech lead then manager; logs start, symptoms, details; stays available" },
{ item: "Technical support specialist", match: "Solves fast, then documents and helps plan prevention" },
{ item: "Manager", match: "Coordinates resources, outside help, policy, updates, and PR liaison" },
{ item: "Public relations specialist", match: "Official spokesperson to the public and interested parties" }
],
explain: "Severity and size may multiply specialists, but the four lanes (detect, fix, coordinate, communicate) stay constant.",
tags: ["incident-response"]
},
{
type: "mcq",
q: "Repairing a coworker's PC, you find illegal files. What do you do?",
options: ["Shut down and unplug immediately", "Screenshot them into your own folder", "Delete the files quietly", "Disconnect from the network, leave it running, and preserve evidence", "Email them to yourself"],
answer: 3,
explain: "Secure the area (disconnect Ethernet or Wi-Fi, block access, ideally leave running with apps open for experts to shut down properly); unplug from the back only if active wiping forces it. Never browse evidence files: metadata changes can void admissibility.",
tags: ["forensics", "evidence"]
},
{
type: "match",
q: "Match each forensic step to its safeguard.",
pairs: [
{ item: "Secure the area", match: "Isolate devices; treat rooms as crime scenes" },
{ item: "Document the scene", match: "Defensible audit trail of actions, times, reasons, and present persons" },
{ item: "Monitor collection", match: "Record every item; preserve original state; never open evidence files" },
{ item: "Chain of custody", match: "Track what, when, who, condition, and securing; sign every handoff" },
{ item: "Transport", match: "Document exact configs; use hot seizure with power transfer when shutdown would lose memory or locked data" },
{ item: "Report", match: "Notes during, full report immediately after while fresh" }
],
explain: "Trained first responders lead, but every technician must safeguard logs and evidence until handoff under organizational procedures.",
tags: ["forensics", "chain-of-custody"]
},
{
type: "mcq",
q: "A BCP keeps service running through disaster while a DR plan restores critical function and data after a multi-system outage. What must the DR plan include?",
options: ["Only the company logo", "Contacts and roles, backup scope/frequency/locations/recovery method, topology/redundancy/carrier agreements, testing strategies, and crisis communications with alternate channels", "Employee lunch menus", "A ban on all testing", "Nothing about communications"],
answer: 1,
explain: "Cover worst cases: systems, power, phones, and paper records. Comms may die for days or weeks, so alternates matter; testing plus tabletop discussions, condition-replicating simulations, and validation tests prove readiness and reassure customers and insurers.",
tags: ["bcp", "dr-plan"]
},
{
type: "match",
q: "Match each DR exercise to its method.",
pairs: [
{ item: "Tabletop exercise", match: "Team discusses a crisis to clarify roles and build a plan" },
{ item: "Simulation", match: "Replicates some crisis conditions to walk through the response" },
{ item: "Validation test", match: "Confirms as many DR components as possible will work" }
],
explain: "Talk, walk, then verify: each layer catches different unreadiness.",
tags: ["dr-plan", "tabletop"]
},
{
type: "match",
q: "Match each recovery site to its readiness and cost.",
pairs: [
{ item: "Cold site", match: "Equipment exists but unconfigured and unconnected; weeks to rebuild; cheapest; media may sit on-site" },
{ item: "Warm site", match: "Gear connected and partly ready; monthly dup servers plus latest backup applied; hours to days; mid cost" },
{ item: "Hot site", match: "Configured, updated, connected mirror (e.g. WAN server mirroring); immediate work; priciest; for zero-downtime needs" },
{ item: "Cloud site / DRaaS", match: "Scalable cheap cloud recovery, partly running plus IaC-scripted builds; check disaster cannot block cloud access" }
],
explain: "Every option sits separate from the main site, run directly or contracted; readiness, currency, and restore speed rise with price.",
tags: ["dr-site", "cold-site", "warm-site", "hot-site", "draas"]
},
{
type: "mcq",
q: "Which site has running servers that may lack the latest backups?",
options: ["Cold site", "Hot site", "On site", "A DRaaS script", "Warm site"],
answer: 4,
explain: "Warm duplicates may update only at intervals for cost control, so the latest daily or weekly backup must be applied; cold systems may not even be configured, while hot mirrors stay current.",
tags: ["warm-site", "dr-site"]
},
{
type: "mcq",
q: "Which failure would take several weeks to restore at a site holding all needed equipment?",
options: ["A hot site with live mirrors", "A DRaaS deployment with IaC scripts", "A cold site, whose gear is not configured, updated, or connected", "A warm site with monthly syncs", "A syslog collector"],
answer: 2,
explain: "Cold sites own hardware and connectivity but need full OS, app, data, config, and connectivity rebuilds — weeks even for small networks.",
tags: ["cold-site", "dr-site"]
},
{
type: "match",
q: "Match each power flaw to its effect and fix.",
pairs: [
{ item: "Surge", match: "Momentary over-voltage from lightning or faults; redirect to ground with a surge protector" },
{ item: "Noise", match: "EMI/devices fluctuation dimming lights and corrupting data; filter for clean power" },
{ item: "Brownout (sag)", match: "Momentary under-voltage from overtaxed systems; fails apps and corrupts data" },
{ item: "Blackout", match: "Complete loss; can damage a NOS beyond restart, so bridge with backup for graceful shutdown" }
],
explain: "Storms, maintenance, and construction all threaten availability; even small surges degrade sensitive gear in thousandths of a second.",
tags: ["power", "surge", "brownout", "blackout"]
},
{
type: "mcq",
q: "Wall AC becomes laptop DC while hot, neutral, and ground wires divide roles. Which mapping is right?",
options: ["All three wires carry identical DC", "Ground powers the laptop directly", "AC cannot be transformed", "DC alternates direction constantly", "Hot carries power in, neutral returns unused power, ground shunts shorts; AC alternates for efficient long-haul high-voltage travel, DC flows steadily one way"],
answer: 4,
explain: "Circuits need closed loops; AC's wave travels far at high voltage then steps down near use, and supplies rectify it to device DC.",
tags: ["power", "ac-dc"]
},
{
type: "mcq",
q: "An intelligent PDU feeds rack gear from outlets, generators, or UPS units. What extra can it do?",
options: ["Brew coffee for night shifts", "Replace the UPS batteries", "Write the DR plan", "Decrypt syslog", "SNMP monitoring and remote control: spot power hogs, cycle devices, send alerts, configure alarms"],
answer: 4,
explain: "Data rooms lack wall outlets per device, so PDUs bridge power to racks at rack-grade loads; intelligence adds visibility and remote power control.",
tags: ["pdu", "power"]
},
{
type: "mcq",
q: "Which backup power never blinks, even for an instant?",
options: ["Surge protector", "Generator", "PDU", "UPS", "Power strip"],
answer: 3,
explain: "A UPS batteries devices through outages and filters fluctuations; among listed options it alone bridges the gap, with units per closet/rack plus critical workstations so one developing fault cannot take the whole network.",
tags: ["ups", "power"]
},
{
type: "mcq",
q: "Compare standby and online UPS behavior on wall-power loss.",
options: ["Standby never switches and online always switches", "Both are identical", "Standby costs more and does less", "Online units provide no conditioning", "Standby switches virtually instantly but its brief gap can still crash gear, and it costs less; online always powers from the battery with no transfer, conditions noise/surges/sags, and costs more"],
answer: 4,
explain: "Standby (SPS/offline) suffices for many servers, routers, and gateways despite the gap; online's continuous battery path doubles as line conditioning. Online UPS topology is what the self-check means by uninterrupted protection.",
tags: ["ups"]
},
{
type: "mcq",
q: "A 200 W desktop needs at least 280 VA and a 402 W server setup needs 562 VA. What conversion is used?",
options: ["1 VA = 10 watts", "Watts equal volts plus amps", "VA is unrelated to watts", "Divide watts by the room temperature", "1.4 volt-amperes = 1 watt, from VA as volts times amps"],
answer: 4,
explain: "Size per rack and network with growth and vendor guidance: more VA for more load, bigger units for longer runtime (500 VA for 20 minutes vs 1500 VA for 90 on one server), surge/line-conditioning with higher dB at rated KHz/MHz meaning more protection, and no skimping (small server units $100-300, long-router units $5000+, datacenter hours in the hundreds of thousands) with pre-purchase tests plus monthly or quarterly retests.",
tags: ["ups", "sizing"]
},
{
type: "mcq",
q: "How does the exam expect you to check switch power redundancy?",
options: ["By shaking the switch", "With `show weather`", "By unplugging both supplies at once", "Power cannot be checked via CLI", "With `show power` (and `show power detail` for voltage, use, and airflow), backed by dual supplies each handling full load, redundant circuits, and multiple rack UPSs"],
answer: 4,
explain: "Dual supplies each cover the full requirement so one failure is invisible; data centers add redundant circuits for tripped breakers.",
tags: ["cisco", "show-power", "redundancy"]
},
{
type: "match",
q: "Match each backup-design step to its decisions.",
pairs: [
{ item: "Decide what to back up", match: "User/app data plus profiles and configs for routers, switches, APs, gateways, firewalls (TFTP a router startup-config)" },
{ item: "Select methods", match: "Cloud (pricier, reliable, offsite-safe) vs proven onsite gear with error checking, capacity, growth, impact, cost, and offsite storage" },
{ item: "Choose types", match: "Full vs incremental vs differential (below)" },
{ item: "Set frequency", match: "After ~4 hours of entry (daily/nightly typical, hourly Windows default); low-traffic nights" },
{ item: "Schedule and verify", match: "Thursday full plus daily incremental, Friday offsite, 6-month media rotation, logged owners and retention, restore-tested critical files" }
],
explain: "Design for HIPAA-style retention (medical records seven years from last service) and audit-report scrutiny of operations versus goals and law.",
tags: ["backup"]
},
{
type: "match",
q: "Match each backup type to what it copies and its recovery cost.",
pairs: [
{ item: "Full backup", match: "Everything every time; simplest fastest restore, lowest RTO when current" },
{ item: "Incremental backup", match: "Only data changed since the last backup of any kind; small fast backups but every link in the chain must restore, raising RTO" },
{ item: "Differential backup", match: "Everything changed since the last full; needs only full plus latest differential" }
],
explain: "Incrementals economize space and creation time but lengthen recovery; differentials split the difference. Track with archive bits (Windows) or edited/accessed timestamps.",
tags: ["backup", "full-backup", "incremental", "differential"]
},
{
type: "mcq",
q: "Daily backups run and the fastest possible restore is required. Which type wins on RTO, and why?",
options: ["Full backup, because no incremental chain must be replayed", "Incremental, because files are smallest", "Differential, because it is cheapest to store", "Archive-bit-only, because it skips everything", "No backup at all"],
answer: 0,
explain: "A current full restore stands alone, while daily incrementals force replaying every link since the last full and differentials need full-plus-latest; monthly-full plus daily-differential recovery means two restores.",
tags: ["backup", "rto"]
},
{
type: "mcq",
q: "What does the 3-2-1-1 rule require?",
options: ["Three sites, two admins, one password, one UPS", "At least three copies, on two media types, one copy offsite, and one copy offline for ransomware protection", "Three full backups daily with one differential", "Three UPSs per rack minimum", "Three syslog servers exactly"],
answer: 1,
explain: "Mix media (disk plus tape or cloud), keep distance (offsite survives fire/flood), and keep air gaps (offline defeats ransomware reaching connected copies). DVDs need more handling than tape or removable disks; disks may live local, WAN, attached, or SAN.",
tags: ["3-2-1-1", "backup"]
},
{
type: "match",
q: "Match each disaster metric to what it bounds.",
pairs: [
{ item: "RTO", match: "Acceptable downtime: when full functionality must return, excluding data loss" },
{ item: "RPO", match: "Acceptable data loss: how far back restored data must reach" }
],
explain: "Weekly fulls risk days of loss (RPO); daily incrementals/differentials shrink it under a day. SLAs with customers or departments often dictate both numbers.",
tags: ["rto", "rpo"]
},
{
type: "mcq",
q: "An SPAN session mirrors fa0/1-3 to fa0/24. Which commands create and verify it?",
options: ["`logging trap debugging` twice", "`show power detail` then unplug", "`debug ip icmp` then delete VLANs", "`copy run start` before configuring", "`monitor session 1 source int fa0/1 - 3` then `monitor session 1 destination int fa0/24` (one destination only), verified with `do show monitor`"],
answer: 4,
explain: "Global-config SPAN binds multiple sources to a single destination; `do show monitor` displays the session like the lab figure before sniffer-based ICMP verification.",
tags: ["cisco", "span"]
},
{
type: "fill",
q: "What report of normal network operation, with acceptable ranges, anchors performance comparisons?",
answer: "baseline",
explain: "A baseline records normal state (utilization, users, protocols, errors, app use, top consumers) so changes, intrusions, and upgrade effects are measurable.",
tags: ["baseline"]
},
{
type: "fill",
q: "What is the acceptable-downtime metric that specifies when full functionality must be restored?",
answer: "RTO",
accepts: ["recovery time objective", "Recovery Time Objective"],
explain: "RTO (recovery time objective) bounds outage tolerance; longer incremental chains raise it.",
tags: ["rto"]
},
{
type: "fill",
q: "What is the acceptable-data-loss metric specifying how far back restored data must reach?",
answer: "RPO",
accepts: ["recovery point objective", "Recovery Point Objective"],
explain: "RPO (recovery point objective) bounds loss to the recovery point; anything created after it is gone.",
tags: ["rpo"]
},
{
type: "mcq",
q: "Which SNMP command requests the next row of data from a managed device?",
options: ["Get Request", "Get Next", "Trap", "Get Response", "Walk Backwards"],
answer: 1,
explain: "Get Next pulls the next row; Walk chains Get Next equivalents to traverse sequential rows, while Traps are unsolicited agent reports.",
tags: ["snmp"]
},
{
type: "mcq",
q: "On which port do SNMP agents listen for manager messages?",
options: ["Port 21", "Port 162", "Port 20", "Port 514", "Port 161"],
answer: 4,
explain: "Agents listen on UDP 161 for manager-to-agent traffic and reply or trap on UDP 162 toward the manager.",
tags: ["snmp", "ports"]
},
{
type: "mcq",
q: "Evidence must move to the lab but shutdown would lose memory contents and a password is unknown. What applies?",
options: ["Deleting the memory first", "Mailing the hard drive in a paper envelope", "Turning it off to be safe", "Posting the password publicly", "A hot seizure transferring the computer between power sources with specialized gear, without shutting down"],
answer: 4,
explain: "A hot seizure preserves volatile state by moving power sources without shutdown when power-off would make the computer or its data inaccessible.",
tags: ["forensics", "hot-seizure"]
},
{
type: "mcq",
q: "A medium server runs 20 minutes on a 500 VA UPS but needs 90 minutes of coverage. What does the material suggest?",
options: ["A 1500 VA unit, since longer runtime needs a more powerful UPS matched to researched local outage durations", "A smaller 100 VA unit", "Removing the UPS entirely", "Three surge protectors instead", "A second mantrap"],
answer: 0,
explain: "Runtime scales with UPS power: size for the load, then upsize for the needed runtime window based on typical local outages.",
tags: ["ups", "sizing"]
},
{
type: "mcq",
q: "Which UPS buying guidance is correct?",
options: ["Higher noise-suppression dB at rated KHz/MHz means greater protection; small server units run $100-300, long-router coverage exceeds $5000, datacenter hours reach hundreds of thousands; test before buying and retest monthly or quarterly", "Always buy the cheapest unit available", "Never test a UPS after installation", "Line conditioning is irrelevant", "One UPS powers any datacenter"],
answer: 0,
explain: "Compare manufacturer filtration specs, never economize on critical systems, verify with the intended equipment first, and follow initial plus periodic retests.",
tags: ["ups", "sizing"]
},
{
type: "mcq",
q: "How do dual power supplies protect a critical server?",
options: ["Each supply handles the device's full power requirement, so one failure is invisible", "They split the load so neither can run alone", "They replace the UPS", "They only work during blackouts", "They encrypt syslog traffic"],
answer: 0,
explain: "Full-capacity redundancy per supply plus redundant circuits (surviving a tripped breaker) and multiple rack UPSs layer power resilience.",
tags: ["redundancy", "power"]
},
{
type: "mcq",
q: "Which backup schedule matches the material's example?",
options: ["Full backup every Thursday night, incremental daily, media offsite Friday, rotate or destroy media every six months with logged owners and retention", "One full backup per decade", "Hourly full backups to the same disk forever", "No schedule is ever needed", "Backups only after disasters"],
answer: 0,
explain: "Standard practice backs up after about four hours of entry (daily or nightly for most, hourly is the Windows incremental default, low-traffic nights preferred), assigns responsibility, logs activity, and honors medical or financial multi-year retention rules.",
tags: ["backup", "schedule"]
},
{
type: "mcq",
q: "How long must HIPAA medical records be kept?",
options: ["At least seven years from the patient's last service date", "Until the next reboot", "30 days", "One year", "Only during the hospital visit"],
answer: 0,
explain: "Compliance rules can mandate multi-year retention; HIPAA's seven-year medical floor shapes backup and log-retention design.",
tags: ["backup", "hipaa", "compliance"]
},
{
type: "mcq",
q: "How do operating systems track files for incremental and differential backups?",
options: ["Windows uses an archive-bit attribute; other systems use last-edited or last-accessed timestamps", "By file color", "By filename length only", "By mantrap logs", "Tracking is impossible"],
answer: 0,
explain: "The archive bit flags changed files for Windows backup types while timestamp systems compare modification or access times.",
tags: ["backup", "archive-bit"]
},
{
type: "mcq",
q: "VPC Flow Logs capture traffic into and out of a VPC. What on-premises tools are they most like?",
options: ["Wireshark on a network or NetFlow across Cisco devices", "A mantrap and a badge reader", "A UPS and a PDU", "A printer and a scanner", "A honeypot and a sandbox"],
answer: 0,
explain: "VPC Flow Logs bring flow visibility to virtual private clouds the way packet capture and flow export do on premises.",
tags: ["vpc-flow-logs", "cloud"]
},
{
type: "mcq",
q: "Who gets the executive dashboard versus the cloud-administrator dashboard?",
options: ["Executives see business performance while administrators see early technical warnings before outages affect users", "Both see identical raw syslog", "Executives configure firewall rules", "Admins only see billing data", "Nobody uses dashboards"],
answer: 0,
explain: "Real-time and log data stream into audience-tailored views so each role sees its decision-relevant signals.",
tags: ["dashboard", "cloud"]
},
{
type: "mcq",
q: "Latency rises with no malware or streaming cause; baseline comparison exposes unknown MACs hogging bandwidth. What full fix does the story model?",
options: ["Build a MAC allow list from the asset inventory for the wireless AP, add 802.1X with certificate credentials on wired switches, and confirm with a fresh traffic file", "Only change the Wi-Fi password once", "Ignore the baseline", "Delete the asset inventory", "Unplug the IDS"],
answer: 0,
explain: "Password rotation alone fails because employees reconnect personal devices; identity-bound allow lists plus 802.1X certificates address the cause, and a new capture validates the fix.",
tags: ["baseline", "rogue-device", "802.1x"]
},
{
type: "mcq",
q: "Which backup-media comparison is correct?",
options: ["Optical DVDs and Blu-ray discs need more human intervention than tape drives or removable hard drives", "Tape always needs more handling than DVDs", "Hard drives cannot sit on a SAN", "Media choice never matters", "Only one medium is ever allowed"],
answer: 0,
explain: "Weigh compatibility, error checking, capacity plus growth, operational impact, cost per capacity, manual effort, and offsite security; drives may live local, WAN, attached, or SAN.",
tags: ["backup", "media"]
},
{
type: "mcq",
q: "Linux syslog rules live in `/etc/syslog.conf` (or rsyslog variants) and data lands in `/var/log`. What does a `*.*` entry mean?",
options: ["The destination receiving all events", "Deletion of every log", "A mantrap alarm", "A UPS self-test", "An empty configuration"],
answer: 0,
explain: "The configuration maps log types to destinations; `*.*` catches everything, and tools like `tail` and `grep` (with `sudo` when denied) plus rotated `syslog.1.gz` archives support the Ubuntu log activity.",
tags: ["syslog", "linux"]
},
{
type: "fill",
q: "What SNMP password-like value secures v1 and v2c, ideally unique per device type?",
answer: "community string",
explain: "Community strings authenticate SNMPv1/v2c exchanges; SNMPv3 replaces them with stronger protocols supporting RBAC.",
tags: ["snmp", "community-string"]
},
{
type: "tf",
q: "Syslog itself alerts administrators when problems occur.",
answer: false,
explain: "Syslog only records; it never alerts. Admins must monitor, review, and filter logs, since the resulting analysis lags events.",
tags: ["network-plus", "syslog"]
},
{
type: "tf",
q: "Go-Back-N retransmits only the lost frame when an acknowledgment goes missing.",
answer: false,
explain: "Go-Back-N resends the whole window, good frames included. Selective Repeat is the method that resends only the missing frame.",
tags: ["network-plus", "flow-control"]
},
{
type: "tf",
q: "A hot disaster-recovery site is the cheapest recovery option.",
answer: false,
explain: "Hot sites are the priciest because they run live mirrors; cold sites are cheapest, with warm and cloud/DRaaS between.",
tags: ["network-plus", "dr-site"]
},
{
type: "tf",
q: "An online UPS continuously powers its device through the battery.",
answer: true,
explain: "Online units run the device from the battery at all times, so there is no transfer gap, plus built-in noise, surge, and sag conditioning.",
tags: ["network-plus", "ups"]
}
]
});
