<p align="right"><a href="README.md">English</a></p>

# Replicación de directorios con rsync

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

`lab01` y `lab02` representan las dos cuentas de prueba. Usa carpetas desechables. Simula la copia con `--dry-run` y comprueba la dirección antes de usar `--delete`.

## 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](images/a-set-of-100-files.png)

## 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `lab02@10.0.0.201:/home/lab02/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](images/the-rsync-source-and-destination.png)

## 3. Elegir el editor de la cuenta de sincronización

La primera edición abre un crontab vacío para la cuenta que ejecutará rsync. El menú `Choose 1-4 [1]` ofrece `/bin/nano` como primera opción. Comprueba el nombre de la cuenta antes de guardar el horario.

![Elegir el editor de la cuenta de sincronización](images/choose-crontab-editor.png)

## 4. Una sincronización por minuto

La entrada `* * * * * /home/lab01/sync.sh` programa el script cada minuto. La entrada por sí sola no demuestra que se haya ejecutado.

![Una sincronización por minuto](images/one-synchronization-per-minute.png)

## 5. Comprobar el contenido de la réplica

En el destino, `ls` muestra archivos numerados y un nombre parcialmente oculto. Con un solo listado no se puede saber cuándo llegó ese archivo ni si lo copió la tarea de cron. Para comprobar la réplica, guarda un listado del destino, crea en el origen un archivo de prueba como `replica-test.txt` y compara el listado después de la siguiente ejecución programada. Contrasta la hora con el registro de la tarea.

![Comprobar el contenido de la réplica](images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Apuntes y comandos](commands.es.txt)

[Replicación y disponibilidad de servicios](../README.es.md) · [Colección](../../../README.es.md#file-replication-and-http-failover)
