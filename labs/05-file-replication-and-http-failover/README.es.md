<p align="right"><a href="README.md">English</a></p>

# Replicación y disponibilidad de servicios

## Replicación de directorios con rsync

Los dos servidores Ubuntu se comunican por SSH. El directorio de origen contiene 100 archivos de prueba. La opción `--delete` de `rsync` también propaga las eliminaciones al destino.

[Video](https://youtu.be/Kh-dhhee4X4) · [Comandos](rsync/commands.es.txt)

## Clúster de dos nodos con Heartbeat

Heartbeat supervisa la disponibilidad de dos nodos. Los nombres registrados en la configuración del clúster determinan qué equipo puede asumir la dirección compartida.

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Comandos](heartbeat/commands.es.txt)

## Conmutación de HTTP con Keepalived

Keepalived ofrece a los clientes una sola dirección para el servicio HTTP. Los dos equipos tienen direcciones propias y prioridades VRRP distintas.

[Video](https://youtu.be/yE9frwjjyFg) · [Comandos](keepalived/commands.es.txt)
