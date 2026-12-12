"use strict";
const start = "2026-12-13";
const end = "2027-02-28";
const dayMs = 86400000;
const technician = "Installation technician";
const tracks = ["Linux","CCNA","Python","AI & automation","Ansible",technician];
const dateAt = offset => new Date(Date.parse(start) + offset * dayMs).toISOString().slice(0,10);
const dateText = (date, weekday = false) => new Intl.DateTimeFormat("en-US",{timeZone:"UTC",month:"short",day:"numeric",...(weekday?{weekday:"short"}:{})}).format(new Date(date));
const localToday = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const plan = [
  {
    "title": "Installation technician foundations",
    "evidence": "Save a Cat6 path diagram, a fiber test interpretation, a rack sketch and a verified service ticket.",
    "start": "2026-12-13",
    "end": "2026-12-19",
    "days": [
      {
        "date": "2026-12-13",
        "tasks": [
          {
            "id": "2026-12-13-0",
            "date": "2026-12-13",
            "track": "Installation technician",
            "text": "Draw a path from a wall jack through a Cat6 patch panel to a switch. Label both ends and explain what a wire-map test checks.",
            "min": 120
          },
          {
            "id": "2026-12-13-1",
            "date": "2026-12-13",
            "track": "Linux",
            "text": "Inspect Ubuntu with pwd, whoami, uname -m and cat /etc/os-release; save a baseline.",
            "min": 90
          },
          {
            "id": "2026-12-13-2",
            "date": "2026-12-13",
            "track": "CCNA",
            "text": "Open Packet Tracer on macOS; connect two PCs to a switch and ping between them.",
            "min": 75
          },
          {
            "id": "2026-12-13-3",
            "date": "2026-12-13",
            "track": "Python",
            "text": "Run python3 and build a greeting script in your home directory.",
            "min": 45
          }
        ]
      },
      {
        "date": "2026-12-14",
        "tasks": [
          {
            "id": "2026-12-14-0",
            "date": "2026-12-14",
            "track": "Installation technician",
            "text": "Compare single-mode and multimode fiber and identify LC and SC connectors. Interpret sample optical power and loss readings. Keep practice to diagrams or disconnected equipment.",
            "min": 120
          },
          {
            "id": "2026-12-14-1",
            "date": "2026-12-14",
            "track": "Linux",
            "text": "Practice mkdir, cp, mv and find in a disposable directory. Verify the resulting tree with ls.",
            "min": 120
          },
          {
            "id": "2026-12-14-2",
            "date": "2026-12-14",
            "track": "Linux",
            "text": "Repeat the file exercise without notes, then log commands, expected output and what you observed.",
            "min": 90
          }
        ]
      },
      {
        "date": "2026-12-15",
        "tasks": [
          {
            "id": "2026-12-15-0",
            "date": "2026-12-15",
            "track": "Installation technician",
            "text": "Sketch a rack elevation with a server, patch panel, switch, router and UPS. Label the data and power paths and explain the role of each device.",
            "min": 120
          },
          {
            "id": "2026-12-15-1",
            "date": "2026-12-15",
            "track": "Linux",
            "text": "Navigate /etc, /var/log and your home directory; practice absolute and relative paths.",
            "min": 90
          },
          {
            "id": "2026-12-15-2",
            "date": "2026-12-15",
            "track": "CCNA",
            "text": "Explain frames, packets, TCP and UDP; trace ARP and ICMP in simulation mode.",
            "min": 75
          },
          {
            "id": "2026-12-15-3",
            "date": "2026-12-15",
            "track": "Python",
            "text": "Use variables and arithmetic to calculate study minutes.",
            "min": 45
          }
        ]
      },
      {
        "date": "2026-12-16",
        "tasks": [
          {
            "id": "2026-12-16-0",
            "date": "2026-12-16",
            "track": "Installation technician",
            "text": "Use Packet Tracer to verify a DHCP lease, gateway reachability and DNS resolution. Draw a PoE connection and compare power requirements to a sample switch budget.",
            "min": 120
          },
          {
            "id": "2026-12-16-1",
            "date": "2026-12-16",
            "track": "Linux",
            "text": "Build a practice tree with mkdir, touch, cp and mv; verify with ls -lah.",
            "min": 90
          },
          {
            "id": "2026-12-16-2",
            "date": "2026-12-16",
            "track": "CCNA",
            "text": "Identify router, switch, access point, firewall and controller roles; draw a small LAN.",
            "min": 75
          },
          {
            "id": "2026-12-16-3",
            "date": "2026-12-16",
            "track": "AI & automation",
            "text": "Ask AI to explain a sanitized terminal transcript; verify each claim with man pages.",
            "min": 45
          }
        ]
      },
      {
        "date": "2026-12-17",
        "tasks": [
          {
            "id": "2026-12-17-0",
            "date": "2026-12-17",
            "track": "Installation technician",
            "text": "Draw a cable route with labels at both ends. Identify clearance and trip hazards and write a short pre-installation checklist.",
            "min": 120
          },
          {
            "id": "2026-12-17-1",
            "date": "2026-12-17",
            "track": "Linux",
            "text": "Compare head, tail, grep and less on a sample log; save matching lines.",
            "min": 90
          },
          {
            "id": "2026-12-17-2",
            "date": "2026-12-17",
            "track": "CCNA",
            "text": "Compare copper and fiber, link speed and duplex; interpret sample interface errors.",
            "min": 75
          },
          {
            "id": "2026-12-17-3",
            "date": "2026-12-17",
            "track": "Python",
            "text": "Create a loop that prints six study days and a weekly total. Write a short Bash loop to check that your expected lab files exist, using test and printf.",
            "min": 45
          }
        ]
      },
      {
        "date": "2026-12-18",
        "tasks": [
          {
            "id": "2026-12-18-0",
            "date": "2026-12-18",
            "track": "Installation technician",
            "text": "Diagnose a simulated link issue. Document symptoms, checks, resolution and customer handoff in a service ticket.",
            "min": 120
          },
          {
            "id": "2026-12-18-1",
            "date": "2026-12-18",
            "track": "Linux",
            "text": "Find files by name with find; practice redirects and pipes on disposable files.",
            "min": 90
          },
          {
            "id": "2026-12-18-2",
            "date": "2026-12-18",
            "track": "CCNA",
            "text": "Convert binary octets and derive network, broadcast and host ranges for /24 and /26.",
            "min": 75
          },
          {
            "id": "2026-12-18-3",
            "date": "2026-12-18",
            "track": "AI & automation",
            "text": "Create a local Git repo; commit lab notes and review git diff. Review a sanitized service ticket with AI and verify its suggested checks.",
            "min": 20
          },
          {
            "id": "2026-12-18-4",
            "date": "2026-12-18",
            "track": "Ansible",
            "text": "Follow the Ansible getting-started guide to install ansible-core in a Python virtual environment. Try ansible.builtin.ping with a localhost inventory and ansible_connection=local.",
            "min": 25
          }
        ]
      },
      {
        "date": "2026-12-19",
        "tasks": [
          {
            "id": "2026-12-19-0",
            "date": "2026-12-19",
            "track": "Installation technician",
            "text": "Practice explaining how you would troubleshoot a dead network jack. Rehearse a short example of documenting a service call and revisit any unfinished labs.",
            "min": 0,
            "optional": true
          },
          {
            "id": "2026-12-19-1",
            "date": "2026-12-19",
            "track": "Linux",
            "text": "Rebuild the practice tree from memory and write a short filesystem map.",
            "min": 0,
            "optional": true
          },
          {
            "id": "2026-12-19-2",
            "date": "2026-12-19",
            "track": "CCNA",
            "text": "Take the Foundations quiz and fix an incorrect host address in your two-PC lab.",
            "min": 0,
            "optional": true
          },
          {
            "id": "2026-12-19-3",
            "date": "2026-12-19",
            "track": "Python",
            "text": "Read five subnet values from a list and print each on its own line.",
            "min": 0,
            "optional": true
          }
        ],
        "focus": "Optional catch-up and review"
      }
    ]
  },
  {
    "title": "Permissions & addressing",
    "evidence": "Prove group access and troubleshoot IPv4, IPv6 and DHCPv4.",
    "start": "2026-12-20",
    "end": "2026-12-26",
    "days": [
      {
        "date": "2026-12-20",
        "tasks": [
          {
            "id": "2026-12-20-0",
            "date": "2026-12-20",
            "track": "Linux",
            "text": "Read ls -l and translate rwx into octal; test chmod on a disposable file.",
            "min": 120
          },
          {
            "id": "2026-12-20-1",
            "date": "2026-12-20",
            "track": "CCNA",
            "text": "Practice /25 through /30 subnetting; compute ranges before checking your answers.",
            "min": 120
          },
          {
            "id": "2026-12-20-2",
            "date": "2026-12-20",
            "track": "Python",
            "text": "Use ipaddress to print IPv4 network and broadcast addresses.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-21",
        "tasks": [
          {
            "id": "2026-12-21-0",
            "date": "2026-12-21",
            "track": "Linux",
            "text": "Compare file and directory permissions with a test folder; explain execute permission.",
            "min": 120
          },
          {
            "id": "2026-12-21-1",
            "date": "2026-12-21",
            "track": "CCNA",
            "text": "Configure IPv4 gateways in a two-LAN simulation and diagnose a bad mask.",
            "min": 120
          },
          {
            "id": "2026-12-21-2",
            "date": "2026-12-21",
            "track": "Python",
            "text": "Validate bad inputs with try/except and a readable error.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-22",
        "tasks": [
          {
            "id": "2026-12-22-0",
            "date": "2026-12-22",
            "track": "Linux",
            "text": "Create a disposable group and user; inspect id and getent output.",
            "min": 120
          },
          {
            "id": "2026-12-22-1",
            "date": "2026-12-22",
            "track": "CCNA",
            "text": "Assign IPv6 GUA and link-local addresses; calculate a modified EUI-64 interface ID.",
            "min": 120
          },
          {
            "id": "2026-12-22-2",
            "date": "2026-12-22",
            "track": "AI & automation",
            "text": "Generate five subnet drills and verify the answer key using ipaddress.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-23",
        "tasks": [
          {
            "id": "2026-12-23-0",
            "date": "2026-12-23",
            "track": "Linux",
            "text": "Practice group ownership with chgrp and test a private shared directory.",
            "min": 120
          },
          {
            "id": "2026-12-23-1",
            "date": "2026-12-23",
            "track": "CCNA",
            "text": "Compare IPv6 prefix lengths and correct a mismatched prefix or gateway.",
            "min": 120
          },
          {
            "id": "2026-12-23-2",
            "date": "2026-12-23",
            "track": "Python",
            "text": "Read addresses from a CSV file and report invalid rows.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-24",
        "tasks": [
          {
            "id": "2026-12-24-0",
            "date": "2026-12-24",
            "track": "Linux",
            "text": "Inspect umask in a subshell and compare default file modes.",
            "min": 120
          },
          {
            "id": "2026-12-24-1",
            "date": "2026-12-24",
            "track": "CCNA",
            "text": "Configure DHCPv4 and a relay in a supported lab; verify offers and leases.",
            "min": 120
          },
          {
            "id": "2026-12-24-2",
            "date": "2026-12-24",
            "track": "AI & automation",
            "text": "Commit baseline and corrected lab configs separately; inspect the diff.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-25",
        "tasks": [
          {
            "id": "2026-12-25-0",
            "date": "2026-12-25",
            "track": "Linux",
            "text": "Complete a timed permissions drill and save before/after evidence.",
            "min": 120
          },
          {
            "id": "2026-12-25-1",
            "date": "2026-12-25",
            "track": "CCNA",
            "text": "Diagnose three client addressing faults and retake missed Foundations questions.",
            "min": 120
          },
          {
            "id": "2026-12-25-2",
            "date": "2026-12-25",
            "track": "Python",
            "text": "Write a short README with sample input and expected output.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Users, packages & VLANs",
    "evidence": "Demonstrate local account administration and a working two-switch VLAN topology.",
    "start": "2026-12-27",
    "end": "2027-01-02",
    "days": [
      {
        "date": "2026-12-27",
        "tasks": [
          {
            "id": "2026-12-27-0",
            "date": "2026-12-27",
            "track": "Linux",
            "text": "Inspect passwd and group entries with getent; compare service and login users.",
            "min": 120
          },
          {
            "id": "2026-12-27-1",
            "date": "2026-12-27",
            "track": "CCNA",
            "text": "Create two VLANs and assign access ports; verify with show vlan brief.",
            "min": 120
          },
          {
            "id": "2026-12-27-2",
            "date": "2026-12-27",
            "track": "Ansible",
            "text": "Create a Python virtual environment and install ansible-core using the getting-started guide.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-28",
        "tasks": [
          {
            "id": "2026-12-28-0",
            "date": "2026-12-28",
            "track": "Linux",
            "text": "Create a lab account and test sudo access using sudo -l.",
            "min": 120
          },
          {
            "id": "2026-12-28-1",
            "date": "2026-12-28",
            "track": "CCNA",
            "text": "Build an 802.1Q trunk; verify native and allowed VLANs.",
            "min": 120
          },
          {
            "id": "2026-12-28-2",
            "date": "2026-12-28",
            "track": "Ansible",
            "text": "Define localhost with ansible_connection=local; run ansible.builtin.ping.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-29",
        "tasks": [
          {
            "id": "2026-12-29-0",
            "date": "2026-12-29",
            "track": "Linux",
            "text": "Update package indexes, search apt and install a small practice utility.",
            "min": 120
          },
          {
            "id": "2026-12-29-1",
            "date": "2026-12-29",
            "track": "CCNA",
            "text": "Configure router-on-a-stick or an SVI topology; verify inter-VLAN routing.",
            "min": 120
          },
          {
            "id": "2026-12-29-2",
            "date": "2026-12-29",
            "track": "Ansible",
            "text": "Gather facts and compare architecture and distribution with the shell baseline.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-30",
        "tasks": [
          {
            "id": "2026-12-30-0",
            "date": "2026-12-30",
            "track": "Linux",
            "text": "Launch a test process, identify it with ps and stop it cleanly.",
            "min": 120
          },
          {
            "id": "2026-12-30-1",
            "date": "2026-12-30",
            "track": "CCNA",
            "text": "Use CDP and LLDP to validate a topology diagram against neighbor output.",
            "min": 120
          },
          {
            "id": "2026-12-30-2",
            "date": "2026-12-30",
            "track": "Python",
            "text": "Read sample device inventory from JSON and print a table.",
            "min": 75
          }
        ]
      },
      {
        "date": "2026-12-31",
        "tasks": [
          {
            "id": "2026-12-31-0",
            "date": "2026-12-31",
            "track": "Linux",
            "text": "Use top and free -h to capture a resource baseline on the VM.",
            "min": 120
          },
          {
            "id": "2026-12-31-1",
            "date": "2026-12-31",
            "track": "CCNA",
            "text": "Document port settings for phones, APs, printers, VMs and PoE devices.",
            "min": 120
          },
          {
            "id": "2026-12-31-2",
            "date": "2026-12-31",
            "track": "AI & automation",
            "text": "Use AI to suggest a VLAN fault; validate the diagnosis with show output.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-01",
        "tasks": [
          {
            "id": "2027-01-01-0",
            "date": "2027-01-01",
            "track": "Linux",
            "text": "Review users, packages and processes without notes; record your commands.",
            "min": 120
          },
          {
            "id": "2027-01-01-1",
            "date": "2027-01-01",
            "track": "CCNA",
            "text": "Run the Switching quiz and recover from a missing allowed VLAN.",
            "min": 120
          },
          {
            "id": "2027-01-01-2",
            "date": "2027-01-01",
            "track": "Ansible",
            "text": "Write a playbook that creates a lab directory under your home directory.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Services & resilient switching",
    "evidence": "Read service logs and validate Rapid PVST+ and LACP behavior.",
    "start": "2027-01-03",
    "end": "2027-01-09",
    "days": [
      {
        "date": "2027-01-03",
        "tasks": [
          {
            "id": "2027-01-03-0",
            "date": "2027-01-03",
            "track": "Linux",
            "text": "Inspect systemctl status and journalctl for a known service.",
            "min": 120
          },
          {
            "id": "2027-01-03-1",
            "date": "2027-01-03",
            "track": "CCNA",
            "text": "Build redundant switch links and identify root bridge, root port and alternate port.",
            "min": 120
          },
          {
            "id": "2027-01-03-2",
            "date": "2027-01-03",
            "track": "Ansible",
            "text": "Use ansible.builtin.copy to write a sample service configuration in your home directory.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-04",
        "tasks": [
          {
            "id": "2027-01-04-0",
            "date": "2027-01-04",
            "track": "Linux",
            "text": "Build a user-level oneshot service that writes a timestamp in your lab directory.",
            "min": 120
          },
          {
            "id": "2027-01-04-1",
            "date": "2027-01-04",
            "track": "CCNA",
            "text": "Set primary and secondary Rapid PVST+ roots and verify port roles.",
            "min": 120
          },
          {
            "id": "2027-01-04-2",
            "date": "2027-01-04",
            "track": "Ansible",
            "text": "Add variables for paths and use debug to show the resolved values.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-05",
        "tasks": [
          {
            "id": "2027-01-05-0",
            "date": "2027-01-05",
            "track": "Linux",
            "text": "Locate a service failure in journalctl output and document its root cause.",
            "min": 120
          },
          {
            "id": "2027-01-05-1",
            "date": "2027-01-05",
            "track": "CCNA",
            "text": "Configure PortFast and BPDU Guard in a simulated topology; explain root and loop guard.",
            "min": 120
          },
          {
            "id": "2027-01-05-2",
            "date": "2027-01-05",
            "track": "Python",
            "text": "Count log levels from a fixture with collections.Counter.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-06",
        "tasks": [
          {
            "id": "2027-01-06-0",
            "date": "2027-01-06",
            "track": "Linux",
            "text": "Compare timers and cron; schedule an isolated user-level practice task.",
            "min": 120
          },
          {
            "id": "2027-01-06-1",
            "date": "2027-01-06",
            "track": "CCNA",
            "text": "Build a Layer 2 LACP bundle and diagnose a mismatched member.",
            "min": 120
          },
          {
            "id": "2027-01-06-2",
            "date": "2027-01-06",
            "track": "AI & automation",
            "text": "Compare two hypotheses from AI with journalctl evidence.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-07",
        "tasks": [
          {
            "id": "2027-01-07-0",
            "date": "2027-01-07",
            "track": "Linux",
            "text": "Inspect system load with uptime, free and systemd tools; record evidence.",
            "min": 120
          },
          {
            "id": "2027-01-07-1",
            "date": "2027-01-07",
            "track": "CCNA",
            "text": "Compare routed links, Layer 3 EtherChannel and SVIs; verify using supported IOS outputs.",
            "min": 120
          },
          {
            "id": "2027-01-07-2",
            "date": "2027-01-07",
            "track": "Ansible",
            "text": "Re-run your playbook and capture the second recap with zero changes.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-08",
        "tasks": [
          {
            "id": "2027-01-08-0",
            "date": "2027-01-08",
            "track": "Linux",
            "text": "Fix a broken user service and prove recovery with status and logs.",
            "min": 120
          },
          {
            "id": "2027-01-08-1",
            "date": "2027-01-08",
            "track": "CCNA",
            "text": "Diagnose two Layer 2 faults using show commands, logs and packet-capture output.",
            "min": 120
          },
          {
            "id": "2027-01-08-2",
            "date": "2027-01-08",
            "track": "Python",
            "text": "Write a test for a malformed log line.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Storage & IP routing",
    "evidence": "Restore a Linux backup and explain static route selection.",
    "start": "2027-01-10",
    "end": "2027-01-16",
    "days": [
      {
        "date": "2027-01-10",
        "tasks": [
          {
            "id": "2027-01-10-0",
            "date": "2027-01-10",
            "track": "Linux",
            "text": "Inspect lsblk, df -h and du -sh; map filesystems without changing disks.",
            "min": 120
          },
          {
            "id": "2027-01-10-1",
            "date": "2027-01-10",
            "track": "CCNA",
            "text": "Read a routing table and explain prefix length, administrative distance and metrics.",
            "min": 120
          },
          {
            "id": "2027-01-10-2",
            "date": "2027-01-10",
            "track": "Python",
            "text": "Use argparse to accept an input directory for a backup report.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-11",
        "tasks": [
          {
            "id": "2027-01-11-0",
            "date": "2027-01-11",
            "track": "Linux",
            "text": "Archive a lab folder using tar and list archive contents.",
            "min": 120
          },
          {
            "id": "2027-01-11-1",
            "date": "2027-01-11",
            "track": "CCNA",
            "text": "Configure IPv4 default, network and host routes in a three-router topology.",
            "min": 120
          },
          {
            "id": "2027-01-11-2",
            "date": "2027-01-11",
            "track": "Python",
            "text": "Read file sizes with pathlib and output a JSON summary.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-12",
        "tasks": [
          {
            "id": "2027-01-12-0",
            "date": "2027-01-12",
            "track": "Linux",
            "text": "Restore into a separate test directory and compare with diff -r.",
            "min": 120
          },
          {
            "id": "2027-01-12-1",
            "date": "2027-01-12",
            "track": "CCNA",
            "text": "Configure equivalent IPv6 static routes and verify end-to-end reachability.",
            "min": 120
          },
          {
            "id": "2027-01-12-2",
            "date": "2027-01-12",
            "track": "Ansible",
            "text": "Template a simple inventory report using Jinja variables.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-13",
        "tasks": [
          {
            "id": "2027-01-13-0",
            "date": "2027-01-13",
            "track": "Linux",
            "text": "Use sha256sum to verify backup integrity; record an example checksum.",
            "min": 120
          },
          {
            "id": "2027-01-13-1",
            "date": "2027-01-13",
            "track": "CCNA",
            "text": "Create a floating route and simulate link failure; document failover.",
            "min": 120
          },
          {
            "id": "2027-01-13-2",
            "date": "2027-01-13",
            "track": "AI & automation",
            "text": "Ask for a restore checklist and test each applicable step in the VM.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-14",
        "tasks": [
          {
            "id": "2027-01-14-0",
            "date": "2027-01-14",
            "track": "Linux",
            "text": "Explain mounts and fstab using read-only inspection; compare ext4 and swap.",
            "min": 120
          },
          {
            "id": "2027-01-14-1",
            "date": "2027-01-14",
            "track": "CCNA",
            "text": "Use extended ping and traceroute to isolate a missing return route.",
            "min": 120
          },
          {
            "id": "2027-01-14-2",
            "date": "2027-01-14",
            "track": "Ansible",
            "text": "Use --check --diff on a disposable configuration and compare with a real run.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-15",
        "tasks": [
          {
            "id": "2027-01-15-0",
            "date": "2027-01-15",
            "track": "Linux",
            "text": "Time a backup and restore drill; verify a sample file and document recovery.",
            "min": 120
          },
          {
            "id": "2027-01-15-1",
            "date": "2027-01-15",
            "track": "CCNA",
            "text": "Take Routing practice and restore end-to-end traffic in a broken topology.",
            "min": 120
          },
          {
            "id": "2027-01-15-2",
            "date": "2027-01-15",
            "track": "Python",
            "text": "Handle a missing directory gracefully and return a nonzero status.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Linux networking & OSPF",
    "evidence": "Record a Linux network diagnosis and demonstrate OSPFv2 and OSPFv3.",
    "start": "2027-01-17",
    "end": "2027-01-23",
    "days": [
      {
        "date": "2027-01-17",
        "tasks": [
          {
            "id": "2027-01-17-0",
            "date": "2027-01-17",
            "track": "Linux",
            "text": "Inspect ip -br addr, ip route and resolver settings inside UTM.",
            "min": 120
          },
          {
            "id": "2027-01-17-1",
            "date": "2027-01-17",
            "track": "CCNA",
            "text": "Configure single-area OSPFv2 with distinct router IDs; verify neighbors and routes.",
            "min": 120
          },
          {
            "id": "2027-01-17-2",
            "date": "2027-01-17",
            "track": "Python",
            "text": "Parse a saved route table fixture into a structured report.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-18",
        "tasks": [
          {
            "id": "2027-01-18-0",
            "date": "2027-01-18",
            "track": "Linux",
            "text": "Use ping, ss and curl to distinguish reachability, service binding and HTTP failures.",
            "min": 120
          },
          {
            "id": "2027-01-18-1",
            "date": "2027-01-18",
            "track": "CCNA",
            "text": "Compare broadcast DR/BDR election with point-to-point operation.",
            "min": 120
          },
          {
            "id": "2027-01-18-2",
            "date": "2027-01-18",
            "track": "AI & automation",
            "text": "Use AI to propose checks for an OSPF adjacency issue; validate with show commands.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-19",
        "tasks": [
          {
            "id": "2027-01-19-0",
            "date": "2027-01-19",
            "track": "Linux",
            "text": "Run a local-only HTTP service from a disposable folder and verify the response.",
            "min": 120
          },
          {
            "id": "2027-01-19-1",
            "date": "2027-01-19",
            "track": "CCNA",
            "text": "Configure OSPFv3 for IPv6; verify neighbors and routes on supported simulated devices.",
            "min": 120
          },
          {
            "id": "2027-01-19-2",
            "date": "2027-01-19",
            "track": "Ansible",
            "text": "Write a handler and trigger it only when a disposable config changes.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-20",
        "tasks": [
          {
            "id": "2027-01-20-0",
            "date": "2027-01-20",
            "track": "Linux",
            "text": "Diagnose DNS with getent and dig if available; compare A and AAAA answers.",
            "min": 120
          },
          {
            "id": "2027-01-20-1",
            "date": "2027-01-20",
            "track": "CCNA",
            "text": "Troubleshoot an area, interface or subnet mismatch and verify recovery.",
            "min": 120
          },
          {
            "id": "2027-01-20-2",
            "date": "2027-01-20",
            "track": "Python",
            "text": "Test missing routes and malformed lines using fixed samples.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-21",
        "tasks": [
          {
            "id": "2027-01-21-0",
            "date": "2027-01-21",
            "track": "Linux",
            "text": "Inspect OpenSSH configuration and logs in your VM; use localhost for practice.",
            "min": 120
          },
          {
            "id": "2027-01-21-1",
            "date": "2027-01-21",
            "track": "CCNA",
            "text": "Interpret HSRP and VRRP status and predict active gateway behavior.",
            "min": 120
          },
          {
            "id": "2027-01-21-2",
            "date": "2027-01-21",
            "track": "Ansible",
            "text": "Use tags for a setup task and run just the tagged task locally.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-22",
        "tasks": [
          {
            "id": "2027-01-22-0",
            "date": "2027-01-22",
            "track": "Linux",
            "text": "Fix a local service-port mismatch and write an incident note.",
            "min": 120
          },
          {
            "id": "2027-01-22-1",
            "date": "2027-01-22",
            "track": "CCNA",
            "text": "Rebuild a three-router topology from memory and retake Routing practice.",
            "min": 120
          },
          {
            "id": "2027-01-22-2",
            "date": "2027-01-22",
            "track": "AI & automation",
            "text": "Document what an agentic assistant should ask a human to approve.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Server services & network controls",
    "evidence": "Run a local web service and demonstrate DHCP relay, NAT/PAT and ACL behavior.",
    "start": "2027-01-24",
    "end": "2027-01-30",
    "days": [
      {
        "date": "2027-01-24",
        "tasks": [
          {
            "id": "2027-01-24-0",
            "date": "2027-01-24",
            "track": "Linux",
            "text": "Install Nginx in Ubuntu and verify the default page with curl on localhost.",
            "min": 120
          },
          {
            "id": "2027-01-24-1",
            "date": "2027-01-24",
            "track": "CCNA",
            "text": "Configure DHCP relay and diagnose a wrong helper address.",
            "min": 120
          },
          {
            "id": "2027-01-24-2",
            "date": "2027-01-24",
            "track": "Ansible",
            "text": "Use a template to render a lab landing page in your home directory.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-25",
        "tasks": [
          {
            "id": "2027-01-25-0",
            "date": "2027-01-25",
            "track": "Linux",
            "text": "Inspect nginx configuration, ports and log locations; save a known-good baseline.",
            "min": 120
          },
          {
            "id": "2027-01-25-1",
            "date": "2027-01-25",
            "track": "CCNA",
            "text": "Build NAT and PAT in simulated IOS XE; verify translations.",
            "min": 120
          },
          {
            "id": "2027-01-25-2",
            "date": "2027-01-25",
            "track": "Ansible",
            "text": "Add file permissions and verify idempotence on the second run.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-26",
        "tasks": [
          {
            "id": "2027-01-26-0",
            "date": "2027-01-26",
            "track": "Linux",
            "text": "Update the lab page; validate with nginx -t and verify output after reload.",
            "min": 120
          },
          {
            "id": "2027-01-26-1",
            "date": "2027-01-26",
            "track": "CCNA",
            "text": "Create a standard IPv4 ACL and verify allowed and denied traffic.",
            "min": 120
          },
          {
            "id": "2027-01-26-2",
            "date": "2027-01-26",
            "track": "Python",
            "text": "Parse sanitized HTTP logs and summarize status codes.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-27",
        "tasks": [
          {
            "id": "2027-01-27-0",
            "date": "2027-01-27",
            "track": "Linux",
            "text": "Inspect UFW rules before changing anything; use the VM console for firewall labs.",
            "min": 120
          },
          {
            "id": "2027-01-27-1",
            "date": "2027-01-27",
            "track": "CCNA",
            "text": "Create an extended named ACL; verify direction, order and implicit deny.",
            "min": 120
          },
          {
            "id": "2027-01-27-2",
            "date": "2027-01-27",
            "track": "AI & automation",
            "text": "Evaluate an AI diagnosis against access logs and curl evidence.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-28",
        "tasks": [
          {
            "id": "2027-01-28-0",
            "date": "2027-01-28",
            "track": "Linux",
            "text": "Practice local SSH key authentication and inspect the associated service logs.",
            "min": 120
          },
          {
            "id": "2027-01-28-1",
            "date": "2027-01-28",
            "track": "CCNA",
            "text": "Diagnose DNS A, AAAA, CNAME, MX, NS and PTR records from fixtures.",
            "min": 120
          },
          {
            "id": "2027-01-28-2",
            "date": "2027-01-28",
            "track": "Ansible",
            "text": "Use a variable for the expected page path and assert it exists.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-01-29",
        "tasks": [
          {
            "id": "2027-01-29-0",
            "date": "2027-01-29",
            "track": "Linux",
            "text": "Recover from a bad lab Nginx config using your backup and nginx -t.",
            "min": 120
          },
          {
            "id": "2027-01-29-1",
            "date": "2027-01-29",
            "track": "CCNA",
            "text": "Take Services practice; explain a failed ping caused by an ACL versus routing.",
            "min": 120
          },
          {
            "id": "2027-01-29-2",
            "date": "2027-01-29",
            "track": "Python",
            "text": "Add an input file argument and handle an empty log.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Security, wireless & backups",
    "evidence": "Document a tested restore and verify security controls on a lab network.",
    "start": "2027-01-31",
    "end": "2027-02-06",
    "days": [
      {
        "date": "2027-01-31",
        "tasks": [
          {
            "id": "2027-01-31-0",
            "date": "2027-01-31",
            "track": "Linux",
            "text": "Capture VM service, port and account baselines; identify which are needed.",
            "min": 120
          },
          {
            "id": "2027-01-31-1",
            "date": "2027-01-31",
            "track": "CCNA",
            "text": "Compare wireless bands, channels, RF interference and WPA security choices.",
            "min": 120
          },
          {
            "id": "2027-01-31-2",
            "date": "2027-01-31",
            "track": "AI & automation",
            "text": "Classify sample network data and redact secrets before prompting.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-01",
        "tasks": [
          {
            "id": "2027-02-01-0",
            "date": "2027-02-01",
            "track": "Linux",
            "text": "Check package update status and explain the difference between update and upgrade.",
            "min": 120
          },
          {
            "id": "2027-02-01-1",
            "date": "2027-02-01",
            "track": "CCNA",
            "text": "Troubleshoot wired and wireless client settings from Linux, macOS and Windows samples.",
            "min": 120
          },
          {
            "id": "2027-02-01-2",
            "date": "2027-02-01",
            "track": "Ansible",
            "text": "Use register and changed_when on a read-only validation task.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-02",
        "tasks": [
          {
            "id": "2027-02-02-0",
            "date": "2027-02-02",
            "track": "Linux",
            "text": "Review file and SSH settings against Ubuntu documentation; record your rationale.",
            "min": 120
          },
          {
            "id": "2027-02-02-1",
            "date": "2027-02-02",
            "track": "CCNA",
            "text": "Configure port security and DHCP snooping; review trusted uplinks.",
            "min": 120
          },
          {
            "id": "2027-02-02-2",
            "date": "2027-02-02",
            "track": "Python",
            "text": "Generate a checksum manifest for disposable lab files.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-03",
        "tasks": [
          {
            "id": "2027-02-03-0",
            "date": "2027-02-03",
            "track": "Linux",
            "text": "Create a small web content backup and restore it into a separate path.",
            "min": 120
          },
          {
            "id": "2027-02-03-1",
            "date": "2027-02-03",
            "track": "CCNA",
            "text": "Practice DAI, storm control and RA Guard using supported simulation or annotated IOS outputs.",
            "min": 120
          },
          {
            "id": "2027-02-03-2",
            "date": "2027-02-03",
            "track": "Ansible",
            "text": "Build a read-only baseline playbook with inventory groups and facts.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-04",
        "tasks": [
          {
            "id": "2027-02-04-0",
            "date": "2027-02-04",
            "track": "Linux",
            "text": "Compare expected and actual hashes after recovery.",
            "min": 120
          },
          {
            "id": "2027-02-04-1",
            "date": "2027-02-04",
            "track": "CCNA",
            "text": "Compare TACACS+ and RADIUS; practice local users and review AAA client config.",
            "min": 120
          },
          {
            "id": "2027-02-04-2",
            "date": "2027-02-04",
            "track": "AI & automation",
            "text": "Compare device, controller, cloud, automation and infrastructure-as-code workflows.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-05",
        "tasks": [
          {
            "id": "2027-02-05-0",
            "date": "2027-02-05",
            "track": "Linux",
            "text": "Complete a timed service recovery and record symptoms, fix and validation.",
            "min": 120
          },
          {
            "id": "2027-02-05-1",
            "date": "2027-02-05",
            "track": "CCNA",
            "text": "Compare IPsec remote access and site-to-site modes; practice SFTP/SCP and take Services practice.",
            "min": 120
          },
          {
            "id": "2027-02-05-2",
            "date": "2027-02-05",
            "track": "Python",
            "text": "Compare two manifests and report changed paths.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Troubleshooting & operations",
    "evidence": "Resolve a mixed incident and evaluate AI recommendations using evidence.",
    "start": "2027-02-07",
    "end": "2027-02-13",
    "days": [
      {
        "date": "2027-02-07",
        "tasks": [
          {
            "id": "2027-02-07-0",
            "date": "2027-02-07",
            "track": "Linux",
            "text": "Build a checklist for CPU, memory, disk, services and connectivity symptoms.",
            "min": 120
          },
          {
            "id": "2027-02-07-1",
            "date": "2027-02-07",
            "track": "CCNA",
            "text": "Walk the v2.0 blueprint and flag each objective as demonstrate, explain or revisit.",
            "min": 120
          },
          {
            "id": "2027-02-07-2",
            "date": "2027-02-07",
            "track": "AI & automation",
            "text": "Write prompts with persona, data classification, instructions and output format.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-08",
        "tasks": [
          {
            "id": "2027-02-08-0",
            "date": "2027-02-08",
            "track": "Linux",
            "text": "Reproduce a failed user service in the VM; capture the first useful log entry.",
            "min": 120
          },
          {
            "id": "2027-02-08-1",
            "date": "2027-02-08",
            "track": "CCNA",
            "text": "Diagnose an interface fault using counters, speed, duplex and cabling information.",
            "min": 120
          },
          {
            "id": "2027-02-08-2",
            "date": "2027-02-08",
            "track": "Python",
            "text": "Use JSON fixtures to model request, response and status fields.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-09",
        "tasks": [
          {
            "id": "2027-02-09-0",
            "date": "2027-02-09",
            "track": "Linux",
            "text": "Diagnose a wrong permission in a lab folder and verify restored access.",
            "min": 120
          },
          {
            "id": "2027-02-09-1",
            "date": "2027-02-09",
            "track": "CCNA",
            "text": "Resolve one trunk fault and one routing fault with a minimal set of commands.",
            "min": 120
          },
          {
            "id": "2027-02-09-2",
            "date": "2027-02-09",
            "track": "Ansible",
            "text": "Organize your baseline into a playbook and group_vars folder.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-10",
        "tasks": [
          {
            "id": "2027-02-10-0",
            "date": "2027-02-10",
            "track": "Linux",
            "text": "Resolve a port binding or DNS fixture issue and document the decision path.",
            "min": 120
          },
          {
            "id": "2027-02-10-1",
            "date": "2027-02-10",
            "track": "CCNA",
            "text": "Interpret a packet capture and connect it to DHCP, DNS or ICMP symptoms.",
            "min": 120
          },
          {
            "id": "2027-02-10-2",
            "date": "2027-02-10",
            "track": "AI & automation",
            "text": "Compare an agentic troubleshooting proposal with the recorded evidence.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-11",
        "tasks": [
          {
            "id": "2027-02-11-0",
            "date": "2027-02-11",
            "track": "Linux",
            "text": "Write a handoff with timeline, symptoms, corrective change and validation.",
            "min": 120
          },
          {
            "id": "2027-02-11-1",
            "date": "2027-02-11",
            "track": "CCNA",
            "text": "Evaluate AI-generated network recommendations and reject unsupported changes.",
            "min": 120
          },
          {
            "id": "2027-02-11-2",
            "date": "2027-02-11",
            "track": "Python",
            "text": "Output a readable summary and machine-readable JSON from the same input.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-12",
        "tasks": [
          {
            "id": "2027-02-12-0",
            "date": "2027-02-12",
            "track": "Linux",
            "text": "Do a closed-notes Linux practical covering permissions, logs and restore.",
            "min": 120
          },
          {
            "id": "2027-02-12-1",
            "date": "2027-02-12",
            "track": "CCNA",
            "text": "Take a mixed diagnostic and schedule a late-February appointment if on track.",
            "min": 120
          },
          {
            "id": "2027-02-12-2",
            "date": "2027-02-12",
            "track": "Ansible",
            "text": "Document check mode, normal execution and rollback for your baseline.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Integrated capstone",
    "evidence": "Ship a reproducible Linux service and a documented branch network.",
    "start": "2027-02-14",
    "end": "2027-02-20",
    "days": [
      {
        "date": "2027-02-14",
        "tasks": [
          {
            "id": "2027-02-14-0",
            "date": "2027-02-14",
            "track": "Linux",
            "text": "Plan an Ubuntu web service, filesystem layout and a test matrix.",
            "min": 120
          },
          {
            "id": "2027-02-14-1",
            "date": "2027-02-14",
            "track": "CCNA",
            "text": "Design a branch topology with VLANs, inter-VLAN routing and OSPF.",
            "min": 120
          },
          {
            "id": "2027-02-14-2",
            "date": "2027-02-14",
            "track": "Ansible",
            "text": "Automate creation of your lab directory and service artifacts.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-15",
        "tasks": [
          {
            "id": "2027-02-15-0",
            "date": "2027-02-15",
            "track": "Linux",
            "text": "Build the service and save baseline localhost curl and systemctl outputs.",
            "min": 120
          },
          {
            "id": "2027-02-15-1",
            "date": "2027-02-15",
            "track": "CCNA",
            "text": "Implement IPv4 and IPv6 addressing; verify route and neighbor tables.",
            "min": 120
          },
          {
            "id": "2027-02-15-2",
            "date": "2027-02-15",
            "track": "Python",
            "text": "Build a report from sanitized service logs and network facts.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-16",
        "tasks": [
          {
            "id": "2027-02-16-0",
            "date": "2027-02-16",
            "track": "Linux",
            "text": "Add logging and backups, then perform a restore into a test folder.",
            "min": 120
          },
          {
            "id": "2027-02-16-1",
            "date": "2027-02-16",
            "track": "CCNA",
            "text": "Add DHCP relay, PAT and an ACL where supported; record test cases.",
            "min": 120
          },
          {
            "id": "2027-02-16-2",
            "date": "2027-02-16",
            "track": "AI & automation",
            "text": "Ask AI to critique the runbook and test one suggested improvement.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-17",
        "tasks": [
          {
            "id": "2027-02-17-0",
            "date": "2027-02-17",
            "track": "Linux",
            "text": "Test service access and document the lab identity and permissions.",
            "min": 120
          },
          {
            "id": "2027-02-17-1",
            "date": "2027-02-17",
            "track": "CCNA",
            "text": "Add switch hardening controls and validate neighbor documentation.",
            "min": 120
          },
          {
            "id": "2027-02-17-2",
            "date": "2027-02-17",
            "track": "Ansible",
            "text": "Run twice and collect compare/recap output for the portfolio.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-18",
        "tasks": [
          {
            "id": "2027-02-18-0",
            "date": "2027-02-18",
            "track": "Linux",
            "text": "Introduce a reversible local config error and write a verified recovery runbook.",
            "min": 120
          },
          {
            "id": "2027-02-18-1",
            "date": "2027-02-18",
            "track": "CCNA",
            "text": "Introduce three faults in a copy of the topology; resolve them without notes.",
            "min": 120
          },
          {
            "id": "2027-02-18-2",
            "date": "2027-02-18",
            "track": "Python",
            "text": "Test your report against healthy, faulty and empty fixtures.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-19",
        "tasks": [
          {
            "id": "2027-02-19-0",
            "date": "2027-02-19",
            "track": "Linux",
            "text": "Package sanitized Linux evidence and prove a fresh restore.",
            "min": 120
          },
          {
            "id": "2027-02-19-1",
            "date": "2027-02-19",
            "track": "CCNA",
            "text": "Walk through the capstone and capture packet or show-command evidence.",
            "min": 120
          },
          {
            "id": "2027-02-19-2",
            "date": "2027-02-19",
            "track": "AI & automation",
            "text": "Commit the runbook, lab files and sample evidence with clear reproduction steps.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Timed assessments & final review",
    "evidence": "Two fresh timed mocks, closed-notes labs, portfolio evidence and exam readiness.",
    "start": "2027-02-21",
    "end": "2027-02-27",
    "days": [
      {
        "date": "2027-02-21",
        "tasks": [
          {
            "id": "2027-02-21-0",
            "date": "2027-02-21",
            "track": "Linux",
            "text": "Repeat a timed Linux practical: permissions, service logs and restore verification.",
            "min": 120
          },
          {
            "id": "2027-02-21-1",
            "date": "2027-02-21",
            "track": "CCNA",
            "text": "Take fresh timed mock #1 and record misses by domain.",
            "min": 120
          },
          {
            "id": "2027-02-21-2",
            "date": "2027-02-21",
            "track": "Ansible",
            "text": "Repeat capstone playbook and verify idempotence.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-22",
        "tasks": [
          {
            "id": "2027-02-22-0",
            "date": "2027-02-22",
            "track": "Linux",
            "text": "Finalize runbook and backup evidence.",
            "min": 120
          },
          {
            "id": "2027-02-22-1",
            "date": "2027-02-22",
            "track": "CCNA",
            "text": "Repair weak subnetting, switching and routing labs from memory.",
            "min": 120
          },
          {
            "id": "2027-02-22-2",
            "date": "2027-02-22",
            "track": "Python",
            "text": "Run your report on sanitized fixtures and archive examples.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-23",
        "tasks": [
          {
            "id": "2027-02-23-0",
            "date": "2027-02-23",
            "track": "Linux",
            "text": "Practice incident recovery without notes.",
            "min": 120
          },
          {
            "id": "2027-02-23-1",
            "date": "2027-02-23",
            "track": "CCNA",
            "text": "Take fresh timed mock #2 and compare scores.",
            "min": 120
          },
          {
            "id": "2027-02-23-2",
            "date": "2027-02-23",
            "track": "AI & automation",
            "text": "Verify explanations of missed objectives against documentation.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-24",
        "tasks": [
          {
            "id": "2027-02-24-0",
            "date": "2027-02-24",
            "track": "Linux",
            "text": "Restore a backup and verify checksums.",
            "min": 120
          },
          {
            "id": "2027-02-24-1",
            "date": "2027-02-24",
            "track": "CCNA",
            "text": "Retest weakest services, ACLs, wireless and automation objectives.",
            "min": 120
          },
          {
            "id": "2027-02-24-2",
            "date": "2027-02-24",
            "track": "Ansible",
            "text": "Document inventory, variables and clean rerun.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-25",
        "tasks": [
          {
            "id": "2027-02-25-0",
            "date": "2027-02-25",
            "track": "Linux",
            "text": "Write evidence-based portfolio bullets and rehearse capstone.",
            "min": 120
          },
          {
            "id": "2027-02-25-1",
            "date": "2027-02-25",
            "track": "CCNA",
            "text": "Review blueprint gaps, exam logistics and flashcards.",
            "min": 120
          },
          {
            "id": "2027-02-25-2",
            "date": "2027-02-25",
            "track": "AI & automation",
            "text": "Document escalation and verification checklist.",
            "min": 75
          }
        ]
      },
      {
        "date": "2027-02-26",
        "tasks": [
          {
            "id": "2027-02-26-0",
            "date": "2027-02-26",
            "track": "Linux",
            "text": "Review practical notes and keep final review light.",
            "min": 120
          },
          {
            "id": "2027-02-26-1",
            "date": "2027-02-26",
            "track": "CCNA",
            "text": "Final readiness decision; confirm appointment or reschedule if needed.",
            "min": 120
          },
          {
            "id": "2027-02-26-2",
            "date": "2027-02-26",
            "track": "Python",
            "text": "Archive scripts, inputs and run instructions.",
            "min": 75
          }
        ]
      }
    ]
  },
  {
    "title": "Closeout & exam weekend",
    "evidence": "Record your exam outcome or confirmed appointment and carry forward any open objectives.",
    "start": "2027-02-28",
    "end": "2027-02-28",
    "days": [
      {
        "date": "2027-02-28",
        "tasks": [
          {
            "id": "2027-02-28-0",
            "date": "2027-02-28",
            "track": "Linux",
            "text": "Review the capstone evidence, restore runbook and remaining Linux skills.",
            "min": 60
          },
          {
            "id": "2027-02-28-1",
            "date": "2027-02-28",
            "track": "CCNA",
            "text": "Use this optional alternate exam slot if booked, or recheck weak objectives and confirm your next appointment.",
            "min": 120
          },
          {
            "id": "2027-02-28-2",
            "date": "2027-02-28",
            "track": "AI & automation",
            "text": "Record your outcome, remaining work and next steps in the notebook.",
            "min": 30
          }
        ]
      }
    ]
  }
];
const firstWeek = plan[0];
const milestones = [
["VM and Packet Tracer baseline",0,"Save the Ubuntu architecture check and a successful two-host ping."],
["Linux fundamentals and VLANs",2,"Show a permissions test and VLAN trunk verification."],
["Storage, routing and OSPF",5,"Restore a file with matching contents and verify OSPFv2/v3 neighbors."],
["Server security and repeatable setup",7,"Show a tested restore and Ansible rerun with zero changes."],
["Integrated capstone",9,"Save reproducible Linux and simulated branch network evidence."],
["Exam readiness and closeout",11,"Log two fresh timed results, practical evidence and your CCNA outcome or booking."],
["Installation technician lab evidence",0,firstWeek.evidence]
];
const tasks = plan.flatMap(week=>week.days.flatMap(day=>day.tasks));
const requiredTasks = tasks.filter(task=>!task.optional);
const byId = Object.fromEntries(tasks.map(task=>[task.id,task]));
const key = "linux-ccna-study-desk-restart-2026-12-13";
let state;
try {state=JSON.parse(localStorage.getItem(key)) ?? {};} catch {state={};}
for (const section of ["done","minutes","dates","milestones","notes","scores"]) state[section] ??= {};
let page="Dashboard", weekIndex=Math.max(0,Math.min(plan.length-1,Math.floor((Date.parse(localToday())-Date.parse(start))/(7*dayMs)))), track="All tracks", onlyOpen=false, noteDate="", openDays=new Set(), labFilter="All tracks";
const view=document.querySelector("#view");
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const minutes=task=>state.minutes[task.id]??task.min;
const due=task=>state.dates[task.date]??task.date;
const sum=list=>list.reduce((total,task)=>total+minutes(task),0);
const hm=value=>Math.floor(value/60)+"h "+String(value%60).padStart(2,"0")+"m";
const pending=()=>requiredTasks.filter(task=>!state.done[task.id]);
const filtered=(list,filter)=>list.filter(task=>filter==="All tracks"||task.track===filter);
const progress=(done,total)=>`<progress value="${done}" max="${total}" aria-label="${done} of ${total} tasks complete"></progress>`;
const pill=label=>`<span class="pill" data-track="${label}">${label}</span>`;
const button=(action,value,label,primary=false)=>`<button type="button" data-action="${action}" data-value="${value}"${primary?' class="primary"':""}>${label}</button>`;
const title=(heading,desc)=>`<h1>${heading}</h1><p class="muted">${desc}</p>`;
const options=(list,selected)=>list.map(label=>`<option${label===selected?" selected":""}>${label}</option>`).join("");
function save() {
  try {localStorage.setItem(key,JSON.stringify(state)); return true;}
  catch {alert("Browser storage is unavailable. Your changes are available until you close or reload this page."); return false;}
}
function dashboard() {
  const left=pending(), complete=requiredTasks.length-left.length;
  const today=localToday();
  const days=Math.max(0,Math.round((Date.parse(end)-Date.parse(today))/dayMs));
  const next=left.sort((a,b)=>due(a).localeCompare(due(b)))[0];
  const upcoming=next?left.filter(task=>due(task)===due(next)):[];
  const late=left.filter(task=>due(task)<today).length;
  return `<section class="hero"><div><div class="eyebrow">DECEMBER 2026 – FEBRUARY 2027</div><h1>Linux &amp; CCNA<br>Study Desk</h1><p>Build Linux administration skills and prepare for the CCNA 200‑301 v2.0 exam. Study six days each full week. Week 1 adds installation technician labs, with Saturday reserved for optional review.</p>${button("page","Schedule","Open study schedule",true)}</div><div class="terminal" aria-label="Lab platforms"><div>$ uname -m</div><div>aarch64</div><div>Ubuntu 26.04 LTS in UTM<br>Packet Tracer on macOS</div></div></section>
  <section class="stats" aria-label="Roadmap progress">${[["Tasks complete",complete+" / "+requiredTasks.length,Math.round(complete/requiredTasks.length*100)+"% of roadmap"],["Study time left",hm(sum(left)),late+" tasks past their planned date"],["Target countdown",days+" days","February 28, 2027"],["Milestones",milestones.filter((_,i)=>state.milestones[i]).length+" / "+milestones.length,"Evidence checkpoints"]].map(([label,value,hint])=>`<div class="stat"><div class="sublabel">${label}</div><strong>${value}</strong><small>${hint}</small></div>`).join("")}</section>
  <section class="card"><div class="row wrap"><div><h2>Week 1 · Installation technician foundations</h2><p>Dec 13–19 · 33 hours by default · Saturday optional</p></div>${button("open-week","0","View Week 1",true)}</div><p class="muted">Build cabling, fiber, rack, Ethernet and service documentation skills alongside the Linux and CCNA roadmap.</p></section>
  <div class="split"><div class="stack"><section class="card"><div class="row wrap"><h2>Next unfinished day</h2>${next?button("open-day",next.date,"Open study day"):""}</div>${next?`<p class="muted">${dateText(due(next),true)} · ${hm(sum(upcoming))} remaining</p>${upcoming.map(task=>`<div class="item">${pill(task.track)}<p>${task.text}</p>${studyLinks(task).map(([,name,,url])=>`<a class="study-link" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(" ")}</div>`).join("")}`:"<p>Every scheduled task is complete.</p>"}</section><section class="card"><h2>Milestone checklist</h2>${milestones.map(([label,week,evidence],i)=>`<div class="item"><label><input type="checkbox" data-milestone="${i}" ${state.milestones[i]?"checked":""}><span><b>${label}</b> <small>· ${dateText(plan[week].end)}</small><br><small>${evidence}</small></span></label></div>`).join("")}</section></div>
  <div class="stack"><section class="card"><h2>Progress by track</h2>${tracks.map(name=>{const all=filtered(requiredTasks,name),done=all.filter(task=>state.done[task.id]).length;return `<div class="item"><div class="row">${pill(name)}<small>${done}/${all.length}</small></div>${progress(done,all.length)}</div>`;}).join("")}</section><section class="card"><h2>Exam appointment</h2><p class="muted">Target February 26–28. Cisco starts v2.0 testing February 3. Study materials are free. The exam has a separate fee.</p><label class="field">Booked date<input type="date" id="exam-date" value="${escapeHtml(state.exam??"")}"></label><p style="margin-top:10px"><a href="${resources[6][3]}" target="_blank" rel="noopener">Cisco scheduling</a></p></section></div></div>`;
}
function schedule() {
  const week=plan[weekIndex];
  const calendar=plan.flatMap(entry=>entry.days).filter(day=>due(day.tasks[0])>=week.start&&due(day.tasks[0])<=week.end).sort((a,b)=>due(a.tasks[0]).localeCompare(due(b.tasks[0])));
  const all=calendar.flatMap(day=>day.tasks).filter(task=>!task.optional);
  const open=all.filter(task=>!state.done[task.id]);
  const shown=[...calendar,...week.days.filter(day=>!calendar.includes(day))];
  return title("Study schedule","Adjust task minutes, move a study day within the roadmap, and check off work as you finish.")+`
  <div class="row wrap weekbar"><div class="actions"><button type="button" data-action="week" data-value="-1" ${weekIndex===0?"disabled":""}>Previous</button><select id="week" aria-label="Study week">${plan.map((entry,i)=>`<option value="${i}" ${weekIndex===i?"selected":""}>${i===plan.length-1?"Closeout":"Week "+(i+1)} · ${dateText(entry.start)}–${dateText(entry.end)}</option>`).join("")}</select><button type="button" data-action="week" data-value="1" ${weekIndex===plan.length-1?"disabled":""}>Next</button></div><div class="actions"><select id="track" aria-label="Filter by track">${options(["All tracks",...tracks],track)}</select><label><input id="only-open" type="checkbox" ${onlyOpen?"checked":""}> Unfinished only</label></div></div>
  <section class="card"><h2>${week.title}</h2><p>${week.evidence}</p><p class="muted">${hm(sum(all))} scheduled · ${hm(sum(open))} remaining · ${all.length-open.length}/${all.length} complete${weekIndex===plan.length-1?" · Closeout day":weekIndex===0?" · Saturday optional":" · Saturday rest by default"}</p>${all.length?progress(all.length-open.length,all.length):""}<p class="sublabel">${weekIndex===0?"Week 1 defaults to six 5h 30m days. Optional tasks are tracked separately from scheduled totals.":"Weeks 2–11 default to 31h 30m."} Within each block, use the linked resources, do the lab, verify your result, and log evidence.</p></section>
  <div class="stack section-title">${shown.map(day=>{
    const matching=filtered(day.tasks,track).filter(task=>!onlyOpen||!state.done[task.id]);
    if(!matching.length)return "";
    const date=due(day.tasks[0]), shifted=date!==day.date;
    return `<details class="card day" data-day="${day.date}" ${openDays.has(day.date)?"open":""}><summary>${dateText(date,true)} · ${hm(sum(day.tasks))} · ${day.tasks.filter(task=>state.done[task.id]).length}/${day.tasks.length} complete${day.tasks.every(task=>task.optional)?" · Optional":""}${shifted?" · moved from "+dateText(day.date):""}</summary>
    ${day.focus?`<div class="item"><h3>${day.focus}</h3><p class="muted">Roadmap focus · ${day.roadmap}</p></div>`:""}
    <div class="row wrap item"><label class="field">Study date<input type="date" data-move="${day.date}" min="${start}" max="${end}" value="${date}"></label>${button("note",date,"Open notebook")}</div>
    ${matching.map(task=>`<div class="item task ${state.done[task.id]?"done":""}"><input type="checkbox" data-done="${task.id}" aria-label="Complete ${escapeHtml(task.text)}" ${state.done[task.id]?"checked":""}><div class="task-text">${pill(task.track)}<p>${task.text}</p>${studyLinks(task).map(([,name,,url])=>`<a class="study-link" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(" ")}</div><label class="field sublabel">Minutes<input type="number" data-minutes="${task.id}" aria-label="Minutes for ${task.track}" min="0" max="720" step="1" value="${minutes(task)}"></label></div>`).join("")}</details>`;
  }).join("") || '<div class="card">No study blocks match this filter.</div>'}</div>`;
}
function practice() {
  const mock=[["mock1","Timed mock 1 · Week 11"],["mock2","Timed mock 2 · Week 11"]];
  return title("Practice tests","Use the short quizzes to check recall. Use fresh questions and timed labs to judge readiness.")+
  `<div class="split"><div class="stack">${quizzes.map(([name,questions],i)=>`<details class="card quiz"><summary>${name} · ${questions.length} questions${state.scores[i]!==undefined?" · last score "+state.scores[i]+"/"+questions.length:""}</summary><form data-quiz="${i}">${questions.map(([question,answers],j)=>`<fieldset><legend>${j+1}. ${question}</legend>${answers.map((answer,k)=>`<label><input type="radio" required name="q${j}" value="${k}"> ${answer}</label>`).join("")}</fieldset>`).join("")}<button class="primary">Grade quiz</button><div data-result aria-live="polite"></div></form></details>`).join("")}</div>
  <div class="stack"><section class="card"><h2>Timed mock checklist</h2><p>Use 120 minutes. Combine Cisco-blueprint questions with fresh topology fixes. Use the five domain weights of 25%, 25%, 20%, 20% and 10% in blueprint order.</p><p>For each miss, log the objective, your reasoning, the correct verification and a retest date.</p>${mock.map(([id,label])=>`<div class="item"><label class="field">${label}<span>Score (%)</span><input type="number" min="0" max="100" data-score="${id}" value="${escapeHtml(state.scores[id]??"")}"></label></div>`).join("")}<p class="notice">Personal readiness target: at least 80% on two fresh mocks, plus successful labs across the five domains. This is an internal study benchmark.</p><a href="${resources[3][3]}" target="_blank" rel="noopener">Cisco v2.0 exam topics</a></section>
  <section class="card"><h2>Timed practical drills</h2><p><b>Linux · 45 min.</b> Repair a lab file permission, diagnose a failing user service, and restore a folder into a clean path. Save the log and hashes.</p><p><b>CCNA · 45 min.</b> Fix three faults across a trunk, an OSPF adjacency and an ACL. Save before/after show output and reachability tests.</p>${button("page","Notebook","Record practical results")}</section></div></div>`;
}
function notebook() {
  const date=noteDate||(localToday()<start?start:localToday()>end?end:localToday());
  const entry=state.notes[date]??{};
  const entries=Object.keys(state.notes).sort().reverse();
  return title("Lab notebook","Record commands, evidence, weak areas and your next study actions. Entries save as you type.")+`
  <div class="split"><section class="card"><label class="field">Entry date<input type="date" id="note-date" min="${start}" max="${end}" value="${date}"></label><div class="formgrid section-title">${[["commands","Commands","Commands you ran and what they do"],["results","Lab results","Expected and actual output, errors and fixes"],["weak","Weak areas","Objectives to revisit and why"],["next","Next steps","What you will retest or build next"]].map(([field,label,hint])=>`<label class="field">${label}<textarea data-note="${field}" data-date="${date}" placeholder="${hint}">${escapeHtml(entry[field])}</textarea></label>`).join("")}</div><small id="saved" aria-live="polite">Saved in this browser</small></section>
  <div class="stack"><section class="card"><h2>Saved entries</h2><div id="note-entries" class="actions">${entries.map(item=>button("note",item,dateText(item,true))).join("")||"<p class='muted'>Your dated entries will appear here.</p>"}</div></section><section class="card"><h2>Back up your work</h2><p>Export notes, progress, practice scores and schedule changes as a JSON file. Import a backup to restore that state in another browser.</p><div class="actions">${button("export","","Export backup")}<label class="field">Import backup<input type="file" id="import" accept=".json,application/json"></label></div></section></div></div>`;
}
function resourcePage() {
  return title("Free learning resources","Use the official documentation alongside free videos and lab practice.")+
  `<section class="card"><h2>Lab setup for your MacBook</h2><p>Use your existing Ubuntu 26.04 LTS ARM64 VM in UTM. Run <code>uname -m</code> and <code>cat /etc/os-release</code> to verify the environment. On an 8 GB Mac, start with about 2 CPU cores and 2–3 GB RAM if your current VM needs tuning. Shut down the VM before changing its allocation.</p><p>Run Packet Tracer on macOS, keep topology files separate from the VM, and use a single local Ansible target. Take a snapshot if your VM type supports it, or back up the VM while powered off before system changes. For unsupported IOS features, practice interpreting documented output and identify which checks you could run on a supported device.</p></section>
  <div class="filters"><label class="field">Track<select id="resource-track">${options(["All tracks",...tracks],labFilter)}</select></label></div><div class="resources">${resources.filter(([group])=>labFilter==="All tracks"||group===labFilter).map(([group,name,description,url])=>`<article class="card">${pill(group)}<h3 style="margin-top:9px"><a href="${url}" target="_blank" rel="noopener">${name}</a></h3><p class="muted">${description}</p></article>`).join("")}</div>`;
}
const pages={Dashboard:dashboard,Schedule:schedule,Practice:practice,Notebook:notebook,Resources:resourcePage};
function render() {
  document.querySelectorAll("[data-page]").forEach(item=>item.setAttribute("aria-current",item.dataset.page===page?"page":"false"));
  view.innerHTML=pages[page]();
}
function go(nextPage){page=nextPage;render();window.scrollTo(0,0);}
view.addEventListener("toggle",event=>{
  const date=event.target.dataset.day;
  if(date)event.target.open?openDays.add(date):openDays.delete(date);
},true);
document.addEventListener("click",event=>{
  const item=event.target.closest("button");
  if(!item)return;
  const {action,value}=item.dataset;
  if(item.dataset.page)return go(item.dataset.page);
  if(action==="page")go(value);
  if(action==="open-week"){weekIndex=Number(value);track="All tracks";onlyOpen=false;openDays.add(plan[weekIndex].days[0].date);go("Schedule");}
  if(action==="week"){weekIndex+=Number(value);render();}
  if(action==="open-day"){
    const task=tasks.find(task=>task.date===value);
    weekIndex=plan.findIndex(week=>due(task)>=week.start&&due(task)<=week.end);
    openDays.add(value);track="All tracks";onlyOpen=false;go("Schedule");
    view.querySelector(`[data-day="${value}"]`)?.scrollIntoView({block:"nearest"});
  }
  if(action==="note"){noteDate=value;go("Notebook");}
  if(action==="export"){
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="study-desk-backup.json";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
});
view.addEventListener("change",async event=>{
  const item=event.target,{done,minutes:minutesId,move,milestone,score}=item.dataset;
  if(done){state.done[done]=item.checked;save();}
  if(minutesId){
    if(!item.value || !item.checkValidity()){item.value=minutes(byId[minutesId]);return;}
    state.minutes[minutesId]=Number(item.value);save();
  }
  if(move){
    if(!item.value||!item.checkValidity()){item.value=state.dates[move]??move;return;}
    state.dates[move]=item.value;openDays.add(move);save();
  }
  if(milestone!==undefined){state.milestones[milestone]=item.checked;save();}
  if(score){
    if(!item.checkValidity())return;
    if(item.value==="")delete state.scores[score];else state.scores[score]=Number(item.value);
    save();return;
  }
  if(item.id==="exam-date"){state.exam=item.value;save();return;}
  if(item.id==="week")weekIndex=Number(item.value);
  if(item.id==="track")track=item.value;
  if(item.id==="only-open")onlyOpen=item.checked;
  if(item.id==="note-date"){
    if(!item.value||!item.checkValidity())return;
    noteDate=item.value;
  }
  if(item.id==="resource-track")labFilter=item.value;
  if(item.id==="import"){
    const file=item.files[0];
    if(!file)return;
    try {
      const backup=JSON.parse(await file.text());
      const map=(candidate,valid)=>candidate&&typeof candidate==="object"&&!Array.isArray(candidate)&&Object.entries(candidate).every(valid);
      const validDate=value=>typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&value>=start&&value<=end&& !isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value;
      const integer=(value,max)=>Number.isInteger(value)&&value>=0&&value<=max;
      if(!backup||!map(backup.done,([id,v])=>Object.hasOwn(byId,id)&&typeof v==="boolean")||
        !map(backup.minutes,([id,v])=>Object.hasOwn(byId,id)&&integer(v,720))||
        !map(backup.dates,([date,v])=>validDate(date)&&validDate(v))||
        !map(backup.milestones,([id,v])=>/^\d+$/.test(id)&&Number(id)<milestones.length&&typeof v==="boolean")||
        !map(backup.notes,([date,entry])=>validDate(date)&&map(entry,([field,v])=>["commands","results","weak","next"].includes(field)&&typeof v==="string"))||
        !map(backup.scores,([id,v])=>/^(mock[12]|[0-5])$/.test(id)&&integer(v,id.startsWith("mock")?100:5))||
        (backup.exam!==undefined&&backup.exam!==""&&!/^\d{4}-\d{2}-\d{2}$/.test(backup.exam)))throw new Error("Invalid backup");
      if(!confirm("Replace the schedule changes, progress and notebook in this browser with this backup?")){item.value="";return;}
      state=backup;save();
    }catch{alert("This file is not a valid Study Desk backup.");item.value="";return;}
  }
  if(done||minutesId||move||milestone!==undefined||["week","track","only-open","note-date","resource-track","import"].includes(item.id))render();
});
view.addEventListener("input",event=>{
  const {note,date}=event.target.dataset;
  if(!note)return;
  const entry=state.notes[date]??={};
  entry[note]=event.target.value;
  if(Object.values(entry).every(value=>value===""))delete state.notes[date];
  if(save())document.querySelector("#saved").textContent="Saved in this browser";
  document.querySelector("#note-entries").innerHTML=Object.keys(state.notes).sort().reverse().map(item=>button("note",item,dateText(item,true))).join("")||"<p class='muted'>Your dated entries will appear here.</p>";
});
view.addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.target,index=Number(form.dataset.quiz),questions=quizzes[index][1],data=new FormData(form);
  const results=questions.map((question,j)=>Number(data.get("q"+j))===question[2]);
  const score=results.filter(Boolean).length;
  state.scores[index]=score;save();
  form.parentElement.querySelector("summary").textContent=`${quizzes[index][0]} · ${questions.length} questions · last score ${score}/${questions.length}`;
  form.querySelector("[data-result]").innerHTML=`<div class="notice"><b>${score}/${questions.length} correct</b><ol>${questions.map((question,j)=>`<li>${results[j]?"Correct.":"Review."} ${question[3]}</li>`).join("")}</ol></div>`;
});
if(weekIndex<plan.length)openDays.add(plan[weekIndex].days[0].date);
render();
