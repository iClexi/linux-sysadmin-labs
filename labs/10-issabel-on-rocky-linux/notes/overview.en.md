<div align="center">

# Lab 10 - Issabel 5 on Rocky Linux

### Installation and configuration of an IP telephone system with SIP extensions and testing from a softphone.

![Platform](https://img.shields.io/badge/Platform-Rocky%20Linux-10B981?logo=rockylinux&logoColor=white)
![PBX](https://img.shields.io/badge/PBX-Issabel%205-blue)
![VoIP](https://img.shields.io/badge/VoIP-SIP%20%7C%20RTP-orange)
![Cloud](https://img.shields.io/badge/Cloud-DigitalOcean-0080FF?logo=digitalocean&logoColor=white)
![Topic](https://img.shields.io/badge/Topic-Telephony%20Server-purple)

</div>

---

## Description

This repository documents an installation and configuration practice of Issabel 5 on Rocky Linux in a cloud server. The guide includes system preparation, installation of the PBX, creation of SIP extensions, and validation from a softphone.

## Exercise included

| File | Topic |
| --- | --- |
| `Practica 1 - Instalacion y Configuracion de Issabel.md` | Installation of Issabel 5, initial configuration, SIP extensions, and testing |

## How-To: use the lab

1. Create a Rocky Linux server on DigitalOcean or an equivalent environment.
2. SSH into the server as `root` or with a user having `sudo` permissions.
3. Follow the main guide step by step.
4. Open the necessary ports for SIP and RTP.
5. Create extensions in Issabel.
6. Register the extensions from a softphone.
7. Make a test call between extensions.

## Requirements

- Rocky Linux.
- Server with a public IP or accessible network.
- SSH access.
- Web browser to access the Issabel panel.
- SIP-compatible softphone.
- SIP and RTP ports allowed in firewall.

## Common Ports

| Service | Port |
| --- | --- |
| SSH | 22/TCP |
| HTTP | 80/TCP |
| HTTPS | 443/TCP |
| SIP | 5060/UDP |
| RTP | 10000-20000/UDP |

## Key commands

```bash
ssh root@TU_IP_PUBLICA
yum update -y
hostnamectl set-hostname issabel.local
firewall-cmd --list-all
systemctl status asterisk
```

## Original repository layout

```text
Laboratorio-10-Adrian-Alcantara/
├── Practica 1 - Instalacion y Configuracion de Issabel.md
└── README.md
```

## Expected result

Upon completion, Issabel must be accessible via a browser, with SIP extensions created and properly registered in a softphone to make test calls.
