<div align="center">

# Laboratorio 1 - Fundamentos de Administracion Linux

### Practicas basicas de Ubuntu Server: red, usuarios, grupos y permisos de archivos.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?logo=gnubash&logoColor=white)
![Network](https://img.shields.io/badge/Network-Netplan-blue)
![Users](https://img.shields.io/badge/Users-Linux%20Groups-green)
![Topic](https://img.shields.io/badge/Topic-System%20Administration-purple)

</div>

---

## Descripcion

Este laboratorio reune practicas introductorias de administracion en Ubuntu Server. Incluye configuracion de parametros de red, gestion de usuarios y grupos, y administracion de permisos con `chmod`, propietarios y grupos.

## Practicas incluidas

| Practica | Tema |
| --- | --- |
| Practica 2 | Configuracion de parametros de red con Netplan |
| Practica 3 | Gestion de usuarios y grupos en Linux |
| Practica 4 | Gestion de permisos de archivos y directorios |

## How-To: usar el repositorio

1. Abre el archivo de la practica que necesitas.
2. Lee los comentarios antes de ejecutar comandos.
3. Ejecuta los comandos en una maquina Ubuntu Server de laboratorio.
4. Valida el resultado con comandos como `ip a`, `id`, `groups` y `ls -l`.
5. Documenta capturas o evidencias si es una entrega academica.

## Requisitos

- Ubuntu Server.
- Usuario con permisos `sudo`.
- Terminal local o acceso SSH.
- Entorno de laboratorio o maquina virtual.

## Comandos clave

```bash
ip a
sudo nano /etc/netplan/50-cloud-init.yaml
sudo netplan apply
sudo adduser usuario
sudo usermod -aG sudo usuario
chmod 750 archivo
ls -l
```

## Estructura del repositorio

```text
Laboratorio-1-Adrian-Alcantara/
├── Laboratorio 1 Modulo 1.txt
├── Practica 2 - Configuracion de parametros de red
├── Practica 3 - Gestion de usuarios
├── Practica 4 - Gestion de Permisos de archivos
└── README.md
```

## Resultado esperado

Al completar el laboratorio, el estudiante debe poder configurar red basica, crear y administrar usuarios, manejar grupos y aplicar permisos correctos sobre archivos y carpetas en Linux.
