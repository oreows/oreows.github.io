---
title: "Example CTF Write-up Template (Draft)"
subtitle: "Packet forensics and credential extraction walkthrough (set draft: false when ready to publish)."
event: "Sample Collegiate CTF"
category: "Network Forensics"
date: "2026"
role: "Forensics & Blue Team"
tags: ["Wireshark", "PCAP", "Python", "Forensics"]
draft: true
resources:
  - label: "Solve Script"
    url: "https://github.com/oreows"
    type: "GitHub"
---

## Challenge Overview

This file is an unpublished template (`draft: true`). When you publish your first real CTF write-up with `draft: false`, the CTF Write-Ups section will automatically list it on `/research/` and link here.

## Methodology

1. Inspect protocol hierarchy in Wireshark (`Statistics -> Protocol Hierarchy`).
2. Extract anomalous payloads or carved HTTP objects.
3. Automate decoding with a short Python script.

```python
# Example decode stub
data = b"sample"
print(data.decode("utf-8"))
```
