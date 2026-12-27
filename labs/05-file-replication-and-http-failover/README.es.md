<p align="right"><a href="README.md">English</a></p>

# Replicación y disponibilidad de servicios

## Replicación de directorios con rsync

#### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](rsync/images/a-set-of-100-files.png)

#### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `holi@10.0.0.201:/home/holi/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](rsync/images/the-rsync-source-and-destination.png)

#### 3. Una sincronización por minuto

La entrada `* * * * * /home/michael20250845/sync.sh` ejecuta el script cada minuto.

![Una sincronización por minuto](rsync/images/one-synchronization-per-minute.png)

#### 4. Archivo nuevo en la réplica

El segundo `ls` en el destino muestra `adrianmambru.txt` junto a los archivos numerados. El archivo se acababa de crear en el servidor de origen.

![Archivo nuevo en la réplica](rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Comandos](rsync/commands.es.txt)

## Clúster de dos nodos con Heartbeat

#### 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](heartbeat/images/shared-ip-address.png)

#### 3. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](heartbeat/images/replies-resume-after-an-interruption.png)

#### 4. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Comandos](heartbeat/commands.es.txt)

## Conmutación de HTTP con Keepalived

#### 1. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 2. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](keepalived/images/address-on-the-first-host.png)

#### 3. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](keepalived/images/a-failed-startup-condition.png)

#### 4. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Comandos](keepalived/commands.es.txt)
