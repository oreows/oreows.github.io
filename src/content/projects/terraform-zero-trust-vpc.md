---
title: "Terraform Multi-Tier AWS VPC & GuardDuty Pipeline"
subtitle: "Codifying least-privilege cloud networking, encrypted state, and automated security checks via Infrastructure as Code."
track: "cloud"
date: "2026"
role: "Cloud Infrastructure & IaC Engineering"
tags: ["Terraform", "AWS VPC", "IAM", "CloudTrail", "GitHub Actions", "Security"]
heroImage: "/images/diagrams/terraform-vpc-architecture.svg"
heroAlt: "Multi-tier AWS VPC architecture with public, private, and isolated data subnets"
draft: false
resources:
  - label: "Terraform VPC Module Source"
    url: "https://github.com/oreows"
    type: "GitHub"
  - label: "Cloud Architecture Walkthrough Deck"
    url: "/resume.pdf"
    type: "Deck"
---

## Problem Statement

Ad-hoc cloud provisioning through web consoles routinely leaves behind inconsistent CIDR allocations, overly permissive `0.0.0.0/0` ingress rules, unencrypted storage volumes, and missing audit trails. Recreating a clean sandbox environment for security or ML experiments becomes error-prone and slow.

## Infrastructure Design

I authored a modular Terraform blueprint deploying a defense-in-depth three-tier AWS Virtual Private Cloud across two availability zones:

- **Public Tier:** Application Load Balancer and managed NAT Gateways only—zero direct SSH (`22`) or RDP (`3389`) ingress exposed to the internet.
- **Private Application Tier:** Compute instances and containerized services routed outbound through NAT Gateways, accessible administratively via AWS Systems Manager Session Manager.
- **Isolated Data Tier:** Database and internal storage subnets with explicit route-table isolation and zero internet gateway routes.

```hcl
resource "aws_vpc_security_group_ingress_rule" "app_from_alb" {
  security_group_id            = aws_security_group.app_tier.id
  referenced_security_group_id = aws_security_group.alb.id
  from_port                    = 8080
  to_port                      = 8080
  ip_protocol                  = "tcp"
  description                  = "Allow application traffic strictly from the ALB security group"
}
```

## CI/CD Policy Guardrails

Every pull request triggers an automated validation pipeline before `terraform apply` can run:

1. `terraform fmt -check` and `terraform validate` enforce consistent syntax and schema correctness.
2. Static IaC scanning checks for unencrypted EBS/S3 resources, wildcard IAM actions, and open administrative ports.
3. VPC Flow Logs and CloudTrail multi-region logging ship automatically to an encrypted audit bucket with lifecycle retention.

## Outcome

- **Reproducibility:** Clean spin-up and teardown of the full multi-AZ topology completes in under 4 minutes.
- **Zero Public Admin Ports:** Replaced bastion SSH key management with IAM-authenticated Session Manager sessions logged in CloudTrail.
- **Reusable Blueprint:** Serves as the base networking module for subsequent cloud security and ML sandboxes.
