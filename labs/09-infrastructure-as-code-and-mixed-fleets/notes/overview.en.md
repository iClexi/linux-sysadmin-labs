<div align="center">

# Lab 9 - Webmin, Terraform and Ansible

### Browser-based server administration, infrastructure as code and automation with Ansible.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Webmin](https://img.shields.io/badge/Admin-Webmin-blue)
![Terraform](https://img.shields.io/badge/IaC-Terraform-844FBA?logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Automation-Ansible-EE0000?logo=ansible&logoColor=white)
![Cloud](https://img.shields.io/badge/Cloud-DigitalOcean-0080FF?logo=digitalocean&logoColor=white)
![Topic](https://img.shields.io/badge/Topic-DevOps-purple)

</div>

---

## Description

This lab combines server administration with deployment and automation. It covers installing Webmin, provisioning a DigitalOcean VM with Terraform, installing Ansible, running ad hoc commands and writing playbooks for Linux and Windows.

## Exercises

| Exercise | Topic | Tools |
| --- | --- | --- |
| Exercise 1 | Webmin | Server administration in the browser |
| Exercise 2 | Terraform | A DigitalOcean VM provisioned as code |
| Exercise 3 | Ansible | Installation and initial configuration |
| Exercise 4 | Ad hoc commands | One-off remote execution |
| Exercise 5 | Playbooks | Repeatable automation |

## Work through the lab

1. Prepare an Ubuntu Server VM as the control node.
2. Install Webmin and verify access from a browser.
3. Configure Terraform with a DigitalOcean token.
4. Install Ansible and prepare a host inventory.
5. Try ad hoc commands before moving on to playbooks.

## Requirements

- Ubuntu Server.
- `sudo` access.
- A DigitalOcean account and token.
- Linux and Windows clients for Ansible.
- SSH enabled on the Linux hosts.
- WinRM or an equivalent configuration on the Windows hosts.

## Key commands

```bash
sudo apt update && sudo apt upgrade -y
wget https://www.webmin.com/download/deb/webmin-current.deb
sudo dpkg -i webmin-current.deb
terraform init
terraform apply
sudo apt install -y ansible sshpass
ansible all -m ping
ansible-playbook playbook.yml
```

## Original repository layout

```text
Laboratorio-9-Adrian-Alcantara/
├── Practica 1 Instalacion de Webmin
├── Practica 2 Desplieque de una VM con terraform en digital Ocean
├── Practica 3 - Instalacion de Ansible
├── Practica 4 - Comandos Ad-Hoc
├── Practica 5 - Playbooks
└── README.md
```

## Expected result

After completing the lab, you should be able to administer a server with Webmin, provision infrastructure with Terraform and automate tasks using Ansible ad hoc commands and playbooks.
