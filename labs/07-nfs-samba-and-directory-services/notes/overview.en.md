<div align="center">

# Lab 7 - File Sharing and Domain

### Exercises with NFS, Samba and Samba Active Directory Domain Controller for Linux and Windows clients.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![FileShare](https://img.shields.io/badge/File%20Share-NFS-blue)
![Samba](https://img.shields.io/badge/Samba-Windows%20Compatible-green?logo=samba&logoColor=white)
![Domain](https://img.shields.io/badge/Domain-AD%20DC-orange)
![Topic](https://img.shields.io/badge/Topic-Network%20Storage-purple)

</div>

---

## Description

This lab documents file sharing and domain services in Linux. It includes NFS for sharing folders between Linux systems, Samba for compatibility with Windows, and Samba configuration as an Active Directory Domain Controller.

## Exercises

| Exercise | Topic | Objective |
| --- | --- | --- |
| Exercise 1 | NFS | Share files between Linux servers |
| Exercise 2 | Samba File Server | Create a shared resource compatible with Windows |
| Exercise 3 | Samba AD DC | Create a domain controller and join a Windows client |

## Work through the lab

1. Prepare the server and client on the same network.
2. Assign static IPs or reliable DHCP reservations.
3. Run NFS first to validate Linux-Linux connectivity.
4. Configure Samba and test access from Windows.
5. For AD DC, check DNS, hostname, and ports before joining clients.

## Requirements

- Ubuntu Server.
- Linux client for NFS.
- Windows client for Samba and domain.
- `sudo` access.
- Correct DNS resolution for the domain practice.

## Key commands

```bash
sudo apt install -y nfs-kernel-server
sudo exportfs -ra
sudo mount IP_SERVIDOR:/srv/nfs/OS3 /mnt/OS3
sudo apt install -y samba
sudo smbpasswd -a usuario
sudo systemctl enable --now smbd nmbd
sudo samba-tool domain provision
```

## Original repository layout

```text
Laboratorio-7-Adrian-Alcantara/
├── Practica 1: Compartir archivos entre linux utilizando NFS
├── Practica 2: Creacion de fileserver compatible con Windows utilizando SAMBA
├── Practica 3: Creacion de controlador de Dominio con cliente Windows
└── README.md
```

## Expected result

At the end, the student must be able to share files between Linux, publish accessible folders from Windows, and understand the basic steps to set up a domain controller with Samba.
