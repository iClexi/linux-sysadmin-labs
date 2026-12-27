<p align="right"><a href="README.md">English</a></p>

# Programación de procesos con cron y at

#### 1. Mantenimiento diario a las 23:00

La entrada `0 23 * * * apt update && apt upgrade -y` programa la actualización diaria a las 23:00. El segundo comando depende de que el primero termine correctamente.

![Mantenimiento diario a las 23:00](images/daily-maintenance-at-23-00.png)

#### 2. Crontab guardado y disponibilidad de at

La terminal confirma que se instaló el nuevo crontab. `apt install at -y` informa que ya estaba instalada la versión disponible más reciente de `at`.

![Crontab guardado y disponibilidad de at](images/crontab-saved-and-at-installed.png)

#### 3. Proceso de una sola ejecución y hora programada

`at now + 1 minute` acepta la tarea 3 y avisa que usará `/bin/sh`. Después se compara `date` con la hora programada y se ejecuta `ls /tmp`. La limpieza de esta VM borra archivos temporales. Evita repetirla en un equipo compartido.

![Proceso de una sola ejecución y hora programada](images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](commands.es.txt)
