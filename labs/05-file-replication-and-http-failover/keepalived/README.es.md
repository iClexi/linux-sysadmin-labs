<p align="right"><a href="README.md">English</a></p>

# Conmutación de HTTP con Keepalived

## 1. Comprobar los dos paquetes del nodo

Ejecuta `sudo apt install -y apache2 keepalived`. Ambos paquetes ya están al día en la máquina virtual. Si el servidor web sigue sin arrancar, revisa el registro del servicio antes de reinstalarlo.

![Comprobar los dos paquetes del nodo](images/check-apache-keepalived.png)

## 2. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](images/apache-cannot-bind-its-listening-socket.png)

## 3. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](images/address-on-the-first-host.png)

## 4. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](images/a-failed-startup-condition.png)

[Abrir la captura a tamaño completo](images/a-failed-startup-condition.png)

## 5. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Apuntes y comandos](commands.es.txt)

[Replicación y disponibilidad de servicios](../README.es.md) · [Colección](../../../README.es.md#file-replication-and-http-failover)
