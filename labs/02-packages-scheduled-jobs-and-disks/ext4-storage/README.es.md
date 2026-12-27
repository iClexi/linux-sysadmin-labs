<p align="right"><a href="README.md">English</a></p>

# Particiones y montaje de un volumen ext4

#### 1. Tabla de particiones y sistema de archivos ext4

La VM informa de una partición nueva de 20 GiB. Tras escribir la tabla con `fdisk`, `mkfs.ext4 /dev/sdb1` crea el sistema de archivos. El formateo sustituye el contenido de la partición elegida.

![Tabla de particiones y sistema de archivos ext4](images/partition-table-and-ext4-filesystem.png)

#### 2. Escritura de un archivo en el volumen montado

`mount /dev/sdb1 ~/DiscoAdrian` monta el disco. Tras `touch AdrianAlcantara.txt`, el listado muestra el archivo nuevo junto a `lost+found`.

![Escritura de un archivo en el volumen montado](images/a-file-written-to-the-mounted-volume.png)

#### 3. Corrección del comando de desmontaje

El historial conserva un error útil. Falló `unmount` y se usó `umount ~/DiscoAdrian`. Las dos últimas comprobaciones fueron `mount /dev/sdb1 /mnt` y `ls /mnt`.

![Corrección del comando de desmontaje](images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](commands.es.txt)
