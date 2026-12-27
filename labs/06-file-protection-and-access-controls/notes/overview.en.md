<div align="center">

# Lab 6 - Security in Linux

### Encryption practices, firewall, IDS Snort and 2FA authentication for SSH access.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Crypto](https://img.shields.io/badge/Crypto-GnuPG-blue)
![Firewall](https://img.shields.io/badge/Firewall-iptables%20%7C%20UFW-orange)
![IDS](https://img.shields.io/badge/IDS-Snort-red)
![Auth](https://img.shields.io/badge/Auth-2FA%20PAM-green)
![Topic](https://img.shields.io/badge/Topic-Linux%20Security-purple)

</div>

---

## Description

This lab is focused on practical security on Ubuntu Server. It includes file encryption with GnuPG, traffic control with `iptables` and UFW, traffic detection with Snort, and configuration of two-factor authentication for SSH using PAM and Google Authenticator.

## Exercises

| Exercise | Topic | Tools |
| --- | --- | --- |
| Exercise 1 | Encryption | GnuPG |
| Exercise 2 | Firewall | iptables, UFW |
| Exercise 3 | IDS | Snort |
| Exercise 4 | 2FA in SSH | PAM, Google Authenticator |

## How-To: run the lab

1. Use a lab Ubuntu Server VM.
2. Read each file before executing security rules.
3. In firewall practices, keep a console open in case you block SSH.
4. In 2FA, test a second connection before closing the current session.
5. Document the detection, blocking and authentication tests.

## Requirements

- Ubuntu Server.
- `sudo` access.
- Local network or test environment.
- SSH service installed.
- Special care when applying firewall rules.

## Key commands

```bash
sudo apt install -y gnupg2
sudo iptables -L INPUT -v -n --line-numbers
sudo ufw status verbose
sudo apt install -y snort
sudo snort -T -c /etc/snort/snort.conf
sudo apt install -y libpam-google-authenticator
google-authenticator
```

## Original repository layout

```text
Laboratorio-6-Adrian-Alcantara/
├── Practica 1 - Cifrado
├── Practica 2 - IP tables y ufw
├── Practica 3 - IDS Snort
├── Practica 4 - Configurar 2FA con google authenticator Modulo PAM para Acceso SSH
└── README.md
```

## Expected result

Upon completing the lab, the student should know how to encrypt information, apply firewall rules, detect traffic with an IDS, and strengthen SSH access with two-factor authentication.
