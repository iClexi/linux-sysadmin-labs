<div align="center">

# Lab 5 - Synchronization and High Availability

### Exercises with Rsync, Heartbeat, Keepalived and Apache for fault-tolerant services.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Rsync-blue)
![Cluster](https://img.shields.io/badge/Cluster-Heartbeat-green)
![HA](https://img.shields.io/badge/HA-Keepalived-orange)
![Web](https://img.shields.io/badge/Web-Apache-D22128?logo=apache&logoColor=white)
![Topic](https://img.shields.io/badge/Topic-High%20Availability-purple)

</div>

---

## Description

This lab documents exercises on file synchronization and high availability in Linux. It works with synchronization between servers using `rsync`, cluster configuration with Heartbeat and publishing a highly available HTTP service with Apache and Keepalived.

## Exercises

| Exercise | Topic | Objective |
| --- | --- | --- |
| Exercise 1 | Rsync | Synchronize folders between two Linux servers |
| Exercise 2 | Heartbeat | Configure a basic cluster with Linux nodes |
| Exercise 3 | Keepalived + Apache | Publish a HTTP site with a high availability virtual IP |

## How-To: use the lab

1. Prepare two Ubuntu Server machines on the same network.
2. Configure SSH between both servers.
3. Run the synchronization first with `rsync`.
4. Continue with the cluster configuration.
5. Test failover by shutting down or stopping services on the primary node.

## Requirements

- Two Ubuntu servers.
- Connectivity between both nodes.
- `sudo` access.
- Functional SSH.
- Apache installed for the HTTP high availability practice.

## Key commands

```bash
rsync -az --delete origen/ usuario@servidor:/destino
ssh-keygen -t ed25519
ssh-copy-id usuario@IP_REMOTA
sudo apt-get install -y heartbeat
sudo apt-get install -y apache2 keepalived
sudo systemctl enable --now apache2
sudo systemctl restart keepalived
```

## Original repository layout

```text
Laboratorio-5-Adrian-Alcantara/
├── Practica 1: Syncronizacion de carpetas con Rsync
├── Practica 2: Instalacion y configuracion del Cluster
├── Practica 3: Cluster de Alta Disponibilidad HTTP
└── README.md
```

## Expected result

At the end, the student should be able to synchronize data between servers and understand how a virtual IP works to keep a service available even if a node fails.
