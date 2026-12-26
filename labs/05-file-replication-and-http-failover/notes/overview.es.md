<div align="center">

# Laboratorio 5 - Sincronizacion y Alta Disponibilidad

### Practicas con Rsync, Heartbeat, Keepalived y Apache para servicios tolerantes a fallos.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Rsync-blue)
![Cluster](https://img.shields.io/badge/Cluster-Heartbeat-green)
![HA](https://img.shields.io/badge/HA-Keepalived-orange)
![Web](https://img.shields.io/badge/Web-Apache-D22128?logo=apache&logoColor=white)
![Topic](https://img.shields.io/badge/Topic-High%20Availability-purple)

</div>

---

## Descripcion

Este laboratorio documenta practicas de sincronizacion de archivos y alta disponibilidad en Linux. Se trabaja con sincronizacion entre servidores usando `rsync`, configuracion de cluster con Heartbeat y publicacion de un servicio HTTP altamente disponible con Apache y Keepalived.

## Practicas incluidas

| Practica | Tema | Objetivo |
| --- | --- | --- |
| Practica 1 | Rsync | Sincronizar carpetas entre dos servidores Linux |
| Practica 2 | Heartbeat | Configurar un cluster basico con nodos Linux |
| Practica 3 | Keepalived + Apache | Publicar un sitio HTTP con IP virtual de alta disponibilidad |

## How-To: usar el laboratorio

1. Prepara dos maquinas Ubuntu Server en la misma red.
2. Configura SSH entre ambos servidores.
3. Ejecuta primero la sincronizacion con `rsync`.
4. Continua con la configuracion del cluster.
5. Prueba failover apagando o deteniendo servicios en el nodo principal.

## Requisitos

- Dos servidores Ubuntu.
- Conectividad entre ambos nodos.
- Acceso `sudo`.
- SSH funcional.
- Apache instalado para la practica de alta disponibilidad HTTP.

## Comandos clave

```bash
rsync -az --delete origen/ usuario@servidor:/destino
ssh-keygen -t ed25519
ssh-copy-id usuario@IP_REMOTA
sudo apt-get install -y heartbeat
sudo apt-get install -y apache2 keepalived
sudo systemctl enable --now apache2
sudo systemctl restart keepalived
```

## Estructura del repositorio

```text
Laboratorio-5-Adrian-Alcantara/
├── Practica 1: Syncronizacion de carpetas con Rsync
├── Practica 2: Instalacion y configuracion del Cluster
├── Practica 3: Cluster de Alta Disponibilidad HTTP
└── README.md
```

## Resultado esperado

Al finalizar, el estudiante debe poder sincronizar datos entre servidores y comprender como funciona una IP virtual para mantener disponible un servicio aun si un nodo falla.
