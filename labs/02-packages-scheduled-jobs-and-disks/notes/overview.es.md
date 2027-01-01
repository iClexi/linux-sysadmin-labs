<p align="right"><a href="overview.en.md">English</a></p>

# Paquetes, programación de procesos y almacenamiento

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

[Volver al módulo 02](../README.es.md)

## [Repositorios de APT y actualización de paquetes](../apt-repositories/README.es.md)

Los repositorios de Ubuntu respondieron mientras el PPA de Bashtop devolvía `404 Not Found` para `noble Release`. La purga del paquete dejó el repositorio configurado. Reinstalé Bashtop desde `noble/universe` de Ubuntu. Cancelé la siguiente purga con `n` y después la confirmé con `-y`. Al retirar el PPA desapareció el 404. APT siguió aplazando ocho actualizaciones por el despliegue gradual.

[Comandos](../apt-repositories/commands.es.txt)

## [Programación de procesos con cron y at](../cron-and-at/README.es.md)

El crontab de root programó el mantenimiento diario a las 23:00 y un reinicio los domingos a las 03:00. La grabación confirma el guardado y termina antes de que se ejecuten esas tareas. Para la prueba puntual, `at` aceptó la tarea 3 para las 21:51:00. El reloj marcaba las 21:51:15 y el siguiente `ls /tmp` ya no mostraba las entradas visibles al inicio. Es una evidencia indirecta de la limpieza. Para repetir la prueba usa el ejemplo que guarda la hora. Nunca repitas el borrado en un sistema compartido.

[Comandos](../cron-and-at/commands.es.txt)

## [Particiones y montaje de un volumen ext4](../ext4-storage/README.es.md)

Pasé el VDI vacío de 20 GB de IDE al puerto SATA 1. El disco del sistema de 25 GB quedó en el puerto 0. Revisé `lsblk` antes de usar `fdisk /dev/sdb`. Al escribir `w` demasiado pronto se repitió la pregunta sobre el último sector. Acepté el valor predeterminado con Intro y guardé la tabla con `w` en el indicador de órdenes. Formateé solo `/dev/sdb1`. Tras corregir `unmount` por `umount`, monté la misma partición en `/mnt`. Volvieron a aparecer `volume-test.txt` y `lost+found`.

[Comandos](../ext4-storage/commands.es.txt)

### Comprobaciones adicionales de los apuntes

La grabación no muestra `fdisk -l`, `blkid /dev/sdb1`, `df -h ~/DiscoLab`, `df -h /mnt` ni `cat /mnt/volume-test.txt`. Usa cada comprobación con `df` solo mientras la partición esté montada en esa ruta. El archivo creado con `touch` puede estar vacío.
