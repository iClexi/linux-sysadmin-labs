<div align="center">

# Lab 2 - Packages, Scheduled Tasks and Disks

### Linux administration practices with APT, cron, at, partitions and storage mounting.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Package](https://img.shields.io/badge/Packages-APT-blue)
![Automation](https://img.shields.io/badge/Automation-Cron%20%7C%20At-green)
![Storage](https://img.shields.io/badge/Storage-EXT4%20%7C%20Mount-orange)
![Topic](https://img.shields.io/badge/Topic-Linux%20Administration-purple)

</div>

---

## Description

This repository documents three administration practices in Ubuntu Server. The lab covers package management, task scheduling, and basic configuration of disks, partitions, and file systems.

## Exercises

| Exercise | Topic | Tools |
| --- | --- | --- |
| Exercise 1 | Package Management | `apt`, `apt-cache`, repositories |
| Exercise 2 | Scheduled Tasks | `cron`, `crontab`, `at` |
| Exercise 3 | Disks and Partitions | `lsblk`, `fdisk`, `mkfs.ext4`, `mount` |

## How-To: Run the Exercises

1. Use a lab Ubuntu Server VM.
2. Log in with a user that has administrative permissions.
3. Open each practice file in order.
4. Run the commands step by step.
5. Verify each result before moving to the next section.

## Requirements

- Ubuntu Server.
- `sudo` access.
- A secondary test disk for the partitioning practice.
- Packages `at` and basic system tools.

## Key commands

```bash
sudo apt update
sudo apt upgrade
apt-cache search bashtop
crontab -e
at now + 2 minutes
lsblk
sudo fdisk /dev/sdb
sudo mkfs.ext4 /dev/sdb1
sudo mount /dev/sdb1 /mnt
```

## Original repository layout

```text
Laboratorio-2-Adrian-Alcantara/
├── Practica 1 Laboratorio 2
├── Practica 2 Laboratorio 2
├── Practica 3 Laboratorio 2
└── README.md
```

## Expected result

Upon completion, the student should be able to install and remove packages, automate tasks with cron/at, and prepare additional storage in Linux using partitions and EXT4 formatting.
