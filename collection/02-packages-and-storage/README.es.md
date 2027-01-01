<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 3 de 8** · [Índice](../../README.es.md) · [Siguiente · Servicios y contenedores](../03-services-and-containers/README.es.md)

<a id="packages-scheduled-jobs-and-disks"></a>

## Paquetes, programación de procesos y almacenamiento

[Abrir el módulo 02](../../labs/02-packages-scheduled-jobs-and-disks/README.es.md) · [Apuntes del módulo](../../labs/02-packages-scheduled-jobs-and-disks/notes/overview.es.md)

### Repositorios de APT y actualización de paquetes

#### Interpretar los dos avisos de APT

##### 1. Abrir una consola de administrador

Abrí una consola de administrador en una máquina virtual de prueba con Ubuntu Server. Comprueba el equipo y la cuenta antes de modificar paquetes u orígenes.

```bash
sudo su
```

![Abrir una consola de administrador](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-a-root-shell.png)

##### 2. Actualizar los índices de paquetes

Actualicé los índices. Los servidores de Ubuntu respondieron para `noble`, `noble-updates`, `noble-backports` y `noble-security`.

```bash
apt update
```

![Actualizar los índices de paquetes](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/refresh-the-package-indexes.png)

##### 3. Localizar la URL que falla

La línea `Err:6` identifica el PPA de Bashtop. La petición de `noble Release` devolvió `404 Not Found`.

![Localizar la URL que falla](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

##### 4. Ver por qué APT desactiva el origen

APT indica que el repositorio carece del archivo `Release`. Por defecto desactiva las actualizaciones desde ese origen. Mantuve la verificación activa y busqué la entrada.

![Ver por qué APT desactiva el origen](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-why-apt-disables-the-source.png)

##### 5. Consultar la actualización propuesta

Pedí la actualización con los índices disponibles. APT leyó las listas de paquetes y calculó las dependencias.

```bash
apt upgrade
```

![Consultar la actualización propuesta](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-proposed-upgrade.png)

##### 6. Reconocer el despliegue gradual

APT aplazó ocho paquetes, entre ellos `openssh-client`, por el despliegue gradual. Anoté la cifra para compararla con el resultado tras retirar el PPA.

![Reconocer el despliegue gradual](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/spot-the-phased-rollout.png)

#### Localizar el archivo de cada repositorio

##### 7. Localizar el archivo de orígenes de Ubuntu

En esta máquina, `/etc/apt/sources.list` remite a `/etc/apt/sources.list.d/ubuntu.sources`. Ese archivo contiene las entradas de Ubuntu.

```bash
cat /etc/apt/sources.list
```

![Localizar el archivo de orígenes de Ubuntu](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-ubuntu-sources-file.png)

##### 8. Reconocer el error de ruta

Probé `cat /etc/apt/sources.list/*` y recibí `Not a directory`. Había tratado el archivo como directorio y faltaba la terminación `.d`.

![Reconocer el error de ruta](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/recognize-a-file-path-error.png)

##### 9. Identificar el PPA por su URI

Añadí `.d` y leí los archivos del directorio. La URI de Launchpad, la distribución `noble` y el componente `main` identifican el origen de Bashtop que falló.

```bash
cat /etc/apt/sources.list.d/*
```

![Identificar el PPA por su URI](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/match-the-ppa-by-uri.png)

##### 10. Revisar el repositorio principal de Ubuntu

El archivo de Ubuntu incluye `noble`, `noble-updates` y `noble-backports`. El campo `Signed-By` apunta al llavero de Ubuntu.

![Revisar el repositorio principal de Ubuntu](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-ubuntu-archive-entry.png)

##### 11. Identificar el origen de seguridad

La entrada `noble-security` usa `security.ubuntu.com`. Consérvala.

![Identificar el origen de seguridad](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-security-suite.png)

##### 12. Interpretar el error de directorio

Después probé `cat /etc/apt/sources.list.d/` sin indicar un archivo. Al ver `Is a directory`, cambié a `ls` para consultar los nombres.

![Interpretar el error de directorio](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-directory-error.png)

##### 13. Encontrar el archivo del PPA

El PPA está en `bashtop-monitor-ubuntu-bashtop-noble.sources`. Ubuntu guarda sus propios orígenes por separado.

```bash
ls /etc/apt/sources.list.d/
```

![Encontrar el archivo del PPA](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/find-the-exact-ppa-filename.png)

#### Quitar el paquete y revisar el origen

##### 14. Purgar la copia instalada

En la máquina de prueba purgué Bashtop con confirmación automática. APT mostró `Removing bashtop (0.9.25-1)` y calculó que liberaría 255 kB. Revisa la lista de paquetes antes de usar `-y` en otro equipo.

```bash
apt purge bashtop -y
```

![Purgar la copia instalada](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/purge-the-installed-copy.png)

##### 15. Comprobar qué archivo permanece

Volví a listar el directorio. El archivo `.sources` de Bashtop seguía allí tras la purga. La aplicación se había eliminado y el PPA seguía configurado.

```bash
ls /etc/apt/sources.list.d/
```

![Comprobar qué archivo permanece](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-which-file-remains.png)

##### 16. Probar el comando eliminado

La consola devuelve `Command 'bashtop' not found` y propone opciones de instalación.

```bash
bashtop
```

![Probar el comando eliminado](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/try-the-removed-command.png)

##### 17. Confirmar el estado del paquete

Repetí `apt purge bashtop`. APT indicó `Package 'bashtop' is not installed, so not removed` y siguió mostrando `python3-psutil` como dependencia en desuso.

![Confirmar el estado del paquete](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-package-state.png)

#### Instalar Bashtop desde Ubuntu

##### 18. Buscar en la caché de paquetes

La búsqueda aún devolvía `bashtop`, `bpytop` y `btop`. La caché muestra paquetes disponibles incluso después de desinstalarlos. Elegí `bashtop` para comprobar de dónde se descargaba.

```bash
apt-cache search bashtop
```

![Buscar en la caché de paquetes](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

##### 19. Comprobar el origen de la descarga

La línea `Get:1` muestra una descarga de 55,5 kB desde `do.archive.ubuntu.com`, sección `noble/universe`. Ubuntu ofrece la versión 0.9.25-1.

```bash
apt install bashtop
```

![Comprobar el origen de la descarga](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-download-source.png)

##### 20. Seguir la configuración del paquete

APT desempaquetó y configuró Bashtop. Las últimas líneas indican que el kernel estaba actualizado y que ningún servicio necesitaba reiniciarse.

![Seguir la configuración del paquete](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/follow-package-configuration.png)

#### Interpretar el monitor de recursos

##### 21. Ejecutar el programa instalado

Ejecuté la misma orden que había fallado tras la purga. Esta vez se abrió el monitor.

```bash
bashtop
```

![Ejecutar el programa instalado](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/run-the-installed-program.png)

##### 22. Observar el inicio del monitor

La pantalla de inicio muestra la creación del coproceso de `psutil`.

![Observar el inicio del monitor](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/watch-the-monitor-initialize.png)

##### 23. Consultar la carga por núcleo

El panel superior separa los dos núcleos virtuales y muestra al lado los promedios de carga.

![Consultar la carga por núcleo](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-cpu-load-by-core.png)

##### 24. Comparar memoria y almacenamiento

Bashtop muestra 1,92 GiB de RAM y un volumen raíz de 11,1 GiB. Las barras de cada disco indican el espacio usado y libre.

![Comparar memoria y almacenamiento](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/compare-memory-and-storage.png)

##### 25. Consultar el tráfico de red

En `enp0s3` la descarga era de 1,00 KiB/s y el total recibido alcanzaba 5,25 MiB. Compara la velocidad del momento con el total acumulado.

![Consultar el tráfico de red](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-network-traffic.png)

##### 26. Leer la tabla de procesos

El panel derecho muestra el PID, el programa, los argumentos, el usuario y el consumo de cada proceso.

![Leer la tabla de procesos](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-process-table.png)

##### 27. Abrir el proceso de Bashtop

Seleccioné el PID 1841 de esta máquina. El panel de detalle muestra `bash /usr/bin/bashtop`, su proceso padre y el tiempo transcurrido. El PID puede variar en otra sesión.

![Abrir el proceso de Bashtop](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-the-bashtop-process.png)

##### 28. Desplazarse por la lista de procesos

Me desplacé hasta los procesos del kernel. El panel de detalle seguía mostrando Bashtop y pude compararlo con los demás procesos.

![Desplazarse por la lista de procesos](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/scroll-through-the-process-list.png)

##### 29. Inspeccionar un proceso del kernel

Al seleccionar el PID 427, el proceso padre cambia a `kthreadd` y se muestra el estado de ese proceso.

![Inspeccionar un proceso del kernel](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-a-kernel-worker.png)

##### 30. Revisar el progreso de inicio

La pantalla de inicio muestra la comprobación de herramientas, la recogida de datos y el dibujo de la interfaz.

![Revisar el progreso de inicio](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-startup-progress.png)

##### 31. Volver a la consola

Cierra el monitor. Vuelve a aparecer el indicador del administrador.

![Volver a la consola](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/return-to-the-shell.png)

#### Cancelar una purga y después confirmarla

##### 32. Revisar la purga propuesta

Omite `-y` para ver la lista de paquetes y la pregunta de confirmación antes de continuar.

```bash
apt purge bashtop
```

![Revisar la purga propuesta](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/review-the-proposed-purge.png)

##### 33. Rechazar el cambio

Responde `n`. APT muestra `Abort.` y conserva el paquete instalado.

![Rechazar el cambio](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/decline-the-change.png)

##### 34. Confirmar la purga automáticamente

Tras revisar la lista, la segunda ejecución usa `-y`. Ahora la salida incluye `Removing bashtop`.

```bash
apt purge bashtop -y
```

![Confirmar la purga automáticamente](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-purge-automatically.png)

##### 35. Eliminar la dependencia en desuso

APT eliminó `python3-psutil`, la única dependencia en desuso que enumeró en esta máquina. Revisa la lista sin `-y` antes de aceptar la eliminación automática en otro equipo.

```bash
apt autoremove -y
```

![Eliminar la dependencia en desuso](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/remove-the-unused-dependency.png)

#### Retirar el PPA y repetir las dos comprobaciones

##### 36. Seleccionar el origen obsoleto

Comprobé que la URI de Launchpad y la distribución `noble` coincidían con el error inicial. Después retiré el PPA de Bashtop por su nombre. Esta operación cambia los orígenes configurados.

```bash
add-apt-repository --remove ppa:bashtop-monitor/bashtop -y
```

![Seleccionar el origen obsoleto](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/target-the-obsolete-source.png)

##### 37. Verificar la retirada de la entrada del PPA

La salida indica `Removing entry from /etc/apt/sources.list.d/bashtop-monitor-ubuntu-bashtop-noble.sources`. La herramienta actualizó después los índices restantes.

![Verificar la retirada de la entrada del PPA](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

##### 38. Repetir la actualización inicial

Los cuatro orígenes de Ubuntu responden. Desaparecen la URL de Bashtop y el error del archivo Release.

```bash
apt update
```

![Repetir la actualización inicial](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/repeat-the-original-update.png)

##### 39. Enumerar las versiones pendientes

Compara cada versión candidata con la instalada. Ocho paquetes siguen teniendo versiones más recientes disponibles.

```bash
apt list --upgradable
```

![Enumerar las versiones pendientes](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/list-the-pending-versions.png)

##### 40. Comprobar qué sigue aplazado

El resultado sigue siendo `0 upgraded` y `8 not upgraded`. APT atribuye el aplazamiento al despliegue gradual. Al retirar el PPA desapareció el error 404 y las mismas ocho actualizaciones siguieron pendientes.

```bash
apt upgrade
```

![Comprobar qué sigue aplazado](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.es.txt) · [Abrir este tema](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/README.es.md)

### Programación de procesos con cron y at

#### Programar una actualización diaria

##### 1. Comprobar la cuenta activa

Abrí una consola de administrador en una máquina virtual desechable con Ubuntu. El crontab pertenece a la cuenta que lo edita, por lo que estas tareas se ejecutarían con privilegios de administrador.

```bash
sudo su
```

![Comprobar la cuenta activa](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/check-the-active-account.png)

##### 2. Abrir el editor de crontab

Usa la opción de edición. En este equipo se abre GNU nano 7.2.

```bash
crontab -e
```

![Abrir el editor de crontab](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/open-the-crontab-editor.png)

##### 3. Revisar las entradas existentes

GNU nano 7.2 abrió un crontab que ya contenía los dos horarios. Volví a escribirlos uno por uno para esta prueba. Conserva las demás entradas cuando edites tu propio archivo.

![Revisar las entradas existentes](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-existing-entries.png)

##### 4. Identificar los cinco campos de tiempo

De izquierda a derecha se indican los minutos, la hora, el día del mes, el mes y el día de la semana. Un asterisco admite cualquier valor en su campo.

![Identificar los cinco campos de tiempo](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/identify-the-five-time-fields.png)

##### 5. Preparar la secuencia de comandos

El operador `&&` ejecuta la actualización de paquetes solo si se renuevan los índices correctamente. Con cinco asteriscos se ejecutaría cada minuto. Ajusta la hora antes de guardar.

![Preparar la secuencia de comandos](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/draft-the-command-chain.png)

##### 6. Fijar los minutos y la hora

Escribí `0 23` para los minutos y la hora. La línea aún estaba incompleta. Después de la hora deben ir tres campos `*` para que la tarea sea diaria.

![Fijar los minutos y la hora](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/set-the-minute-and-hour.png)

##### 7. Revisar la entrada diaria completa

Revisé los cinco campos y el espacio antes de `apt`. La entrada programa una actualización diaria a las 23:00 del servidor. La opción `-y` acepta la actualización automáticamente.

```cron
0 23 * * * apt update && apt upgrade -y
```

![Revisar la entrada diaria completa](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

##### 8. Guardar el archivo temporal

En nano, pulsa Ctrl+X, confirma los cambios y acepta el nombre temporal con Intro. Comprobé la línea guardada al volver a abrir el editor.

![Guardar el archivo temporal](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-the-temporary-file.png)

#### Añadir un reinicio semanal

##### 9. Volver a abrir el mismo crontab

Abre de nuevo el editor con la misma cuenta para colocar el reinicio semanal debajo de la actualización diaria.

```bash
crontab -e
```

![Volver a abrir el mismo crontab](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/reopen-the-same-crontab.png)

##### 10. Comprobar que se guardó la actualización

La línea de la actualización sigue ahí. Pasa a la línea siguiente para añadir el segundo horario.

![Comprobar que se guardó la actualización](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/verify-that-the-update-persisted.png)

##### 11. Elegir la hora del reinicio

Escribí `0 3` para las 03:00. Un reinicio interrumpe las sesiones y servicios activos. Limita este ejemplo a una máquina virtual desechable y reserva una ventana de mantenimiento antes de cualquier reinicio real.

![Elegir la hora del reinicio](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/choose-an-early-restart-time.png)

##### 12. Limitar el reinicio al domingo

Escribe asteriscos para el día del mes y el mes. El último `0` selecciona el domingo.

![Limitar el reinicio al domingo](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/limit-the-restart-to-sunday.png)

##### 13. Detectar la letra sobrante

El borrador termina en `/sbin/rebootg`. La `g` sobrante cambia el nombre del ejecutable.

![Detectar la letra sobrante](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/spot-the-extra-letter.png)

##### 14. Corregir la ruta del ejecutable

Eliminé la `g` sobrante antes de guardar. Con `/sbin/reboot`, la segunda línea programa un reinicio cada domingo a las 03:00.

```cron
0 3 * * 0 /sbin/reboot
```

![Corregir la ruta del ejecutable](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/correct-the-executable-path.png)

##### 15. Guardar ambos horarios

Vuelve a confirmar el nombre del archivo. Nano usa otro archivo temporal en esta edición.

![Guardar ambos horarios](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-both-schedules.png)

#### Comprobar los horarios guardados y preparar at

##### 16. Leer la confirmación de instalación

El mensaje `crontab: installing new crontab` confirma la instalación. La grabación termina sin mostrar la ejecución de la actualización nocturna ni del reinicio del domingo.

![Leer la confirmación de instalación](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-installation-confirmation.png)

##### 17. Comprobar si at está instalado

APT indica que `at` ya está en la versión 3.2.5-2.1ubuntu3. No hace falta instalar otro paquete.

```bash
apt install at -y
```

![Comprobar si at está instalado](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

##### 18. Habilitar e iniciar atd

Pedí que el servicio se activara al arrancar y que se iniciara de inmediato con `--now`. La salida muestra que systemd sincroniza `atd.service` con el script de arranque.

```bash
systemctl enable --now atd
```

![Habilitar e iniciar atd](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/enable-and-start-atd.png)

##### 19. Revisar primero el directorio temporal

Antes de programar la tarea consulté `/tmp`. Contenía `snap-private-tmp` y varios directorios con el prefijo `systemd-private-`. Borrar archivos temporales puede interrumpir servicios activos.

```bash
ls /tmp
```

![Revisar primero el directorio temporal](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-temporary-directory-first.png)

#### Contrastar una tarea puntual con el reloj

##### 20. Enviar una orden para una sola ejecución

**Solo en una máquina virtual desechable. No repitas esta limpieza.** Envié una orden de borrado a `at now + 1 minute`. La consola expandió el comodín `/tmp/*` sin comillas al enviar la orden. El ejemplo que sigue a la comprobación final guarda la hora en un archivo de prueba.

![Enviar una orden para una sola ejecución](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/submit-a-one-time-job.png)

##### 21. Identificar el número de tarea y el intérprete

El aviso identifica `/bin/sh` como intérprete. La siguiente línea muestra `job 3 at Thu Jun  5 21:51:00 2025`. Así se comprueba que `at` aceptó la solicitud.

![Identificar el número de tarea y el intérprete](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

##### 22. Comparar el reloj del sistema

Consulté el reloj del servidor. Marcaba `09:51:15 PM AST`, quince segundos después de la hora programada de las 21:51:00.

```bash
date
```

![Comparar el reloj del sistema](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/compare-the-system-clock.png)

##### 23. Comparar el segundo listado del directorio

El segundo `ls /tmp` devolvió el indicador sin listar entradas. Habían desaparecido los nombres visibles, un resultado compatible con la limpieza programada. `ls` sin opciones omite los archivos ocultos y la grabación no muestra el código de salida de la tarea.

```bash
ls /tmp
```

![Comparar el segundo listado del directorio](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-second-directory-listing.png)

#### Prueba opcional con un archivo de fecha y hora

Este ejemplo es independiente de la grabación. Usa una cuenta de prueba sin privilegios y un nombre de archivo nuevo. Envía la tarea y consulta la cola con `atq`.

```bash
echo 'date > "$HOME/at-demo.txt"' | at now + 1 minute
atq
```

Pasada la hora programada, ejecuta `cat "$HOME/at-demo.txt"`. La fecha en el archivo permite comprobar que se ejecutó la orden.

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.es.txt) · [Abrir este tema](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/README.es.md)

### Particiones y montaje de un volumen ext4

#### Crear un disco virtual vacío

##### 1. Identificar el disco del sistema

Usé una máquina virtual de VirtualBox apagada. El disco del sistema Ubuntu ocupaba el puerto SATA 0 y tenía 25 GB. Consérvalo intacto y usa otro disco vacío para esta prueba.

![Identificar el disco del sistema](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-system-disk.png)

##### 2. Abrir la configuración de la máquina virtual

Abre la configuración de la máquina virtual y entra en **Almacenamiento** en la columna izquierda. La máquina de la captura usa la vista de experto.

![Abrir la configuración de la máquina virtual](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-vm-settings.png)

##### 3. Localizar los controladores de almacenamiento

El controlador IDE contiene la imagen de la unidad óptica. El VDI de Ubuntu está en SATA.

![Localizar los controladores de almacenamiento](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-storage-controllers.png)

##### 4. Elegir el tipo de unidad

Seleccioné SATA y abrí el menú para añadir una unidad. Elige **Disco duro** para abrir el selector de discos.

![Elegir el tipo de unidad](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-hard-disk.png)

##### 5. Iniciar el asistente de discos

En el selector de discos, usa Crear para generar una imagen nueva. La opción Añadir registraría una que ya existe.

![Iniciar el asistente de discos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/start-the-disk-wizard.png)

##### 6. Revisar el nombre y el tamaño propuestos

El asistente propone inicialmente 25 GB. Abre el selector de carpetas para dar al disco nuevo un nombre propio.

![Revisar el nombre y el tamaño propuestos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-file-and-size.png)

##### 7. Asignar nombre al nuevo VDI

Guardé el archivo nuevo como `DATA LAB 2.vdi`. El nombre permite distinguirlo de la imagen del sistema y del archivo anterior `DATA.vdi` que aparece en el selector.

![Asignar nombre al nuevo VDI](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/name-the-new-vdi.png)

##### 8. Ajustar la capacidad virtual a 20 GB

Elige VDI y deja desmarcada la reserva anticipada de todo el espacio. Al finalizar se crea una imagen de tamaño dinámico.

![Ajustar la capacidad virtual a 20 GB](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/set-a-20-gb-virtual-capacity.png)

##### 9. Verificar el medio recién creado

En la lista de discos sin conectar, la entrada nueva muestra 20 GB de capacidad virtual y apenas 2 MB ocupados en el anfitrión.

![Verificar el medio recién creado](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-new-medium.png)

#### Conectar el VDI al controlador correcto

##### 10. Comprobar si el disco quedó conectado

Al volver al almacenamiento, en SATA solo aparece la imagen de Ubuntu. El VDI ya existe, pero aún falta conectarlo a la máquina.

![Comprobar si el disco quedó conectado](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-whether-the-disk-is-attached.png)

##### 11. Detectar la primera conexión en IDE

La primera vez conecté `DATA LAB 2.vdi` en IDE, encima de la imagen óptica. El disco del sistema seguía en SATA. Corregí la conexión antes de arrancar.

![Detectar la primera conexión en IDE](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/notice-the-first-attachment-under-ide.png)

##### 12. Confirmar la unidad seleccionada

Los atributos muestran el dispositivo primario 0 de IDE y un VDI de 20 GB. Comprueba estos datos antes de desconectar una unidad.

![Confirmar la unidad seleccionada](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-the-selected-device.png)

##### 13. Desconectar la imagen nueva

Usé la opción **Quitar conexión** en el VDI de 20 GB. Así lo desconecté de IDE y conservé la imagen para volver a utilizarla.

![Desconectar la imagen nueva](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/detach-the-new-image.png)

##### 14. Añadir el disco en SATA

Selecciona primero SATA y elige el disco duro en el menú para añadir unidades.

![Añadir el disco en SATA](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/add-a-disk-under-sata.png)

##### 15. Seleccionar la imagen correcta

Había dos imágenes de 20 GB. Seleccioné `DATA LAB 2.vdi` por su nombre y pulsé **Elegir**.

![Seleccionar la imagen correcta](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/select-the-intended-image.png)

##### 16. Guardar la configuración de dos discos

Los dos VDI ya aparecen bajo SATA. Confirma con Aceptar para aplicar el cambio.

![Guardar la configuración de dos discos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/save-the-two-disk-layout.png)

##### 17. Confirmar la asignación de los puertos

El resumen muestra Ubuntu en el puerto SATA 0 y el disco nuevo de 20 GB en el puerto SATA 1. La unidad óptica sigue en IDE.

![Confirmar la asignación de los puertos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-both-port-assignments.png)

#### Identificar la nueva unidad en Ubuntu

##### 18. Arrancar la máquina

Inicia la máquina tras comprobar el orden de los discos. VirtualBox empieza a cargar el sistema existente.

![Arrancar la máquina](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/boot-the-machine.png)

##### 19. Iniciar sesión en Ubuntu Server

Inicié sesión en la instalación existente. La consola identificó Ubuntu 24.04.2 LTS y el kernel `6.8.0-60-generic`.

![Iniciar sesión en Ubuntu Server](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/sign-in-to-ubuntu-server.png)

##### 20. Abrir la consola de administración

Cambié a `root`. En esta consola `~` equivale a `/root`, así que `~/DiscoLab` quedará dentro del directorio personal del administrador.

```bash
sudo su
```

![Abrir la consola de administración](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-administrator-shell.png)

##### 21. Comparar sda y sdb

El disco `sda` de 25G contiene `/boot` y el volumen montado en `/`. El disco nuevo `sdb` de 20G aparece sin particiones. **Comprueba el dispositivo, el tamaño y los puntos de montaje en tu propia máquina antes de escribir.** Los nombres pueden variar.

```bash
lsblk
```

![Comparar sda y sdb](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/compare-sda-and-sdb.png)

##### 22. Abrir el disco vacío en fdisk

Abrí el disco de prueba completo, `/dev/sdb`. El mensaje inicial indica que los cambios permanecen en memoria hasta que escriba la tabla de particiones.

```bash
fdisk /dev/sdb
```

![Abrir el disco vacío en fdisk](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-empty-disk-in-fdisk.png)

#### Particionar el disco de 20 GiB

##### 23. Revisar la tabla de particiones propuesta

Este disco no tiene una tabla de particiones reconocible. En esta máquina fdisk prepara una tabla de tipo DOS con MBR.

![Revisar la tabla de particiones propuesta](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-disk-label.png)

##### 24. Solicitar una partición nueva

Escribe `n` en el indicador de órdenes. El menú ofrece particiones primarias y extendidas.

![Solicitar una partición nueva](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/request-a-new-partition.png)

##### 25. Elegir una partición primaria

Escribe `p` y acepta el número de partición 1 con Intro. El dispositivo nuevo será `/dev/sdb1`.

![Elegir una partición primaria](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-a-primary-partition.png)

##### 26. Aceptar el sector inicial

Pulsa Intro para usar el sector inicial predeterminado, 2048.

![Aceptar el sector inicial](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/accept-the-first-sector.png)

##### 27. Corregir la respuesta al pedir el último sector

Escribí `w` antes de tiempo, cuando `fdisk` aún pedía `Last sector`. La pregunta se repitió. Pulsé Intro para aceptar el último sector predeterminado, `41943039`, y reservé la orden de escritura para el indicador principal.

![Corregir la respuesta al pedir el último sector](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/correct-the-last-sector-entry.png)

##### 28. Comprobar el tamaño de la partición

La partición Linux nueva ocupa 20 GiB. Comprueba el tamaño antes de guardar la tabla.

![Comprobar el tamaño de la partición](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-the-partition-size.png)

##### 29. Guardar la tabla

Tras comprobar el disco y el tamaño, escribí `w` en `Command (m for help)`. La respuesta fue `The partition table has been altered.`

![Guardar la tabla](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/write-the-table.png)

##### 30. Esperar a que el kernel vuelva a leer la tabla

La terminal informa de la relectura de la tabla y la sincronización del disco antes de devolver el control.

![Esperar a que el kernel vuelva a leer la tabla](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/wait-for-the-kernel-to-reread-the-table.png)

#### Crear el sistema de archivos ext4

##### 31. Formatear la partición nueva

**El formateo destruye los datos de la partición elegida.** Formateé la partición nueva `/dev/sdb1` del disco de prueba vacío. Comprueba el `1` final antes de continuar. La salida muestra el UUID del sistema de archivos.

```bash
mkfs.ext4 /dev/sdb1
```

![Formatear la partición nueva](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

##### 32. Localizar las copias del superbloque

El formateador enumera los bloques que contienen copias del superbloque de ext4.

![Localizar las copias del superbloque](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/locate-backup-superblocks.png)

##### 33. Confirmar el fin del formateo

La escritura de las tablas de grupos, inodos, diario y metadatos debe finalizar. Cada línea termina en `done`.

![Confirmar el fin del formateo](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-that-formatting-completed.png)

#### Montar la partición y crear un archivo

##### 34. Crear el punto de montaje

Crea `DiscoLab` en el directorio personal de root. Conserva las mayúsculas en todos los comandos.

```bash
mkdir ~/DiscoLab
```

![Crear el punto de montaje](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/create-the-mount-point.png)

##### 35. Montar el sistema de archivos

Indica primero la partición y después el directorio existente.

```bash
mount /dev/sdb1 ~/DiscoLab
```

![Montar el sistema de archivos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/attach-the-filesystem.png)

##### 36. Entrar en el directorio de montaje

Entra en el directorio antes de crear el archivo de prueba.

```bash
cd ~/DiscoLab
```

![Entrar en el directorio de montaje](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/enter-the-mounted-directory.png)

##### 37. Crear un archivo de prueba vacío

El indicador ya muestra `~/DiscoLab`. Crea allí `volume-test.txt`.

```bash
touch volume-test.txt
```

![Crear un archivo de prueba vacío](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

##### 38. Identificar el archivo junto a lost+found

El listado mostró `volume-test.txt` y `lost+found`, el directorio de recuperación creado por ext4. Usé esos dos nombres para la comparación posterior.

```bash
ls
```

![Identificar el archivo junto a lost+found](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-file-beside-lost-found.png)

#### Cambiar el punto de montaje y comprobar la persistencia

##### 39. Salir del directorio montado

Después de repetir `cd ~/DiscoLab`, ejecuté `cd ~` para salir del volumen. Así evité que el directorio de trabajo de la consola impidiera el desmontaje.

```bash
cd ~/DiscoLab
cd ~
```

![Salir del directorio montado](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/leave-the-mounted-directory.png)

##### 40. Detectar el error al escribir unmount

Probé `unmount ~/DiscoLab`. Ubuntu devolvió `Command 'unmount' not found` y sugirió `umount`.

![Detectar el error al escribir unmount](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-typo-in-unmount.png)

##### 41. Desmontar con el comando corregido

Usé `umount` sin la primera `n`. La orden devolvió el control a la consola sin mostrar errores.

```bash
umount ~/DiscoLab
```

![Desmontar con el comando corregido](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

##### 42. Montar la partición en otra ruta

Monté la misma partición `/dev/sdb1` en `/mnt` sin volver a formatearla. Comprueba que `/mnt` esté disponible antes de usarlo.

```bash
mount /dev/sdb1 /mnt
```

![Montar la partición en otra ruta](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/mount-the-partition-at-a-second-path.png)

##### 43. Verificar el archivo tras volver a montar

Al listar `/mnt` volvieron a aparecer `volume-test.txt` y `lost+found`. El archivo de prueba se conservó al cambiar de punto de montaje. Comprobé su presencia por el nombre.

```bash
ls /mnt
```

![Verificar el archivo tras volver a montar](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-file-after-remounting.png)

##### 44. Consultar el orden de los comandos

El historial recoge el intento fallido con `unmount` y la corrección con `umount`. Las dos órdenes de montaje usan `/dev/sdb1`. La salida anterior de `ls /mnt` confirma el resultado.

```bash
history
```

![Consultar el orden de los comandos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/review-the-recorded-command-order.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.es.txt) · [Abrir este tema](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/README.es.md)

---

[Anterior · Servidor y cuentas](../01-ubuntu-server/README.es.md) · [Índice](../../README.es.md) · [Siguiente · Servicios y contenedores](../03-services-and-containers/README.es.md)
