<div align="center">

# Lab 8 - Docker, Portainer and WordPress

### Container practices in Ubuntu Server using Docker, Portainer and Docker Compose.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Engine-2496ED?logo=docker&logoColor=white)
![Portainer](https://img.shields.io/badge/Portainer-Management-blue)
![Compose](https://img.shields.io/badge/Docker%20Compose-WordPress-green)
![Topic](https://img.shields.io/badge/Topic-Containers-purple)

</div>

---

## Description

This lab introduces container management in Ubuntu Server. It includes installation of Docker Engine, deployment of Portainer for visual administration and publishing of WordPress using Docker Compose with MySQL database.

## Exercises

| Exercise | Topic | Objective |
| --- | --- | --- |
| Exercise 1 | Docker + NGINX | Install Docker and run a web container |
| Exercise 2 | Portainer | Manage Docker from a web interface |
| Exercise 3 | WordPress | Deploy WordPress with Docker Compose |

## How-To: use the lab

1. Prepare an Ubuntu Server VM.
2. Install Docker from the official repository.
3. Verify Docker with `docker version` and a test container.
4. Deploy Portainer to manage containers.
5. Use Docker Compose to bring up WordPress and MySQL.

## Requirements

- Ubuntu Server.
- `sudo` access.
- Internet to download images.
- Available ports for NGINX, Portainer and WordPress.

## Key commands

```bash
sudo apt update
sudo apt install -y ca-certificates curl gnupg lsb-release
sudo systemctl enable --now docker
sudo docker version
sudo docker run -d -p 80:80 nginx
sudo docker volume create portainer_data
docker-compose up -d
```

## Original repository layout

```text
Laboratorio-8-Adrian-Alcantara/
├── Practica 1 - Instalacion y configuracion de Docker
├── Practica 2 - Instalacion de Portainer
├── Practica 3 - Despliegue de contenedor de Wordpress utilizando Docker-Compose
└── README.md
```

## Expected result

Upon completion, the student should be able to install Docker, manage containers with Portainer and deploy a complete WordPress application using Docker Compose.
