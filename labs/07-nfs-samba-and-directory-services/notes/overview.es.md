<div align="center">

# Laboratorio 7 - Comparticion de Archivos y Dominio

### Practicas con NFS, Samba y Samba Active Directory Domain Controller para clientes Linux y Windows.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![FileShare](https://img.shields.io/badge/File%20Share-NFS-blue)
![Samba](https://img.shields.io/badge/Samba-Windows%20Compatible-green?logo=samba&logoColor=white)
![Domain](https://img.shields.io/badge/Domain-AD%20DC-orange)
![Topic](https://img.shields.io/badge/Topic-Network%20Storage-purple)

</div>

---

## Descripcion

Este laboratorio documenta servicios de comparticion de archivos y dominio en Linux. Incluye NFS para compartir carpetas entre sistemas Linux, Samba para compatibilidad con Windows y configuracion de Samba como controlador de dominio Active Directory.

## Practicas incluidas

| Practica | Tema | Objetivo |
| --- | --- | --- |
| Practica 1 | NFS | Compartir archivos entre servidores Linux |
| Practica 2 | Samba File Server | Crear recurso compartido compatible con Windows |
| Practica 3 | Samba AD DC | Crear controlador de dominio y unir cliente Windows |

## How-To: seguir el laboratorio

1. Prepara servidor y cliente en la misma red.
2. Asigna IPs estaticas o reservas DHCP confiables.
3. Ejecuta primero NFS para validar conectividad Linux-Linux.
4. Configura Samba y prueba acceso desde Windows.
5. Para AD DC, revisa DNS, hostname y puertos antes de unir clientes.

## Requisitos

- Ubuntu Server.
- Cliente Linux para NFS.
- Cliente Windows para Samba y dominio.
- Acceso `sudo`.
- Resolucion DNS correcta para la practica de dominio.

## Comandos clave

```bash
sudo apt install -y nfs-kernel-server
sudo exportfs -ra
sudo mount IP_SERVIDOR:/srv/nfs/OS3 /mnt/OS3
sudo apt install -y samba
sudo smbpasswd -a usuario
sudo systemctl enable --now smbd nmbd
sudo samba-tool domain provision
```

## Estructura del repositorio

```text
Laboratorio-7-Adrian-Alcantara/
├── Practica 1: Compartir archivos entre linux utilizando NFS
├── Practica 2: Creacion de fileserver compatible con Windows utilizando SAMBA
├── Practica 3: Creacion de controlador de Dominio con cliente Windows
└── README.md
```

## Resultado esperado

Al finalizar, el estudiante debe poder compartir archivos entre Linux, publicar carpetas accesibles desde Windows y comprender los pasos base para levantar un controlador de dominio con Samba.
