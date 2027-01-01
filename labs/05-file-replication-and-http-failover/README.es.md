<p align="right"><a href="README.md">English</a></p>

# Replicación y disponibilidad de servicios

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

## Replicación de directorios con rsync

`lab01` y `lab02` representan las dos cuentas de prueba. Usa carpetas desechables. Simula la copia con `--dry-run` y comprueba la dirección antes de usar `--delete`.

### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](rsync/images/a-set-of-100-files.png)

### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `lab02@10.0.0.201:/home/lab02/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](rsync/images/the-rsync-source-and-destination.png)

### 3. Elegir el editor de la cuenta de sincronización

La primera edición abre un crontab vacío para la cuenta que ejecutará rsync. El menú `Choose 1-4 [1]` ofrece `/bin/nano` como primera opción. Comprueba el nombre de la cuenta antes de guardar el horario.

![Elegir el editor de la cuenta de sincronización](rsync/images/choose-crontab-editor.png)

### 4. Una sincronización por minuto

La entrada `* * * * * /home/lab01/sync.sh` programa el script cada minuto. La entrada por sí sola no demuestra que se haya ejecutado.

![Una sincronización por minuto](rsync/images/one-synchronization-per-minute.png)

### 5. Comprobar el contenido de la réplica

En el destino, `ls` muestra archivos numerados y un nombre parcialmente oculto. Con un solo listado no se puede saber cuándo llegó ese archivo ni si lo copió la tarea de cron. Para comprobar la réplica, guarda un listado del destino, crea en el origen un archivo de prueba como `replica-test.txt` y compara el listado después de la siguiente ejecución programada. Contrasta la hora con el registro de la tarea.

![Comprobar el contenido de la réplica](rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Apuntes y comandos](rsync/commands.es.txt) · [Guía del tema](rsync/README.es.md)

## Clúster de dos nodos con Heartbeat

Compara las dos direcciones fijas con la compartida. Una respuesta de la dirección compartida por sí sola no indica qué nodo contestó.

### 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](heartbeat/images/node-names-and-heartbeat-intervals.png)

### 2. Relacionar los nombres de los nodos con sus direcciones

En `/etc/hosts`, `10.0.0.201` corresponde al clon y `10.0.0.200` al primer nodo. Compara los nombres locales con las dos entradas `node` de Heartbeat. Oculté los nombres en las capturas.

![Relacionar los nombres de los nodos con sus direcciones](heartbeat/images/map-heartbeat-nodes.png)

### 3. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](heartbeat/images/shared-ip-address.png)

### 4. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](heartbeat/images/replies-resume-after-an-interruption.png)

### 5. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Apuntes y comandos](heartbeat/commands.es.txt) · [Guía del tema](heartbeat/README.es.md)

## Conmutación de HTTP con Keepalived

### 1. Comprobar los dos paquetes del nodo

Ejecuta `sudo apt install -y apache2 keepalived`. Ambos paquetes ya están al día en la máquina virtual. Si el servidor web sigue sin arrancar, revisa el registro del servicio antes de reinstalarlo.

![Comprobar los dos paquetes del nodo](keepalived/images/check-apache-keepalived.png)

### 2. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](keepalived/images/apache-cannot-bind-its-listening-socket.png)

### 3. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](keepalived/images/address-on-the-first-host.png)

### 4. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](keepalived/images/a-failed-startup-condition.png)

[Abrir la captura a tamaño completo](keepalived/images/a-failed-startup-condition.png)

### 5. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Apuntes y comandos](keepalived/commands.es.txt) · [Guía del tema](keepalived/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#file-replication-and-http-failover)
