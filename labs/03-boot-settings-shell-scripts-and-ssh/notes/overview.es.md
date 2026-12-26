<div align="center">

# Laboratorio 3 - GRUB, Bash Scripting y SSH

### Practicas para administrar arranque, automatizar tareas y habilitar acceso remoto seguro en Ubuntu Server.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Boot](https://img.shields.io/badge/Boot-GRUB-blue)
![Shell](https://img.shields.io/badge/Shell-Bash-4EAA25?logo=gnubash&logoColor=white)
![Remote](https://img.shields.io/badge/Remote-OpenSSH-green)
![Topic](https://img.shields.io/badge/Topic-System%20Administration-purple)

</div>

---

## Descripcion

Este laboratorio agrupa practicas sobre configuracion de GRUB, fundamentos de shell scripting y configuracion de SSH para administrar Ubuntu Server de forma remota.

## Practicas incluidas

| Practica | Tema | Archivo |
| --- | --- | --- |
| Practica 1 | Edicion de GRUB | `Practica 1 - Editando GRUB` |
| Practica 2 | Bash scripting | `Practica 2 - Shell Scripting en Ubuntu Server` |
| Practica 3 | Configuracion SSH | `Practica 3 - Configuracion de SSH` |

## How-To: seguir el laboratorio

1. Trabaja dentro de una VM Ubuntu Server.
2. Realiza una practica a la vez.
3. Para GRUB, guarda cambios y ejecuta `update-grub`.
4. Para scripts, asigna permisos con `chmod +x` antes de ejecutar.
5. Para SSH, valida conectividad desde el equipo cliente antes de cerrar la sesion actual.

## Requisitos

- Ubuntu Server.
- Acceso de administrador.
- Editor de texto como `nano`.
- Cliente SSH en la maquina desde donde se hara la conexion.

## Comandos clave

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

## Estructura del repositorio

```text
Laboratorio-3-Adrian-Alcantara/
├── Practica 1 - Editando GRUB
├── Practica 2 - Shell Scripting en Ubuntu Server
├── Practica 3 - Configuracion de SSH
└── README.md
```

## Resultado esperado

El estudiante debe comprender como modificar parametros de arranque, crear scripts simples en Bash y habilitar administracion remota por SSH en un servidor Linux.
