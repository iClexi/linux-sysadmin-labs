<div align="center">

# Lab 3 - GRUB, Bash Scripting and SSH

### Exercises to manage boot, automate tasks and enable secure remote access in Ubuntu Server.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Boot](https://img.shields.io/badge/Boot-GRUB-blue)
![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?logo=gnubash&logoColor=white)
![Remote](https://img.shields.io/badge/Remote-OpenSSH-green)
![Topic](https://img.shields.io/badge/Topic-System%20Administration-purple)

</div>

---

## Description

This lab groups practices on GRUB configuration, shell scripting fundamentals and SSH configuration to manage Ubuntu Server remotely.

## Exercises

| Exercise | Topic | File |
| --- | --- | --- |
| Exercise 1 | Editing GRUB | `Practica 1 - Editando GRUB` |
| Exercise 2 | Bash scripting | `Practica 2 - Shell Scripting en Ubuntu Server` |
| Exercise 3 | SSH Configuration | `Practica 3 - Configuracion de SSH` |

## Work through the lab

1. Work within an Ubuntu Server VM.
2. Perform one practice at a time.
3. For GRUB, save changes and execute `update-grub`.
4. For scripts, assign permissions with `chmod +x` before executing.
5. For SSH, validate connectivity from the client machine before closing the current session.

## Requirements

- Ubuntu Server.
- Administrator Access
- Text editor like `nano`
- SSH client on the machine from which the connection will be made.

## Key commands

```bash
sudo nano /etc/default/grub
sudo update-grub
nano script.sh
chmod +x script.sh
./script.sh
sudo apt install -y openssh-server
sudo systemctl enable --now ssh
ssh usuario@IP_DEL_SERVIDOR
```

## Original repository layout

```text
Laboratorio-3-Adrian-Alcantara/
├── Practica 1 - Editando GRUB
├── Practica 2 - Shell Scripting en Ubuntu Server
├── Practica 3 - Configuracion de SSH
└── README.md
```

## Expected result

The student must understand how to modify boot parameters, create simple Bash scripts, and enable remote administration via SSH on a Linux server.
