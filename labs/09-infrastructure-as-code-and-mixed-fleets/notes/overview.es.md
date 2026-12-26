<div align="center">

# Laboratorio 9 - Webmin, Terraform y Ansible

### Practicas de administracion web, infraestructura como codigo y automatizacion con Ansible.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Webmin](https://img.shields.io/badge/Admin-Webmin-blue)
![Terraform](https://img.shields.io/badge/IaC-Terraform-844FBA?logo=terraform&logoColor=white)
![Ansible](https://img.shields.io/badge/Automation-Ansible-EE0000?logo=ansible&logoColor=white)
![Cloud](https://img.shields.io/badge/Cloud-DigitalOcean-0080FF?logo=digitalocean&logoColor=white)
![Topic](https://img.shields.io/badge/Topic-DevOps-purple)

</div>

---

## Descripcion

Este laboratorio combina administracion de servidores con herramientas de automatizacion y despliegue. Incluye instalacion de Webmin, creacion de una VM en DigitalOcean usando Terraform, instalacion de Ansible, comandos ad-hoc y playbooks para Linux y Windows.

## Practicas incluidas

| Practica | Tema | Herramientas |
| --- | --- | --- |
| Practica 1 | Webmin | Administracion web del servidor |
| Practica 2 | Terraform | VM en DigitalOcean con infraestructura como codigo |
| Practica 3 | Ansible | Instalacion y configuracion base |
| Practica 4 | Comandos ad-hoc | Ejecucion remota puntual |
| Practica 5 | Playbooks | Automatizacion repetible |

## How-To: seguir el laboratorio

1. Prepara una VM Ubuntu Server como nodo de control.
2. Instala Webmin y valida acceso por navegador.
3. Configura Terraform con un token de DigitalOcean.
4. Instala Ansible y prepara inventario de hosts.
5. Ejecuta comandos ad-hoc antes de avanzar a playbooks.

## Requisitos

- Ubuntu Server.
- Acceso `sudo`.
- Cuenta y token de DigitalOcean para Terraform.
- Clientes Linux y Windows para Ansible.
- SSH habilitado en hosts Linux.
- WinRM o configuracion compatible en hosts Windows.

## Comandos clave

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

## Estructura del repositorio

```text
Laboratorio-9-Adrian-Alcantara/
├── Practica 1 Instalacion de Webmin
├── Practica 2 Desplieque de una VM con terraform en digital Ocean
├── Practica 3 - Instalacion de Ansible
├── Practica 4 - Comandos Ad-Hoc
├── Practica 5 - Playbooks
└── README.md
```

## Resultado esperado

Al finalizar, el estudiante debe poder administrar un servidor con Webmin, provisionar infraestructura con Terraform y automatizar tareas con Ansible usando comandos ad-hoc y playbooks.
