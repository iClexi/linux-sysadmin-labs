<p align="right"><a href="README.md">English</a></p>

# Paquetes, programación de procesos y almacenamiento

## Repositorios de APT y actualización de paquetes

#### 1. El repositorio de Noble devuelve HTTP 404

`apt update` alcanza los repositorios de Ubuntu, pero el PPA de Bashtop devuelve `404 Not Found` para Noble. El fallo corresponde a una fuente concreta.

![El repositorio de Noble devuelve HTTP 404](apt-repositories/images/noble-repository-returns-http-404.png)

#### 2. Búsqueda del paquete después de desinstalarlo

`apt-cache search bashtop` todavía muestra el paquete aunque ejecutar `bashtop` devuelve `command not found`. Que el paquete aparezca en la búsqueda no demuestra que esté instalado.

![Búsqueda del paquete después de desinstalarlo](apt-repositories/images/package-search-after-removal.png)

#### 3. Retirada del PPA de Bashtop

Se ejecuta `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifica la fuente de Noble y elimina la entrada correspondiente.

![Retirada del PPA de Bashtop](apt-repositories/images/removal-of-the-bashtop-ppa.png)

#### 4. Ocho actualizaciones aplazadas por la distribución gradual

`apt list --upgradable` enumera ocho paquetes. Después, `apt upgrade` informa que se aplazaron por la distribución gradual. Es un resultado distinto del error del PPA.

![Ocho actualizaciones aplazadas por la distribución gradual](apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](apt-repositories/commands.es.txt)

## Programación de procesos con cron y at

#### 1. Mantenimiento diario a las 23:00

La entrada `0 23 * * * apt update && apt upgrade -y` programa la actualización diaria a las 23:00. El segundo comando depende de que el primero termine correctamente.

![Mantenimiento diario a las 23:00](cron-and-at/images/daily-maintenance-at-23-00.png)

#### 2. Crontab guardado y disponibilidad de at

La terminal confirma que se instaló el nuevo crontab. `apt install at -y` informa que ya estaba instalada la versión disponible más reciente de `at`.

![Crontab guardado y disponibilidad de at](cron-and-at/images/crontab-saved-and-at-installed.png)

#### 3. Proceso de una sola ejecución y hora programada

`at now + 1 minute` acepta la tarea 3 y avisa que usará `/bin/sh`. Después se compara `date` con la hora programada y se ejecuta `ls /tmp`. La limpieza de esta VM borra archivos temporales. Evita repetirla en un equipo compartido.

![Proceso de una sola ejecución y hora programada](cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](cron-and-at/commands.es.txt)

## Particiones y montaje de un volumen ext4

#### 1. Tabla de particiones y sistema de archivos ext4

La VM informa de una partición nueva de 20 GiB. Tras escribir la tabla con `fdisk`, `mkfs.ext4 /dev/sdb1` crea el sistema de archivos. El formateo sustituye el contenido de la partición elegida.

![Tabla de particiones y sistema de archivos ext4](ext4-storage/images/partition-table-and-ext4-filesystem.png)

#### 2. Escritura de un archivo en el volumen montado

`mount /dev/sdb1 ~/DiscoAdrian` monta el disco. Tras `touch AdrianAlcantara.txt`, el listado muestra el archivo nuevo junto a `lost+found`.

![Escritura de un archivo en el volumen montado](ext4-storage/images/a-file-written-to-the-mounted-volume.png)

#### 3. Corrección del comando de desmontaje

El historial conserva un error útil. Falló `unmount` y se usó `umount ~/DiscoAdrian`. Las dos últimas comprobaciones fueron `mount /dev/sdb1 /mnt` y `ls /mnt`.

![Corrección del comando de desmontaje](ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](ext4-storage/commands.es.txt)
