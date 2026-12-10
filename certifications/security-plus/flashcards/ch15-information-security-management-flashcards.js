window.ReviewApp.content.register({
type: "flashcards",
cert: "security-plus",
chapter: "Chapter 15: Information Security Management",
items: [
{
front: "Asset in one line?",
back: "Any item with positive economic value; enterprise assets are hard to replace and may shape corporate identity.",
tags: ["security-plus", "asset", "definition"]
},
{
front: "IT assets trio?",
back: "Hardware, software, and data.",
tags: ["security-plus", "asset", "it-assets"]
},
{
front: "Table 15-1: which assets are high value?",
back: "Data (extremely hard to replace) and customized business software (unique to the enterprise). System software, physical items, and services are replaceable.",
tags: ["security-plus", "asset", "table-15-1"]
},
{
front: "Asset management in one line?",
back: "Coordinated activity to realize value from assets through governance and cost-effective use; it optimizes value, not just minimizes cost.",
tags: ["security-plus", "asset", "management"]
},
{
front: "ISO 55000:2014 facts?",
back: "Leading asset-management document: 26 pages, listed at 157 dollars.",
tags: ["security-plus", "asset", "iso-55000"]
},
{
front: "Why is asset counting painful?",
back: "A list averages 96 hours with 8 to 10 tools, done monthly or quarterly, leaving gaps where new assets go unrecorded and unprotected.",
tags: ["security-plus", "asset", "inventory-gap"]
},
{
front: "CAM in one line?",
back: "Cybersecurity asset management fuses asset management with security, identifying endpoints, servers, IoT, and cloud assets continuously and in real time, plus gaps via vulnerability scanners.",
tags: ["security-plus", "asset", "cam"]
},
{
front: "MTTI?",
back: "Mean Time to Inventory: shows when incident response lags from missing inventory information.",
tags: ["security-plus", "asset", "mtti"]
},
{
front: "Seven asset lifecycle phases in order?",
back: "Requirements definition, asset planning, creation/acquisition, operations and maintenance, monitoring, renewal/rehabilitation, disposal, then back to requirements.",
tags: ["security-plus", "asset", "lifecycle"]
},
{
front: "Asset costs across the lifecycle?",
back: "Initial acquisition, operating (staff, energy, space, vehicles), preventive and corrective maintenance, inspections, renewal, and disposal.",
tags: ["security-plus", "asset", "costs"]
},
{
front: "Asset acquisition steps?",
back: "Determine needs (a process change may avoid purchase), write specs, approve, fund, then solicit qualified vendor bids.",
tags: ["security-plus", "asset", "acquisition"]
},
{
front: "Standard bidding vs e-bidding?",
back: "Standard: detailed proposals judged on price, quality, availability, servicing. E-bidding: fast online platforms, mostly price-based.",
tags: ["security-plus", "asset", "bidding"]
},
{
front: "Asset assignment/accounting?",
back: "Record ownership (usually the buying department, transferable) and classification.",
tags: ["security-plus", "asset", "assignment"]
},
{
front: "Three asset classification factors?",
back: "Liquidity (current within one year vs fixed long-term), use (operating for primary function vs nonoperating), existence (tangible touchable vs intangible such as software and data).",
tags: ["security-plus", "asset", "classification"]
},
{
front: "Asset tracking trio?",
back: "Bar-code labels, RFID tags, and GPS sensors trace tangible assets and guide upgrade and disposal timing.",
tags: ["security-plus", "asset", "tracking"]
},
{
front: "Inventory vs asset enumeration vs security enumeration?",
back: "Inventory counts saleable materials and goods. Asset enumeration is a seller listing of assets. Security enumeration actively probes targets for attack vectors.",
tags: ["security-plus", "asset", "enumeration"]
},
{
front: "Decommissioning vs disposal?",
back: "Decommissioning withdraws the asset from service; disposal physically removes it. Sell if usable, else destroy; retain data first, then sanitize media.",
tags: ["security-plus", "asset", "disposal"]
},
{
front: "Paper destruction methods?",
back: "Strip-cut (reconstructible strips), cross-cut (smaller), micro-cut (tiny), burning, pulping (cellulose fibers), pulverizing (dust). Tehran 1979 strips were reconstructed by carpet weavers.",
tags: ["security-plus", "asset", "destruction"]
},
{
front: "Electronic sanitization rules?",
back: "Never trust OS delete (forensically recoverable). Wipe with zeros or random data; degauss magnetic HDDs by killing the field. Wipe plus verify before degaussing when certification is required.",
tags: ["security-plus", "asset", "sanitization"]
},
{
front: "Table 15-2 business processes?",
back: "Multilayer approval (slows acquisition), ownership or stakeholder change, impact analysis or test results, backout plan (rollback) and maintenance window (downtime).",
tags: ["security-plus", "change", "business-process"]
},
{
front: "Table 15-3 technology processes?",
back: "Allow or deny list changes, restricted-activity changes, downtime desync, service restarts opening gaps, legacy apps with unpatched flaws, dependency changes.",
tags: ["security-plus", "change", "tech-process"]
},
{
front: "Change management in one line?",
back: "Systematic handling of transformations to effect, control, and adapt to change; policies state requirements, procedures give mandatory steps, documentation keeps the rollback audit trail.",
tags: ["security-plus", "change", "definition"]
},
{
front: "Asset vs change management?",
back: "Asset management watches newly added assets; change management watches adjustments to existing assets such as router configuration changes.",
tags: ["security-plus", "change", "vs-asset-mgmt"]
},
{
front: "Change-management tools?",
back: "Spreadsheets, flowcharts, Gantt charts (completed vs planned work bars), specialized suites (digital logs, integrated impact view, updating diagrams and policies), version control (track and rollback).",
tags: ["security-plus", "change", "tools"]
},
{
front: "Risk in one line?",
back: "Exposure to danger, a function of threats, consequences, and vulnerabilities.",
tags: ["security-plus", "risk", "definition"]
},
{
front: "Six Table 15-4 threat categories with examples?",
back: "Strategic (IP theft), compliance (contract breach), financial (rate hike), operational (blackout), technical (SQL injection), managerial (key resignation).",
tags: ["security-plus", "risk", "threat-classes"]
},
{
front: "Internal vs external vs legacy vs multiparty risk?",
back: "Internal comes from inside (employee theft); external from outside (hacktivists). Legacy risk sits mostly in old software. Multiparty spreads through connected downstream organizations.",
tags: ["security-plus", "risk", "sources"]
},
{
front: "Multiparty risk numbers?",
back: "Losses 13 times larger than single-party, 850 percent more organizations affected, growing 20 percent annually.",
tags: ["security-plus", "risk", "multiparty"]
},
{
front: "Three software noncompliance reasons?",
back: "Limited-use license used in production, changed product-use rights hitting third parties, VM migration violating move limits.",
tags: ["security-plus", "risk", "licensing"]
},
{
front: "Seven Table 15-6 biases?",
back: "Aggregate (population to individual), anchoring (early features), availability (memorable events), confirmation (decide then justify), present (now over later), framing (wording), fundamental attribution (identity over context).",
tags: ["security-plus", "risk", "bias"]
},
{
front: "RCSA in one line?",
back: "Risk Control Self-Assessment: empowering, all-levels participation that minimizes bias and makes risk practice part of culture.",
tags: ["security-plus", "risk", "rcsa"]
},
{
front: "Four assessment frequencies?",
back: "One-time (scheduled moment), ad hoc (whenever needed), recurring (regular baseline), continuous (year-round).",
tags: ["security-plus", "risk", "assessment-freq"]
},
{
front: "Qualitative vs quantitative analysis?",
back: "Qualitative is an educated-guess observation with 1-10 or High/Medium/Low labels. Quantitative is formal, systematic hard-number calculation from history.",
tags: ["security-plus", "risk", "qual-quant"]
},
{
front: "MTBF vs MTTR vs MTTF vs FIT?",
back: "MTBF: mean time until nonrepairable failure (total time over failures; industry-grade). MTTR: mean recovery time (replace, not repair). MTTF: time to first failure for nonrepairable systems. FIT: failures per billion hours, semiconductor use.",
tags: ["security-plus", "risk", "metrics"]
},
{
front: "Three historical likelihood sources plus ARO?",
back: "Law enforcement crime stats, insurance company payouts, incident monitoring organizations; distilled into ARO, the Annualized Rate of Occurrence.",
tags: ["security-plus", "risk", "history-sources"]
},
{
front: "SLE formula and example?",
back: "SLE equals AV times EF. A 10,000,000 dollar building with EF 0.75 gives 7,500,000 dollars. Count replacement, labor, and outage costs.",
tags: ["security-plus", "risk", "sle"]
},
{
front: "ALE formula and example?",
back: "ALE equals SLE times ARO. 7,500,000 dollars times 0.01 (flood once in 100 years) gives 75,000 dollars.",
tags: ["security-plus", "risk", "ale"]
},
{
front: "Risk exposure factor?",
back: "Probability of occurrence times total loss; the potential financial loss.",
tags: ["security-plus", "risk", "exposure-factor"]
},
{
front: "Risk register contents?",
back: "Table of threats and risks with key risk indicators, risk owners, risk threshold, status, mitigation strategies, and residual risk.",
tags: ["security-plus", "risk", "register"]
},
{
front: "Risk matrix/heatmap?",
back: "Five-by-five likelihood vs impact grid yielding Very high, High, Medium, Low bands.",
tags: ["security-plus", "risk", "heatmap"]
},
{
front: "Tolerance vs appetite?",
back: "Tolerance is per-risk acceptance with resources to absorb it. Appetite is total profile risk: conservative (low), expansionary (high), neutral.",
tags: ["security-plus", "risk", "tolerance-appetite"]
},
{
front: "Four risk strategies with scooter story?",
back: "Accept (buy knowing fence hole), transfer (insure the theft), avoid (do not buy), mitigate (repair fence, add thorn bushes).",
tags: ["security-plus", "risk", "strategies"]
},
{
front: "Accept vs exemption and exception?",
back: "Accept may apply when requirements cannot be fully met or a regulator grants an exemption from protecting against the risk.",
tags: ["security-plus", "risk", "accept"]
},
{
front: "SolarWinds 2020 lesson?",
back: "Trusted vendor update with a valid certificate spread malware to 33,000 customers including 400 top Fortune 500 firms and agencies: third-party trust is attack surface.",
tags: ["security-plus", "third-party", "solarwinds"]
},
{
front: "Four third-party risk themes?",
back: "Coordination difficulty, broad network access needs, weakest-link supply-chain infection, and integration and sharing friction.",
tags: ["security-plus", "third-party", "risks"]
},
{
front: "Third-party integration concerns?",
back: "On-boarding and off-boarding separation, app and social sharing ownership, privacy and risk-awareness alignment, data ownership, backup, and sharing restrictions.",
tags: ["security-plus", "third-party", "integration"]
},
{
front: "Vendor monitoring measures?",
back: "Annual questionnaires, pen testing with right-to-audit clause, internal audit evidence plus independent assessment, supply-chain analysis, rules of engagement, due diligence, conflict-of-interest control.",
tags: ["security-plus", "third-party", "monitoring"]
},
{
front: "SLA vs BPA vs MOU vs NDA?",
back: "SLA: services and guarantees. BPA: partner rules and reporting. MOU: common-cause intent, generally not enforceable. NDA: confidential sharing restrictions.",
tags: ["security-plus", "third-party", "agreements"]
},
{
front: "MSA vs MOA vs SOW/WO?",
back: "MSA measures measurement variation scientifically. MOA sets conditional terms anticipating fund transfer. SOW/WO defines project work, liabilities, and responsibilities.",
tags: ["security-plus", "third-party", "agreements"]
},
{
front: "Security awareness goal?",
back: "Build a human firewall with anomalous behavior recognition: spotting unexpected (unanticipated) and unintentional (not on purpose) risky behavior, also called situation awareness.",
tags: ["security-plus", "awareness", "goal"]
},
{
front: "Pedagogical vs andragogical?",
back: "Pedagogy leads children: externally motivated, dependent, teacher-defined, told what to learn. Andragogy helps adults: self-esteem driven, self-directed, life and work situations, readiness from change or gaps.",
tags: ["security-plus", "awareness", "training"]
},
{
front: "Three learning styles?",
back: "Visual (notes, front row, presentations), auditory (lectures, discussion), kinesthetic (lab, hands-on). Blend all three with one dominant.",
tags: ["security-plus", "awareness", "styles"]
},
{
front: "Four awareness techniques?",
back: "CBT (flexible anytime delivery with progress feedback), role-based training (duties differ), gamification, phishing simulations (initial vs recurring measurement with dashboards).",
tags: ["security-plus", "awareness", "techniques"]
},
{
front: "Phishing simulation dashboard numbers?",
back: "Example shows 70 percent email sent, 6 percent opened, 6 percent clicked, 11 percent submitted data; track improvement over recurring training.",
tags: ["security-plus", "awareness", "phishing"]
},
{
front: "Awareness program contents?",
back: "Insider threats, operational security, social engineering, password management, removable media and cables, office vs hybrid risks, policy material, environmental physical attacks; train HR and management too.",
tags: ["security-plus", "awareness", "program"]
},
{
front: "Juice jacking in one line?",
back: "Fake public charging stations sending commands over cords to install malware or siphon data; proof of concept surfaced at DEF CON 2011.",
tags: ["security-plus", "awareness", "juice-jacking"]
},
{
front: "Two Rights and a Wrong: asset traps?",
back: "CAM is continuous real-time (right); operating assets serve the primary function (right); pulping is NOT hammering into dust, pulverizing is (wrong).",
tags: ["security-plus", "asset", "traps"]
},
{
front: "Two Rights and a Wrong: risk traps?",
back: "Register lists threats and risks (right); SLE is per-occurrence loss (right); qualitative is NOT the formal systematic method, quantitative is (wrong).",
tags: ["security-plus", "risk", "traps"]
},
{
front: "Review-question traps to remember?",
back: "Hacktivist is external risk; resist is not a strategy (accept, transfer, avoid, mitigate are); tactical is not a threat class; blackout is operational; qualitative uses 1-10 or High/Medium/Low.",
tags: ["security-plus", "risk", "traps"]
},
{
front: "Agreement traps to remember?",
back: "SOW describes project work requirements; MSA measures process variation scientifically; cybersecurity insurance is transfer; network assignment is not a listed third-party risk; packet analysis is not a listed history source.",
tags: ["security-plus", "third-party", "traps"]
},
{
front: "Change and RCSA traps?",
back: "Allow or deny list changes are technology processes, not business SOPs; RCSA minimizes bias; risk appetite is total profile risk, tolerance is per-risk.",
tags: ["security-plus", "change", "traps"]
},
{
front: "Enumeration and tracking traps?",
back: "Asset tracking covers tangible assets only; asset enumeration is a seller listing; security enumeration probes attack vectors. CAM complements, never replaces, asset management.",
tags: ["security-plus", "asset", "traps"]
},
{
front: "Sanitization and verification trap?",
back: "Wiping first with verification, then degaussing, is the certifiable destruction sequence, since degaussing alone cannot verify destruction.",
tags: ["security-plus", "asset", "traps"]
},
{
front: "Learner-trait numbers?",
back: "United States cohorts: pre-1946 75 million loyal; 1946-1964 80 million competitive; 1965-1981 46 million self-reliant; 1982-2000 76 million connected and savvy.",
tags: ["security-plus", "awareness", "learners"]
},
{
front: "Phishing campaign parts?",
back: "Simulations plus email reminders, printed posters, and prize points, with reporting and monitoring dashboards for continual improvement.",
tags: ["security-plus", "awareness", "phishing"]
},
{
front: "Data-copy projects used for risk practice?",
back: "Cloud backup (scheduled iDrive copies) and journaling (Cloud Drive sync with real-time continuous data protection) copy data to manage cyber-incident risk.",
tags: ["security-plus", "risk", "backups"]
},
{
front: "Multiparty, licensing, and appetite traps?",
back: "Multiparty risk hits downstream organizations; VM moves can violate licenses; expansionary appetite means high tolerance, conservative means little.",
tags: ["security-plus", "risk", "traps"]
},
{
front: "Backout plan vs maintenance window?",
back: "Backout plan holds rollback steps for releases into production; maintenance window is designated downtime for routine maintenance.",
tags: ["security-plus", "change", "business-process"]
},
{
front: "Version control and Gantt in one line each?",
back: "Version control tracks changes and rolls back while blocking concurrent edits. Gantt bars compare completed versus planned work over time.",
tags: ["security-plus", "change", "tools"]
},
{
front: "Risk likelihood and ARO in one line?",
back: "Likelihood is the possibility a risk materializes in a period; ARO annualizes it for yearly loss math.",
tags: ["security-plus", "risk", "likelihood"]
},
{
front: "Risk register roles: indicators, owners, threshold?",
back: "Key risk indicators are the primary risk factors; risk owners are the responsible people; risk threshold is the maximum tolerable risk.",
tags: ["security-plus", "risk", "register"]
},
{
front: "Rules of engagement, due diligence, conflict of interests?",
back: "Rules of engagement set shared information expectations; due diligence takes reasonable steps to satisfy agreements; conflicts are outside interests skewing deals.",
tags: ["security-plus", "third-party", "monitoring"]
},
{
front: "CBT limits and HR note?",
back: "CBT is flexible but not always best; face-to-face or lunch-and-learn sessions can outperform it. HR and upper management also need current security knowledge.",
tags: ["security-plus", "awareness", "techniques"]
},
{
front: "Password, media, and workplace awareness trio?",
back: "Teach password management, removable-media and cable risks including juice jacking, and office versus hybrid or remote plus environmental physical differences.",
tags: ["security-plus", "awareness", "program"]
}
]
});
