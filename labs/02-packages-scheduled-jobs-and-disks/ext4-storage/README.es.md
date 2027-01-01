<p align="right"><a href="README.md">English</a></p>

# Particiones y montaje de un volumen ext4

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

[Volver al módulo 02](../README.es.md) · [Apuntes del módulo](../notes/overview.es.md)

## Crear un disco virtual vacío

### 1. Identificar el disco del sistema

Usé una máquina virtual de VirtualBox apagada. El disco del sistema Ubuntu ocupaba el puerto SATA 0 y tenía 25 GB. Consérvalo intacto y usa otro disco vacío para esta prueba.

![Identificar el disco del sistema](images/identify-the-system-disk.png)

### 2. Abrir la configuración de la máquina virtual

Abre la configuración de la máquina virtual y entra en **Almacenamiento** en la columna izquierda. La máquina de la captura usa la vista de experto.

![Abrir la configuración de la máquina virtual](images/open-the-vm-settings.png)

### 3. Localizar los controladores de almacenamiento

El controlador IDE contiene la imagen de la unidad óptica. El VDI de Ubuntu está en SATA.

![Localizar los controladores de almacenamiento](images/find-the-storage-controllers.png)

### 4. Elegir el tipo de unidad

Seleccioné SATA y abrí el menú para añadir una unidad. Elige **Disco duro** para abrir el selector de discos.

![Elegir el tipo de unidad](images/choose-hard-disk.png)

### 5. Iniciar el asistente de discos

En el selector de discos, usa Crear para generar una imagen nueva. La opción Añadir registraría una que ya existe.

![Iniciar el asistente de discos](images/start-the-disk-wizard.png)

### 6. Revisar el nombre y el tamaño propuestos

El asistente propone inicialmente 25 GB. Abre el selector de carpetas para dar al disco nuevo un nombre propio.

![Revisar el nombre y el tamaño propuestos](images/inspect-the-proposed-file-and-size.png)

### 7. Asignar nombre al nuevo VDI

Guardé el archivo nuevo como `DATA LAB 2.vdi`. El nombre permite distinguirlo de la imagen del sistema y del archivo anterior `DATA.vdi` que aparece en el selector.

![Asignar nombre al nuevo VDI](images/name-the-new-vdi.png)

### 8. Ajustar la capacidad virtual a 20 GB

Elige VDI y deja desmarcada la reserva anticipada de todo el espacio. Al finalizar se crea una imagen de tamaño dinámico.

![Ajustar la capacidad virtual a 20 GB](images/set-a-20-gb-virtual-capacity.png)

### 9. Verificar el medio recién creado

En la lista de discos sin conectar, la entrada nueva muestra 20 GB de capacidad virtual y apenas 2 MB ocupados en el anfitrión.

![Verificar el medio recién creado](images/verify-the-new-medium.png)

## Conectar el VDI al controlador correcto

### 10. Comprobar si el disco quedó conectado

Al volver al almacenamiento, en SATA solo aparece la imagen de Ubuntu. El VDI ya existe, pero aún falta conectarlo a la máquina.

![Comprobar si el disco quedó conectado](images/check-whether-the-disk-is-attached.png)

### 11. Detectar la primera conexión en IDE

La primera vez conecté `DATA LAB 2.vdi` en IDE, encima de la imagen óptica. El disco del sistema seguía en SATA. Corregí la conexión antes de arrancar.

![Detectar la primera conexión en IDE](images/notice-the-first-attachment-under-ide.png)

### 12. Confirmar la unidad seleccionada

Los atributos muestran el dispositivo primario 0 de IDE y un VDI de 20 GB. Comprueba estos datos antes de desconectar una unidad.

![Confirmar la unidad seleccionada](images/confirm-the-selected-device.png)

### 13. Desconectar la imagen nueva

Usé la opción **Quitar conexión** en el VDI de 20 GB. Así lo desconecté de IDE y conservé la imagen para volver a utilizarla.

![Desconectar la imagen nueva](images/detach-the-new-image.png)

### 14. Añadir el disco en SATA

Selecciona primero SATA y elige el disco duro en el menú para añadir unidades.

![Añadir el disco en SATA](images/add-a-disk-under-sata.png)

### 15. Seleccionar la imagen correcta

Había dos imágenes de 20 GB. Seleccioné `DATA LAB 2.vdi` por su nombre y pulsé **Elegir**.

![Seleccionar la imagen correcta](images/select-the-intended-image.png)

### 16. Guardar la configuración de dos discos

Los dos VDI ya aparecen bajo SATA. Confirma con Aceptar para aplicar el cambio.

![Guardar la configuración de dos discos](images/save-the-two-disk-layout.png)

### 17. Confirmar la asignación de los puertos

El resumen muestra Ubuntu en el puerto SATA 0 y el disco nuevo de 20 GB en el puerto SATA 1. La unidad óptica sigue en IDE.

![Confirmar la asignación de los puertos](images/verify-both-port-assignments.png)

## Identificar la nueva unidad en Ubuntu

### 18. Arrancar la máquina

Inicia la máquina tras comprobar el orden de los discos. VirtualBox empieza a cargar el sistema existente.

![Arrancar la máquina](images/boot-the-machine.png)

### 19. Iniciar sesión en Ubuntu Server

Inicié sesión en la instalación existente. La consola identificó Ubuntu 24.04.2 LTS y el kernel `6.8.0-60-generic`.

![Iniciar sesión en Ubuntu Server](images/sign-in-to-ubuntu-server.png)

### 20. Abrir la consola de administración

Cambié a `root`. En esta consola `~` equivale a `/root`, así que `~/DiscoLab` quedará dentro del directorio personal del administrador.

```bash
sudo su
```

![Abrir la consola de administración](images/open-the-administrator-shell.png)

### 21. Comparar sda y sdb

El disco `sda` de 25G contiene `/boot` y el volumen montado en `/`. El disco nuevo `sdb` de 20G aparece sin particiones. **Comprueba el dispositivo, el tamaño y los puntos de montaje en tu propia máquina antes de escribir.** Los nombres pueden variar.

```bash
lsblk
```

![Comparar sda y sdb](images/compare-sda-and-sdb.png)

### 22. Abrir el disco vacío en fdisk

Abrí el disco de prueba completo, `/dev/sdb`. El mensaje inicial indica que los cambios permanecen en memoria hasta que escriba la tabla de particiones.

```bash
fdisk /dev/sdb
```

![Abrir el disco vacío en fdisk](images/open-the-empty-disk-in-fdisk.png)

## Particionar el disco de 20 GiB

### 23. Revisar la tabla de particiones propuesta

Este disco no tiene una tabla de particiones reconocible. En esta máquina fdisk prepara una tabla de tipo DOS con MBR.

![Revisar la tabla de particiones propuesta](images/inspect-the-proposed-disk-label.png)

### 24. Solicitar una partición nueva

Escribe `n` en el indicador de órdenes. El menú ofrece particiones primarias y extendidas.

![Solicitar una partición nueva](images/request-a-new-partition.png)

### 25. Elegir una partición primaria

Escribe `p` y acepta el número de partición 1 con Intro. El dispositivo nuevo será `/dev/sdb1`.

![Elegir una partición primaria](images/choose-a-primary-partition.png)

### 26. Aceptar el sector inicial

Pulsa Intro para usar el sector inicial predeterminado, 2048.

![Aceptar el sector inicial](images/accept-the-first-sector.png)

### 27. Corregir la respuesta al pedir el último sector

Escribí `w` antes de tiempo, cuando `fdisk` aún pedía `Last sector`. La pregunta se repitió. Pulsé Intro para aceptar el último sector predeterminado, `41943039`, y reservé la orden de escritura para el indicador principal.

![Corregir la respuesta al pedir el último sector](images/correct-the-last-sector-entry.png)

### 28. Comprobar el tamaño de la partición

La partición Linux nueva ocupa 20 GiB. Comprueba el tamaño antes de guardar la tabla.

![Comprobar el tamaño de la partición](images/check-the-partition-size.png)

### 29. Guardar la tabla

Tras comprobar el disco y el tamaño, escribí `w` en `Command (m for help)`. La respuesta fue `The partition table has been altered.`

![Guardar la tabla](images/write-the-table.png)

### 30. Esperar a que el kernel vuelva a leer la tabla

La terminal informa de la relectura de la tabla y la sincronización del disco antes de devolver el control.

![Esperar a que el kernel vuelva a leer la tabla](images/wait-for-the-kernel-to-reread-the-table.png)

## Crear el sistema de archivos ext4

### 31. Formatear la partición nueva

**El formateo destruye los datos de la partición elegida.** Formateé la partición nueva `/dev/sdb1` del disco de prueba vacío. Comprueba el `1` final antes de continuar. La salida muestra el UUID del sistema de archivos.

```bash
mkfs.ext4 /dev/sdb1
```

![Formatear la partición nueva](images/partition-table-and-ext4-filesystem.png)

### 32. Localizar las copias del superbloque

El formateador enumera los bloques que contienen copias del superbloque de ext4.

![Localizar las copias del superbloque](images/locate-backup-superblocks.png)

### 33. Confirmar el fin del formateo

La escritura de las tablas de grupos, inodos, diario y metadatos debe finalizar. Cada línea termina en `done`.

![Confirmar el fin del formateo](images/confirm-that-formatting-completed.png)

## Montar la partición y crear un archivo

### 34. Crear el punto de montaje

Crea `DiscoLab` en el directorio personal de root. Conserva las mayúsculas en todos los comandos.

```bash
mkdir ~/DiscoLab
```

![Crear el punto de montaje](images/create-the-mount-point.png)

### 35. Montar el sistema de archivos

Indica primero la partición y después el directorio existente.

```bash
mount /dev/sdb1 ~/DiscoLab
```

![Montar el sistema de archivos](images/attach-the-filesystem.png)

### 36. Entrar en el directorio de montaje

Entra en el directorio antes de crear el archivo de prueba.

```bash
cd ~/DiscoLab
```

![Entrar en el directorio de montaje](images/enter-the-mounted-directory.png)

### 37. Crear un archivo de prueba vacío

El indicador ya muestra `~/DiscoLab`. Crea allí `volume-test.txt`.

```bash
touch volume-test.txt
```

![Crear un archivo de prueba vacío](images/a-file-written-to-the-mounted-volume.png)

### 38. Identificar el archivo junto a lost+found

El listado mostró `volume-test.txt` y `lost+found`, el directorio de recuperación creado por ext4. Usé esos dos nombres para la comparación posterior.

```bash
ls
```

![Identificar el archivo junto a lost+found](images/identify-the-file-beside-lost-found.png)

## Cambiar el punto de montaje y comprobar la persistencia

### 39. Salir del directorio montado

Después de repetir `cd ~/DiscoLab`, ejecuté `cd ~` para salir del volumen. Así evité que el directorio de trabajo de la consola impidiera el desmontaje.

```bash
cd ~/DiscoLab
cd ~
```

![Salir del directorio montado](images/leave-the-mounted-directory.png)

### 40. Detectar el error al escribir unmount

Probé `unmount ~/DiscoLab`. Ubuntu devolvió `Command 'unmount' not found` y sugirió `umount`.

![Detectar el error al escribir unmount](images/find-the-typo-in-unmount.png)

### 41. Desmontar con el comando corregido

Usé `umount` sin la primera `n`. La orden devolvió el control a la consola sin mostrar errores.

```bash
umount ~/DiscoLab
```

![Desmontar con el comando corregido](images/the-correct-unmount-command.png)

### 42. Montar la partición en otra ruta

Monté la misma partición `/dev/sdb1` en `/mnt` sin volver a formatearla. Comprueba que `/mnt` esté disponible antes de usarlo.

```bash
mount /dev/sdb1 /mnt
```

![Montar la partición en otra ruta](images/mount-the-partition-at-a-second-path.png)

### 43. Verificar el archivo tras volver a montar

Al listar `/mnt` volvieron a aparecer `volume-test.txt` y `lost+found`. El archivo de prueba se conservó al cambiar de punto de montaje. Comprobé su presencia por el nombre.

```bash
ls /mnt
```

![Verificar el archivo tras volver a montar](images/verify-the-file-after-remounting.png)

### 44. Consultar el orden de los comandos

El historial recoge el intento fallido con `unmount` y la corrección con `umount`. Las dos órdenes de montaje usan `/dev/sdb1`. La salida anterior de `ls /mnt` confirma el resultado.

```bash
history
```

![Consultar el orden de los comandos](images/review-the-recorded-command-order.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](commands.es.txt) · [Módulo 02](../README.es.md)

[Repositorios de APT y actualización de paquetes](../apt-repositories/README.es.md) · [Programación de procesos con cron y at](../cron-and-at/README.es.md)
