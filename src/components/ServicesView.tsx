import React, { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import { LayoutGrid, Server, GitFork, CloudLightning, Network, Shield, FolderSync, Activity, ChevronDown, ChevronUp, Terminal, Cpu, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ServicesView() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Infrastructure' | 'Cloud' | 'Networking' | 'Security' | 'Managed'>('All');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const categories: ('All' | 'Infrastructure' | 'Cloud' | 'Networking' | 'Security' | 'Managed')[] = [
    'All', 'Infrastructure', 'Cloud', 'Networking', 'Security', 'Managed'
  ];

  const filteredServices = activeCategory === 'All'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const getIcon = (name: string, className: string = "w-5 h-5") => {
    switch (name) {
      case 'LayoutGrid': return <LayoutGrid className={className} />;
      case 'Server': return <Server className={className} />;
      case 'GitFork': return <GitFork className={className} />;
      case 'CloudLightning': return <CloudLightning className={className} />;
      case 'Network': return <Network className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'FolderSync': return <FolderSync className={className} />;
      case 'Activity': return <Activity className={className} />;
      default: return <Server className={className} />;
    }
  };

  const getSampleConfigurationSnippet = (id: string) => {
    switch (id) {
      case 'infra-design':
        return `# Dell Live Optics sizing report config
[SizingScope]
TargetWorkloads = ["MSSQL_Database", "ERP_Core_Production"]
AverageComputeUtilization_Threshold = 75
TargetIOPS_BufferRatio = 1.35
SAN_NetworkSizing = "2x10G_FCoE_ActiveActive"`;
      case 'server-deployment':
        return `# Proxmox VE installation verification script
root@ntp-node01:~# pveversion -v
proxmox-ve: 8.1.1 (pve-manager/8.1.4/1d1a1005)
pve-kernel-6.5: 6.5.11-4 (production-pve)
lvm2: 2.03.16-pve3
corosync: 3.1.7-pve1
root@ntp-node01:~# systemctl status pve-cluster`;
      case 'virtualization-migration':
        return `# Migration Disk Stream Protocol conversion
# Converting VMDK to raw qcow2 cluster target
vzdump 104 --mode snapshot --compress zstd --storage pbs-immutable
qm importdisk 204 /mnt/nfs/vmware/win-prod-server.vmdk local-zfs --format qcow2`;
      case 'cloud-solutions':
        return `# Terraform Enterprise Cloud Subnet deployment
resource "aws_vpc" "ntp_vpc_core" {
  cidr_block = "10.120.0.0/16"
  enable_dns_hostnames = true
  tags = { Name = "NTPlan-VPC-Production" }
}`;
      case 'network-engineering':
        return `# Cisco OSPF routing priority script
router ospf 10
 router-id 10.120.254.1
 log-adjacency-changes
 area 0 range 10.120.0.0 255.255.0.0
interface TenGigabitEthernet1/0/1
 ip ospf cost 10`;
      case 'firewall-security':
        return `# FortiOS Security rule profile setup
config firewall policy
    edit 104
        set name "Ransomware-Containment-VLAN10"
        set srcintf "VLAN10"
        set dstintf "WAN1"
        set srcaddr "all"
        set dstaddr "Blocklist-MaliciousIPs"
        set action deny
    next
end`;
      case 'backup-replication':
        return `# Proxmox Backup Server (PBS) encryption and WORM retention
pbs-client backup root.pxar: --repository backups@pbs-vault:immutable-pool
Export encryption key: /etc/pve/keys/pbs-crypto-prod.key
Retention target: --keep-daily 14 --keep-weekly 4 --keep-monthly 12 --immutable-days 14`;
      case 'monitoring-remediation':
        return `# Prometheus alert manager system setup
- alert: HypervisorNodeOverheating
  expr: node_hwmon_temp_celsius > 85
  for: 2m
  labels:
    severity: critical
  annotations:
    summary: "Host high temperature alert. Webhook triggered."`;
      default:
        return `# NTPlan Solutions standard automation file`;
    }
  };

  return (
    <div className="w-full bg-[#0B0F19] py-16 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-left mb-12">
          <span className="text-[#E41E26] font-mono text-xs tracking-widest uppercase font-bold">Services Catalog</span>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mt-3">Systems & Operations Engineering</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-3xl mt-4 leading-relaxed">
            Delivering granular infrastructure services. Filter by category, and select any service card to expand it for engineering details, hardware logs, or deployment commands.
          </p>
        </div>

        {/* Dynamic Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedServiceId(null); // collapse on filter
              }}
              className={`px-4.5 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#E41E26] text-white border border-[#E41E26] shadow-md shadow-[#E41E26]/5'
                  : 'bg-[#111111] border border-white/10 text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Services Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {filteredServices.map((service) => {
            const isExpanded = expandedServiceId === service.id;
            return (
              <div
                key={service.id}
                className={`bg-[#111111] rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between text-left ${
                  isExpanded
                    ? 'border-[#E41E26] shadow-lg shadow-[#E41E26]/5 col-span-1 md:col-span-2'
                    : 'border-white/10 hover:border-[#E41E26]/20 cursor-pointer'
                }`}
                onClick={() => {
                  if (!isExpanded) {
                    setExpandedServiceId(service.id);
                  }
                }}
              >
                {/* Card Top Strip */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border shrink-0 ${
                      isExpanded ? 'bg-[#E41E26] text-white border-[#E41E26]' : 'bg-white/5 text-[#E41E26] border-white/10'
                    }`}>
                      {getIcon(service.iconName)}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">{service.category}</span>
                      <h3 className="font-display font-bold text-base md:text-lg text-white mt-0.5">{service.title}</h3>
                    </div>
                  </div>
                  {isExpanded ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedServiceId(null);
                      }}
                      className="p-1.5 rounded-md hover:bg-white/5 text-slate-400 hover:text-white cursor-pointer"
                      aria-label="Collapse card"
                    >
                      <ChevronUp className="w-5 h-5" />
                    </button>
                  ) : (
                    <span className="p-1.5 rounded-md hover:bg-white/5 text-slate-600 group-hover:text-slate-400 transition-colors">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  )}
                </div>

                {/* Card body description */}
                <p className="text-slate-300 text-sm leading-relaxed mt-4 mb-4">
                  {service.description}
                </p>

                {/* Expanded Details Pane */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden border-t border-white/5 pt-6 mt-4 flex flex-col gap-6"
                    >
                      {/* Sub-deliverables bullet list */}
                      <div>
                        <h4 className="text-xs font-mono text-[#E41E26] uppercase tracking-wider font-bold mb-3">Service Scope & Deliverables</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-2">
                          {service.details.map((detail, idx) => (
                            <div key={idx} className="flex gap-2.5 items-start">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#E41E26] mt-2 shrink-0"></span>
                              <span className="text-xs text-slate-300 leading-relaxed">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Code Terminal Output simulator - highly technical and premium */}
                      <div>
                        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider font-bold mb-3 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-[#E41E26]" />
                          Automation / Configuration Blueprint
                        </h4>
                        <div className="bg-black/80 rounded-lg p-4 font-mono text-xs text-emerald-400 border border-white/10 relative group/terminal">
                          <pre className="overflow-x-auto whitespace-pre-wrap select-all leading-relaxed font-semibold">
                            {getSampleConfigurationSnippet(service.id)}
                          </pre>
                          {/* Run simulated button */}
                          <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono tracking-widest uppercase">
                            ACTIVE PROTOCOL
                          </div>
                        </div>
                      </div>

                      {/* Vendor specific platforms deployed */}
                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mr-2">Core Platforms Deployed:</span>
                        {service.platforms.map((plat, idx) => (
                          <span key={idx} className="px-2 py-1 bg-white/5 text-slate-300 border border-white/10 rounded font-mono text-[10px]">
                            {plat}
                          </span>
                        ))}
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Quick platform indicator when collapsed */}
                {!isExpanded && (
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/5">
                    {service.platforms.map((p, idx) => (
                      <span key={idx} className="text-[9px] text-slate-400 font-mono bg-white/5 px-2 py-0.5 rounded border border-white/10">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
