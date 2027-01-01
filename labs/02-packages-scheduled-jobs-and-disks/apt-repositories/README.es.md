<p align="right"><a href="README.md">English</a></p>

# Repositorios de APT y actualización de paquetes

[Volver al módulo 02](../README.es.md) · [Apuntes del módulo](../notes/overview.es.md)

## Interpretar los dos avisos de APT

### 1. Abrir una consola de administrador

Abrí una consola de administrador en una máquina virtual de prueba con Ubuntu Server. Comprueba el equipo y la cuenta antes de modificar paquetes u orígenes.

```bash
sudo su
```

![Abrir una consola de administrador](images/open-a-root-shell.png)

### 2. Actualizar los índices de paquetes

Actualicé los índices. Los servidores de Ubuntu respondieron para `noble`, `noble-updates`, `noble-backports` y `noble-security`.

```bash
apt update
```

![Actualizar los índices de paquetes](images/refresh-the-package-indexes.png)

### 3. Localizar la URL que falla

La línea `Err:6` identifica el PPA de Bashtop. La petición de `noble Release` devolvió `404 Not Found`.

![Localizar la URL que falla](images/noble-repository-returns-http-404.png)

### 4. Ver por qué APT desactiva el origen

APT indica que el repositorio carece del archivo `Release`. Por defecto desactiva las actualizaciones desde ese origen. Mantuve la verificación activa y busqué la entrada.

![Ver por qué APT desactiva el origen](images/read-why-apt-disables-the-source.png)

### 5. Consultar la actualización propuesta

Pedí la actualización con los índices disponibles. APT leyó las listas de paquetes y calculó las dependencias.

```bash
apt upgrade
```

![Consultar la actualización propuesta](images/check-the-proposed-upgrade.png)

### 6. Reconocer el despliegue gradual

APT aplazó ocho paquetes, entre ellos `openssh-client`, por el despliegue gradual. Anoté la cifra para compararla con el resultado tras retirar el PPA.

![Reconocer el despliegue gradual](images/spot-the-phased-rollout.png)

## Localizar el archivo de cada repositorio

### 7. Localizar el archivo de orígenes de Ubuntu

En esta máquina, `/etc/apt/sources.list` remite a `/etc/apt/sources.list.d/ubuntu.sources`. Ese archivo contiene las entradas de Ubuntu.

```bash
cat /etc/apt/sources.list
```

![Localizar el archivo de orígenes de Ubuntu](images/locate-the-ubuntu-sources-file.png)

### 8. Reconocer el error de ruta

Probé `cat /etc/apt/sources.list/*` y recibí `Not a directory`. Había tratado el archivo como directorio y faltaba la terminación `.d`.

![Reconocer el error de ruta](images/recognize-a-file-path-error.png)

### 9. Identificar el PPA por su URI

Añadí `.d` y leí los archivos del directorio. La URI de Launchpad, la distribución `noble` y el componente `main` identifican el origen de Bashtop que falló.

```bash
cat /etc/apt/sources.list.d/*
```

![Identificar el PPA por su URI](images/match-the-ppa-by-uri.png)

### 10. Revisar el repositorio principal de Ubuntu

El archivo de Ubuntu incluye `noble`, `noble-updates` y `noble-backports`. El campo `Signed-By` apunta al llavero de Ubuntu.

![Revisar el repositorio principal de Ubuntu](images/read-the-ubuntu-archive-entry.png)

### 11. Identificar el origen de seguridad

La entrada `noble-security` usa `security.ubuntu.com`. Consérvala.

![Identificar el origen de seguridad](images/locate-the-security-suite.png)

### 12. Interpretar el error de directorio

Después probé `cat /etc/apt/sources.list.d/` sin indicar un archivo. Al ver `Is a directory`, cambié a `ls` para consultar los nombres.

![Interpretar el error de directorio](images/read-the-directory-error.png)

### 13. Encontrar el archivo del PPA

El PPA está en `bashtop-monitor-ubuntu-bashtop-noble.sources`. Ubuntu guarda sus propios orígenes por separado.

```bash
ls /etc/apt/sources.list.d/
```

![Encontrar el archivo del PPA](images/find-the-exact-ppa-filename.png)

## Quitar el paquete y revisar el origen

### 14. Purgar la copia instalada

En la máquina de prueba purgué Bashtop con confirmación automática. APT mostró `Removing bashtop (0.9.25-1)` y calculó que liberaría 255 kB. Revisa la lista de paquetes antes de usar `-y` en otro equipo.

```bash
apt purge bashtop -y
```

![Purgar la copia instalada](images/purge-the-installed-copy.png)

### 15. Comprobar qué archivo permanece

Volví a listar el directorio. El archivo `.sources` de Bashtop seguía allí tras la purga. La aplicación se había eliminado y el PPA seguía configurado.

```bash
ls /etc/apt/sources.list.d/
```

![Comprobar qué archivo permanece](images/check-which-file-remains.png)

### 16. Probar el comando eliminado

La consola devuelve `Command 'bashtop' not found` y propone opciones de instalación.

```bash
bashtop
```

![Probar el comando eliminado](images/try-the-removed-command.png)

### 17. Confirmar el estado del paquete

Repetí `apt purge bashtop`. APT indicó `Package 'bashtop' is not installed, so not removed` y siguió mostrando `python3-psutil` como dependencia en desuso.

![Confirmar el estado del paquete](images/confirm-the-package-state.png)

## Instalar Bashtop desde Ubuntu

### 18. Buscar en la caché de paquetes

La búsqueda aún devolvía `bashtop`, `bpytop` y `btop`. La caché muestra paquetes disponibles incluso después de desinstalarlos. Elegí `bashtop` para comprobar de dónde se descargaba.

```bash
apt-cache search bashtop
```

![Buscar en la caché de paquetes](images/package-search-after-removal.png)

### 19. Comprobar el origen de la descarga

La línea `Get:1` muestra una descarga de 55,5 kB desde `do.archive.ubuntu.com`, sección `noble/universe`. Ubuntu ofrece la versión 0.9.25-1.

```bash
apt install bashtop
```

![Comprobar el origen de la descarga](images/check-the-download-source.png)

### 20. Seguir la configuración del paquete

APT desempaquetó y configuró Bashtop. Las últimas líneas indican que el kernel estaba actualizado y que ningún servicio necesitaba reiniciarse.

![Seguir la configuración del paquete](images/follow-package-configuration.png)

## Interpretar el monitor de recursos

### 21. Ejecutar el programa instalado

Ejecuté la misma orden que había fallado tras la purga. Esta vez se abrió el monitor.

```bash
bashtop
```

![Ejecutar el programa instalado](images/run-the-installed-program.png)

### 22. Observar el inicio del monitor

La pantalla de inicio muestra la creación del coproceso de `psutil`.

![Observar el inicio del monitor](images/watch-the-monitor-initialize.png)

### 23. Consultar la carga por núcleo

El panel superior separa los dos núcleos virtuales y muestra al lado los promedios de carga.

![Consultar la carga por núcleo](images/read-cpu-load-by-core.png)

### 24. Comparar memoria y almacenamiento

Bashtop muestra 1,92 GiB de RAM y un volumen raíz de 11,1 GiB. Las barras de cada disco indican el espacio usado y libre.

![Comparar memoria y almacenamiento](images/compare-memory-and-storage.png)

### 25. Consultar el tráfico de red

En `enp0s3` la descarga era de 1,00 KiB/s y el total recibido alcanzaba 5,25 MiB. Compara la velocidad del momento con el total acumulado.

![Consultar el tráfico de red](images/inspect-network-traffic.png)

### 26. Leer la tabla de procesos

El panel derecho muestra el PID, el programa, los argumentos, el usuario y el consumo de cada proceso.

![Leer la tabla de procesos](images/read-the-process-table.png)

### 27. Abrir el proceso de Bashtop

Seleccioné el PID 1841 de esta máquina. El panel de detalle muestra `bash /usr/bin/bashtop`, su proceso padre y el tiempo transcurrido. El PID puede variar en otra sesión.

![Abrir el proceso de Bashtop](images/open-the-bashtop-process.png)

### 28. Desplazarse por la lista de procesos

Me desplacé hasta los procesos del kernel. El panel de detalle seguía mostrando Bashtop y pude compararlo con los demás procesos.

![Desplazarse por la lista de procesos](images/scroll-through-the-process-list.png)

### 29. Inspeccionar un proceso del kernel

Al seleccionar el PID 427, el proceso padre cambia a `kthreadd` y se muestra el estado de ese proceso.

![Inspeccionar un proceso del kernel](images/inspect-a-kernel-worker.png)

### 30. Revisar el progreso de inicio

La pantalla de inicio muestra la comprobación de herramientas, la recogida de datos y el dibujo de la interfaz.

![Revisar el progreso de inicio](images/check-startup-progress.png)

### 31. Volver a la consola

Cierra el monitor. Vuelve a aparecer el indicador del administrador.

![Volver a la consola](images/return-to-the-shell.png)

## Cancelar una purga y después confirmarla

### 32. Revisar la purga propuesta

Omite `-y` para ver la lista de paquetes y la pregunta de confirmación antes de continuar.

```bash
apt purge bashtop
```

![Revisar la purga propuesta](images/review-the-proposed-purge.png)

### 33. Rechazar el cambio

Responde `n`. APT muestra `Abort.` y conserva el paquete instalado.

![Rechazar el cambio](images/decline-the-change.png)

### 34. Confirmar la purga automáticamente

Tras revisar la lista, la segunda ejecución usa `-y`. Ahora la salida incluye `Removing bashtop`.

```bash
apt purge bashtop -y
```

![Confirmar la purga automáticamente](images/confirm-the-purge-automatically.png)

### 35. Eliminar la dependencia en desuso

APT eliminó `python3-psutil`, la única dependencia en desuso que enumeró en esta máquina. Revisa la lista sin `-y` antes de aceptar la eliminación automática en otro equipo.

```bash
apt autoremove -y
```

![Eliminar la dependencia en desuso](images/remove-the-unused-dependency.png)

## Retirar el PPA y repetir las dos comprobaciones

### 36. Seleccionar el origen obsoleto

Comprobé que la URI de Launchpad y la distribución `noble` coincidían con el error inicial. Después retiré el PPA de Bashtop por su nombre. Esta operación cambia los orígenes configurados.

```bash
add-apt-repository --remove ppa:bashtop-monitor/bashtop -y
```

![Seleccionar el origen obsoleto](images/target-the-obsolete-source.png)

### 37. Verificar la retirada de la entrada del PPA

La salida indica `Removing entry from /etc/apt/sources.list.d/bashtop-monitor-ubuntu-bashtop-noble.sources`. La herramienta actualizó después los índices restantes.

![Verificar la retirada de la entrada del PPA](images/removal-of-the-bashtop-ppa.png)

### 38. Repetir la actualización inicial

Los cuatro orígenes de Ubuntu responden. Desaparecen la URL de Bashtop y el error del archivo Release.

```bash
apt update
```

![Repetir la actualización inicial](images/repeat-the-original-update.png)

### 39. Enumerar las versiones pendientes

Compara cada versión candidata con la instalada. Ocho paquetes siguen teniendo versiones más recientes disponibles.

```bash
apt list --upgradable
```

![Enumerar las versiones pendientes](images/list-the-pending-versions.png)

### 40. Comprobar qué sigue aplazado

El resultado sigue siendo `0 upgraded` y `8 not upgraded`. APT atribuye el aplazamiento al despliegue gradual. Al retirar el PPA desapareció el error 404 y las mismas ocho actualizaciones siguieron pendientes.

```bash
apt upgrade
```

![Comprobar qué sigue aplazado](images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](commands.es.txt) · [Módulo 02](../README.es.md)

[Programación de procesos con cron y at](../cron-and-at/README.es.md) · [Particiones y montaje de un volumen ext4](../ext4-storage/README.es.md)
