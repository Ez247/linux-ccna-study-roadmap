const resources = [
["Linux","Ubuntu Server documentation","Users, packages, OpenSSH, networking, firewalls, and services.","https://documentation.ubuntu.com/server/"],
["Linux","The Linux Command Line","Free book covering navigation, permissions, text processing and shell scripting.","https://linuxcommand.org/tlcl.php"],
["Linux","Learn Linux TV","Free Linux command line and administration videos.","https://www.youtube.com/@LearnLinuxTV"],
["CCNA","Cisco CCNA v2.0 blueprint","Use the five exam domains to check coverage for your February exam.","https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf"],
["CCNA","Cisco Packet Tracer","Free simulator through Cisco Networking Academy. Use the macOS download on the host.","https://www.netacad.com/cisco-packet-tracer"],
["CCNA","Jeremy’s IT Lab","Free CCNA videos and labs. Cross-check lesson coverage against the v2.0 blueprint.","https://www.youtube.com/@JeremysITLab"],
["CCNA","Cisco exam scheduling","Check fees, appointment availability and delivery options.","https://www.pearsonvue.com/us/en/cisco.html"],
["Python","Python for Everybody","Free lessons, videos and exercises for beginners.","https://www.py4e.com/lessons/"],
["Python","Python standard library","Look up ipaddress, csv, json, pathlib and argparse.","https://docs.python.org/3/library/"],
["AI & automation","Microsoft Generative AI for Beginners","Free lessons on prompting and evaluating output.","https://github.com/microsoft/generative-ai-for-beginners"],
["AI & automation","Pro Git","Free guide to commits, diffs and restoring changes.","https://git-scm.com/book/en/v2"],
["Ansible","Ansible getting started","Inventory, modules and your first playbook.","https://docs.ansible.com/ansible/latest/getting_started/index.html"],
["Installation technician","Fiber Optic Association reference guide","Fiber types, connectors, installation and testing concepts.","https://www.thefoa.org/tech/ref/contents.html"],
["Installation technician","Fluke Networks cable testing resources","Copper wire-map and structured cabling test concepts.","https://www.flukenetworks.com/knowledge-base"],
["Installation technician","Cisco Packet Tracer","Practice Ethernet, device roles and basic network troubleshooting.","https://www.netacad.com/cisco-packet-tracer"],
["Linux","Linux manual pages","Look up command syntax, permissions, processes, and services.","https://man7.org/linux/man-pages/"],
["Linux","GNU Bash manual","Shell syntax, piping, scripts, and loops.","https://www.gnu.org/software/bash/manual/"],
["Linux","GNU tar manual","Create, list, and restore archives.","https://www.gnu.org/software/tar/manual/"],
["Linux","Nginx documentation","Understand server configuration and verify your lab service.","https://nginx.org/en/docs/"],
["Linux","Ubuntu Server security","Use Ubuntu documentation for permissions, updates and hardening.","https://documentation.ubuntu.com/server/how-to/security/"]
];
const weeks = [
["Terminal & network foundations","Capture your VM baseline and prove connectivity in a two-host simulation.",
["Inspect Ubuntu with pwd, whoami, uname -m and cat /etc/os-release; save a baseline.","Navigate /etc, /var/log and your home directory; practice absolute and relative paths.","Build a practice tree with mkdir, touch, cp and mv; verify with ls -lah.","Compare head, tail, grep and less on a sample log; save matching lines.","Find files by name with find; practice redirects and pipes on disposable files.","Rebuild the practice tree from memory and write a short filesystem map."],
["Open Packet Tracer on macOS; connect two PCs to a switch and ping between them.","Explain frames, packets, TCP and UDP; trace ARP and ICMP in simulation mode.","Identify router, switch, access point, firewall and controller roles; draw a small LAN.","Compare copper and fiber, link speed and duplex; interpret sample interface errors.","Convert binary octets and derive network, broadcast and host ranges for /24 and /26.","Take the Foundations quiz and fix an incorrect host address in your two-PC lab."],
["Python|Run python3 and build a greeting script in your home directory.","Python|Use variables and arithmetic to calculate study minutes.","AI & automation|Ask AI to explain a sanitized terminal transcript; verify each claim with man pages.","Python|Create a loop that prints six study days and a weekly total.","AI & automation|Create a local Git repo; commit lab notes and review git diff.","Python|Read five subnet values from a list and print each on its own line."]],
["Permissions & addressing","Prove group access and troubleshoot IPv4, IPv6 and DHCPv4.",
["Read ls -l and translate rwx into octal; test chmod on a disposable file.","Compare file and directory permissions with a test folder; explain execute permission.","Create a disposable group and user; inspect id and getent output.","Practice group ownership with chgrp and test a private shared directory.","Inspect umask in a subshell and compare default file modes.","Complete a timed permissions drill and save before/after evidence."],
["Practice /25 through /30 subnetting; compute ranges before checking your answers.","Configure IPv4 gateways in a two-LAN simulation and diagnose a bad mask.","Assign IPv6 GUA and link-local addresses; calculate a modified EUI-64 interface ID.","Compare IPv6 prefix lengths and correct a mismatched prefix or gateway.","Configure DHCPv4 and a relay in a supported lab; verify offers and leases.","Diagnose three client addressing faults and retake missed Foundations questions."],
["Python|Use ipaddress to print IPv4 network and broadcast addresses.","Python|Validate bad inputs with try/except and a readable error.","AI & automation|Generate five subnet drills and verify the answer key using ipaddress.","Python|Read addresses from a CSV file and report invalid rows.","AI & automation|Commit baseline and corrected lab configs separately; inspect the diff.","Python|Write a short README with sample input and expected output."]],
["Users, packages & VLANs","Demonstrate local account administration and a working two-switch VLAN topology.",
["Inspect passwd and group entries with getent; compare service and login users.","Create a lab account and test sudo access using sudo -l.","Update package indexes, search apt and install a small practice utility.","Launch a test process, identify it with ps and stop it cleanly.","Use top and free -h to capture a resource baseline on the VM.","Review users, packages and processes without notes; record your commands."],
["Create two VLANs and assign access ports; verify with show vlan brief.","Build an 802.1Q trunk; verify native and allowed VLANs.","Configure router-on-a-stick or an SVI topology; verify inter-VLAN routing.","Use CDP and LLDP to validate a topology diagram against neighbor output.","Document port settings for phones, APs, printers, VMs and PoE devices.","Run the Switching quiz and recover from a missing allowed VLAN."],
["Ansible|Create a Python virtual environment and install ansible-core using the getting-started guide.","Ansible|Define localhost with ansible_connection=local; run ansible.builtin.ping.","Ansible|Gather facts and compare architecture and distribution with the shell baseline.","Python|Read sample device inventory from JSON and print a table.","AI & automation|Use AI to suggest a VLAN fault; validate the diagnosis with show output.","Ansible|Write a playbook that creates a lab directory under your home directory."]],
["Services & resilient switching","Read service logs and validate Rapid PVST+ and LACP behavior.",
["Inspect systemctl status and journalctl for a known service.","Build a user-level oneshot service that writes a timestamp in your lab directory.","Locate a service failure in journalctl output and document its root cause.","Compare timers and cron; schedule an isolated user-level practice task.","Inspect system load with uptime, free and systemd tools; record evidence.","Fix a broken user service and prove recovery with status and logs."],
["Build redundant switch links and identify root bridge, root port and alternate port.","Set primary and secondary Rapid PVST+ roots and verify port roles.","Configure PortFast and BPDU Guard in a simulated topology; explain root and loop guard.","Build a Layer 2 LACP bundle and diagnose a mismatched member.","Compare routed links, Layer 3 EtherChannel and SVIs; verify using supported IOS outputs.","Diagnose two Layer 2 faults using show commands, logs and packet-capture output."],
["Ansible|Use ansible.builtin.copy to write a sample service configuration in your home directory.","Ansible|Add variables for paths and use debug to show the resolved values.","Python|Count log levels from a fixture with collections.Counter.","AI & automation|Compare two hypotheses from AI with journalctl evidence.","Ansible|Re-run your playbook and capture the second recap with zero changes.","Python|Write a test for a malformed log line."]],
["Storage & IP routing","Restore a Linux backup and explain static route selection.",
["Inspect lsblk, df -h and du -sh; map filesystems without changing disks.","Archive a lab folder using tar and list archive contents.","Restore into a separate test directory and compare with diff -r.","Use sha256sum to verify backup integrity; record an example checksum.","Explain mounts and fstab using read-only inspection; compare ext4 and swap.","Time a backup and restore drill; verify a sample file and document recovery."],
["Read a routing table and explain prefix length, administrative distance and metrics.","Configure IPv4 default, network and host routes in a three-router topology.","Configure equivalent IPv6 static routes and verify end-to-end reachability.","Create a floating route and simulate link failure; document failover.","Use extended ping and traceroute to isolate a missing return route.","Take Routing practice and restore end-to-end traffic in a broken topology."],
["Python|Use argparse to accept an input directory for a backup report.","Python|Read file sizes with pathlib and output a JSON summary.","Ansible|Template a simple inventory report using Jinja variables.","AI & automation|Ask for a restore checklist and test each applicable step in the VM.","Ansible|Use --check --diff on a disposable configuration and compare with a real run.","Python|Handle a missing directory gracefully and return a nonzero status."]],
["Linux networking & OSPF","Record a Linux network diagnosis and demonstrate OSPFv2 and OSPFv3.",
["Inspect ip -br addr, ip route and resolver settings inside UTM.","Use ping, ss and curl to distinguish reachability, service binding and HTTP failures.","Run a local-only HTTP service from a disposable folder and verify the response.","Diagnose DNS with getent and dig if available; compare A and AAAA answers.","Inspect OpenSSH configuration and logs in your VM; use localhost for practice.","Fix a local service-port mismatch and write an incident note."],
["Configure single-area OSPFv2 with distinct router IDs; verify neighbors and routes.","Compare broadcast DR/BDR election with point-to-point operation.","Configure OSPFv3 for IPv6; verify neighbors and routes on supported simulated devices.","Troubleshoot an area, interface or subnet mismatch and verify recovery.","Interpret HSRP and VRRP status and predict active gateway behavior.","Rebuild a three-router topology from memory and retake Routing practice."],
["Python|Parse a saved route table fixture into a structured report.","AI & automation|Use AI to propose checks for an OSPF adjacency issue; validate with show commands.","Ansible|Write a handler and trigger it only when a disposable config changes.","Python|Test missing routes and malformed lines using fixed samples.","Ansible|Use tags for a setup task and run just the tagged task locally.","AI & automation|Document what an agentic assistant should ask a human to approve."]],
["Server services & network controls","Run a local web service and demonstrate DHCP relay, NAT/PAT and ACL behavior.",
["Install Nginx in Ubuntu and verify the default page with curl on localhost.","Inspect nginx configuration, ports and log locations; save a known-good baseline.","Update the lab page; validate with nginx -t and verify output after reload.","Inspect UFW rules before changing anything; use the VM console for firewall labs.","Practice local SSH key authentication and inspect the associated service logs.","Recover from a bad lab Nginx config using your backup and nginx -t."],
["Configure DHCP relay and diagnose a wrong helper address.","Build NAT and PAT in simulated IOS XE; verify translations.","Create a standard IPv4 ACL and verify allowed and denied traffic.","Create an extended named ACL; verify direction, order and implicit deny.","Diagnose DNS A, AAAA, CNAME, MX, NS and PTR records from fixtures.","Take Services practice; explain a failed ping caused by an ACL versus routing."],
["Ansible|Use a template to render a lab landing page in your home directory.","Ansible|Add file permissions and verify idempotence on the second run.","Python|Parse sanitized HTTP logs and summarize status codes.","AI & automation|Evaluate an AI diagnosis against access logs and curl evidence.","Ansible|Use a variable for the expected page path and assert it exists.","Python|Add an input file argument and handle an empty log."]],
["Security, wireless & backups","Document a tested restore and verify security controls on a lab network.",
["Capture VM service, port and account baselines; identify which are needed.","Check package update status and explain the difference between update and upgrade.","Review file and SSH settings against Ubuntu documentation; record your rationale.","Create a small web content backup and restore it into a separate path.","Compare expected and actual hashes after recovery.","Complete a timed service recovery and record symptoms, fix and validation."],
["Compare wireless bands, channels, RF interference and WPA security choices.","Troubleshoot wired and wireless client settings from Linux, macOS and Windows samples.","Configure port security and DHCP snooping; review trusted uplinks.","Practice DAI, storm control and RA Guard using supported simulation or annotated IOS outputs.","Compare TACACS+ and RADIUS; practice local users and review AAA client config.","Compare IPsec remote access and site-to-site modes; practice SFTP/SCP and take Services practice."],
["AI & automation|Classify sample network data and redact secrets before prompting.","Ansible|Use register and changed_when on a read-only validation task.","Python|Generate a checksum manifest for disposable lab files.","Ansible|Build a read-only baseline playbook with inventory groups and facts.","AI & automation|Compare device, controller, cloud, automation and infrastructure-as-code workflows.","Python|Compare two manifests and report changed paths."]],
["Troubleshooting & operations","Resolve a mixed incident and evaluate AI recommendations using evidence.",
["Build a checklist for CPU, memory, disk, services and connectivity symptoms.","Reproduce a failed user service in the VM; capture the first useful log entry.","Diagnose a wrong permission in a lab folder and verify restored access.","Resolve a port binding or DNS fixture issue and document the decision path.","Write a handoff with timeline, symptoms, corrective change and validation.","Do a closed-notes Linux practical covering permissions, logs and restore."],
["Walk the v2.0 blueprint and flag each objective as demonstrate, explain or revisit.","Diagnose an interface fault using counters, speed, duplex and cabling information.","Resolve one trunk fault and one routing fault with a minimal set of commands.","Interpret a packet capture and connect it to DHCP, DNS or ICMP symptoms.","Evaluate AI-generated network recommendations and reject unsupported changes.","Take a mixed diagnostic and schedule a late-February appointment if on track."],
["AI & automation|Write prompts with persona, data classification, instructions and output format.","Python|Use JSON fixtures to model request, response and status fields.","Ansible|Organize your baseline into a playbook and group_vars folder.","AI & automation|Compare an agentic troubleshooting proposal with the recorded evidence.","Python|Output a readable summary and machine-readable JSON from the same input.","Ansible|Document check mode, normal execution and rollback for your baseline."]],
["Integrated capstone","Ship a reproducible Linux service and a documented branch network.",
["Plan an Ubuntu web service, filesystem layout and a test matrix.","Build the service and save baseline localhost curl and systemctl outputs.","Add logging and backups, then perform a restore into a test folder.","Test service access and document the lab identity and permissions.","Introduce a reversible local config error and write a verified recovery runbook.","Package sanitized Linux evidence and prove a fresh restore."],
["Design a branch topology with VLANs, inter-VLAN routing and OSPF.","Implement IPv4 and IPv6 addressing; verify route and neighbor tables.","Add DHCP relay, PAT and an ACL where supported; record test cases.","Add switch hardening controls and validate neighbor documentation.","Introduce three faults in a copy of the topology; resolve them without notes.","Walk through the capstone and capture packet or show-command evidence."],
["Ansible|Automate creation of your lab directory and service artifacts.","Python|Build a report from sanitized service logs and network facts.","AI & automation|Ask AI to critique the runbook and test one suggested improvement.","Ansible|Run twice and collect compare/recap output for the portfolio.","Python|Test your report against healthy, faulty and empty fixtures.","AI & automation|Commit the runbook, lab files and sample evidence with clear reproduction steps."]],
["Timed assessments","Use timed results to decide which domains need the most review.",
["Time Linux navigation, file search and permission repairs.","Time users, service logs and process diagnostics.","Restore files from a backup in a fresh directory and validate checksums.","Repeat your slowest administration lab from memory.","Complete a timed mixed Linux practical and record misses.","Redo misses and add evidence to the capstone."],
["Build a closed-book 120-minute mock using the exam blueprint, original questions and unseen lab variants.","Run the mock under time limits; log score and objective-level misses.","Repair infrastructure and switching gaps using fresh scenarios.","Repair routing gaps with a fresh static route or OSPF lab.","Repair services and security gaps with a new NAT, ACL or DNS scenario.","Run a short operations and AI diagnostic and score explanations against evidence."],
["Python|Time a CSV or JSON reporting task and simplify its error handling.","Ansible|Reconstruct inventory and a small playbook without notes.","AI & automation|Audit AI-generated diagnoses for unsupported assertions.","Python|Explain and run your report from a clean virtual environment.","Ansible|Test check mode and rerun a configuration after manual drift.","AI & automation|Summarize mock misses by domain and set retest priorities."]],
["Final review & exam","Use fresh evidence to make the exam-readiness decision.",
["Repeat the Linux practical with a timer; log any remaining gaps.","Finalize the Linux runbook, backups and sanitized command examples.","Rehearse a five-minute walk-through of your local service and incident recovery.","Restore a backup without notes and confirm checksums.","Write portfolio bullets supported by your lab evidence.","Review your exam appointment and keep the rest of the day light."],
["Assemble a second 120-minute mock with new questions and lab variants.","Take timed mock #2; compare scores and unresolved objectives.","Rebuild one switching and one routing task without notes.","Work through the weakest services or connectivity objective with a fresh lab.","Review exam logistics and stop heavy practice after a light flashcard pass.","Use this as your late-February exam or final readiness slot; record your actual appointment."],
["Ansible|Demonstrate a clean rerun and summarize idempotence in your README.","Python|Run the final report on a sanitized fixture and publish sample output in your notes.","AI & automation|Retest weak objectives using verified prompts and original lab evidence.","Ansible|Review variable overrides and make your capstone reproducible.","AI & automation|Write a short escalation guide for uncertain AI recommendations.","Python|Archive scripts, inputs and run instructions for future review."]]
];
const quizzes = [
["Infrastructure and connectivity",[
["A host at 192.168.10.62/26 needs a gateway on its own subnet. Which address can it use?",["192.168.10.63","192.168.10.1","192.168.10.65"],1,"The usable range is .1–.62; .63 is broadcast."],
["DHCP broadcasts never reach a server on a different subnet. What should you verify on the client-facing router interface?",["DNS suffix","OSPF router ID","DHCP relay address"],2,"The Layer 3 interface needs a relay to forward client broadcasts to the server."],
["What prefix identifies IPv6 link-local unicast addresses?",["FE80::/10","FC00::/7","FF00::/8"],0,"FE80::/10 is link-local. FF00::/8 is multicast."],
["What should you check when interface errors rise immediately after swapping a copper cable?",["DNS TTL","Cable and negotiated speed/duplex","OSPF area ID"],1,"Check physical media and link parameters before higher-layer settings."],
["Which first check best addresses intermittent Wi-Fi on a busy channel?",["Check channel utilization and interference","Add a static route","Increase DHCP lease length"],0,"RF interference and contention can affect an otherwise healthy connection."]]],
["Switching and network access",[
["A VLAN works locally but fails across switches. Which output directly shows whether the trunk carries it?",["show ip route","show ip dhcp binding","show interfaces trunk"],2,"Verify the trunk is operational and that the VLAN is allowed and active."],
["Which feature shuts an edge port when it receives a BPDU?",["PortFast","BPDU Guard","Root bridge priority"],1,"BPDU Guard protects an edge interface from unexpected switch participation."],
["Which protocol can validate a mixed-vendor neighbor inventory?",["LLDP","NAT","VRRP"],0,"LLDP advertises directly connected neighbors across vendors."],
["Which LACP mode pair fails to initiate negotiation?",["Active / active","Active / passive","Passive / passive"],2,"At least one side must actively initiate LACP negotiation."],
["Which interface provides Layer 3 addressing for a VLAN on a multilayer switch?",["SVI","Access port","Console port"],0,"An SVI is a logical VLAN interface with Layer 3 settings."]]],
["IP routing",[
["A packet matches /16, /24 and /0 entries. Which route is selected first?",["/24","/16","/0"],0,"Longest prefix wins before administrative distance comparisons."],
["What makes a static route a floating backup for the same prefix?",["A lower administrative distance","A higher administrative distance","An IPv6 link-local address"],1,"A higher administrative distance makes it less preferred."],
["What is OSPF DR/BDR election normally associated with?",["Point-to-point links only","Static routes","Broadcast multiaccess networks"],2,"On broadcast networks, the election limits adjacency overhead."],
["Which protocol version is used in this blueprint to configure IPv6 OSPF?",["OSPFv3","OSPFv2","VRRPv3"],0,"The v2.0 blueprint calls for OSPFv2 for IPv4 and OSPFv3 for IPv6."],
["What does a first-hop redundancy protocol provide to clients?",["A shared virtual default gateway","A replacement for DNS","A public NAT address"],0,"HSRP and VRRP offer a virtual gateway that can survive a router failure."]]],
["Network services and security",[
["Which DNS record maps a name to an IPv6 address?",["PTR","AAAA","MX"],1,"AAAA maps a hostname to IPv6. PTR maps an address toward a name."],
["How does PAT distinguish multiple inside clients sharing one public IPv4 address?",["By translating VLAN IDs","By varying DNS TTL","By tracking transport port mappings"],2,"Port mappings distinguish sessions that use the same translated address."],
["What happens when traffic matches no explicit rule in an IPv4 ACL?",["Implicit deny","Implicit permit","The ACL is skipped"],0,"An implicit deny follows the configured ACL entries."],
["What is a common source of bindings for Dynamic ARP Inspection?",["The CDP table","The DHCP snooping database","The NAT table"],1,"DAI can validate ARP messages against trusted DHCP snooping bindings."],
["Which protocol provides secure file transfer over SSH?",["TFTP","Telnet","SFTP"],2,"SFTP runs over SSH and supports encrypted file transfer."]]],
["AI and network operations",[
["An assistant suggests replacing working routing configuration based on one failed ping. What should you do first?",["Apply it immediately","Check observations and verify the proposed cause","Increase all metrics"],1,"Test the hypothesis with routing and interface evidence before changes."],
["Which prompt best protects operational data?",["Use sanitized evidence and specify the allowed data classification","Paste live credentials for context","Paste all production configs without review"],0,"Classify and sanitize inputs before providing them to a model."],
["Which technique expresses desired infrastructure as versioned definitions?",["Console-only management","Packet capture","Infrastructure as code"],2,"Versioned definitions make changes reviewable and repeatable."],
["What is a useful human approval point for an agentic operations tool?",["Before collecting public documentation","Before making a configuration change","After deleting recovery evidence"],1,"Review proposed changes and their impact before execution."],
["What format makes an AI diagnosis easier to review?",["A list of hypotheses, evidence and validation commands","A single unsupported conclusion","A secret-bearing device dump"],0,"Separating hypotheses from evidence makes recommendations testable."]]],
["Linux administration",[
["Which command shows entries from a system service’s journal?",["journalctl -u nginx","df -h","ip route"],0,"journalctl -u filters the journal to a unit."],
["Which permission lets you traverse a directory?",["Write","Execute","Read"],1,"Execute on a directory permits traversal, subject to other access checks."],
["Which evidence best verifies a restored file matches its source?",["A matching file name","A matching timestamp","A matching SHA-256 hash"],2,"A hash compares the restored contents to the source."],
["Where should you validate a proposed Nginx config before reload?",["nginx -t","ps aux","free -h"],0,"The syntax check can catch invalid configuration before reload."],
["What is a sign of an idempotent Ansible lab playbook after convergence?",["Every task changes on each run","A successful repeat reports zero changes","The inventory disappears"],1,"A repeat should leave already-correct managed state unchanged."]]]
];


// Keep the same resource assignments in the schedule and its downloadable plans.
function studyLinks(task) {
  const text = task.text.toLowerCase();
  let ids;
  switch (task.track) {
    case "Linux":
      ids = [/archive|backup|restore|checksum/.test(text) ? 17 :
        /nginx|web service|web content/.test(text) ? 18 :
        /ufw|firewall|hardening|ssh key/.test(text) ? 19 :
        /bash|shell|redirect|pipe/.test(text) ? 16 :
        /permissions|directory|file|pwd|terminal/.test(text) ? 1 : 0,
        /systemctl|journalctl|process|man page/.test(text) ? 15 : 2];
      break;
    case "CCNA":
      ids = /appointment|exam logistics|exam or final|exam slot/.test(text) ? [3,6] :
        /mock|quiz|practice|blueprint|diagnostic/.test(text) ? [3,5] : [4,5];
      break;
    case "Python":
      ids = /greeting|variables|loop|list/.test(text) ? [7,16] : [8,7];
      break;
    case "AI & automation":
      ids = /git|commit|repo/.test(text) ? [10] : [9];
      break;
    case "Ansible":
      ids = [11];
      break;
    case "Installation technician":
      ids = /fiber|optical/.test(text) ? [12] :
        /rack|dhcp|poe|link issue/.test(text) ? [14,13] : [13,12];
      break;
    default:
      ids = [];
  }
  return ids.map(id => resources[id]);
}
