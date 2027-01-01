<p align="right"><a href="README.md">English</a></p>

# Programación de procesos con cron y at

[Volver al módulo 02](../README.es.md) · [Apuntes del módulo](../notes/overview.es.md)

## Programar una actualización diaria

### 1. Comprobar la cuenta activa

Abrí una consola de administrador en una máquina virtual desechable con Ubuntu. El crontab pertenece a la cuenta que lo edita, por lo que estas tareas se ejecutarían con privilegios de administrador.

```bash
sudo su
```

![Comprobar la cuenta activa](images/check-the-active-account.png)

### 2. Abrir el editor de crontab

Usa la opción de edición. En este equipo se abre GNU nano 7.2.

```bash
crontab -e
```

![Abrir el editor de crontab](images/open-the-crontab-editor.png)

### 3. Revisar las entradas existentes

GNU nano 7.2 abrió un crontab que ya contenía los dos horarios. Volví a escribirlos uno por uno para esta prueba. Conserva las demás entradas cuando edites tu propio archivo.

![Revisar las entradas existentes](images/inspect-the-existing-entries.png)

### 4. Identificar los cinco campos de tiempo

De izquierda a derecha se indican los minutos, la hora, el día del mes, el mes y el día de la semana. Un asterisco admite cualquier valor en su campo.

![Identificar los cinco campos de tiempo](images/identify-the-five-time-fields.png)

### 5. Preparar la secuencia de comandos

El operador `&&` ejecuta la actualización de paquetes solo si se renuevan los índices correctamente. Con cinco asteriscos se ejecutaría cada minuto. Ajusta la hora antes de guardar.

![Preparar la secuencia de comandos](images/draft-the-command-chain.png)

### 6. Fijar los minutos y la hora

Escribí `0 23` para los minutos y la hora. La línea aún estaba incompleta. Después de la hora deben ir tres campos `*` para que la tarea sea diaria.

![Fijar los minutos y la hora](images/set-the-minute-and-hour.png)

### 7. Revisar la entrada diaria completa

Revisé los cinco campos y el espacio antes de `apt`. La entrada programa una actualización diaria a las 23:00 del servidor. La opción `-y` acepta la actualización automáticamente.

```cron
0 23 * * * apt update && apt upgrade -y
```

![Revisar la entrada diaria completa](images/daily-maintenance-at-23-00.png)

### 8. Guardar el archivo temporal

En nano, pulsa Ctrl+X, confirma los cambios y acepta el nombre temporal con Intro. Comprobé la línea guardada al volver a abrir el editor.

![Guardar el archivo temporal](images/save-the-temporary-file.png)

## Añadir un reinicio semanal

### 9. Volver a abrir el mismo crontab

Abre de nuevo el editor con la misma cuenta para colocar el reinicio semanal debajo de la actualización diaria.

```bash
crontab -e
```

![Volver a abrir el mismo crontab](images/reopen-the-same-crontab.png)

### 10. Comprobar que se guardó la actualización

La línea de la actualización sigue ahí. Pasa a la línea siguiente para añadir el segundo horario.

![Comprobar que se guardó la actualización](images/verify-that-the-update-persisted.png)

### 11. Elegir la hora del reinicio

Escribí `0 3` para las 03:00. Un reinicio interrumpe las sesiones y servicios activos. Limita este ejemplo a una máquina virtual desechable y reserva una ventana de mantenimiento antes de cualquier reinicio real.

![Elegir la hora del reinicio](images/choose-an-early-restart-time.png)

### 12. Limitar el reinicio al domingo

Escribe asteriscos para el día del mes y el mes. El último `0` selecciona el domingo.

![Limitar el reinicio al domingo](images/limit-the-restart-to-sunday.png)

### 13. Detectar la letra sobrante

El borrador termina en `/sbin/rebootg`. La `g` sobrante cambia el nombre del ejecutable.

![Detectar la letra sobrante](images/spot-the-extra-letter.png)

### 14. Corregir la ruta del ejecutable

Eliminé la `g` sobrante antes de guardar. Con `/sbin/reboot`, la segunda línea programa un reinicio cada domingo a las 03:00.

```cron
0 3 * * 0 /sbin/reboot
```

![Corregir la ruta del ejecutable](images/correct-the-executable-path.png)

### 15. Guardar ambos horarios

Vuelve a confirmar el nombre del archivo. Nano usa otro archivo temporal en esta edición.

![Guardar ambos horarios](images/save-both-schedules.png)

## Comprobar los horarios guardados y preparar at

### 16. Leer la confirmación de instalación

El mensaje `crontab: installing new crontab` confirma la instalación. La grabación termina sin mostrar la ejecución de la actualización nocturna ni del reinicio del domingo.

![Leer la confirmación de instalación](images/read-the-installation-confirmation.png)

### 17. Comprobar si at está instalado

APT indica que `at` ya está en la versión 3.2.5-2.1ubuntu3. No hace falta instalar otro paquete.

```bash
apt install at -y
```

![Comprobar si at está instalado](images/crontab-saved-and-at-installed.png)

### 18. Habilitar e iniciar atd

Pedí que el servicio se activara al arrancar y que se iniciara de inmediato con `--now`. La salida muestra que systemd sincroniza `atd.service` con el script de arranque.

```bash
systemctl enable --now atd
```

![Habilitar e iniciar atd](images/enable-and-start-atd.png)

### 19. Revisar primero el directorio temporal

Antes de programar la tarea consulté `/tmp`. Contenía `snap-private-tmp` y varios directorios con el prefijo `systemd-private-`. Borrar archivos temporales puede interrumpir servicios activos.

```bash
ls /tmp
```

![Revisar primero el directorio temporal](images/inspect-the-temporary-directory-first.png)

## Contrastar una tarea puntual con el reloj

### 20. Enviar una orden para una sola ejecución

**Solo en una máquina virtual desechable. No repitas esta limpieza.** Envié una orden de borrado a `at now + 1 minute`. La consola expandió el comodín `/tmp/*` sin comillas al enviar la orden. El ejemplo que sigue a la comprobación final guarda la hora en un archivo de prueba.

![Enviar una orden para una sola ejecución](images/submit-a-one-time-job.png)

### 21. Identificar el número de tarea y el intérprete

El aviso identifica `/bin/sh` como intérprete. La siguiente línea muestra `job 3 at Thu Jun  5 21:51:00 2025`. Así se comprueba que `at` aceptó la solicitud.

![Identificar el número de tarea y el intérprete](images/one-time-job-and-execution-time.png)

### 22. Comparar el reloj del sistema

Consulté el reloj del servidor. Marcaba `09:51:15 PM AST`, quince segundos después de la hora programada de las 21:51:00.

```bash
date
```

![Comparar el reloj del sistema](images/compare-the-system-clock.png)

### 23. Comparar el segundo listado del directorio

El segundo `ls /tmp` devolvió el indicador sin listar entradas. Habían desaparecido los nombres visibles, un resultado compatible con la limpieza programada. `ls` sin opciones omite los archivos ocultos y la grabación no muestra el código de salida de la tarea.

```bash
ls /tmp
```

![Comparar el segundo listado del directorio](images/read-the-second-directory-listing.png)

## Prueba opcional con un archivo de fecha y hora

Este ejemplo es independiente de la grabación. Usa una cuenta de prueba sin privilegios y un nombre de archivo nuevo. Envía la tarea y consulta la cola con `atq`.

```bash
echo 'date > "$HOME/at-demo.txt"' | at now + 1 minute
atq
```

Pasada la hora programada, ejecuta `cat "$HOME/at-demo.txt"`. La fecha en el archivo permite comprobar que se ejecutó la orden.

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](commands.es.txt) · [Módulo 02](../README.es.md)

[Repositorios de APT y actualización de paquetes](../apt-repositories/README.es.md) · [Particiones y montaje de un volumen ext4](../ext4-storage/README.es.md)
