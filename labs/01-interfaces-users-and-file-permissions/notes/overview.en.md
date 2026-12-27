<div align="center">

# Lab 1 - Fundamentals of Linux Administration

### Basic Exercises of Ubuntu Server: network, users, groups and file permissions.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?logo=gnubash&logoColor=white)
![Network](https://img.shields.io/badge/Network-Netplan-blue)
![Users](https://img.shields.io/badge/Users-Linux%20Groups-green)
![Topic](https://img.shields.io/badge/Topic-System%20Administration-purple)

</div>

---

## Description

This introduction to Ubuntu Server covers network setup, local users and groups, and file permissions with `chmod`, owners and groups.

## Exercises

| Exercise | Topic |
| --- | --- |
| Exercise 2 | Network parameter configuration with Netplan |
| Exercise 3 | User and group management in Linux |
| Exercise 4 | File and directory permission management |

## Using these notes

1. Open the exercise file you need.
2. Read the comments before executing commands.
3. Execute the commands on a lab Ubuntu Server machine.
4. Validate the result with commands like `ip a`, `id`, `groups` and `ls -l`.
5. Document screenshots or evidence if it's an academic submission.

## Requirements

- Ubuntu Server.
- User with `sudo` permissions.
- Local terminal or SSH access.
- Lab environment or virtual machine.

## Key commands

```bash
ip a
sudo nano /etc/netplan/50-cloud-init.yaml
sudo netplan apply
sudo adduser usuario
sudo usermod -aG sudo usuario
chmod 750 archivo
ls -l
```

## Original repository layout

```text
Laboratorio-1-Adrian-Alcantara/
├── Laboratorio 1 Modulo 1.txt
├── Practica 2 - Configuracion de parametros de red
├── Practica 3 - Gestion de usuarios
├── Practica 4 - Gestion de Permisos de archivos
└── README.md
```

## Expected result

Upon completing the lab, the student should be able to configure basic network, create and manage users, handle groups, and apply correct permissions on files and folders in Linux.
