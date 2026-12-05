---
title: "Tiered Active Directory & Sysmon Telemetry Lab"
subtitle: "Segmenting Tier-0 domain assets and tuning Windows endpoint telemetry for rapid credential-access detection."
track: "security"
date: "2026"
role: "Security Architecture & Lab Engineering"
tags: ["Active Directory", "Windows Server", "Sysmon", "Splunk", "PowerShell", "GPO"]
heroImage: "/images/diagrams/ad-telemetry-architecture.svg"
heroAlt: "Tiered Active Directory and Sysmon SIEM telemetry topology diagram"
draft: false
resources:
  - label: "Lab Hardening & GPO Baseline Repo"
    url: "https://github.com/oreows"
    type: "GitHub"
  - label: "Architecture & Detection Brief (PDF)"
    url: "/resume.pdf"
    type: "PDF"
  - label: "Sysmon Event Filter Reference"
    url: "https://github.com/oreows"
    type: "Dataset"
---

## Problem Statement

Default Active Directory deployments optimize for administrative convenience rather than containment. When domain administrators log into standard user workstations—or when SMB signing and Credential Guard are left unconfigured—a single compromised endpoint gives an attacker direct access to cached Tier-0 credentials, enabling Kerberoasting, Pass-the-Hash, and full domain takeover.

Simultaneously, enabling every Windows Security and Sysmon event unselectively floods SIEM storage with noisy benign process telemetry, burying actual attack chains.

## Lab Architecture & Hardening Controls

I constructed an isolated multi-VM Windows Server 2022 + Windows 11 Pro lab segmented into three administrative tiers:

| Tier | Scope | Primary Controls Applied |
| :--- | :--- | :--- |
| **Tier 0** | Domain Controllers, PKI, Identity | Dedicated PAW logon restrictions, Credential Guard, protected users group |
| **Tier 1** | Member Servers & SIEM Collector | GPO-enforced SMB signing, Windows LAPS, restricted RDP jump rules |
| **Tier 2** | Standard Workstations | No Tier-0/1 logon rights, AppLocker audit baseline, PowerShell Constrained Language |

> Isolation only holds when authentication boundaries are backed by visibility. Every host forwards filtered Sysmon + Security logs over encrypted channels to the SIEM collector.

## Detection Engineering & Telemetry Tuning

Instead of ingesting raw verbose process creation logs, I scoped Sysmon rules around high-signal attack indicators:

1. **Process Creation (`Event ID 1`)**: Capture anomalous parent-child trees (e.g., `winword.exe` or `wmiprvse.exe` spawning `powershell.exe` / `cmd.exe`).
2. **Process Access (`Event ID 10`)**: Monitor non-system processes requesting `PROCESS_VM_READ` handles against `lsass.exe`.
3. **Kerberos Service Tickets (`Security 4769`)**: Alert on RC4 encryption (`0x17`) downgrades targeting service principal names (SPNs).

```powershell
# Verify Tier-2 workstation GPO blocks Tier-0 administrative logons
Get-GPResultantSetOfPolicy -ReportType Xml -Path C:\Temp\rsop-tier2.xml
Select-String -Path C:\Temp\rsop-tier2.xml -Pattern "SeDenyInteractiveLogonRight" -Context 0,4
```

## Validation & Outcome

- **Lateral Movement Containment:** Simulated credential-harvesting tests on Tier-2 endpoints failed to pivot to Tier-1 or Tier-0 hosts due to logon-right restrictions and unique LAPS local passwords.
- **Detection Coverage:** All synthetic Kerberoasting, `lsass` handle-access, and encoded PowerShell execution tests triggered alerts within 15 seconds of execution.
- **Noise Reduction:** Targeted Sysmon exclusions cut baseline daily workstation log volume by roughly 55% without dropping security-relevant process trees.
