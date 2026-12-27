<p align="right"><a href="README.md">English</a></p>

# Replicación de directorios con rsync

#### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](images/a-set-of-100-files.png)

#### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `holi@10.0.0.201:/home/holi/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](images/the-rsync-source-and-destination.png)

#### 3. Una sincronización por minuto

La entrada `* * * * * /home/michael20250845/sync.sh` ejecuta el script cada minuto.

![Una sincronización por minuto](images/one-synchronization-per-minute.png)

#### 4. Archivo nuevo en la réplica

El segundo `ls` en el destino muestra `adrianmambru.txt` junto a los archivos numerados. El archivo se acababa de crear en el servidor de origen.

![Archivo nuevo en la réplica](images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Comandos](commands.es.txt)
