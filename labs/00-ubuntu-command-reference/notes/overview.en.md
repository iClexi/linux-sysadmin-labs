<div align="center">

# Essential Ubuntu Commands

### Survival kit to diagnose, manage and maintain Linux systems from terminal.

![Platform](https://img.shields.io/badge/Platform-Ubuntu-E95420?logo=ubuntu&logoColor=white)
![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?logo=gnubash&logoColor=white)
![Level](https://img.shields.io/badge/Level-Essential-blue)
![Use](https://img.shields.io/badge/Use-Administration-yellow)
![Topic](https://img.shields.io/badge/Topic-Linux%20Commands-purple)

</div>

---

## Description

This repository contains a quick guide of essential commands to work with Ubuntu/Linux. It is intended as a practical reference sheet for basic administration, system diagnosis, monitoring, networks, packages, permissions, services and common tasks from console.

The main file is:

```text
COMANDOS ESENCIALES
```

## Main content

| Area | Covers |
| --- | --- |
| Diagnosis | System, memory, disk and processes information |
| Network | Open ports, connectivity, interfaces and IPs |
| Packages | Installation, update and removal with APT |
| Files | Navigation, permissions, search and manipulation |
| Services | Review and control with systemctl |
| Security | Useful commands to check the system status |

## How-To: use this guide

1. Open the file `COMANDOS ESENCIALES`.
2. Look for the category you need.
3. Copy the corresponding command.
4. Run it in an Ubuntu terminal.
5. If the command modifies the system, review it before using it with `sudo`.

## Requirements

- Ubuntu Server or Desktop.
- Access to terminal.
- Administrator permissions for commands with `sudo`.
- Basic knowledge of Linux paths, users and services.

## Usage Examples

```bash
uname -a
free -h
df -h
top
sudo systemctl status ssh
```

## Good Exercises

- Run read commands first before making changes.
- Do not use `sudo` if it is not necessary.
- Document any important changes you make.
- Always verify the command output before proceeding.

## Author

Academic and practical repository for quick reference of Linux commands.
