import { SolutionItem, ServiceItem, IndustryItem, BlogPost, JobOpening, Project } from './types';

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'enterprise-infra',
    title: 'Enterprise Infrastructure Design',
    subtitle: 'High-performance core computing environments',
    description: 'We design and deploy robust server architectures, hyperconverged infrastructure (HCI), and enterprise storage fabrics that act as the backbone for your mission-critical operations.',
    features: [
      'Sizing and capacity planning for server nodes (Dell, HPE, Lenovo)',
      'Enterprise SAN/NAS storage arrays with multi-petabyte scale',
      'Hyperconverged infrastructure (HCI) integration for flat networks',
      'Hardware lifecycle management and proactive maintenance'
    ],
    iconName: 'Server',
    techKeywords: ['Dell PowerEdge', 'HPE ProLiant', 'Lenovo ThinkSystem', 'PureStorage']
  },
  {
    id: 'hybrid-private-cloud',
    title: 'Hybrid & Private Cloud Platforms',
    subtitle: 'Perfect blend of cloud agility and on-premise control',
    description: 'Take full control of your computing environment. We architect private clouds using enterprise virtualizers and orchestrate seamless hybrid-cloud bridges with major public cloud hyperscalers.',
    features: [
      'Multi-tenant VMware vSphere and vCloud Director setup',
      'Proxmox VE clustering and enterprise migration paths',
      'Microsoft Hyper-V deployment and management',
      'Hybrid-cloud storage and networking sync (AWS, Azure, GCP)'
    ],
    iconName: 'Cloud',
    techKeywords: ['VMware vSphere', 'Proxmox VE', 'Microsoft Hyper-V', 'AWS', 'Azure', 'GCP']
  },
  {
    id: 'ai-gpu-infra',
    title: 'AI & GPU Virtualization Infrastructure',
    subtitle: 'Accelerated computing for the cognitive enterprise',
    description: 'Power deep learning, high-performance computing, and visual rendering with virtualized GPU architectures. We configure high-density GPU nodes with optimized pass-through and virtualization (vGPU).',
    features: [
      'NVIDIA Tensor Core H100/A100 server design and deployment',
      'NVIDIA vGPU (virtual GPU) slicing for shared researcher environments',
      'High-bandwidth server interconnects (InfiniBand & 100GbE networking)',
      'Optimized orchestration layers for AI model training and inferencing'
    ],
    iconName: 'Cpu',
    techKeywords: ['NVIDIA Tensor Cores', 'NVIDIA vGPU', 'InfiniBand', 'Intel Xeon', 'AMD EPYC']
  },
  {
    id: 'cyber-security-ha',
    title: 'Cyber Security & HA Clustering',
    subtitle: 'Proactive protection and zero single point of failure',
    description: 'We wrap your IT estate in solid zero-trust network defenses while designing redundant, active-active high-availability clusters that survive physical device failures.',
    features: [
      'Next-Gen Firewalls (Fortinet, Sophos, Palo Alto Networks)',
      'Intrusion Detection/Prevention Systems (IDS/IPS)',
      'Ceph-based hyper-converged high-availability storage pools',
      'Automated VM failover and redundant networking fabrics'
    ],
    iconName: 'ShieldAlert',
    techKeywords: ['Palo Alto PAN-OS', 'Fortigate', 'Ceph Storage', 'Sophos XGS']
  },
  {
    id: 'disaster-recovery-dr',
    title: 'Business Continuity & Disaster Recovery',
    subtitle: 'Ransomware-resilient automated recovery strategies',
    description: 'Data loss is not an option. We build automated off-site synchronization systems, snapshot engines, and clean backup arrays that enable near-zero Recovery Point Objective (RPO) and Recovery Time Objective (RTO).',
    features: [
      'Immutable backups resisting local administrative account compromise',
      'Veeam Backup & Replication and Proxmox Backup Server (PBS) setups',
      'Off-site replication, air-gapped storage, and secure cloud storage',
      'One-click disaster recovery orchestration and automated sandbox testing'
    ],
    iconName: 'RotateCcw',
    techKeywords: ['Veeam Backup', 'Proxmox Backup Server', 'Immutable Backups', 'AWS S3 Glacier']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'infra-design',
    title: 'Infrastructure Sizing & Architecture',
    category: 'Infrastructure',
    description: 'Comprehensive IT infrastructure planning tailored for growth. We analyze compute workloads, storage IOPS, and network bandwidth to create structured hardware blue-prints.',
    details: [
      'Performance profiling and bottleneck analysis',
      'Storage tiering design (NVMe, SSD, HDD arrays)',
      'Bill of Materials (BOM) sizing with leading vendors',
      'Thermal and power layout planning for server cabinets'
    ],
    iconName: 'LayoutGrid',
    platforms: ['HPE Sizer', 'Dell Live Optics', 'Lenovo xClarity']
  },
  {
    id: 'server-deployment',
    title: 'Server Provisioning & Bare Metal Setup',
    category: 'Infrastructure',
    description: 'Turnkey physical server installation, firmware configuration, and hypervisor installation. We configure hardware RAID controllers, IPMI/out-of-band management, and system updates.',
    details: [
      'OS & Hypervisor provisioning (Rocky, Ubuntu, Windows Server)',
      'Hardware-level security setup (UEFI Secure Boot, TPM 2.0)',
      'Out-of-band management configurations (iDRAC, iLO, IPMI)',
      'Hardware benchmarking and burn-in stress testing'
    ],
    iconName: 'Server',
    platforms: ['Dell iDRAC', 'HPE iLO', 'Rocky Linux', 'Ubuntu Server']
  },
  {
    id: 'virtualization-migration',
    title: 'Virtualization & Hypervisor Migration',
    category: 'Cloud',
    description: 'Zero-downtime virtual machine migrations. We specialize in migrating legacy, expensive setups like VMware vSphere to robust cost-effective open-source alternatives like Proxmox VE.',
    details: [
      'VMware to Proxmox VE migrations (P2V, V2V)',
      'Hyper-V and KVM cluster engineering',
      'Storage migration between SAN arrays with multi-pathing',
      'High-performance virtIO network and disk tuning'
    ],
    iconName: 'GitFork',
    platforms: ['Proxmox VE', 'VMware ESXi', 'Microsoft Hyper-V', 'KVM']
  },
  {
    id: 'cloud-solutions',
    title: 'Hyperscale Cloud Orchestration',
    category: 'Cloud',
    description: 'Deploy resilient cloud architectures. We migrate localized applications to cloud platforms, orchestrating microservices, serverless workloads, and scalable databases.',
    details: [
      'Infrastructure as Code (IaC) templates for automated provisioning',
      'Virtual Private Cloud (VPC) subnets, security groups, and routing',
      'Cloud storage synchronization with on-premise hardware',
      'Cost-optimization audits and structural redesign'
    ],
    iconName: 'CloudLightning',
    platforms: ['AWS CloudFormation', 'Microsoft Azure', 'Google Cloud Platform']
  },
  {
    id: 'network-engineering',
    title: 'Enterprise Core Networking',
    category: 'Networking',
    description: 'Designing non-blocking backbone networks with low latency. We deploy Layer 2/3 core switches, configure dynamic routing protocols, and establish robust site-to-site tunnels.',
    details: [
      'Dynamic routing protocols configuration (OSPF, BGP, RIP)',
      'VLAN segmentation, link aggregation (LACP), and spanning-tree tuning',
      'Secure Site-to-Site IPsec VPN and clientless SSL portals',
      'Software-Defined Networking (SDN) and automated provisioning'
    ],
    iconName: 'Network',
    platforms: ['Cisco IOS-XE', 'Juniper Junos', 'MikroTik RouterOS', 'Ubiquiti UniFi']
  },
  {
    id: 'firewall-security',
    title: 'Next-Gen Firewall & Endpoint Security',
    category: 'Security',
    description: 'Constructing military-grade boundary defenses. We configure deep-packet inspection, active web filtering, and sandbox analysis to stop threats before they hit your LAN.',
    details: [
      'Fortigate, Sophos, and Palo Alto Next-Gen Firewall implementation',
      'Intrusion Detection and Prevention Systems (IDS/IPS) rules tuning',
      'Anti-malware gateway configuration and deep SSL decryption policies',
      'Active-Active firewall high-availability failover cluster setups'
    ],
    iconName: 'Shield',
    platforms: ['Fortinet FortiOS', 'Palo Alto Networks PAN-OS', 'Sophos Firewall']
  },
  {
    id: 'backup-replication',
    title: 'Immutable Backup & Disaster Recovery',
    category: 'Security',
    description: 'Robust recovery designs protecting against file-locking ransomware attacks. We deploy write-once-read-many (WORM) storage targets and continuous file journaling.',
    details: [
      'Veeam Backup & Replication server hardening',
      'Proxmox Backup Server (PBS) encrypted immutable deduplicated storage',
      '3-2-1 backup strategy consulting (3 copies, 2 media, 1 off-site)',
      'Automated daily backup boot verification and notification'
    ],
    iconName: 'FolderSync',
    platforms: ['Veeam B&R', 'Proxmox Backup Server', 'MinIO WORM', 'Wasabi S3']
  },
  {
    id: 'monitoring-remediation',
    title: '24/7 Monitoring & Active Remediation',
    category: 'Managed',
    description: 'Complete observability of network devices, physical host hypervisors, and core storage nodes. We resolve metric anomalies before they translate into user-facing downtime.',
    details: [
      'Prometheus and Grafana dashboard implementation',
      'SNMP & Syslog telemetry collection from switches and firewalls',
      'Disk health monitoring (S.M.A.R.T), temperature alerts, and UPS sync',
      'Webhook notification integrations with Slack, Teams, and Email'
    ],
    iconName: 'Activity',
    platforms: ['Grafana', 'Prometheus', 'Zabbix', 'Uptime Kuma']
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare & Biotech',
    description: 'We deliver ultra-secure, HIPAA-compliant IT architectures supporting high-volume clinical databases, medical imaging PACS servers, and reliable zero-latency endpoint access.',
    challengesSolved: [
      'Securing Patient Health Information (PHI) under strict HIPAA standards',
      'Zero-downtime host clusters for Electronic Health Record (EHR) databases',
      'High-capacity storage fabrics optimized for heavy medical PACS images',
      'Secure, micro-segmented virtual desktops for doctors and remote nursing staff'
    ],
    iconName: 'HeartPulse',
    statsText: '100% HIPAA Compliance',
    useCase: ' PACS Server high-availability failover cluster with redundant Ceph storage across two buildings.'
  },
  {
    id: 'education',
    name: 'Education & Research',
    description: 'Empowering institutions with high-density GPU nodes for machine learning research, flexible lab virtualization, and responsive infrastructure that copes with surge student registrations.',
    challengesSolved: [
      'High-performance GPU virtualization slicing for computer science research laboratories',
      'Cost-efficient student lab provisioning utilizing open-source Proxmox hypervisors',
      'Enforcing strict content-filtering and boundary firewalls across massive campus networks',
      'Resilient campus-wide redundant Wi-Fi networks supporting thousands of mobile students'
    ],
    iconName: 'GraduationCap',
    statsText: '50% Virtualization Licensing Savings',
    useCase: 'Deploying a 16-node Proxmox research cluster with shared virtual NVIDIA A100 GPU slicing.'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & SCADA',
    description: 'Designed for the shop floor. We implement ruggedized networking switches, edge-compute modules, and isolated networks that prevent external malware from disrupting assembly PLC controllers.',
    challengesSolved: [
      'Strict security air-gapping between SCADA industrial control systems and standard business LANs',
      'High-availability local servers ensuring the production tracking system never pauses',
      'Ruggedized fanless industrial network switch deployment in temperature-extreme environments',
      'IoT sensor gateway telemetry routing to central tracking analytics dashboards'
    ],
    iconName: 'Factory',
    statsText: 'Zero Factory Downtime Reported',
    useCase: 'Isolated OT/IT network design using Fortinet micro-segmentation and robust fiber backbone rings.'
  },
  {
    id: 'banking',
    name: 'Banking & Financial Services',
    description: 'Ultra-secure IT designs utilizing high-compliance firewalls, immutable auditing networks, database synchronization across hot backup sites, and robust data protection policies.',
    challengesSolved: [
      'Achieving PCI-DSS compliance in multi-tenant transaction environments',
      'Active-Active database clustering with zero-millisecond transaction replication lag',
      'Implementing multi-layered endpoint access credentials and network micro-segmentation',
      'Ransomware defense with write-once immutable storage targets and airgapped disks'
    ],
    iconName: 'Briefcase',
    statsText: '< 1 Sec Disaster Recovery RTO',
    useCase: 'Fully redundant active-active core virtualization clusters mirrored across primary and backup sites.'
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    description: 'Providing elastic private cloud resource scaling and robust remote branch secure SD-WAN tunnels that securely link point-of-sale registers directly with corporate inventory servers.',
    challengesSolved: [
      'Centralized point-of-sale register synchronizations using hardware SD-WAN routers',
      'Rapid resource scaling during high-traffic promotional holidays',
      'Centralized CCTV surveillance camera feeds storage design with active alert triggers',
      'Guest Wi-Fi network isolation preventing any exposure to POS credit card VLANs'
    ],
    iconName: 'ShoppingBag',
    statsText: '99.99% Core Server Uptime',
    useCase: 'Cisco Meraki SD-WAN deployment linking 40 retail branch stores with central datacenter inventory servers.'
  },
  {
    id: 'it-services',
    name: 'Technology & Managed MSPs',
    description: 'Providing wholesale backend white-label infrastructure, multi-tenant server orchestration, and reliable offsite storage networks for IT consultants and managed service providers.',
    challengesSolved: [
      'Creating dynamic, self-service developer sandbox environments with API orchestrations',
      'Highly deduplicated secure cloud storage pools for customer backups',
      'Monitoring and alerting pipelines for unified operations dashboards',
      'Assisting teams migrating customers from high-cost VMware setups to Proxmox VE'
    ],
    iconName: 'Cpu',
    statsText: 'Over 500+ Cluster Deployments',
    useCase: 'High-density hyperconverged Proxmox clusters managed with Ceph storage for white-label VPS hosting.'
  }
];

export const TECHNOLOGIES = [
  { name: 'Microsoft', logoText: 'MS', color: 'bg-[#00A4EF]' },
  { name: 'Dell Technologies', logoText: 'DELL', color: 'bg-[#007db8]' },
  { name: 'HPE', logoText: 'HPE', color: 'bg-[#01a982]' },
  { name: 'Cisco', logoText: 'CISCO', color: 'bg-[#049fd9]' },
  { name: 'Lenovo', logoText: 'LENOVO', color: 'bg-[#e21937]' },
  { name: 'Fortinet', logoText: 'FORTINET', color: 'bg-[#ff3c00]' },
  { name: 'VMware', logoText: 'VMWARE', color: 'bg-[#5f6062]' },
  { name: 'Proxmox', logoText: 'PROXMOX', color: 'bg-[#e0541b]' },
  { name: 'NVIDIA', logoText: 'NVIDIA', color: 'bg-[#76b900]' },
  { name: 'Intel', logoText: 'INTEL', color: 'bg-[#0071c5]' },
  { name: 'AMD', logoText: 'AMD', color: 'bg-[#ed1c24]' },
  { name: 'Red Hat', logoText: 'RED HAT', color: 'bg-[#cc0000]' },
  { name: 'AWS', logoText: 'AWS', color: 'bg-[#ff9900]' },
  { name: 'Azure', logoText: 'AZURE', color: 'bg-[#0089d6]' },
  { name: 'Google Cloud', logoText: 'GCP', color: 'bg-[#4285f4]' },
  { name: 'Rocky Linux', logoText: 'ROCKY', color: 'bg-[#14b8a6]' }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-vmware-proxmox',
    title: 'Enterprise VMware-to-Proxmox Migration Blueprint',
    client: 'Design Spec: Virtualization Optimization',
    category: 'Virtualization & Cost-Optimization',
    description: 'A validated reference design to migrate 300+ virtual machines and multi-petabyte storage off legacy VMware vSphere to Proxmox VE 8 with Ceph. Designed to eliminate heavy licensing overhead while ensuring active-active redundant failover.',
    stats: 'Target 75% License Saved',
    technologies: ['Proxmox VE', 'Ceph Storage', 'Rocky Linux', 'Veeam Backup']
  },
  {
    id: 'proj-ai-gpu',
    title: 'High-Density vGPU Cluster Spec',
    client: 'Design Spec: Accelerated Computing',
    category: 'Accelerated Computing & AI',
    description: 'An optimized architecture blueprint utilizing dual NVIDIA Tensor Core GPUs per node. Outlines virtual GPU (vGPU) slicing configurations to enable 32 independent virtual workspaces to share hardware resources dynamically.',
    stats: 'Scalable to 64 GPU Nodes',
    technologies: ['Dell PowerEdge', 'NVIDIA vGPU', 'InfiniBand', 'Ubuntu Server']
  },
  {
    id: 'proj-paloalto',
    title: 'Multi-Site Secure SD-WAN Topology',
    client: 'Design Spec: Security Hardening',
    category: 'Cybersecurity & Core Networking',
    description: 'A redundant security architecture spanning multiple branches. Integrates Cisco Layer 3 cores with Palo Alto Next-Generation Firewalls in a high-availability active-active cluster with deep-packet inspection.',
    stats: 'Active-Active Failover',
    technologies: ['Cisco Systems', 'Palo Alto PAN-OS', 'Sophos Firewall', 'Meraki SD-WAN']
  },
  {
    id: 'proj-datacenter-rebuild',
    title: 'High-Availability Datacenter Storage Blueprint',
    client: 'Design Spec: Datacenter Modernization',
    category: 'Datacenter Modernization',
    description: 'A highly reliable hardware specification featuring a 5-node server ring running Proxmox VE paired with hyperconverged Ceph NVMe storage. Includes a dedicated 40G storage backend network.',
    stats: 'Near-Zero Storage RTO',
    technologies: ['HPE ProLiant', 'Proxmox VE', 'Ceph Mesh', 'Proxmox Backup Server']
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-vmware-exit',
    title: 'The Great VMware Transition: Why Enterprises are Migrating to Proxmox VE',
    excerpt: 'Drastic changes in licensing models have sent CTOs scrambling. Here is a technical breakdown of migrating your virtual environment to Proxmox VE with zero downtime.',
    content: `
Following recent changes in VMware licensing structures and subscription terms, IT leaders globally are facing skyrocketing infrastructure bills. Licensing fees are increasing by 3x to 12x, forcing enterprises to evaluate robust alternative platforms.

### The Rise of Proxmox VE

Proxmox VE (Virtual Environment) has emerged as the premier open-source hypervisor capable of replacing enterprise VMware ESXi clusters. Combining KVM-based virtualization, Linux Containers (LXC), software-defined storage (Ceph), and out-of-the-box cluster management, Proxmox represents a true hyperconverged alternative.

### Technical Performance Analysis

| Feature | VMware vSphere | Proxmox VE |
| :--- | :--- | :--- |
| **Hypervisor Core** | ESXi (Proprietary Monolithic) | KVM (Linux Kernel Module) |
| **Storage Architecture** | vSAN | Ceph (Native Integration) |
| **Licensing Model** | Per-Core Subscription | Free / Flat Support Subscription |
| **Containers Support** | VMware Tanzu (Heavyweight) | LXC (Native Lightweight) |

### Key Considerations for a Safe Migration

To migrate virtual environments without substantial downtime, IT architects must adhere to a structured protocol:

1. **Verify Out-of-band CPU Compatibilities**: Proxmox nodes must be sized to align with current CPU overprovisioning limits.
2. **Execute Stage Migrations (V2V)**: Use automated tools to stream VMDK disks into standard raw or qcow2 formats directly over high-speed networks.
3. **Configure the Storage Network**: Build an independent 10GbE or 25GbE network for cluster corosync traffic to prevent cluster splits.
4. **Hardening backups**: Deploy a dedicated Proxmox Backup Server (PBS) node with immutable storage options configured.

Our team has completed over 40 enterprise-scale VMware migrations. Get in touch with NTPlan Solutions to secure your licensing independence today.
`,
    category: 'Virtualization',
    date: 'June 28, 2026',
    author: {
      name: 'Navin Kumar',
      role: 'Chief Systems Engineer',
      avatarUrl: ''
    },
    readTime: '6 Min Read',
    tags: ['Proxmox VE', 'VMware Migration', 'Virtualization', 'Ceph']
  },
  {
    id: 'blog-high-availability',
    title: 'Designing High-Availability Hyperconverged Clusters: A Ceph Deep Dive',
    excerpt: 'How to build storage architectures that survive simultaneous disk and server outages. Learn the formulas behind PG count sizing and replication mesh networks.',
    content: `
High availability is no longer a luxury; it is a fundamental SLA for modern business operations. Building a resilient hyperconverged infrastructure (HCI) demands a deep understanding of distributed storage, cluster synchronization, and failure domains.

### Why Ceph is the Gold Standard for Open-Source Storage

Ceph is a highly distributed, self-healing, unified storage system designed to scale from terabytes to petabytes. By treating every drive as an independent object storage daemon (OSD) and employing the CRUSH algorithm, Ceph computes write locations mathematically rather than relying on a vulnerable central directory.

### Sizing Storage Placement Groups (PGs)

Placement Groups are logical subdivisions of storage pools. Sizing them correctly is vital to prevent memory exhaustion on OSD nodes:

$$PGs = \\frac{OSDs \\times 100}{Target\\ Replication\\ Factor}$$

For a 5-node cluster running 4 NVMe OSDs per node (20 total OSDs) under a standard 3x replication factor, the calculation results in:

$$PGs = \\frac{20 \\times 100}{3} = 666.67 \\approx 512\\ (Rounded\\ to\\ nearest\\ power\\ of\\ 2)$$

### Recommended High-Availability Mesh Network Layout

Ensure Ceph never interferes with production client virtual machine networking. Set up redundant network interface cards (NICs) with active-active LACP bonding:

- **LAN Client Network**: 2x 10GbE bonded ports (VLANs for VMs, management, and IPMI).
- **Ceph Public Network**: 2x 25GbE bonded ports (Client storage read/writes and replication calls).
- **Ceph Cluster Network**: 2x 25GbE bonded ports (OSD heartbeat sync and backend drive rebuilds).

Using this architecture, a full host server can suffer a catastrophic motherboard or power failure without causing a single microsecond of downtime for client applications. The remaining nodes immediately detect the loss, secure VM resource locks, and execute hot reboot failovers.
`,
    category: 'Storage & Hardware',
    date: 'May 14, 2026',
    author: {
      name: 'Naveen Kumar Goud',
      role: 'Principal Systems Engineer',
      avatarUrl: ''
    },
    readTime: '8 Min Read',
    tags: ['Ceph Storage', 'High Availability', 'Redundancy', 'Networking']
  },
  {
    id: 'blog-zero-trust',
    title: 'Implementing Zero-Trust Architecture with Fortinet & Palo Alto',
    excerpt: 'Perimeter-based security is dead. Discover how next-generation firewalls, identity providers, and micro-segmentation protect against internal threat movements.',
    content: `
Traditional enterprise networks relied on a "castle-and-moat" security design: strong security on the outer boundary (firewall) and unrestricted, trusted access on the interior (local LAN). Once an attacker compromised a single endpoint within the office, they gained access to the entire internal server cluster.

### The Philosophy of Zero-Trust Network Access (ZTNA)

Zero-trust reverses this logic. Under a zero-trust architecture, the network assumes every device, user, and packet is hostile by default. Access is granted exclusively under the principle of **least privilege**, verified continuously based on:
1. User identity credentials (MFA authentication).
2. Endpoint security state (presence of active antivirus/EDR agents).
3. Contextual constraints (geographic region and device profiles).

### Micro-Segmentation with Next-Gen Firewalls

We achieve ZTNA internally by routing all communication between logical departments through deep packet-inspecting Next-Generation Firewalls (NGFW).

* **Financial Records Segment**: Completely isolated. Only reachable via secure, double-authenticated SSL-VPN portals or designated office terminals.
* **SCADA Plant segment**: Zero internet connectivity. Packets are checked continuously for anomaly patterns.
* **Standard Workstation segment**: Restricted from directly accessing database servers. They must interact strictly through monitored, validated REST API gateways.

By configuring Palo Alto Networks PAN-OS policies or Fortinet FortiGate security fabrics, our certified security engineers create automatic threat containment zones. If a single desktop is infected with ransomware, the boundary firewall immediately disconnects the VLAN port, blocking lateral movement to your databases and backups.
`,
    category: 'Cybersecurity',
    date: 'April 02, 2026',
    author: {
      name: 'Navin Kumar',
      role: 'Chief Systems Engineer',
      avatarUrl: ''
    },
    readTime: '7 Min Read',
    tags: ['Zero Trust', 'Cybersecurity', 'Palo Alto', 'Fortinet']
  }
];

export const CAREERS: JobOpening[] = [
  {
    id: 'job-infra-engineer',
    title: 'Senior IT Infrastructure Systems Engineer',
    department: 'Engineering',
    location: 'Hyderabad, India / Hybrid',
    type: 'Full-time',
    salary: '₹18,00,000 - ₹28,00,000 / year',
    description: 'We are seeking an experienced IT Infrastructure Systems Engineer to lead enterprise hardware sizing, datacenter layout planning, and complex virtualization migrations. You will act as the technical lead for our enterprise clients, translating high-level business goals into robust bare-metal system designs.',
    requirements: [
      '8+ years of experience in datacenter system engineering or enterprise systems engineering.',
      'Expert-level knowledge of virtualization platforms (Proxmox VE, VMware ESXi, Hyper-V).',
      'Hands-on experience deploying and tuning Ceph storage pools and enterprise SAN fabrics.',
      'Active professional certifications from Dell, HPE, Cisco, or VMware (e.g., CCIE, VCDX).'
    ],
    responsibilities: [
      'Design comprehensive, redundant compute, network, and storage solutions for enterprise workloads.',
      'Lead physical bare-metal deployments, hardware sizing, and firmware calibrations.',
      'Lead virtual machine migration efforts from legacy VMware environments to open-source Proxmox clusters.',
      'Draft detailed engineering blueprints, bill of materials (BOM), and DR strategy plans.'
    ]
  },
  {
    id: 'job-cloud-specialist',
    title: 'Cloud Migration & Virtualization Engineer',
    department: 'Engineering',
    location: 'Remote (Global)',
    type: 'Full-time',
    salary: '$80,000 - $120,000 / year',
    description: 'Join our Cloud Services division to help clients architect private clouds and execute smooth migrations to public hyperscalers. You will build highly automated infrastructure pipelines, manage virtual machine snapshots, and troubleshoot complex storage routing issues.',
    requirements: [
      '4+ years of dedicated systems administration experience with virtual hypervisors.',
      'Strong command of Linux environments (Ubuntu, Rocky Linux, RHEL) and shell scripting (Bash, Python).',
      'Familiarity with Infrastructure as Code tools (Terraform, Ansible) for cloud automation.',
      'Experience with backup software (Veeam Backup, PBS, Duplicati).'
    ],
    responsibilities: [
      'Perform virtual-to-virtual (V2V) and physical-to-virtual (P2V) machine migrations.',
      'Maintain, monitor, and optimize client Proxmox and VMware clusters.',
      'Integrate hybrid-cloud bridges and synchronize storage buckets with AWS, Azure, and Google Cloud.',
      'Execute disaster recovery drills, restoring services in test environments to verify backup compliance.'
    ]
  },
  {
    id: 'job-network-sec',
    title: 'Network Security Engineer',
    department: 'Engineering',
    location: 'Hyderabad, India / Office',
    type: 'Full-time',
    salary: '₹12,00,000 - ₹20,00,000 / year',
    description: 'We are looking for a security-focused network engineer to design and maintain robust network perimeters, micro-segmented LANs, and high-availability firewalls. You will be responsible for locking down ports, auditing active routes, and keeping our clients secure.',
    requirements: [
      '5+ years of active experience configuring next-generation firewalls (Fortinet, Sophos, Palo Alto).',
      'Deep routing expertise: OSPF, BGP, STP, Link Aggregation, and IPSec VPN.',
      'Strong understanding of network security, intrusion detection systems, and vulnerability scanning.',
      'Professional certifications such as Fortinet NSE 4+, CCNP Security, or PCNSE.'
    ],
    responsibilities: [
      'Deploy and configure Fortigate, Sophos, and Palo Alto firewalls in high-availability clusters.',
      'Create custom routing policies, VLAN segmentations, and remote client SSL-VPN configurations.',
      'Conduct regular remote network security audits, vulnerability scans, and system patching.',
      'Investigate and resolve network bottlenecks, latency spikes, and routing loops.'
    ]
  }
];
