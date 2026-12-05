// Side-quests data (Homelab Setup, Reading List, Gear / Tools) rendered on `/misc/`.

export interface SideQuestCard {
  title: string;
  tag: string;
  summary: string;
  items: { label: string; detail: string }[];
}

export const SIDE_QUESTS: SideQuestCard[] = [
  {
    title: 'Homelab Setup',
    tag: 'INFRA / LAB',
    summary:
      'Virtualization and segmented networking environment for testing Active Directory hardening, SIEM correlation, and IaC automation.',
    items: [
      { label: 'Hypervisor', detail: 'Proxmox VE / VMware Workstation multi-VLAN lab' },
      { label: 'Perimeter', detail: 'pfSense virtualized firewall with isolated DMZ & AD subnets' },
      { label: 'Telemetry', detail: 'Sysmon + Windows Event Forwarding + Splunk / ELK ingest' },
      { label: 'Automation', detail: 'Terraform + Ansible playbooks for repeatable baseline builds' },
    ],
  },
  {
    title: 'Reading List',
    tag: 'BOOKS & ESSAYS',
    summary:
      'Systems engineering, security operations, market structure, and craft-focused non-fiction currently on the shelf.',
    items: [
      { label: 'Designing Data-Intensive Applications', detail: 'Martin Kleppmann' },
      { label: 'The Practice of Network Security Monitoring', detail: 'Richard Bejtlich' },
      { label: 'Thinking in Systems', detail: 'Donella H. Meadows' },
      { label: 'Poor Charlie’s Almanack', detail: 'Mental models & multidisciplinary judgment' },
    ],
  },
  {
    title: 'Gear & Daily Tools',
    tag: 'WORKFLOW',
    summary:
      'Hardware, terminal environment, and camera kit used for engineering, research, and street/architectural photography.',
    items: [
      { label: 'Editor & Shell', detail: 'VS Code / Neovim, Windows Terminal + WSL2 (Ubuntu), tmux' },
      { label: 'Analysis', detail: 'Wireshark, Python venvs, RStudio, Docker Desktop' },
      { label: 'Camera Kit', detail: 'Mirrorless body + prime 35mm / 50mm lenses (@_ga.photography)' },
      { label: 'Notes', detail: 'Markdown-first knowledge vault + Git-backed lab runbooks' },
    ],
  },
];
