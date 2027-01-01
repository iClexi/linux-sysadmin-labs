<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

Usé Ubuntu Server y Rocky Linux para alojar servicios web, compartir almacenamiento y automatizar la administración de equipos Linux y Windows. Las guías siguen las configuraciones que grabé, con los errores que encontré y los resultados de cada prueba.

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

- [Referencia de comandos de Ubuntu](#ubuntu-terminal)
- [Ubuntu Server, redes y cuentas locales](#interfaces-users-and-file-permissions)
- [Paquetes, programación de procesos y almacenamiento](#packages-scheduled-jobs-and-disks)
- [Arranque, Bash y SSH](#boot-settings-shell-scripts-and-ssh)
- [Servicios web, correo e impresión](#web-mail-and-print-services)
- [Replicación y disponibilidad de servicios](#file-replication-and-http-failover)
- [Protección de archivos y control de acceso](#file-protection-and-access-controls)
- [Archivos compartidos y servicios de directorio](#nfs-samba-and-directory-services)
- [Contenedores y almacenamiento persistente](#containers-and-persistent-wordpress)
- [Aprovisionamiento y automatización](#infrastructure-as-code-and-mixed-fleets)
- [Telefonía IP con Issabel](#issabel)

<a id="ubuntu-terminal"></a>

## Referencia de comandos de Ubuntu

Estas capturas de consola proceden de una prueba nueva en máquinas virtuales aisladas con Ubuntu 24.04.5. El directorio de trabajo es `~/demo`. El volumen `demo` es un disco independiente de 128 MiB reservado para las pruebas.

### Identificar el sistema y su carga

#### 1. Consultar la versión de Ubuntu

Consulta `PRETTY_NAME` y `VERSION_CODENAME`. La máquina virtual usa Ubuntu 24.04.5 LTS, con nombre en clave `noble`.

```bash
cat /etc/os-release | head -n 6
```

![Consultar la versión de Ubuntu](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-ubuntu-release.png)

#### 2. Identificar el kernel en uso

`uname` muestra el nombre del equipo, el kernel en uso y la arquitectura del procesador. Aquí se ve `6.8.0-155-generic` en `x86_64`.

```bash
uname -a
```

![Identificar el kernel en uso](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-running-kernel.png)

#### 3. Comprobar el directorio de trabajo

Empieza en `/home/ubuntu/demo`. Esta carpeta contiene dos directorios pequeños y un archivo de prueba. El listado largo incluye entradas ocultas, propietario, grupo y permisos.

```bash
pwd && ls -la
```

![Comprobar el directorio de trabajo](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-working-directory.png)

#### 4. Estimar la memoria disponible

Compara `free` con `available`. Hay 860 MiB libres. Linux estima que las aplicaciones podrían usar 927 MiB tras recuperar parte de la caché. El espacio de intercambio es cero.

```bash
free -h
```

![Estimar la memoria disponible](labs/00-ubuntu-command-reference/ubuntu-terminal/images/estimate-usable-memory.png)

#### 5. Leer una muestra de top

Ejecuta `top` en modo por lotes para tomar una muestra. Consulta la cantidad de tareas, el porcentaje de CPU inactiva y la tabla de procesos. Para seguirlos en directo, usa `top` y sal con `q`.

```bash
top -b -n 1 | head -n 15
```

![Leer una muestra de top](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-one-sample-from-top.png)

#### 6. Leer la lista interactiva de procesos

Los dos indicadores de CPU aparecen encima de los procesos. Ordena con F6, busca con F3 y vuelve a la terminal con F10.

```bash
htop
```

![Leer la lista interactiva de procesos](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-interactive-process-list.png)

### Medir el uso del disco y comprobar un volumen de prueba

#### 7. Consultar el espacio en el sistema de archivos raíz

Busca la fila montada en `/`. Esta máquina usa el 24 % de `/dev/vda1` y dispone de 5,2 GiB libres. Las particiones de arranque tienen filas propias.

```bash
df -h
```

![Consultar el espacio en el sistema de archivos raíz](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-space-on-the-root-filesystem.png)

#### 8. Comparar archivos y directorios

Desde `~/demo`, revisa el tamaño de cada entrada visible. Las carpetas `config` y `logs` ocupan 8 KiB cada una. El pequeño archivo `readme.txt` ocupa un bloque de 4 KiB.

```bash
du -sh *
```

![Comparar archivos y directorios](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-files-and-directories.png)

#### 9. Identificar el disco de prueba desmontado

Compara tipo, tamaño, sistema de archivos y punto de montaje. `vda1` está montada en `/`. El disco de prueba `vdb` tiene un sistema ext4 y la columna de montaje vacía.

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
```

![Identificar el disco de prueba desmontado](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-unmounted-test-disk.png)

#### 10. Comprobar ext4 sin modificarlo

Confirma la etiqueta `demo` y comprueba únicamente el dispositivo de prueba desmontado. `fsck -n` lo abre en modo de solo lectura. El resultado es `clean`. Los nombres de dispositivo varían según el equipo.

```bash
sudo blkid /dev/vdb && sudo fsck -n /dev/vdb
```

![Comprobar ext4 sin modificarlo](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-ext4-without-making-changes.png)

### Seguir una conexión SSH local

#### 11. Localizar la interfaz activa

La interfaz de bucle local `lo` tiene la dirección `127.0.0.1`. La interfaz virtual `enp0s2` está activa con la dirección `10.0.2.15/24`.

```bash
ip a
```

![Localizar la interfaz activa](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-active-interface.png)

#### 12. Interpretar la tabla de rutas

El tráfico hacia `10.0.2.0/24` sale por `enp0s2` con origen `10.0.2.15`. En esta prueba aislada no hay ruta predeterminada.

```bash
ip route
```

![Interpretar la tabla de rutas](labs/00-ubuntu-command-reference/ubuntu-terminal/images/interpret-the-routing-table.png)

#### 13. Probar la interfaz de bucle local

Envía tres solicitudes ICMP a la propia máquina. Las tres respuestas y el 0 % de pérdida confirman que responde la pila IP local. El acceso a Internet requiere otra prueba.

```bash
ping -c 3 127.0.0.1
```

![Probar la interfaz de bucle local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/test-the-loopback-interface.png)

#### 14. Localizar el puerto de escucha de SSH

Busca el estado `LISTEN` en el puerto TCP 22. Se ven los sockets de IPv4 e IPv6. Para leer la tabla completa, ejecuta `sudo ss -lntup` sin los filtros de presentación.

```bash
sudo ss -lntup | cut -c1-95 | head -n 13
```

![Localizar el puerto de escucha de SSH](labs/00-ubuntu-command-reference/ubuntu-terminal/images/locate-the-ssh-listener.png)

#### 15. Relacionar el puerto con su proceso

Consulta las columnas `COMMAND` y `PID` junto a `*:22 (LISTEN)`. En esta instalación, systemd mantiene el socket y activa SSH cuando llega una conexión.

```bash
sudo lsof -i -P -n | head -n 12
```

![Relacionar el puerto con su proceso](labs/00-ubuntu-command-reference/ubuntu-terminal/images/match-the-port-to-its-process.png)

#### 16. Conectar al puerto TCP 22

Netcat muestra `succeeded` cuando el servicio local acepta la conexión TCP. En esta prueba no se envían credenciales SSH.

```bash
nc -zv 127.0.0.1 22
```

![Conectar al puerto TCP 22](labs/00-ubuntu-command-reference/ubuntu-terminal/images/connect-to-tcp-port-22.png)

#### 17. Localizar la misma conexión en el registro

El servicio arranca, escucha en el puerto 22 y registra `Connection closed by 127.0.0.1`. La prueba local cerró la conexión antes de iniciar sesión.

```bash
sudo journalctl -u ssh -n 6 --no-pager
```

![Localizar la misma conexión en el registro](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-same-connection-in-the-journal.png)

#### 18. Comparar una conexión TCP rechazada

Repite la prueba local en el puerto 8098. Esta vez aparece `Connection refused`. El paso siguiente busca un servicio en escucha en la misma máquina.

```bash
nc -zv 127.0.0.1 8098
```

![Comparar una conexión TCP rechazada](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-a-refused-tcp-connection.png)

#### 19. Buscar un servicio en el puerto rechazado

El filtro para el puerto de origen 8098 solo devuelve la cabecera. En el momento de la prueba ningún socket TCP local escuchaba en ese puerto.

```bash
ss -ltn 'sport = :8098'
```

![Buscar un servicio en el puerto rechazado](labs/00-ubuntu-command-reference/ubuntu-terminal/images/look-for-a-listener-on-the-refused-port.png)

### Administrar una cuenta de prueba y permisos de archivo

#### 20. Consultar la identidad actual

La sesión pertenece a `ubuntu`, con UID 1000. La lista incluye el grupo `sudo`, que permite realizar los cambios administrativos siguientes.

```bash
id
```

![Consultar la identidad actual](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-current-identity.png)

#### 21. Crear la cuenta local

Crea `demo-user` con el acceso por contraseña desactivado. Ubuntu genera el grupo principal, crea el directorio personal y copia los archivos de `/etc/skel`.

```bash
sudo adduser --disabled-password --gecos "" demo-user
```

![Crear la cuenta local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/create-the-local-account.png)

#### 22. Consultar el UID y el GID asignados

La cuenta recibe el UID 1001 y el GID 1001. Entre los grupos suplementarios aparece `users`. Revisa esta lista antes de modificarla.

```bash
id demo-user
```

![Consultar el UID y el GID asignados](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-assigned-uid-and-gid.png)

#### 23. Añadir un grupo suplementario

En la máquina aislada, añade `sudo` con `-aG`. El segundo comando confirma que se conserva `users`. Las sesiones abiertas deben renovarse para recibir los grupos nuevos.

```bash
sudo usermod -aG sudo demo-user && groups demo-user
```

![Añadir un grupo suplementario](labs/00-ubuntu-command-reference/ubuntu-terminal/images/add-one-supplementary-group.png)

#### 24. Consultar los permisos iniciales

El archivo pertenece a `ubuntu:ubuntu`. Con `-rw-r--r--` el propietario puede escribir, y el grupo y los demás usuarios pueden leer.

```bash
ls -l readme.txt
```

![Consultar los permisos iniciales](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-initial-mode.png)

#### 25. Cambiar el propietario y el grupo

Aplica `chown` al archivo de prueba. El listado siguiente muestra `demo-user` en ambas columnas de propiedad y conserva los permisos anteriores.

```bash
sudo chown demo-user:demo-user readme.txt && ls -l readme.txt
```

![Cambiar el propietario y el grupo](labs/00-ubuntu-command-reference/ubuntu-terminal/images/change-the-owner-and-group.png)

#### 26. Comprobar el efecto del modo 750

El nuevo modo es `-rwxr-x---`. El propietario recibe los tres permisos, el grupo puede leer y ejecutar, y los demás usuarios quedan sin acceso. El ejemplo ilustra los bits con un archivo de prueba.

```bash
sudo chmod 750 readme.txt && ls -l readme.txt
```

![Comprobar el efecto del modo 750](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-effect-of-mode-750.png)

#### 27. Examinar un script antes de ejecutarlo

El archivo de prueba empieza con `#!/bin/sh` e imprime un mensaje. Su modo inicial `-rw-r--r--` carece del permiso de ejecución.

```bash
ls -l example.sh && cat example.sh
```

![Examinar un script antes de ejecutarlo](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-a-script-before-running-it.png)

#### 28. Asignar el modo 755 al script

El propietario ya puede leer, escribir y ejecutar. El grupo y los demás usuarios pueden leer y ejecutar. El listado muestra `-rwxr-xr-x`.

```bash
chmod 755 example.sh && ls -l example.sh
```

![Asignar el modo 755 al script](labs/00-ubuntu-command-reference/ubuntu-terminal/images/give-the-script-mode-755.png)

#### 29. Ejecutar el script local

El prefijo `./` selecciona el archivo de la carpeta actual. El mensaje `Ubuntu demo` confirma que el intérprete ejecutó el archivo.

```bash
./example.sh
```

![Ejecutar el script local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/run-the-local-script.png)

#### 30. Retirar el acceso administrativo temporal

Retira únicamente la pertenencia a `sudo` y ejecuta de nuevo `id`. Se conservan el grupo principal y `users`.

```bash
sudo deluser demo-user sudo && id demo-user
```

![Retirar el acceso administrativo temporal](labs/00-ubuntu-command-reference/ubuntu-terminal/images/remove-temporary-administrative-access.png)

### Comprobar los paquetes y el registro de arranque

#### 31. Revisar el estado de los paquetes

`dpkg --audit` vuelve al indicador sin incidencias en este equipo. Si aparecen nombres de paquetes, examina el estado indicado antes de modificar el sistema.

```bash
sudo dpkg --audit
```

![Revisar el estado de los paquetes](labs/00-ubuntu-command-reference/ubuntu-terminal/images/audit-package-state.png)

#### 32. Completar la configuración pendiente

`dpkg --configure -a` procesa los paquetes desempaquetados que aún requieren configuración. En esta instalación limpia terminó correctamente sin mostrar mensajes.

```bash
sudo dpkg --configure -a
```

![Completar la configuración pendiente](labs/00-ubuntu-command-reference/ubuntu-terminal/images/finish-pending-package-configuration.png)

#### 33. Identificar los repositorios configurados

Ubuntu 24.04 guarda estas entradas en `ubuntu.sources`. Identifica la distribución base y los canales de actualizaciones, versiones adaptadas y seguridad.

```bash
grep -E '^(Types|URIs|Suites):' /etc/apt/sources.list.d/ubuntu.sources
```

![Identificar los repositorios configurados](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-configured-repositories.png)

#### 34. Consultar los datos de un paquete

Usa `apt-cache show` para consultar la versión de Bash, su arquitectura, el origen y las dependencias antes de planificar un cambio.

```bash
apt-cache show bash | head -n 14
```

![Consultar los datos de un paquete](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-package-metadata.png)

#### 35. Comparar las versiones instaladas y candidatas

Consulta `Installed` y `Candidate` para Bash y Coreutils. En ambos casos las versiones coinciden según el índice local de APT.

```bash
apt-cache policy bash coreutils
```

![Comparar las versiones instaladas y candidatas](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-installed-and-candidate-versions.png)

#### 36. Simular una instalación con APT

Con `-s`, APT calcula los cambios sin aplicarlos. Bash ya tiene la versión candidata y el resumen indica cero instalaciones nuevas.

```bash
sudo apt-get -s install bash | tail -n 10
```

![Simular una instalación con APT](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-an-apt-installation.png)

#### 37. Consultar las actualizaciones pendientes

APT calcula la actualización con los índices locales. Esta imagen aislada indica cero actualizaciones en la simulación.

```bash
apt-get -s upgrade | tail -n 8
```

![Consultar las actualizaciones pendientes](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-pending-upgrades.png)

#### 38. Comprobar si hay dependencias que reparar

Prueba primero el cálculo de reparación con `-s`. Los contadores en cero indican que APT no propuso reparar dependencias en este equipo.

```bash
apt-get --fix-broken install -s
```

![Comprobar si hay dependencias que reparar](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-whether-dependencies-need-repair.png)

#### 39. Simular la eliminación automática

Revisa la lista de paquetes que se eliminarían antes de aplicar cambios. Esta simulación conserva todos los paquetes.

```bash
apt-get autoremove --purge -s
```

![Simular la eliminación automática](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-automatic-removal.png)

#### 40. Consultar los mensajes recientes del kernel

El registro del kernel muestra la ampliación del sistema ext4 de `vda1` durante el inicio de la máquina. El nombre del dispositivo permite relacionarlo con la partición raíz anterior.

```bash
sudo dmesg | tail -n 9
```

![Consultar los mensajes recientes del kernel](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-recent-kernel-messages.png)

#### 41. Consultar los últimos eventos del sistema

`journalctl -xe` incluye mensajes explicativos. En el fragmento se ven los recursos usados por `snapd.service` y la apertura de una sesión local de sudo.

```bash
sudo journalctl -xe --no-pager | tail -n 9
```

![Consultar los últimos eventos del sistema](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-latest-system-events.png)

#### 42. Identificar el arranque actual

El índice de arranque `0` corresponde al inicio actual. Compara las entradas del registro con la hora de inicio que devuelve `uptime -s`.

```bash
sudo journalctl --list-boots --no-pager; uptime -s
```

![Identificar el arranque actual](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-current-boot.png)

#### 43. Localizar los ajustes de recuperación de GRUB

El menú generado está en `/boot/grub/grub.cfg`. La opción que deshabilitaría las entradas de recuperación está comentada en `/etc/default/grub`. La guía de GRUB muestra el menú en la consola.

```bash
ls /boot/grub; grep -i recovery /etc/default/grub
```

![Localizar los ajustes de recuperación de GRUB](labs/00-ubuntu-command-reference/ubuntu-terminal/images/locate-grub-recovery-settings.png)

#### 44. Buscar unidades de systemd con fallos

La lista de esta máquina está vacía. Si aparece una unidad, revisa el fallo con `systemctl status` y `journalctl -u` seguidos de su nombre.

```bash
systemctl --failed --no-pager
```

![Buscar unidades de systemd con fallos](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-for-failed-systemd-units.png)

### Recuperar las herramientas de red en una máquina sin Internet

#### 45. Comprobar qué herramientas están disponibles

La terminal encuentra `htop`, `ss`, `ip` y `lsof`. En la salida faltan las rutas solicitadas de `netstat` e `ifconfig`.

```bash
command -v htop netstat ifconfig ss ip lsof
```

![Comprobar qué herramientas están disponibles](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-which-tools-are-available.png)

#### 46. Reproducir el error de ifconfig

Al ejecutar `ifconfig` aparece `command not found`. El comando `ip a` de los pasos anteriores sigue disponible en esta instalación.

```bash
ifconfig
```

![Reproducir el error de ifconfig](labs/00-ubuntu-command-reference/ubuntu-terminal/images/reproduce-the-ifconfig-error.png)

#### 47. Reproducir el error de netstat

La segunda utilidad presenta el mismo error. Ambos comandos pertenecen al paquete `net-tools` de Ubuntu.

```bash
netstat -tulnp
```

![Reproducir el error de netstat](labs/00-ubuntu-command-reference/ubuntu-terminal/images/reproduce-the-netstat-error.png)

#### 48. Localizar la versión candidata de net-tools

El índice de `net-tools` muestra `Installed: (none)` y la versión candidata `2.10-0.1ubuntu4.4`. La máquina de prueba recibió el paquete oficial AMD64 en un medio de solo lectura.

```bash
apt-cache policy htop net-tools tree
```

![Localizar la versión candidata de net-tools](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-net-tools-candidate.png)

#### 49. Comparar la suma de comprobación del paquete

Compara el SHA-256 del paquete con el de la versión candidata en el índice de confianza de APT. Ambos valores coinciden para esta compilación.

```bash
sha256sum net-tools*.deb; apt-cache show net-tools | grep -m 1 SHA256
```

![Comparar la suma de comprobación del paquete](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-the-package-checksum.png)

#### 50. Simular la instalación del paquete local

APT propone un paquete nuevo y ninguna eliminación. La simulación comprueba el plan de instalación antes de obtener el archivo.

```bash
sudo apt-get -s install ./net-tools*.deb | tail -n 9
```

![Simular la instalación del paquete local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/simulate-the-local-package-installation.png)

#### 51. Identificar el fallo de lectura del paquete local

La instalación real indica `Permission denied` para el paquete ubicado en `/home/ubuntu/demo`. Las líneas de progreso por sí solas no confirman el éxito.

```bash
sudo apt-get install ./net-tools*.deb | tail -n 8
```

![Identificar el fallo de lectura del paquete local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/trace-the-local-package-read-failure.png)

#### 52. Verificar el fallo de instalación

`dpkg-query` sigue sin encontrar `net-tools` instalado. Comprueba la ruta antes de repetir el intento.

```bash
dpkg-query -W net-tools; command -v ifconfig netstat
```

![Verificar el fallo de instalación](labs/00-ubuntu-command-reference/ubuntu-terminal/images/verify-the-failed-installation.png)

#### 53. Examinar los permisos de toda la ruta

En otra copia de la misma máquina, `namei` muestra el modo `drwxr-x---` de `/home/ubuntu`. Otros usuarios no pueden atravesar ese directorio aunque el archivo sea legible.

```bash
namei -l "$PWD"/net-tools*.deb
```

![Examinar los permisos de toda la ruta](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-permissions-along-the-path.png)

#### 54. Comprobar el acceso como usuario de APT

Prueba la lectura como `_apt`. El código `1` confirma que esa cuenta no puede acceder al archivo en su ubicación original.

```bash
sudo -u _apt test -r "$PWD"/net-tools*.deb; echo $?
```

![Comprobar el acceso como usuario de APT](labs/00-ubuntu-command-reference/ubuntu-terminal/images/test-access-as-the-apt-user.png)

#### 55. Copiar el paquete verificado a la caché de APT

Copia el archivo verificado con modo 644 a la caché de APT. Los permisos del directorio personal quedan intactos.

```bash
sudo install -m 644 net-tools*.deb /var/cache/apt/archives/
```

![Copiar el paquete verificado a la caché de APT](labs/00-ubuntu-command-reference/ubuntu-terminal/images/place-the-verified-package-in-the-apt-cache.png)

#### 56. Comprobar el archivo en caché

El listado de la caché muestra que el paquete pertenece a `root:root` y permite la lectura a las demás cuentas.

```bash
ls -l /var/cache/apt/archives/net-tools*.deb
```

![Comprobar el archivo en caché](labs/00-ubuntu-command-reference/ubuntu-terminal/images/confirm-the-cached-file.png)

#### 57. Repetir la prueba de lectura

La misma comprobación sobre la copia en caché devuelve `0`. La cuenta de APT ya puede leerla.

```bash
sudo -u _apt test -r /var/cache/apt/archives/net-tools*.deb; echo $?
```

![Repetir la prueba de lectura](labs/00-ubuntu-command-reference/ubuntu-terminal/images/repeat-the-read-test.png)

#### 58. Instalar desde la caché local

`--no-download` mantiene la instalación sin conexión. Aparece un aviso sobre la entrada no interactiva. El registro muestra después el desempaquetado, `Setting up net-tools` y el procesamiento final.

```bash
sudo apt-get --no-download install -y net-tools
```

![Instalar desde la caché local](labs/00-ubuntu-command-reference/ubuntu-terminal/images/install-from-the-local-cache.png)

#### 59. Confirmar las dos rutas de los ejecutables

La versión instalada coincide con la candidata. Los comandos ya se encuentran en `/usr/sbin/ifconfig` y `/usr/bin/netstat`.

```bash
dpkg-query -W net-tools; command -v ifconfig netstat
```

![Confirmar las dos rutas de los ejecutables](labs/00-ubuntu-command-reference/ubuntu-terminal/images/confirm-both-executable-paths.png)

#### 60. Leer los contadores de la interfaz con ifconfig

Ahora `enp0s2` aparece con la dirección IPv4 `10.0.2.15`, su máscara y los contadores de transmisión y recepción.

```bash
ifconfig enp0s2
```

![Leer los contadores de la interfaz con ifconfig](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-interface-counters-with-ifconfig.png)

#### 61. Ver los puertos en escucha con netstat

Compara las filas TCP y UDP con la salida anterior de `ss`. Ambas muestran el servicio SSH en el puerto 22.

```bash
sudo netstat -tulnp
```

![Ver los puertos en escucha con netstat](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-listening-ports-with-netstat.png)

#### 62. Simular la retirada del paquete

La simulación muestra `Remv net-tools`. La retirada normal puede conservar archivos de configuración administrados por el paquete.

```bash
apt-get -s remove net-tools | tail -n 8
```

![Simular la retirada del paquete](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-removing-the-package.png)

#### 63. Comparar la retirada con la purga

La simulación de purga indica `Purg net-tools`. La purga también retiraría los archivos de configuración administrados por el paquete. Ambas pruebas usaron `-s` y las herramientas siguen instaladas.

```bash
apt-get -s purge net-tools | tail -n 8
```

![Comparar la retirada con la purga](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-removal-with-purge.png)

[Referencia de comandos](labs/00-ubuntu-command-reference/ubuntu-terminal/commands.es.txt)

[Guía del módulo](labs/00-ubuntu-command-reference/README.es.md)

<a id="interfaces-users-and-file-permissions"></a>

## Ubuntu Server, redes y cuentas locales

### Ubuntu Server en VirtualBox

#### 1. Medio de instalación de Ubuntu Server

El punto de partida es la [descarga de Ubuntu Server](https://ubuntu.com/download/server). La máquina utiliza la imagen ISO de Ubuntu Server 24.04.2 LTS para AMD64.

![Medio de instalación de Ubuntu Server](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Crear la máquina virtual

En VirtualBox, elige `Nueva` y asigna un nombre a la máquina. En esta guía usaremos `Ubuntu Server Lab 1`. VirtualBox identifica Linux y Ubuntu de 64 bits.

![Crear la máquina virtual](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Elegir la carpeta de destino y la ISO

Selecciona la carpeta de la máquina en el disco que alojará el almacenamiento virtual. Abre el selector de imágenes y elige `ubuntu-24.04.2-live-server-amd64.iso`.

![Elegir la carpeta de destino y la ISO](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Revisar el aviso de instalación desatendida

La instalación desatendida marca el nombre de host propuesto. En la instalación manual se asigna el nombre del servidor dentro de Ubuntu.

![Revisar el aviso de instalación desatendida](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Usar el instalador interactivo

Activa `Omitir instalación desatendida`. Las opciones de teclado, almacenamiento y cuenta se definirán en el instalador de Ubuntu.

![Usar el instalador interactivo](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Asignar memoria y procesadores

En `Hardware`, asigna 2048 MB de memoria y dos procesadores virtuales. La opción EFI permanece desmarcada en esta máquina.

![Asignar memoria y procesadores](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Crear el disco VDI

Selecciona la opción de crear un disco duro virtual, usa el formato VDI y fija una capacidad de 25 GB. Deja desmarcada la reserva del tamaño completo y termina el asistente.

![Crear el disco VDI](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Localizar el adaptador NAT

Con la máquina apagada, abre `Configuración` y entra en `Red`. El adaptador 1 empieza en modo NAT.

![Localizar el adaptador NAT](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Conectar la máquina a la red mediante un puente

Cambia a `Adaptador puente` y selecciona la interfaz activa del equipo anfitrión. En este caso se usa una Intel I211 Gigabit y el modo promiscuo permanece en `Denegar`.

![Conectar la máquina a la red mediante un puente](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Comprobar la máquina antes de arrancar

El resumen muestra los dos procesadores, la ISO en la unidad óptica, el disco VDI en SATA y el adaptador puente. Inicia la máquina.

![Comprobar la máquina antes de arrancar](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Menú de inicio del instalador

En el menú GRUB, elige `Try or Install Ubuntu Server` y pulsa Intro para arrancar desde la ISO.

![Menú de inicio del instalador](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detección del disco y de la interfaz

El kernel identifica el disco como `sda` y cambia el nombre de la interfaz de `eth0` a `enp0s3`. Ambos nombres reaparecen durante la instalación.

![Detección del disco y de la interfaz](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. Traza del kernel durante el arranque

Los mensajes de arranque se detienen y aparece una traza del kernel. Las líneas visibles no permiten identificar la causa.

![Traza del kernel durante el arranque](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Mantener la máquina en ejecución

Durante la pausa aparece el cuadro de cierre de VirtualBox. Al elegir `Cancelar`, la máquina sigue encendida y el arranque puede continuar.

![Mantener la máquina en ejecución](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/keep-the-vm-running.png)

#### 15. Continuación del arranque

El arranque continúa. El registro avanza por la preparación del sistema de archivos, la configuración regional y el nombre del equipo antes de abrir el instalador.

![Continuación del arranque](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/resume-initialization.png)

#### 16. Seleccionar el idioma del instalador

Usa las flechas y pulsa Intro. El video usa `English`, de ahí los rótulos que aparecen en las pantallas siguientes.

![Seleccionar el idioma del instalador](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-installer-language.png)

#### 17. Configurar la distribución del teclado

La distribución y la variante son `English (US)`. Selecciona la distribución que corresponda al teclado antes de escribir la contraseña de la cuenta.

![Configurar la distribución del teclado](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Elegir el tipo de servidor

Mantén seleccionada la instalación estándar de `Ubuntu Server`. Las opciones de instalación mínima y búsqueda de controladores de terceros quedan desmarcadas.

![Elegir el tipo de servidor](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-server-installation.png)

#### 19. Comprobar la dirección por DHCP

Espera a que `enp0s3` reciba una dirección. El instalador obtiene `10.0.0.154/24` antes de pasar a la configuración del proxy.

![Comprobar la dirección por DHCP](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Dejar vacío el campo del proxy

Esta red tiene acceso directo a los repositorios. Deja vacío el campo de dirección del proxy y continúa.

![Dejar vacío el campo del proxy](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Comprobar el repositorio de Ubuntu

La prueba de `http://do.archive.ubuntu.com/ubuntu/` finaliza correctamente. El instalador obtiene los índices de Noble, actualizaciones y paquetes retroportados.

![Comprobar el repositorio de Ubuntu](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Elegir almacenamiento guiado con LVM

Elige el disco virtual de 25 GB y mantén activada la agrupación con LVM. En esta máquina el cifrado LUKS queda desmarcado.

![Elegir almacenamiento guiado con LVM](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Revisar las particiones

El esquema reserva 2 GB para `/boot` y asigna unos 11,5 GB al volumen lógico raíz. Quedan unos 11,5 GB libres en el grupo de volúmenes.

![Revisar las particiones](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirmar el disco seleccionado

Comprueba que el destino sea el disco virtual nuevo y vacío. La opción `Continue` aplica los cambios de particiones y formatea los volúmenes seleccionados.

![Confirmar el disco seleccionado](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Crear la cuenta local

Escribe el nombre visible, el del servidor, el usuario y una contraseña. Para iniciar sesión se usa el valor del campo `Pick a username`.

![Crear la cuenta local](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-local-account.png)

#### 26. Posponer Ubuntu Pro

Elige `Skip for now` para continuar con la instalación estándar.

![Posponer Ubuntu Pro](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Revisar el acceso SSH

En esta etapa queda desmarcada la opción `Install OpenSSH server`. El primer inicio de sesión se realiza desde la consola de VirtualBox.

![Revisar el acceso SSH](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-ssh-access.png)

#### 28. Revisar los paquetes opcionales

La lista de paquetes snap incluye MicroK8s, Nextcloud y Docker. Continúa sin seleccionar paquetes para mantener la instalación base.

![Revisar los paquetes opcionales](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-optional-server-packages.png)

#### 29. Aplicar las particiones al disco

El registro muestra cómo Curtin crea las particiones del disco virtual y el grupo de volúmenes LVM.

![Aplicar las particiones al disco](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/write-the-disk-layout.png)

#### 30. Instalar los paquetes del sistema

El registro detallado continúa con el desempaquetado del firmware, los módulos y la imagen del kernel de Linux.

![Instalar los paquetes del sistema](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/install-the-system-packages.png)

#### 31. Aviso del monitor de CPU durante la instalación

El sistema muestra `soft lockup - CPU#1 stuck for 25s!`. La pantalla siguiente confirma que la instalación terminó.

![Aviso del monitor de CPU durante la instalación](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Instalación en el disco virtual

El instalador indica `Installation complete!`. Vuelve al menú del instalador y reinicia la máquina.

![Instalación en el disco virtual](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. Aviso al desmontar el CD-ROM

Al aparecer `Failed unmounting cdrom.mount - /cdrom`, comprueba que la ISO esté desmontada antes de pulsar Intro. Después la máquina arranca desde el disco virtual.

![Aviso al desmontar el CD-ROM](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Revisar los mensajes de apagado

Durante el apagado también aparecen dispositivos de bucle ocupados. La máquina se reinicia sin repetir la instalación.

![Revisar los mensajes de apagado](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Esperar a que termine cloud-init

La consola llega a `tty1`. Aparecen mensajes de `cloud-init` mientras Ubuntu termina de preparar la configuración regional.

![Esperar a que termine cloud-init](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Iniciar sesión en la consola virtual

Escribe el usuario creado en el perfil y su contraseña. La consola no muestra los caracteres de la contraseña.

![Iniciar sesión en la consola virtual](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. Primer inicio de sesión en Ubuntu 24.04.2 LTS

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dirección dinámica en enp0s3

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc) · [Apuntes de la sesión](labs/01-interfaces-users-and-file-permissions/ubuntu-server/commands.es.txt)

### Dirección IP estática con Netplan

#### 1. Identificar las dos direcciones IPv4

Ejecuta `ip a` en la consola de la máquina virtual. La misma interfaz `enp0s3` tiene `10.0.0.200/24` y una segunda dirección obtenida por DHCP, `10.0.0.154/24`. Esta combinación explica por qué hay que revisar la configuración.

![Identificar las dos direcciones IPv4](labs/01-interfaces-users-and-file-permissions/netplan/images/identify-the-two-ipv4-addresses.png)

#### 2. Vaciar la configuración activa de la interfaz en la máquina virtual

La sesión ejecuta `ip addr flush dev enp0s3` desde la consola de VirtualBox. Al repetir `ip a`, el enlace está activo y sin dirección IPv4. Este cambio interrumpe las conexiones que usan la interfaz.

![Vaciar la configuración activa de la interfaz en la máquina virtual](labs/01-interfaces-users-and-file-permissions/netplan/images/clear-the-live-interface-in-the-vm.png)

#### 3. Volver a consultar las direcciones

En la siguiente consulta aparecen de nuevo las dos direcciones IPv4. Conviene comprobar tanto el estado activo de la interfaz como los archivos que lee Netplan.

![Volver a consultar las direcciones](labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-addresses-again.png)

#### 4. Indicar la interfaz al retirar una dirección

`ip addr del 10.0.0.200/24` devuelve `"dev" argument is required`. La orden completa es `ip addr del 10.0.0.200/24 dev enp0s3`.

![Indicar la interfaz al retirar una dirección](labs/01-interfaces-users-and-file-permissions/netplan/images/specify-the-device-when-removing-an-address.png)

#### 5. Retirar la otra dirección de la interfaz de prueba

Tras la primera eliminación queda la dirección dinámica. El siguiente comando es `ip addr del 10.0.0.154/24 dev enp0s3`. En el listado posterior desaparece la línea `inet` del adaptador.

![Retirar la otra dirección de la interfaz de prueba](labs/01-interfaces-users-and-file-permissions/netplan/images/remove-the-remaining-lease-from-the-test-interface.png)

#### 6. Revisar la configuración estática

Abre `nano /etc/netplan/01-netcfg.yaml`. Este archivo contiene la IP `10.0.0.200/24`, la puerta de enlace `10.0.0.1` y dos servidores DNS.

![Revisar la configuración estática](labs/01-interfaces-users-and-file-permissions/netplan/images/inspect-the-static-configuration.png)

#### 7. Localizar el archivo de cloud-init

El directorio contiene un segundo archivo YAML. Ábrelo con `nano /etc/netplan/50-cloud-init.yaml` para comprobar si también define la misma interfaz.

![Localizar el archivo de cloud-init](labs/01-interfaces-users-and-file-permissions/netplan/images/locate-the-cloud-init-file.png)

#### 8. Localizar la interfaz que falta

En este borrador, `dhcp4` aparece directamente bajo `ethernets`. Falta el nombre de la interfaz y el intérprete no puede asociar el ajuste a `enp0s3`.

![Localizar la interfaz que falta](labs/01-interfaces-users-and-file-permissions/netplan/images/find-the-missing-network-interface.png)

#### 9. Error de sangría en YAML

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

#### 10. Añadir el bloque de la interfaz

Añade `enp0s3:` bajo `ethernets:`. Alinea las propiedades de la interfaz al mismo nivel. En esta captura la línea de DNS sigue demasiado a la derecha.

![Añadir el bloque de la interfaz](labs/01-interfaces-users-and-file-permissions/netplan/images/add-the-interface-block.png)

#### 11. Corregir la sangría irregular

En el segundo intento, `netplan apply` señala la línea 7, columna 21, con `Invalid YAML: inconsistent indentation`. Alinea la clave de DNS con `dhcp4`.

![Corregir la sangría irregular](labs/01-interfaces-users-and-file-permissions/netplan/images/correct-inconsistent-indentation.png)

#### 12. Error al escribir la clave de DNS

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

#### 13. Lista de servidores DNS corregida

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

#### 14. Comprobar el resultado con DHCP activado

El YAML ya se interpreta correctamente, pero `ip a` sigue mostrando dos direcciones. La dirección estática de un archivo convive con `dhcp4: true` en el otro.

![Comprobar el resultado con DHCP activado](labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-result-with-dhcp-enabled.png)

#### 15. Desactivar DHCP en el segundo archivo

Cambia `dhcp4` a `false` en `50-cloud-init.yaml`, guarda el archivo y vuelve a ejecutar `netplan apply` desde la consola de la máquina.

![Desactivar DHCP en el segundo archivo](labs/01-interfaces-users-and-file-permissions/netplan/images/disable-dhcp-in-the-second-file.png)

#### 16. Confirmar que queda una sola dirección

Ahora solo aparece `10.0.0.200/24` en `enp0s3`. La dirección dinámica ya no figura en el listado.

![Confirmar que queda una sola dirección](labs/01-interfaces-users-and-file-permissions/netplan/images/verify-the-single-address.png)

#### 17. IP estática y puerta de enlace

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

#### 18. Guardar el segundo ejemplo de direccionamiento

El editor confirma el destino `/etc/netplan/01-netcfg.yaml`. La dirección del segundo ejemplo pertenece a otra subred y cambia también la puerta de enlace.

![Guardar el segundo ejemplo de direccionamiento](labs/01-interfaces-users-and-file-permissions/netplan/images/save-the-second-addressing-example.png)

#### 19. Revisar la puerta de enlace y los DNS

El archivo guardado contiene `192.168.1.100/24`, `192.168.1.1` y la lista de DNS en una línea, `[8.8.8.8, 8.8.4.4]`.

![Revisar la puerta de enlace y los DNS](labs/01-interfaces-users-and-file-permissions/netplan/images/review-the-gateway-and-dns-list.png)

#### 20. Distinguir los avisos pendientes

Netplan advierte sobre los permisos de `01-netcfg.yaml` y el uso obsoleto de `gateway4`. Los avisos continúan después de resolver los errores de YAML.

![Distinguir los avisos pendientes](labs/01-interfaces-users-and-file-permissions/netplan/images/separate-the-remaining-warnings.png)

#### 21. Dirección confirmada en enp0s3

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](labs/01-interfaces-users-and-file-permissions/netplan/commands.es.txt)

### Usuarios locales y pertenencia a grupos

#### 1. Crear una cuenta local de prueba

Desde la consola de administración, ejecuta `adduser michael`. Ubuntu crea el grupo `michael`, asigna el UID 1001 y prepara `/home/michael` a partir de `/etc/skel`.

![Crear una cuenta local de prueba](labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-local-test-account.png)

#### 2. Completar el perfil de la cuenta

Escribe la nueva contraseña dos veces, revisa los campos opcionales del perfil y confirma con `y`. Ubuntu añade la cuenta al grupo suplementario `users`.

![Completar el perfil de la cuenta](labs/01-interfaces-users-and-file-permissions/local-accounts/images/complete-the-account-profile.png)

#### 3. Añadir el usuario a sudo y comprobar sus grupos

Una barra invertida al final deja la consola a la espera de otra línea. Tras pulsar Ctrl+C, se completa `usermod -aG sudo michael`. La salida de `id michael` incluye `27(sudo)` junto con los grupos anteriores.

![Añadir el usuario a sudo y comprobar sus grupos](labs/01-interfaces-users-and-file-permissions/local-accounts/images/add-the-user-to-sudo-and-check-membership.png)

#### 4. Crear un grupo y asignarlo como principal

Ejecuta `groupadd guest` y luego `adduser --ingroup guest labguest`. La cuenta recibe el UID 1002, el grupo principal `guest` y el directorio personal `/home/labguest`.

![Crear un grupo y asignarlo como principal](labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirmar la segunda cuenta

La segunda cuenta sigue la misma secuencia de contraseña y confirmación. Ubuntu también añade a `labguest` al grupo suplementario `users`.

![Confirmar la segunda cuenta](labs/01-interfaces-users-and-file-permissions/local-accounts/images/confirm-the-second-account.png)

#### 6. Consultar los grupos de la cuenta invitada

`id labguest` devuelve `gid=1002(guest)` y `100(users)`. La cuenta no aparece en el grupo `sudo`.

![Consultar los grupos de la cuenta invitada](labs/01-interfaces-users-and-file-permissions/local-accounts/images/inspect-the-guest-account.png)

#### 7. Corregir el nombre de usuario

Durante la limpieza, `deluser --remove-home labguset` falla porque el nombre está mal escrito. Al usar `deluser --remove-home labguest` se eliminan la cuenta temporal y su directorio personal.

![Corregir el nombre de usuario](labs/01-interfaces-users-and-file-permissions/local-accounts/images/correct-a-misspelled-username.png)

#### 8. Eliminar el grupo y corregir la opción

Tras `groupdel guest`, el siguiente comando lleva `--remove-hombre`. La terminal devuelve `Unknown option` y muestra `--remove-home` entre las opciones válidas.

![Eliminar el grupo y corregir la opción](labs/01-interfaces-users-and-file-permissions/local-accounts/images/remove-the-group-and-correct-the-option.png)

#### 9. Eliminación de la cuenta temporal

El último comando es `deluser --remove-home michael`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](labs/01-interfaces-users-and-file-permissions/local-accounts/commands.es.txt)

### Permisos de archivos y directorios personales

#### 1. Crear el directorio y abrir el archivo

Ejecuta `mkdir ~/materia` y abre `vi ~/materia/estudiante.txt`. La sesión se ejecuta como root y, en este caso, `~` equivale a `/root`.

![Crear el directorio y abrir el archivo](labs/01-interfaces-users-and-file-permissions/file-permissions/images/create-the-directory-and-open-the-file.png)

#### 2. Entrar en modo de inserción en vi

Pulsa `i` para editar el archivo. En la esquina inferior izquierda aparece `-- INSERT --`.

![Entrar en modo de inserción en vi](labs/01-interfaces-users-and-file-permissions/file-permissions/images/enter-insert-mode-in-vi.png)

#### 3. Guardar el texto y definir los permisos del propietario

El editor confirma dos líneas y 24 bytes escritos. El primer cambio es `chmod 700 ~/materia/estudiante.txt`. El propietario obtiene permisos de lectura, escritura y ejecución.

![Guardar el texto y definir los permisos del propietario](labs/01-interfaces-users-and-file-permissions/file-permissions/images/save-the-text-and-set-owner-permissions.png)

#### 4. Comparar los permisos del grupo

`chmod 070 ~/materia/estudiante.txt` asigna los tres permisos al grupo. El primer y el último dígito son cero. A continuación, `mkdir ~/materia2` prepara el destino de la copia.

![Comparar los permisos del grupo](labs/01-interfaces-users-and-file-permissions/file-permissions/images/compare-the-group-permissions.png)

#### 5. Falta la virgulilla en la ruta de destino

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 6. Revisar la limpieza y la primera consulta

En el video se elimina la carpeta original de prueba. El comando `ls -ls ~materia2` devuelve `No such file or directory` porque falta la barra en la ruta.

![Revisar la limpieza y la primera consulta](labs/01-interfaces-users-and-file-permissions/file-permissions/images/review-cleanup-and-the-first-lookup.png)

#### 7. La ruta completa del directorio personal

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](labs/01-interfaces-users-and-file-permissions/file-permissions/commands.es.txt)

[Guía del módulo](labs/01-interfaces-users-and-file-permissions/README.es.md)

<a id="packages-scheduled-jobs-and-disks"></a>

## Paquetes, programación de procesos y almacenamiento

[Abrir el módulo 02](labs/02-packages-scheduled-jobs-and-disks/README.es.md) · [Apuntes del módulo](labs/02-packages-scheduled-jobs-and-disks/notes/overview.es.md)

### Repositorios de APT y actualización de paquetes

#### Interpretar los dos avisos de APT

##### 1. Abrir una consola de administrador

Abrí una consola de administrador en una máquina virtual de prueba con Ubuntu Server. Comprueba el equipo y la cuenta antes de modificar paquetes u orígenes.

```bash
sudo su
```

![Abrir una consola de administrador](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-a-root-shell.png)

##### 2. Actualizar los índices de paquetes

Actualicé los índices. Los servidores de Ubuntu respondieron para `noble`, `noble-updates`, `noble-backports` y `noble-security`.

```bash
apt update
```

![Actualizar los índices de paquetes](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/refresh-the-package-indexes.png)

##### 3. Localizar la URL que falla

La línea `Err:6` identifica el PPA de Bashtop. La petición de `noble Release` devolvió `404 Not Found`.

![Localizar la URL que falla](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

##### 4. Ver por qué APT desactiva el origen

APT indica que el repositorio carece del archivo `Release`. Por defecto desactiva las actualizaciones desde ese origen. Mantuve la verificación activa y busqué la entrada.

![Ver por qué APT desactiva el origen](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-why-apt-disables-the-source.png)

##### 5. Consultar la actualización propuesta

Pedí la actualización con los índices disponibles. APT leyó las listas de paquetes y calculó las dependencias.

```bash
apt upgrade
```

![Consultar la actualización propuesta](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-proposed-upgrade.png)

##### 6. Reconocer el despliegue gradual

APT aplazó ocho paquetes, entre ellos `openssh-client`, por el despliegue gradual. Anoté la cifra para compararla con el resultado tras retirar el PPA.

![Reconocer el despliegue gradual](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/spot-the-phased-rollout.png)

#### Localizar el archivo de cada repositorio

##### 7. Localizar el archivo de orígenes de Ubuntu

En esta máquina, `/etc/apt/sources.list` remite a `/etc/apt/sources.list.d/ubuntu.sources`. Ese archivo contiene las entradas de Ubuntu.

```bash
cat /etc/apt/sources.list
```

![Localizar el archivo de orígenes de Ubuntu](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-ubuntu-sources-file.png)

##### 8. Reconocer el error de ruta

Probé `cat /etc/apt/sources.list/*` y recibí `Not a directory`. Había tratado el archivo como directorio y faltaba la terminación `.d`.

![Reconocer el error de ruta](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/recognize-a-file-path-error.png)

##### 9. Identificar el PPA por su URI

Añadí `.d` y leí los archivos del directorio. La URI de Launchpad, la distribución `noble` y el componente `main` identifican el origen de Bashtop que falló.

```bash
cat /etc/apt/sources.list.d/*
```

![Identificar el PPA por su URI](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/match-the-ppa-by-uri.png)

##### 10. Revisar el repositorio principal de Ubuntu

El archivo de Ubuntu incluye `noble`, `noble-updates` y `noble-backports`. El campo `Signed-By` apunta al llavero de Ubuntu.

![Revisar el repositorio principal de Ubuntu](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-ubuntu-archive-entry.png)

##### 11. Identificar el origen de seguridad

La entrada `noble-security` usa `security.ubuntu.com`. Consérvala.

![Identificar el origen de seguridad](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-security-suite.png)

##### 12. Interpretar el error de directorio

Después probé `cat /etc/apt/sources.list.d/` sin indicar un archivo. Al ver `Is a directory`, cambié a `ls` para consultar los nombres.

![Interpretar el error de directorio](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-directory-error.png)

##### 13. Encontrar el archivo del PPA

El PPA está en `bashtop-monitor-ubuntu-bashtop-noble.sources`. Ubuntu guarda sus propios orígenes por separado.

```bash
ls /etc/apt/sources.list.d/
```

![Encontrar el archivo del PPA](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/find-the-exact-ppa-filename.png)

#### Quitar el paquete y revisar el origen

##### 14. Purgar la copia instalada

En la máquina de prueba purgué Bashtop con confirmación automática. APT mostró `Removing bashtop (0.9.25-1)` y calculó que liberaría 255 kB. Revisa la lista de paquetes antes de usar `-y` en otro equipo.

```bash
apt purge bashtop -y
```

![Purgar la copia instalada](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/purge-the-installed-copy.png)

##### 15. Comprobar qué archivo permanece

Volví a listar el directorio. El archivo `.sources` de Bashtop seguía allí tras la purga. La aplicación se había eliminado y el PPA seguía configurado.

```bash
ls /etc/apt/sources.list.d/
```

![Comprobar qué archivo permanece](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-which-file-remains.png)

##### 16. Probar el comando eliminado

La consola devuelve `Command 'bashtop' not found` y propone opciones de instalación.

```bash
bashtop
```

![Probar el comando eliminado](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/try-the-removed-command.png)

##### 17. Confirmar el estado del paquete

Repetí `apt purge bashtop`. APT indicó `Package 'bashtop' is not installed, so not removed` y siguió mostrando `python3-psutil` como dependencia en desuso.

![Confirmar el estado del paquete](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-package-state.png)

#### Instalar Bashtop desde Ubuntu

##### 18. Buscar en la caché de paquetes

La búsqueda aún devolvía `bashtop`, `bpytop` y `btop`. La caché muestra paquetes disponibles incluso después de desinstalarlos. Elegí `bashtop` para comprobar de dónde se descargaba.

```bash
apt-cache search bashtop
```

![Buscar en la caché de paquetes](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

##### 19. Comprobar el origen de la descarga

La línea `Get:1` muestra una descarga de 55,5 kB desde `do.archive.ubuntu.com`, sección `noble/universe`. Ubuntu ofrece la versión 0.9.25-1.

```bash
apt install bashtop
```

![Comprobar el origen de la descarga](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-download-source.png)

##### 20. Seguir la configuración del paquete

APT desempaquetó y configuró Bashtop. Las últimas líneas indican que el kernel estaba actualizado y que ningún servicio necesitaba reiniciarse.

![Seguir la configuración del paquete](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/follow-package-configuration.png)

#### Interpretar el monitor de recursos

##### 21. Ejecutar el programa instalado

Ejecuté la misma orden que había fallado tras la purga. Esta vez se abrió el monitor.

```bash
bashtop
```

![Ejecutar el programa instalado](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/run-the-installed-program.png)

##### 22. Observar el inicio del monitor

La pantalla de inicio muestra la creación del coproceso de `psutil`.

![Observar el inicio del monitor](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/watch-the-monitor-initialize.png)

##### 23. Consultar la carga por núcleo

El panel superior separa los dos núcleos virtuales y muestra al lado los promedios de carga.

![Consultar la carga por núcleo](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-cpu-load-by-core.png)

##### 24. Comparar memoria y almacenamiento

Bashtop muestra 1,92 GiB de RAM y un volumen raíz de 11,1 GiB. Las barras de cada disco indican el espacio usado y libre.

![Comparar memoria y almacenamiento](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/compare-memory-and-storage.png)

##### 25. Consultar el tráfico de red

En `enp0s3` la descarga era de 1,00 KiB/s y el total recibido alcanzaba 5,25 MiB. Compara la velocidad del momento con el total acumulado.

![Consultar el tráfico de red](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-network-traffic.png)

##### 26. Leer la tabla de procesos

El panel derecho muestra el PID, el programa, los argumentos, el usuario y el consumo de cada proceso.

![Leer la tabla de procesos](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-process-table.png)

##### 27. Abrir el proceso de Bashtop

Seleccioné el PID 1841 de esta máquina. El panel de detalle muestra `bash /usr/bin/bashtop`, su proceso padre y el tiempo transcurrido. El PID puede variar en otra sesión.

![Abrir el proceso de Bashtop](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-the-bashtop-process.png)

##### 28. Desplazarse por la lista de procesos

Me desplacé hasta los procesos del kernel. El panel de detalle seguía mostrando Bashtop y pude compararlo con los demás procesos.

![Desplazarse por la lista de procesos](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/scroll-through-the-process-list.png)

##### 29. Inspeccionar un proceso del kernel

Al seleccionar el PID 427, el proceso padre cambia a `kthreadd` y se muestra el estado de ese proceso.

![Inspeccionar un proceso del kernel](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-a-kernel-worker.png)

##### 30. Revisar el progreso de inicio

La pantalla de inicio muestra la comprobación de herramientas, la recogida de datos y el dibujo de la interfaz.

![Revisar el progreso de inicio](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-startup-progress.png)

##### 31. Volver a la consola

Cierra el monitor. Vuelve a aparecer el indicador del administrador.

![Volver a la consola](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/return-to-the-shell.png)

#### Cancelar una purga y después confirmarla

##### 32. Revisar la purga propuesta

Omite `-y` para ver la lista de paquetes y la pregunta de confirmación antes de continuar.

```bash
apt purge bashtop
```

![Revisar la purga propuesta](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/review-the-proposed-purge.png)

##### 33. Rechazar el cambio

Responde `n`. APT muestra `Abort.` y conserva el paquete instalado.

![Rechazar el cambio](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/decline-the-change.png)

##### 34. Confirmar la purga automáticamente

Tras revisar la lista, la segunda ejecución usa `-y`. Ahora la salida incluye `Removing bashtop`.

```bash
apt purge bashtop -y
```

![Confirmar la purga automáticamente](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-purge-automatically.png)

##### 35. Eliminar la dependencia en desuso

APT eliminó `python3-psutil`, la única dependencia en desuso que enumeró en esta máquina. Revisa la lista sin `-y` antes de aceptar la eliminación automática en otro equipo.

```bash
apt autoremove -y
```

![Eliminar la dependencia en desuso](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/remove-the-unused-dependency.png)

#### Retirar el PPA y repetir las dos comprobaciones

##### 36. Seleccionar el origen obsoleto

Comprobé que la URI de Launchpad y la distribución `noble` coincidían con el error inicial. Después retiré el PPA de Bashtop por su nombre. Esta operación cambia los orígenes configurados.

```bash
add-apt-repository --remove ppa:bashtop-monitor/bashtop -y
```

![Seleccionar el origen obsoleto](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/target-the-obsolete-source.png)

##### 37. Verificar la retirada de la entrada del PPA

La salida indica `Removing entry from /etc/apt/sources.list.d/bashtop-monitor-ubuntu-bashtop-noble.sources`. La herramienta actualizó después los índices restantes.

![Verificar la retirada de la entrada del PPA](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

##### 38. Repetir la actualización inicial

Los cuatro orígenes de Ubuntu responden. Desaparecen la URL de Bashtop y el error del archivo Release.

```bash
apt update
```

![Repetir la actualización inicial](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/repeat-the-original-update.png)

##### 39. Enumerar las versiones pendientes

Compara cada versión candidata con la instalada. Ocho paquetes siguen teniendo versiones más recientes disponibles.

```bash
apt list --upgradable
```

![Enumerar las versiones pendientes](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/list-the-pending-versions.png)

##### 40. Comprobar qué sigue aplazado

El resultado sigue siendo `0 upgraded` y `8 not upgraded`. APT atribuye el aplazamiento al despliegue gradual. Al retirar el PPA desapareció el error 404 y las mismas ocho actualizaciones siguieron pendientes.

```bash
apt upgrade
```

![Comprobar qué sigue aplazado](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.es.txt) · [Abrir este tema](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/README.es.md)

### Programación de procesos con cron y at

#### Programar una actualización diaria

##### 1. Comprobar la cuenta activa

Abrí una consola de administrador en una máquina virtual desechable con Ubuntu. El crontab pertenece a la cuenta que lo edita, por lo que estas tareas se ejecutarían con privilegios de administrador.

```bash
sudo su
```

![Comprobar la cuenta activa](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/check-the-active-account.png)

##### 2. Abrir el editor de crontab

Usa la opción de edición. En este equipo se abre GNU nano 7.2.

```bash
crontab -e
```

![Abrir el editor de crontab](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/open-the-crontab-editor.png)

##### 3. Revisar las entradas existentes

GNU nano 7.2 abrió un crontab que ya contenía los dos horarios. Volví a escribirlos uno por uno para esta prueba. Conserva las demás entradas cuando edites tu propio archivo.

![Revisar las entradas existentes](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-existing-entries.png)

##### 4. Identificar los cinco campos de tiempo

De izquierda a derecha se indican los minutos, la hora, el día del mes, el mes y el día de la semana. Un asterisco admite cualquier valor en su campo.

![Identificar los cinco campos de tiempo](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/identify-the-five-time-fields.png)

##### 5. Preparar la secuencia de comandos

El operador `&&` ejecuta la actualización de paquetes solo si se renuevan los índices correctamente. Con cinco asteriscos se ejecutaría cada minuto. Ajusta la hora antes de guardar.

![Preparar la secuencia de comandos](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/draft-the-command-chain.png)

##### 6. Fijar los minutos y la hora

Escribí `0 23` para los minutos y la hora. La línea aún estaba incompleta. Después de la hora deben ir tres campos `*` para que la tarea sea diaria.

![Fijar los minutos y la hora](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/set-the-minute-and-hour.png)

##### 7. Revisar la entrada diaria completa

Revisé los cinco campos y el espacio antes de `apt`. La entrada programa una actualización diaria a las 23:00 del servidor. La opción `-y` acepta la actualización automáticamente.

```cron
0 23 * * * apt update && apt upgrade -y
```

![Revisar la entrada diaria completa](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

##### 8. Guardar el archivo temporal

En nano, pulsa Ctrl+X, confirma los cambios y acepta el nombre temporal con Intro. Comprobé la línea guardada al volver a abrir el editor.

![Guardar el archivo temporal](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-the-temporary-file.png)

#### Añadir un reinicio semanal

##### 9. Volver a abrir el mismo crontab

Abre de nuevo el editor con la misma cuenta para colocar el reinicio semanal debajo de la actualización diaria.

```bash
crontab -e
```

![Volver a abrir el mismo crontab](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/reopen-the-same-crontab.png)

##### 10. Comprobar que se guardó la actualización

La línea de la actualización sigue ahí. Pasa a la línea siguiente para añadir el segundo horario.

![Comprobar que se guardó la actualización](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/verify-that-the-update-persisted.png)

##### 11. Elegir la hora del reinicio

Escribí `0 3` para las 03:00. Un reinicio interrumpe las sesiones y servicios activos. Limita este ejemplo a una máquina virtual desechable y reserva una ventana de mantenimiento antes de cualquier reinicio real.

![Elegir la hora del reinicio](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/choose-an-early-restart-time.png)

##### 12. Limitar el reinicio al domingo

Escribe asteriscos para el día del mes y el mes. El último `0` selecciona el domingo.

![Limitar el reinicio al domingo](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/limit-the-restart-to-sunday.png)

##### 13. Detectar la letra sobrante

El borrador termina en `/sbin/rebootg`. La `g` sobrante cambia el nombre del ejecutable.

![Detectar la letra sobrante](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/spot-the-extra-letter.png)

##### 14. Corregir la ruta del ejecutable

Eliminé la `g` sobrante antes de guardar. Con `/sbin/reboot`, la segunda línea programa un reinicio cada domingo a las 03:00.

```cron
0 3 * * 0 /sbin/reboot
```

![Corregir la ruta del ejecutable](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/correct-the-executable-path.png)

##### 15. Guardar ambos horarios

Vuelve a confirmar el nombre del archivo. Nano usa otro archivo temporal en esta edición.

![Guardar ambos horarios](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-both-schedules.png)

#### Comprobar los horarios guardados y preparar at

##### 16. Leer la confirmación de instalación

El mensaje `crontab: installing new crontab` confirma la instalación. La grabación termina sin mostrar la ejecución de la actualización nocturna ni del reinicio del domingo.

![Leer la confirmación de instalación](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-installation-confirmation.png)

##### 17. Comprobar si at está instalado

APT indica que `at` ya está en la versión 3.2.5-2.1ubuntu3. No hace falta instalar otro paquete.

```bash
apt install at -y
```

![Comprobar si at está instalado](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

##### 18. Habilitar e iniciar atd

Pedí que el servicio se activara al arrancar y que se iniciara de inmediato con `--now`. La salida muestra que systemd sincroniza `atd.service` con el script de arranque.

```bash
systemctl enable --now atd
```

![Habilitar e iniciar atd](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/enable-and-start-atd.png)

##### 19. Revisar primero el directorio temporal

Antes de programar la tarea consulté `/tmp`. Contenía `snap-private-tmp` y varios directorios con el prefijo `systemd-private-`. Borrar archivos temporales puede interrumpir servicios activos.

```bash
ls /tmp
```

![Revisar primero el directorio temporal](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-temporary-directory-first.png)

#### Contrastar una tarea puntual con el reloj

##### 20. Enviar una orden para una sola ejecución

**Solo en una máquina virtual desechable. No repitas esta limpieza.** Envié una orden de borrado a `at now + 1 minute`. La consola expandió el comodín `/tmp/*` sin comillas al enviar la orden. El ejemplo que sigue a la comprobación final guarda la hora en un archivo de prueba.

![Enviar una orden para una sola ejecución](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/submit-a-one-time-job.png)

##### 21. Identificar el número de tarea y el intérprete

El aviso identifica `/bin/sh` como intérprete. La siguiente línea muestra `job 3 at Thu Jun  5 21:51:00 2025`. Así se comprueba que `at` aceptó la solicitud.

![Identificar el número de tarea y el intérprete](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

##### 22. Comparar el reloj del sistema

Consulté el reloj del servidor. Marcaba `09:51:15 PM AST`, quince segundos después de la hora programada de las 21:51:00.

```bash
date
```

![Comparar el reloj del sistema](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/compare-the-system-clock.png)

##### 23. Comparar el segundo listado del directorio

El segundo `ls /tmp` devolvió el indicador sin listar entradas. Habían desaparecido los nombres visibles, un resultado compatible con la limpieza programada. `ls` sin opciones omite los archivos ocultos y la grabación no muestra el código de salida de la tarea.

```bash
ls /tmp
```

![Comparar el segundo listado del directorio](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-second-directory-listing.png)

#### Prueba opcional con un archivo de fecha y hora

Este ejemplo es independiente de la grabación. Usa una cuenta de prueba sin privilegios y un nombre de archivo nuevo. Envía la tarea y consulta la cola con `atq`.

```bash
echo 'date > "$HOME/at-demo.txt"' | at now + 1 minute
atq
```

Pasada la hora programada, ejecuta `cat "$HOME/at-demo.txt"`. La fecha en el archivo permite comprobar que se ejecutó la orden.

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.es.txt) · [Abrir este tema](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/README.es.md)

### Particiones y montaje de un volumen ext4

#### Crear un disco virtual vacío

##### 1. Identificar el disco del sistema

Usé una máquina virtual de VirtualBox apagada. El disco del sistema Ubuntu ocupaba el puerto SATA 0 y tenía 25 GB. Consérvalo intacto y usa otro disco vacío para esta prueba.

![Identificar el disco del sistema](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-system-disk.png)

##### 2. Abrir la configuración de la máquina virtual

Abre la configuración de la máquina virtual y entra en **Almacenamiento** en la columna izquierda. La máquina de la captura usa la vista de experto.

![Abrir la configuración de la máquina virtual](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-vm-settings.png)

##### 3. Localizar los controladores de almacenamiento

El controlador IDE contiene la imagen de la unidad óptica. El VDI de Ubuntu está en SATA.

![Localizar los controladores de almacenamiento](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-storage-controllers.png)

##### 4. Elegir el tipo de unidad

Seleccioné SATA y abrí el menú para añadir una unidad. Elige **Disco duro** para abrir el selector de discos.

![Elegir el tipo de unidad](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-hard-disk.png)

##### 5. Iniciar el asistente de discos

En el selector de discos, usa Crear para generar una imagen nueva. La opción Añadir registraría una que ya existe.

![Iniciar el asistente de discos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/start-the-disk-wizard.png)

##### 6. Revisar el nombre y el tamaño propuestos

El asistente propone inicialmente 25 GB. Abre el selector de carpetas para dar al disco nuevo un nombre propio.

![Revisar el nombre y el tamaño propuestos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-file-and-size.png)

##### 7. Asignar nombre al nuevo VDI

Guardé el archivo nuevo como `DATA LAB 2.vdi`. El nombre permite distinguirlo de la imagen del sistema y del archivo anterior `DATA.vdi` que aparece en el selector.

![Asignar nombre al nuevo VDI](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/name-the-new-vdi.png)

##### 8. Ajustar la capacidad virtual a 20 GB

Elige VDI y deja desmarcada la reserva anticipada de todo el espacio. Al finalizar se crea una imagen de tamaño dinámico.

![Ajustar la capacidad virtual a 20 GB](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/set-a-20-gb-virtual-capacity.png)

##### 9. Verificar el medio recién creado

En la lista de discos sin conectar, la entrada nueva muestra 20 GB de capacidad virtual y apenas 2 MB ocupados en el anfitrión.

![Verificar el medio recién creado](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-new-medium.png)

#### Conectar el VDI al controlador correcto

##### 10. Comprobar si el disco quedó conectado

Al volver al almacenamiento, en SATA solo aparece la imagen de Ubuntu. El VDI ya existe, pero aún falta conectarlo a la máquina.

![Comprobar si el disco quedó conectado](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-whether-the-disk-is-attached.png)

##### 11. Detectar la primera conexión en IDE

La primera vez conecté `DATA LAB 2.vdi` en IDE, encima de la imagen óptica. El disco del sistema seguía en SATA. Corregí la conexión antes de arrancar.

![Detectar la primera conexión en IDE](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/notice-the-first-attachment-under-ide.png)

##### 12. Confirmar la unidad seleccionada

Los atributos muestran el dispositivo primario 0 de IDE y un VDI de 20 GB. Comprueba estos datos antes de desconectar una unidad.

![Confirmar la unidad seleccionada](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-the-selected-device.png)

##### 13. Desconectar la imagen nueva

Usé la opción **Quitar conexión** en el VDI de 20 GB. Así lo desconecté de IDE y conservé la imagen para volver a utilizarla.

![Desconectar la imagen nueva](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/detach-the-new-image.png)

##### 14. Añadir el disco en SATA

Selecciona primero SATA y elige el disco duro en el menú para añadir unidades.

![Añadir el disco en SATA](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/add-a-disk-under-sata.png)

##### 15. Seleccionar la imagen correcta

Había dos imágenes de 20 GB. Seleccioné `DATA LAB 2.vdi` por su nombre y pulsé **Elegir**.

![Seleccionar la imagen correcta](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/select-the-intended-image.png)

##### 16. Guardar la configuración de dos discos

Los dos VDI ya aparecen bajo SATA. Confirma con Aceptar para aplicar el cambio.

![Guardar la configuración de dos discos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/save-the-two-disk-layout.png)

##### 17. Confirmar la asignación de los puertos

El resumen muestra Ubuntu en el puerto SATA 0 y el disco nuevo de 20 GB en el puerto SATA 1. La unidad óptica sigue en IDE.

![Confirmar la asignación de los puertos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-both-port-assignments.png)

#### Identificar la nueva unidad en Ubuntu

##### 18. Arrancar la máquina

Inicia la máquina tras comprobar el orden de los discos. VirtualBox empieza a cargar el sistema existente.

![Arrancar la máquina](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/boot-the-machine.png)

##### 19. Iniciar sesión en Ubuntu Server

Inicié sesión en la instalación existente. La consola identificó Ubuntu 24.04.2 LTS y el kernel `6.8.0-60-generic`.

![Iniciar sesión en Ubuntu Server](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/sign-in-to-ubuntu-server.png)

##### 20. Abrir la consola de administración

Cambié a `root`. En esta consola `~` equivale a `/root`, así que `~/DiscoLab` quedará dentro del directorio personal del administrador.

```bash
sudo su
```

![Abrir la consola de administración](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-administrator-shell.png)

##### 21. Comparar sda y sdb

El disco `sda` de 25G contiene `/boot` y el volumen montado en `/`. El disco nuevo `sdb` de 20G aparece sin particiones. **Comprueba el dispositivo, el tamaño y los puntos de montaje en tu propia máquina antes de escribir.** Los nombres pueden variar.

```bash
lsblk
```

![Comparar sda y sdb](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/compare-sda-and-sdb.png)

##### 22. Abrir el disco vacío en fdisk

Abrí el disco de prueba completo, `/dev/sdb`. El mensaje inicial indica que los cambios permanecen en memoria hasta que escriba la tabla de particiones.

```bash
fdisk /dev/sdb
```

![Abrir el disco vacío en fdisk](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-empty-disk-in-fdisk.png)

#### Particionar el disco de 20 GiB

##### 23. Revisar la tabla de particiones propuesta

Este disco no tiene una tabla de particiones reconocible. En esta máquina fdisk prepara una tabla de tipo DOS con MBR.

![Revisar la tabla de particiones propuesta](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-disk-label.png)

##### 24. Solicitar una partición nueva

Escribe `n` en el indicador de órdenes. El menú ofrece particiones primarias y extendidas.

![Solicitar una partición nueva](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/request-a-new-partition.png)

##### 25. Elegir una partición primaria

Escribe `p` y acepta el número de partición 1 con Intro. El dispositivo nuevo será `/dev/sdb1`.

![Elegir una partición primaria](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-a-primary-partition.png)

##### 26. Aceptar el sector inicial

Pulsa Intro para usar el sector inicial predeterminado, 2048.

![Aceptar el sector inicial](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/accept-the-first-sector.png)

##### 27. Corregir la respuesta al pedir el último sector

Escribí `w` antes de tiempo, cuando `fdisk` aún pedía `Last sector`. La pregunta se repitió. Pulsé Intro para aceptar el último sector predeterminado, `41943039`, y reservé la orden de escritura para el indicador principal.

![Corregir la respuesta al pedir el último sector](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/correct-the-last-sector-entry.png)

##### 28. Comprobar el tamaño de la partición

La partición Linux nueva ocupa 20 GiB. Comprueba el tamaño antes de guardar la tabla.

![Comprobar el tamaño de la partición](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-the-partition-size.png)

##### 29. Guardar la tabla

Tras comprobar el disco y el tamaño, escribí `w` en `Command (m for help)`. La respuesta fue `The partition table has been altered.`

![Guardar la tabla](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/write-the-table.png)

##### 30. Esperar a que el kernel vuelva a leer la tabla

La terminal informa de la relectura de la tabla y la sincronización del disco antes de devolver el control.

![Esperar a que el kernel vuelva a leer la tabla](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/wait-for-the-kernel-to-reread-the-table.png)

#### Crear el sistema de archivos ext4

##### 31. Formatear la partición nueva

**El formateo destruye los datos de la partición elegida.** Formateé la partición nueva `/dev/sdb1` del disco de prueba vacío. Comprueba el `1` final antes de continuar. La salida muestra el UUID del sistema de archivos.

```bash
mkfs.ext4 /dev/sdb1
```

![Formatear la partición nueva](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

##### 32. Localizar las copias del superbloque

El formateador enumera los bloques que contienen copias del superbloque de ext4.

![Localizar las copias del superbloque](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/locate-backup-superblocks.png)

##### 33. Confirmar el fin del formateo

La escritura de las tablas de grupos, inodos, diario y metadatos debe finalizar. Cada línea termina en `done`.

![Confirmar el fin del formateo](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-that-formatting-completed.png)

#### Montar la partición y crear un archivo

##### 34. Crear el punto de montaje

Crea `DiscoLab` en el directorio personal de root. Conserva las mayúsculas en todos los comandos.

```bash
mkdir ~/DiscoLab
```

![Crear el punto de montaje](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/create-the-mount-point.png)

##### 35. Montar el sistema de archivos

Indica primero la partición y después el directorio existente.

```bash
mount /dev/sdb1 ~/DiscoLab
```

![Montar el sistema de archivos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/attach-the-filesystem.png)

##### 36. Entrar en el directorio de montaje

Entra en el directorio antes de crear el archivo de prueba.

```bash
cd ~/DiscoLab
```

![Entrar en el directorio de montaje](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/enter-the-mounted-directory.png)

##### 37. Crear un archivo de prueba vacío

El indicador ya muestra `~/DiscoLab`. Crea allí `volume-test.txt`.

```bash
touch volume-test.txt
```

![Crear un archivo de prueba vacío](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

##### 38. Identificar el archivo junto a lost+found

El listado mostró `volume-test.txt` y `lost+found`, el directorio de recuperación creado por ext4. Usé esos dos nombres para la comparación posterior.

```bash
ls
```

![Identificar el archivo junto a lost+found](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-file-beside-lost-found.png)

#### Cambiar el punto de montaje y comprobar la persistencia

##### 39. Salir del directorio montado

Después de repetir `cd ~/DiscoLab`, ejecuté `cd ~` para salir del volumen. Así evité que el directorio de trabajo de la consola impidiera el desmontaje.

```bash
cd ~/DiscoLab
cd ~
```

![Salir del directorio montado](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/leave-the-mounted-directory.png)

##### 40. Detectar el error al escribir unmount

Probé `unmount ~/DiscoLab`. Ubuntu devolvió `Command 'unmount' not found` y sugirió `umount`.

![Detectar el error al escribir unmount](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-typo-in-unmount.png)

##### 41. Desmontar con el comando corregido

Usé `umount` sin la primera `n`. La orden devolvió el control a la consola sin mostrar errores.

```bash
umount ~/DiscoLab
```

![Desmontar con el comando corregido](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

##### 42. Montar la partición en otra ruta

Monté la misma partición `/dev/sdb1` en `/mnt` sin volver a formatearla. Comprueba que `/mnt` esté disponible antes de usarlo.

```bash
mount /dev/sdb1 /mnt
```

![Montar la partición en otra ruta](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/mount-the-partition-at-a-second-path.png)

##### 43. Verificar el archivo tras volver a montar

Al listar `/mnt` volvieron a aparecer `volume-test.txt` y `lost+found`. El archivo de prueba se conservó al cambiar de punto de montaje. Comprobé su presencia por el nombre.

```bash
ls /mnt
```

![Verificar el archivo tras volver a montar](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-file-after-remounting.png)

##### 44. Consultar el orden de los comandos

El historial recoge el intento fallido con `unmount` y la corrección con `umount`. Las dos órdenes de montaje usan `/dev/sdb1`. La salida anterior de `ls /mnt` confirma el resultado.

```bash
history
```

![Consultar el orden de los comandos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/review-the-recorded-command-order.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.es.txt) · [Abrir este tema](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/README.es.md)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Arranque, Bash y SSH

### Menú de arranque y tiempo de espera de GRUB

#### 1. Configuración inicial de arranque

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

#### 2. Detección del kernel y aviso de os-prober

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. Comprobar el kernel tras el arranque

Tras el primer reinicio, la pantalla de acceso muestra Ubuntu 24.04.2 LTS con el kernel `6.8.0-60-generic`. Compara esa versión con la imagen que detectó `update-grub`. El menú aparece en un arranque posterior.

![Comprobar el kernel tras el arranque](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/confirm-ubuntu-kernel.png)

#### 4. Espera de veinte segundos

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

#### 5. Menú tras el reinicio

El menú de GRUB en un arranque posterior permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Apuntes y comandos](labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.es.txt) · [Guía del tema](labs/03-boot-settings-shell-scripts-and-ssh/grub/README.es.md)

### Respaldos e informes de red con Bash

El informe y el respaldo son archivos distintos. El listado posterior solo comprueba el informe.

#### 1. Permisos del script

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

#### 2. Fallo al listar el respaldo

El script anuncia que creó el respaldo. Al ejecutar `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` intenta conectar con `bak_11-06-2025` y muestra `Cannot connect`. El corte coincide con los dos puntos del nombre. La línea `tar: Child returned status 128` corresponde al proceso hijo. El listado falló y quedó pendiente verificar el contenido.

![Fallo al listar el respaldo](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

#### 3. Informe de red guardado en el escritorio

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `reportSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

#### 4. Localizar el informe en la carpeta de destino

Ejecuta `ls` en `~/Desktop`. El listado incluye `reportSo3.txt`, el nombre elegido al ejecutar el script. Así se comprueba que existe el archivo. Para revisar el contenido hay que abrirlo.

![Localizar el informe en la carpeta de destino](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Apuntes y comandos](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.es.txt) · [Guía del tema](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/README.es.md)

### Administración remota con OpenSSH

`lab01` representa la cuenta oculta en las capturas. Sustitúyela por tu usuario de la máquina virtual.

#### 1. OpenSSH escucha en el puerto 22

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

#### 2. Comprobar el paquete de OpenSSH

Más adelante, `apt install -y openssh-server` indica que la versión `1:9.6p1-3ubuntu13.12` ya está al día. Esta consulta comprueba la versión del paquete. La anterior, `systemctl status ssh`, mostraba el servicio en ejecución.

![Comprobar el paquete de OpenSSH](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/check-openssh-package.png)

#### 3. El directorio oculto .ssh

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

#### 4. Archivo de identidad en PowerShell

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Archivo de identidad en PowerShell](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

#### 5. Regla del cortafuegos y permisos de administración

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Apuntes y comandos](labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.es.txt) · [Guía del tema](labs/03-boot-settings-shell-scripts-and-ssh/openssh/README.es.md)

[Guía del módulo](labs/03-boot-settings-shell-scripts-and-ssh/README.es.md)

<a id="web-mail-and-print-services"></a>

## Servicios web, correo e impresión

### Apache y NGINX en el mismo servidor

Comprobé primero la sintaxis, luego el puerto de escucha y por último la respuesta desde otro equipo. El sitio puede seguir sin responder aunque pase la prueba de sintaxis.

#### 1. Sitio virtual de Apache

`a2ensite michaelrobles.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

#### 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

#### 4. Revisar el segundo puerto en el registro de NGINX

Tras cambiar el puerto de escucha, el registro vuelve a mostrar `Address already in use`, esta vez para `0.0.0.0:8080`. Revisa el puerto de cada error antes de probar el sitio desde Windows. Estas líneas no identifican qué proceso lo ocupaba.

![Revisar el segundo puerto en el registro de NGINX](labs/04-web-mail-and-print-services/apache-nginx/images/check-the-second-port.png)

#### 5. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 6. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Apuntes y comandos](labs/04-web-mail-and-print-services/apache-nginx/commands.es.txt) · [Guía del tema](labs/04-web-mail-and-print-services/apache-nginx/README.es.md)

### Correo saliente con Postfix y Gmail

Omití las credenciales de las capturas. La respuesta SMTP final confirma la aceptación por el servidor de retransmisión. Para acreditar la entrega habría que comprobar el buzón de destino.

#### 1. Revisar la configuración inicial de Postfix

El instalador resalta `Internet Site`. Esa pantalla describe la entrega directa por SMTP. Para usar después el servidor de retransmisión hay que configurar otros parámetros en `main.cf`, entre ellos la tabla SASL.

![Revisar la configuración inicial de Postfix](labs/04-web-mail-and-print-services/postfix/images/postfix-configuration-type.png)

#### 2. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

#### 3. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 4. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

#### 5. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Abrir la captura a tamaño completo](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Apuntes y comandos](labs/04-web-mail-and-print-services/postfix/commands.es.txt) · [Guía del tema](labs/04-web-mail-and-print-services/postfix/README.es.md)

### Impresión en PDF desde Windows con CUPS

#### 1. Identificar el controlador de impresión PDF

Ejecuta `apt install cups cups-pdf -y`. APT selecciona `printer-driver-cups-pdf` para satisfacer la solicitud de `cups-pdf`. Usa el nombre que eligió APT al consultar los paquetes instalados.

![Identificar el controlador de impresión PDF](labs/04-web-mail-and-print-services/cups/images/resolve-cups-pdf-driver.png)

#### 2. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

#### 3. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

#### 4. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf` con un tamaño de 4257 bytes. La práctica contemplaba imprimir desde Windows. Este listado confirma el archivo en el servidor. Para identificar al cliente que envió el trabajo habría que consultar el registro de la cola.

![Archivo PDF en el servidor](labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Apuntes y comandos](labs/04-web-mail-and-print-services/cups/commands.es.txt) · [Guía del tema](labs/04-web-mail-and-print-services/cups/README.es.md)

[Guía del módulo](labs/04-web-mail-and-print-services/README.es.md)

<a id="file-replication-and-http-failover"></a>

## Replicación y disponibilidad de servicios

### Replicación de directorios con rsync

`lab01` y `lab02` representan las dos cuentas de prueba. Usa carpetas desechables. Simula la copia con `--dry-run` y comprueba la dirección antes de usar `--delete`.

#### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

#### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `lab02@10.0.0.201:/home/lab02/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

#### 3. Elegir el editor de la cuenta de sincronización

La primera edición abre un crontab vacío para la cuenta que ejecutará rsync. El menú `Choose 1-4 [1]` ofrece `/bin/nano` como primera opción. Comprueba el nombre de la cuenta antes de guardar el horario.

![Elegir el editor de la cuenta de sincronización](labs/05-file-replication-and-http-failover/rsync/images/choose-crontab-editor.png)

#### 4. Una sincronización por minuto

La entrada `* * * * * /home/lab01/sync.sh` programa el script cada minuto. La entrada por sí sola no demuestra que se haya ejecutado.

![Una sincronización por minuto](labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

#### 5. Comprobar el contenido de la réplica

En el destino, `ls` muestra archivos numerados y un nombre parcialmente oculto. Con un solo listado no se puede saber cuándo llegó ese archivo ni si lo copió la tarea de cron. Para comprobar la réplica, guarda un listado del destino, crea en el origen un archivo de prueba como `replica-test.txt` y compara el listado después de la siguiente ejecución programada. Contrasta la hora con el registro de la tarea.

![Comprobar el contenido de la réplica](labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Apuntes y comandos](labs/05-file-replication-and-http-failover/rsync/commands.es.txt) · [Guía del tema](labs/05-file-replication-and-http-failover/rsync/README.es.md)

### Clúster de dos nodos con Heartbeat

Compara las dos direcciones fijas con la compartida. Una respuesta de la dirección compartida por sí sola no indica qué nodo contestó.

#### 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Relacionar los nombres de los nodos con sus direcciones

En `/etc/hosts`, `10.0.0.201` corresponde al clon y `10.0.0.200` al primer nodo. Compara los nombres locales con las dos entradas `node` de Heartbeat. Oculté los nombres en las capturas.

![Relacionar los nombres de los nodos con sus direcciones](labs/05-file-replication-and-http-failover/heartbeat/images/map-heartbeat-nodes.png)

#### 3. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

#### 4. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

#### 5. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Apuntes y comandos](labs/05-file-replication-and-http-failover/heartbeat/commands.es.txt) · [Guía del tema](labs/05-file-replication-and-http-failover/heartbeat/README.es.md)

### Conmutación de HTTP con Keepalived

#### 1. Comprobar los dos paquetes del nodo

Ejecuta `sudo apt install -y apache2 keepalived`. Ambos paquetes ya están al día en la máquina virtual. Si el servidor web sigue sin arrancar, revisa el registro del servicio antes de reinstalarlo.

![Comprobar los dos paquetes del nodo](labs/05-file-replication-and-http-failover/keepalived/images/check-apache-keepalived.png)

#### 2. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 3. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

#### 4. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

[Abrir la captura a tamaño completo](labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

#### 5. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Apuntes y comandos](labs/05-file-replication-and-http-failover/keepalived/commands.es.txt) · [Guía del tema](labs/05-file-replication-and-http-failover/keepalived/README.es.md)

[Guía del módulo](labs/05-file-replication-and-http-failover/README.es.md)

<a id="file-protection-and-access-controls"></a>

## Protección de archivos y control de acceso

### Cifrado de archivos con GnuPG

Usé un archivo de prueba. `lab01` sustituye al identificador local del destinatario en el comando.

#### 1. Instalar las herramientas de GnuPG

Ejecuta `sudo apt install gnupg2 -y`. APT selecciona el paquete y llega a `Setting up gnupg2`. El paso siguiente comprueba la clave del destinatario en el llavero de la cuenta actual.

![Instalar las herramientas de GnuPG](labs/06-file-protection-and-access-controls/gnupg/images/install-gnupg-tools.png)

#### 2. Destinatario ausente del llavero

El primer intento con `gpg -e -r lab01 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

#### 3. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

#### 4. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Apuntes y comandos](labs/06-file-protection-and-access-controls/gnupg/commands.es.txt) · [Guía del tema](labs/06-file-protection-and-access-controls/gnupg/README.es.md)

### Reglas de cortafuegos con iptables y UFW

Usa la consola de la máquina virtual. Bloquear el puerto 22 puede interrumpir el acceso remoto. Los números de regla solo corresponden a las tablas de las capturas.

#### 1. Leer los números de regla antes de hacer cambios

En la consola de la máquina virtual, ejecuta `sudo iptables -L INPUT -v -n --line-numbers`. La regla 7 descarta tráfico TCP al puerto 80 y el contador de paquetes está a cero. Consulta de nuevo la lista tras cada eliminación porque las posiciones cambian.

![Leer los números de regla antes de hacer cambios](labs/06-file-protection-and-access-controls/iptables-ufw/images/inspect-input-before-deletion.png)

#### 2. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

#### 3. Reglas de UFW para SSH y FTP

Desde la consola de la máquina virtual, `sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 4. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Apuntes y comandos](labs/06-file-protection-and-access-controls/iptables-ufw/commands.es.txt) · [Guía del tema](labs/06-file-protection-and-access-controls/iptables-ufw/README.es.md)

### Alertas de red con Snort

#### 1. Comprobar el inicio de Snort

La salida llega a `Initialization Complete` e identifica Snort `2.9.20 GRE (Build 82)`. A continuación compara los identificadores de las reglas locales con las alertas de consola.

![Comprobar el inicio de Snort](labs/06-file-protection-and-access-controls/snort/images/snort-initialization.png)

#### 2. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

#### 3. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

#### 4. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Apuntes y comandos](labs/06-file-protection-and-access-controls/snort/commands.es.txt) · [Guía del tema](labs/06-file-protection-and-access-controls/snort/README.es.md)

### Autenticación de dos factores para SSH

Mantén disponible una consola. Como precaución, valida la configuración con `sudo sshd -t` antes de reiniciar el servicio. Esta comprobación no aparece en la grabación.

#### 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

#### 4. Reiniciar SSH desde la consola de la máquina

Tras el primer rechazo volví a editar `/etc/ssh/sshd_config` y `/etc/pam.d/sshd` y ejecuté `sudo systemctl restart sshd`. Conviene conservar abierta la consola para probar otra sesión.

![Reiniciar SSH desde la consola de la máquina](labs/06-file-protection-and-access-controls/ssh-mfa/images/restart-sshd-from-console.png)

#### 5. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Apuntes y comandos](labs/06-file-protection-and-access-controls/ssh-mfa/commands.es.txt) · [Guía del tema](labs/06-file-protection-and-access-controls/ssh-mfa/README.es.md)

[Guía del módulo](labs/06-file-protection-and-access-controls/README.es.md)

<a id="nfs-samba-and-directory-services"></a>

## Archivos compartidos y servicios de directorio

### Archivos compartidos entre equipos Linux con NFS

El vídeo usa directorios personales. `lab01` y `lab02` sustituyen a las cuentas del servidor y del cliente. El ejemplo alternativo de los apuntes usa `/srv/nfs/OS3`. Mantén la misma ruta de exportación durante cada prueba.

#### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `sample{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch sample{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](labs/07-nfs-samba-and-directory-services/nfs/images/brace-expansion-for-test-filenames.png)

#### 2. Exportación NFS para un cliente

El servidor exporta `/home/lab01/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](labs/07-nfs-samba-and-directory-services/nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Aplicar la exportación NFS con el comando correcto

`sudo exports -a` devuelve `command not found`. El archivo se llama `exports` y la orden es `sudo exportfs -a`. Después de `sudo systemctl restart nfs-kernel-server`, la consulta `sudo systemctl status nfs-kernel-server` muestra `active (exited)` con `status=0/SUCCESS`. Comprueba ahora el montaje desde el cliente.

![Aplicar la exportación NFS con el comando correcto](labs/07-nfs-samba-and-directory-services/nfs/images/correct-exportfs.png)

#### 4. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Montaje del recurso](labs/07-nfs-samba-and-directory-services/nfs/images/mounting-the-share.png)

#### 5. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](labs/07-nfs-samba-and-directory-services/nfs/images/persistent-mount-entry.png)

#### 6. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](labs/07-nfs-samba-and-directory-services/nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Apuntes y comandos](labs/07-nfs-samba-and-directory-services/nfs/commands.es.txt) · [Guía del tema](labs/07-nfs-samba-and-directory-services/nfs/README.es.md)

### Servidor Samba para clientes Windows

Comprobé el recurso `OS3`. `lab01` sustituye a la cuenta local. Los apuntes también incluyen un ejemplo con otro nombre de recurso.

#### 1. Habilitar el arranque de los servicios de Samba

Ejecuta `sudo systemctl enable smbd nmbd`. Los dos mensajes muestran cómo systemd sincroniza la configuración de arranque de cada servicio. Comprueba el acceso desde Windows después de configurar el recurso.

![Habilitar el arranque de los servicios de Samba](labs/07-nfs-samba-and-directory-services/samba/images/enable-samba-services.png)

#### 2. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](labs/07-nfs-samba-and-directory-services/samba/images/access-rules-for-os3.png)

#### 3. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](labs/07-nfs-samba-and-directory-services/samba/images/windows-network-error.png)

#### 4. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `sample81.txt` hasta `sample87.txt`.

![Carpeta compartida en el Explorador](labs/07-nfs-samba-and-directory-services/samba/images/the-shared-folder-in-file-explorer.png)

#### 5. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U lab01` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](labs/07-nfs-samba-and-directory-services/samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Apuntes y comandos](labs/07-nfs-samba-and-directory-services/samba/commands.es.txt) · [Guía del tema](labs/07-nfs-samba-and-directory-services/samba/README.es.md)

### Controlador de dominio Samba para Windows

#### 1. Habilitar el servicio del controlador de dominio

En el equipo dedicado al controlador de dominio, ejecuta `sudo systemctl unmask samba-ad-dc` y después `sudo systemctl enable --now samba-ad-dc`. La salida muestra la configuración de arranque. Las siguientes comprobaciones identifican el dominio configurado y la función del servidor.

![Habilitar el servicio del controlador de dominio](labs/07-nfs-samba-and-directory-services/domain-controller/images/enable-samba-ad-dc.png)

#### 2. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-identity.png)

#### 3. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](labs/07-nfs-samba-and-directory-services/domain-controller/images/samba-configuration-check.png)

#### 4. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](labs/07-nfs-samba-and-directory-services/domain-controller/images/account-selection-in-windows.png)

#### 5. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Apuntes y comandos](labs/07-nfs-samba-and-directory-services/domain-controller/commands.es.txt) · [Guía del tema](labs/07-nfs-samba-and-directory-services/domain-controller/README.es.md)

[Guía del módulo](labs/07-nfs-samba-and-directory-services/README.es.md)

<a id="containers-and-persistent-wordpress"></a>

## Contenedores y almacenamiento persistente

### Docker Engine en Ubuntu

#### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](labs/08-containers-and-persistent-wordpress/docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](labs/08-containers-and-persistent-wordpress/docker-engine/images/client-and-server-versions.png)

#### 3. Descargar la imagen de NGINX

Ejecuta `sudo docker pull nginx:latest`. El mensaje `Downloaded newer image for nginx:latest` identifica la imagen que descargó Docker. El puerto web se publica al crear el contenedor en el siguiente paso.

![Descargar la imagen de NGINX](labs/08-containers-and-persistent-wordpress/docker-engine/images/download-nginx-image.png)

#### 4. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](labs/08-containers-and-persistent-wordpress/docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Apuntes y comandos](labs/08-containers-and-persistent-wordpress/docker-engine/commands.es.txt) · [Guía del tema](labs/08-containers-and-persistent-wordpress/docker-engine/README.es.md)

### Administración de contenedores con Portainer

Antes de iniciar el contenedor, revisa qué puertos publica en el servidor. La asignación `8000:8000` será importante en la prueba de WordPress.

#### 1. Identificar la imagen de Portainer

Revisa la última línea de la descarga. Docker resuelve `portainer/portainer-ce:latest` como `docker.io/portainer/portainer-ce:latest`. La siguiente orden crea un volumen independiente para los datos de la aplicación.

![Identificar la imagen de Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/download-portainer-image.png)

#### 2. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/persistent-portainer-data.png)

#### 3. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](labs/08-containers-and-persistent-wordpress/portainer/images/local-docker-connection.png)

#### 4. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Apuntes y comandos](labs/08-containers-and-persistent-wordpress/portainer/commands.es.txt) · [Guía del tema](labs/08-containers-and-persistent-wordpress/portainer/README.es.md)

### WordPress con Docker Compose

La base de datos y la aplicación web se comprueban por separado. En un equipo compartido, elige un puerto libre para WordPress antes de interrumpir otro servicio.

#### 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

[Abrir la captura a tamaño completo](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/process-id-and-container-id.png)

#### 4. Comprobar la base de datos antes de abrir WordPress

En el siguiente registro de Compose, `wp_db` muestra `mysqld: ready for connections.` Es la comprobación de la base de datos. Después abrí WordPress en el navegador para comprobar el servicio web.

![Comprobar la base de datos antes de abrir WordPress](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/check-mysql-readiness.png)

#### 5. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 6. Panel de WordPress

Abrí el panel de administración y vi el mensaje `Welcome to WordPress!`. El enlace `Learn more about the 6.8.2 version.` ofrece información sobre esa versión. Para confirmar cuál está instalada, consulta la sección de actualizaciones del panel.

![Panel de WordPress](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Apuntes y comandos](labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.es.txt) · [Guía del tema](labs/08-containers-and-persistent-wordpress/wordpress-compose/README.es.md)

[Guía del módulo](labs/08-containers-and-persistent-wordpress/README.es.md)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Aprovisionamiento y automatización

### Administración de servidores con Webmin

#### Instalación del paquete y acceso

##### 1. Revisar la actualización del kernel

La actualización termina con `Pending kernel upgrade`. Ubuntu usa `6.8.0-64-generic` y anuncia `6.8.0-71-generic` como nuevo kernel. Hace falta reiniciar para cargarlo.

![Revisar la actualización del kernel](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-kernel-update.png)

##### 2. Descargar el paquete de Webmin

Ejecuta `wget https://www.webmin.com/download/deb/webmin-current.deb` desde el directorio personal.

![Descargar el paquete de Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/download-the-webmin-package.png)

##### 3. Comprobar el nombre de la descarga

La descarga sigue varias redirecciones y recibe `200 OK`. Wget guarda `webmin-current.deb.1` porque el archivo sin sufijo ya existe.

![Comprobar el nombre de la descarga](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-saved-filename.png)

##### 4. Identificar el paquete que recibe dpkg

`sudo dpkg -i webmin-current.deb` usa el archivo que ya existía. La terminal indica que se está desempaquetando Webmin `2.402` sobre la misma versión.

![Identificar el paquete que recibe dpkg](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-package-passed-to-dpkg.png)

##### 5. Interpretar la interrupción de la configuración

`^C` interrumpe el script de posinstalación. El comando siguiente, `sudo apt --fix-broken install -y`, se detiene porque dpkg quedó pendiente. APT recomienda `sudo dpkg --configure -a`. La grabación pasa al navegador sin mostrar la ejecución de ese comando.

![Interpretar la interrupción de la configuración](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-interrupted-configuration-error.png)

##### 6. Abrir el acceso a Webmin

Abre `https://10.0.0.202:10000` en la red privada. El formulario identifica el servidor de destino antes de iniciar sesión.

![Abrir el acceso a Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-webmin-sign-in-screen.png)

##### 7. Confirmar el servidor y la versión

El panel identifica Ubuntu Linux `24.04.3` y Webmin `2.402`. El aviso de reinicio sigue visible aunque la consola ya esté disponible.

![Confirmar el servidor y la versión](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-host-and-version.png)

#### Usuarios locales y directorios personales

##### 8. Abrir las cuentas locales

En **System**, entra en **Users and Groups**. La tabla de usuarios locales muestra cada cuenta, su identificador y su grupo principal.

![Abrir las cuentas locales](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-local-accounts-module.png)

##### 9. Consultar las cuentas de Unix

En una segunda sesión usa `cat /etc/passwd` para comparar las cuentas de la consola con las de Webmin.

![Consultar las cuentas de Unix](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-unix-account-database.png)

##### 10. Comprobar las cuentas iniciales

La lista termina con `hola` y `holi`. Sus identificadores son `1001` y `1002`.

![Comprobar las cuentas iniciales](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/establish-the-starting-account-list.png)

##### 11. Crear el usuario de prueba holo

Elige **Create a new user**, escribe `holo` y deja el identificador en automático. Webmin propone `1003` y muestra `/bin/sh` como intérprete.

![Crear el usuario de prueba holo](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-test-user-holo.png)

##### 12. Crear el directorio personal

En **Upon Creation**, deja activada la creación del directorio personal y confirma con **Create**.

![Crear el directorio personal](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-home-directory.png)

##### 13. Verificar la nueva línea en passwd

La última entrada ya contiene `holo`, UID `1003`, grupo `100`, directorio `/home/holo` e intérprete `/bin/sh`.

![Verificar la nueva línea en passwd](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-new-line-in-passwd.png)

##### 14. Seleccionar solo la cuenta de prueba

De vuelta en **Local Users**, marca la fila de `holo`. Su grupo es `users`. Las demás cuentas quedan sin marcar.

![Seleccionar solo la cuenta de prueba](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-only-the-test-account.png)

##### 15. Comprobar el alcance de la eliminación

El diálogo indica un usuario seleccionado y `16 KiB` en su directorio. **Delete Users and Home Directories** elimina tanto la cuenta de prueba como sus archivos.

![Comprobar el alcance de la eliminación](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-deletion-scope.png)

##### 16. Confirmar que holo ya no figura

La lista de cuentas vuelve a terminar en `holi`. La entrada con UID `1003` ha desaparecido.

![Confirmar que holo ya no figura](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-that-holo-is-gone.png)

#### Servicios SSH y acceso remoto

##### 17. Localizar las coincidencias de SSH

Abre **Bootup and Shutdown** y busca `ssh`. Una coincidencia es `rescue-ssh.target`. El servicio y el socket tienen sus propias filas más abajo.

![Localizar las coincidencias de SSH](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-all-matches-for-ssh.png)

##### 18. Identificar las unidades de OpenSSH

`ssh.service` ejecuta el servidor. `ssh.socket` puede iniciarlo bajo demanda. Conviene disponer de una consola independiente al modificar el único acceso remoto.

![Identificar las unidades de OpenSSH](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-openssh-units.png)

##### 19. Detener las unidades seleccionadas

La acción **Stop** afecta a todas las filas marcadas. Esta prueba interrumpe temporalmente las nuevas conexiones SSH a la máquina virtual.

![Detener las unidades seleccionadas](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/stop-the-selected-units.png)

##### 20. Leer el aviso de activación por socket

El registro incluye `rescue-ssh.target`, `ssh.service` y `ssh.socket`. El aviso indica que el socket sigue activo cuando se detiene el servicio. La última línea registra la detención del socket.

![Leer el aviso de activación por socket](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-socket-activation-warning.png)

##### 21. Intentar una sesión nueva desde Windows

En PowerShell, `ssh holi@10.0.0.202` vuelve al indicador local sin abrir una consola remota. En este intento no aparece un mensaje de error.

![Intentar una sesión nueva desde Windows](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/try-a-new-session-from-windows.png)

##### 22. Volver a iniciar los servicios

Webmin muestra el arranque del objetivo, el servicio y el socket. Cada acción termina en `done`.

![Volver a iniciar los servicios](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/start-the-services-again.png)

##### 23. Distinguir un acceso rechazado de un servicio detenido

La conexión vuelve a pedir la contraseña. Tras `Permission denied, please try again`, el intento siguiente muestra la bienvenida de Ubuntu. Esa respuesta confirma que se recuperó el acceso.

![Distinguir un acceso rechazado de un servicio detenido](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

#### Configuración de red estática

##### 24. Consultar la interfaz de arranque

Abre **Network Interfaces** y selecciona **Activated at Boot**. La fila configurada de `enp0s3` muestra `10.0.0.202` con máscara `255.255.255.0`.

![Consultar la interfaz de arranque](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-the-boot-time-interface.png)

##### 25. Revisar los valores de IPv4 estática

Abre la entrada Ethernet y revisa **Static configuration**. La dirección original termina en `.202` y la dirección de difusión automática es `10.0.0.255`.

![Revisar los valores de IPv4 estática](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-static-ipv4-settings.png)

##### 26. Cambiar el último octeto

Sustituye `10.0.0.202` por `10.0.0.201` dentro de la misma subred. La máscara sigue siendo `255.255.255.0`.

![Cambiar el último octeto](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/change-the-last-octet.png)

##### 27. Verificar el acceso por la segunda dirección

La grabación prueba `ssh holi@10.0.0.201` antes de volver a los controles de guardado. La bienvenida de Ubuntu confirma que esa dirección responde en ese momento.

![Verificar el acceso por la segunda dirección](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-access-on-the-second-address.png)

##### 28. Revisar las opciones para guardar y aplicar

Webmin ofrece **Save** y **Save and Apply**. Aplicar los cambios de red puede interrumpir la sesión del navegador.

![Revisar las opciones para guardar y aplicar](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-save-and-apply-options.png)

##### 29. Verificar la dirección de arranque guardada

La tabla de arranque ya muestra `10.0.0.201` para `enp0s3`. Esta tabla corresponde al inicio del sistema. El estado activo se consulta por separado en **Active Now**.

![Verificar la dirección de arranque guardada](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-address-stored-for-startup.png)

##### 30. Localizar la acción para aplicar la red

En la configuración de red, **Apply Configuration** vuelve a cargar las interfaces y las rutas. La página advierte que un cambio incorrecto puede desconectar Webmin.

![Localizar la acción para aplicar la red](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-network-apply-action.png)

#### Desinstalación y reinstalación de Bashtop

##### 31. Buscar bashtop en los paquetes de software

Busca `bashtop` en la pestaña **Installed packages**. Esta consulta revisa la base de datos local.

![Buscar bashtop en los paquetes de software](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-bashtop-in-software-packages.png)

##### 32. Consultar los datos del paquete instalado

La sesión abierta de Webmin muestra la versión `0.9.25-1` y el botón **Uninstall**. A continuación se consulta por separado la sesión de terminal.

![Consultar los datos del paquete instalado](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-installed-package-details.png)

##### 33. Revisar la desinstalación de bashtop

La demostración desinstala `bashtop` antes de volver a instalarlo. La confirmación enumera hasta 24 archivos. Las opciones para purgar la configuración y eliminar dependencias sin uso permanecen en **No**.

![Revisar la desinstalación de bashtop](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-bashtop-removal-dialog.png)

##### 34. Comprobar que falta el comando en la consola

Al ejecutar `bashtop` aparece `Command 'bashtop' not found`. La consola propone Snap o APT. La instalación grabada usa APT desde Webmin.

![Comprobar que falta el comando en la consola](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-missing-command-in-the-shell.png)

##### 35. Elegir APT como origen del paquete

Abre **Install a new package**, elige **Package from APT**, escribe `bashtop` y pulsa **Install**.

![Elegir APT como origen del paquete](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/choose-the-apt-package-source.png)

##### 36. Confirmar la lista de paquetes

Webmin prepara la lista y pide confirmación antes de instalar el paquete y sus dependencias. Continúa con **Install Now**.

![Confirmar la lista de paquetes](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-package-list.png)

##### 37. Observar cómo Webmin ejecuta APT

El registro de progreso muestra `apt-get -y install bashtop`. La primera línea visible de configuración es `Setting up webmin (2.402)`.

![Observar cómo Webmin ejecuta APT](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/watch-webmin-invoke-apt.png)

##### 38. Revisar el plan de instalación

APT enumera un paquete nuevo, `bashtop`. Indica que no eliminará paquetes y que usará `255 kB` adicionales de disco.

![Revisar el plan de instalación](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-installation-plan.png)

##### 39. Interpretar el monitor en ejecución

La terminal ya muestra Bashtop. El monitor separa la memoria, el intercambio, los discos, la actividad de red y los procesos.

![Interpretar el monitor en ejecución](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-live-monitor.png)

##### 40. Revisar la configuración del paquete y el aviso de servicio

El registro muestra el desempaquetado y la configuración de `bashtop`. El aviso de reinicio aplazado se refiere a `webmin.service`.

![Revisar la configuración del paquete y el aviso de servicio](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-package-setup-and-service-notice.png)

##### 41. Confirmar la instalación

Webmin indica que se instaló correctamente un paquete y actualiza la lista de paquetes disponibles.

![Confirmar la instalación](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-successful-installation.png)

#### Estado del sistema y sistemas de archivos

##### 42. Confirmar la dirección al volver al panel

La información del sistema ya muestra `10.0.0.201`. También indica que hay seis paquetes con actualizaciones disponibles.

![Confirmar la dirección al volver al panel](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-host-address-after-reconnecting.png)

##### 43. Consultar el panel de Webmin en modo oscuro

El panel oscuro conserva los datos del servidor y muestra el uso de CPU, memoria y almacenamiento junto al aviso de reinicio pendiente.

![Consultar el panel de Webmin en modo oscuro](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

##### 44. Localizar las herramientas de administración

Despliega **Tools** para localizar **File Manager**, **Terminal** y **Upload and Download**.

![Localizar las herramientas de administración](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-administration-tools.png)

##### 45. Consultar los sistemas de archivos montados

La lista de montajes distingue la raíz, los sistemas de archivos temporales y la memoria virtual. Comprueba juntos el punto de montaje y el tipo de sistema de archivos.

![Consultar los sistemas de archivos montados](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-mounted-filesystems.png)

##### 46. Abrir la raíz del sistema

En **File Manager**, empieza en `/` y abre `home`. El árbol de la izquierda permite seguir la ubicación actual.

![Abrir la raíz del sistema](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-filesystem-root.png)

#### Edición de un archivo en nano y Webmin

##### 47. Crear un archivo desde la terminal

Comprueba que estás en `/home/holi` con `pwd` y abre un archivo de prueba con `sudo nano adsa`.

![Crear un archivo desde la terminal](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-a-file-from-the-terminal.png)

##### 48. Escribir la primera línea en nano

La primera línea aparece en el editor. La barra superior identifica el archivo.

![Escribir la primera línea en nano](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/write-the-first-line-in-nano.png)

##### 49. Confirmar la escritura

Nano muestra `Wrote 1 line`. Actualiza el directorio en Webmin para ver el archivo.

![Confirmar la escritura](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-write.png)

##### 50. Seleccionar el archivo en el directorio personal

En `/home/holi`, selecciona `adsa`. En el mismo directorio se ven `webmin-current.deb` y la segunda descarga, `webmin-current.deb.1`.

![Seleccionar el archivo en el directorio personal](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-the-file-in-the-home-directory.png)

##### 51. Editar el archivo en Webmin

Abre `adsa` en el editor integrado y añade una línea. La pestaña indica el directorio donde se guardará.

![Editar el archivo en Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/edit-the-file-in-webmin.png)

##### 52. Guardar y cerrar el editor

El editor avisa de los cambios pendientes. Selecciona **Save and close** antes de consultar el mismo archivo en la terminal.

![Guardar y cerrar el editor](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/save-and-close-the-editor.png)

##### 53. Comparar con GNU nano

GNU nano abre `adsa` y muestra la misma línea escrita en Webmin. Así se comprueba el contenido guardado desde otra interfaz.

![Comparar con GNU nano](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-with-gnu-nano.png)

##### 54. Eliminar solo el archivo temporal

La confirmación corresponde a `adsa` en `/home/holi`. **Permanently delete** elimina ese archivo de prueba del servidor.

![Eliminar solo el archivo temporal](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/delete-only-the-temporary-file.png)

##### 55. Volver a abrir la misma ruta desde la consola

Vuelve a ejecutar `sudo nano adsa` desde el mismo directorio de trabajo después de eliminar el archivo.

![Volver a abrir la misma ruta desde la consola](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/reopen-the-same-path-in-the-shell.png)

##### 56. Reconocer un archivo nuevo en el editor

Más adelante, nano abre el mismo nombre con el aviso `New File`. El editor aparece vacío y ya no muestra la línea de la comprobación anterior.

![Reconocer un archivo nuevo en el editor](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/recognize-a-new-buffer.png)

##### 57. Consultar de nuevo el directorio

La lista actualizada ya no incluye `adsa`. Los dos paquetes de Webmin siguen presentes.

![Consultar de nuevo el directorio](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-directory-again.png)

#### Procesos activos y actualizaciones disponibles

##### 58. Consultar la memoria de los procesos

En **Running Processes**, selecciona **Memory**. La tabla identifica el proceso, el propietario, el consumo de memoria y el comando.

![Consultar la memoria de los procesos](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-process-memory.png)

##### 59. Cambiar al consumo de CPU

Selecciona **CPU** para comparar los procesos activos mediante sus identificadores y propietarios. Los porcentajes corresponden a esta lectura del servidor.

![Cambiar al consumo de CPU](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/switch-to-cpu-consumption.png)

##### 60. Revisar las actualizaciones disponibles

La pantalla de actualizaciones muestra seis entradas seleccionadas, entre ellas `python3-apt` y `snapd`. **Update Selected Packages** abre la comparación de versiones.

![Revisar las actualizaciones disponibles](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-available-updates.png)

##### 61. Comparar las versiones actuales y las propuestas

La última pantalla muestra las versiones actuales y propuestas y ofrece **Install Now**. El video termina en esa confirmación, antes de mostrar el resultado de la actualización.

![Comparar las versiones actuales y las propuestas](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.es.txt)

### Creación de una VM en DigitalOcean con Terraform

#### Paquetes de Ubuntu y repositorio de HashiCorp

##### 1. Actualizar los paquetes de Ubuntu

Ejecuta `sudo apt-get update && sudo apt-get upgrade -y`. La salida enumera los repositorios de Ubuntu Noble e indica que no quedan actualizaciones pendientes.

![Actualizar los paquetes de Ubuntu](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/refresh-the-ubuntu-package-lists.png)

##### 2. Instalar las herramientas para el repositorio

Usa `sudo apt-get install -y gnupg software-properties-common curl lsb-release` para preparar APT e identificar la versión de Ubuntu.

![Instalar las herramientas para el repositorio](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-repository-tools.png)

##### 3. Verificar las dependencias instaladas

APT informa que GnuPG, curl y las demás herramientas ya están actualizadas. Marca los paquetes solicitados como instalados manualmente.

![Verificar las dependencias instaladas](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-installed-dependencies.png)

##### 4. Añadir la clave de firma de HashiCorp

Descarga la clave pública de firma con `curl -fsSL` y usa `gpg --dearmor` para crear el llavero de APT. La entrada del repositorio hará referencia a ese archivo.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Añadir la clave de firma de HashiCorp](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/add-the-hashicorp-signing-key.png)

##### 5. Diagnosticar el fallo de búsqueda del paquete

El primer `sudo apt-get update && sudo apt-get install -y terraform` termina con `Unable to locate package terraform`. Ya existe el llavero, pero todavía falta añadir el repositorio de HashiCorp a APT.

![Diagnosticar el fallo de búsqueda del paquete](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/diagnose-the-package-lookup-failure.png)

##### 6. Leer el aviso de confinamiento de Snap

`terraform version` devuelve inicialmente `Command 'terraform' not found`. La sugerencia `sudo snap install terraform` se detiene ante el aviso de confinamiento clásico. La instalación continúa por APT.

![Leer el aviso de confinamiento de Snap](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-snap-confinement-warning.png)

##### 7. Repetir la búsqueda antes de añadir el origen

Una segunda actualización solo enumera los orígenes de Ubuntu y devuelve el mismo error. El paso que falta es registrar el origen de paquetes.

![Repetir la búsqueda antes de añadir el origen](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/repeat-the-lookup-before-adding-the-source.png)

##### 8. Registrar el repositorio firmado

Usa `signed-by` para indicar el llavero, resuelve la versión con `lsb_release -cs` y escribe el origen en `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Registrar el repositorio firmado](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-signed-repository.png)

##### 9. Confirmar el índice de paquetes de Noble

El mismo comando de APT ya obtiene `noble InRelease` y la lista de paquetes `amd64` desde `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirmar el índice de paquetes de Noble](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-noble-package-index.png)

##### 10. Instalar el paquete de Terraform

APT selecciona un paquete nuevo, descarga `terraform` y termina con `Setting up terraform (1.12.2-1)`.

![Instalar el paquete de Terraform](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-terraform-package.png)

##### 11. Verificar el ejecutable

`terraform version` muestra `Terraform v1.12.2` y `linux_amd64`. Esta es la versión utilizada para el despliegue.

![Verificar el ejecutable](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-binary.png)

##### 12. Verificar el nombre de la versión de Ubuntu

`lsb_release -cs` muestra `noble` después del mensaje `No LSB modules are available`. El nombre coincide con la entrada de APT.

![Verificar el nombre de la versión de Ubuntu](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-ubuntu-codename.png)

#### Acceso a DigitalOcean y credenciales SSH

##### 13. Abrir la configuración de la API de DigitalOcean

En **Applications & API**, abre **Tokens**. La tabla muestra el nombre, el alcance y el uso de los tokens existentes.

![Abrir la configuración de la API de DigitalOcean](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-the-digitalocean-api-settings.png)

##### 14. Definir una fecha de caducidad

El formulario de creación permite asignar nombre, caducidad y permisos. En la grabación se ve una duración de 90 días.

![Definir una fecha de caducidad](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/set-an-expiration-period.png)

##### 15. Revisar los permisos elegidos

El video selecciona **Full Access**. Para un despliegue nuevo, limita los permisos a las operaciones necesarias sobre Droplets y claves SSH. No reutilices una credencial que aparezca en una grabación.

![Revisar los permisos elegidos](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-selected-permissions.png)

##### 16. Mantener el token fuera del repositorio

La terminal escribe `do_token` en un archivo local `terraform.tfvars`. El valor se ha ocultado. La consola aún está en el directorio personal, lo que explica que Terraform pida la variable al ejecutarse después desde el proyecto.

![Mantener el token fuera del repositorio](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/keep-the-token-out-of-source-control.png)

#### Directorio del proyecto y main.tf

##### 17. Generar el par de claves SSH

El comando `ssh-keygen` de la grabación genera `id_rsa` e `id_rsa.pub` para esta máquina. Solo la clave pública se incorpora al proyecto. Si ya existe una clave, usa otra ruta.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generar el par de claves SSH](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/generate-the-ssh-key-pair.png)

##### 18. Crear el directorio de trabajo de OS3vm

Comprueba la clave pública con `ls -l`, crea `~/terraform/os3vm` y entra en él. Copia `/home/holi/.ssh/id_rsa.pub` a ese directorio. El `ls` final muestra el archivo público.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Crear el directorio de trabajo de OS3vm](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/create-a-working-directory-for-os3vm.png)

##### 19. Abrir main.tf en nano

En el nuevo directorio, ejecuta `sudo nano main.tf`. Las rutas relativas a `path.module` apuntan a este proyecto.

![Abrir main.tf en nano](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-main-tf-in-nano.png)

##### 20. Declarar el proveedor y la variable del token

La configuración selecciona `digitalocean/digitalocean` con la restricción de versión `~> 2.0`. Una variable independiente, `do_token`, proporciona la credencial de la API.

```hcl
terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

variable "do_token" {}
```

![Declarar el proveedor y la variable del token](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/declare-the-provider-and-token-variable.png)

##### 21. Registrar la clave pública en DigitalOcean

El proveedor lee `var.do_token`. El recurso `ansible_controller` carga `id_rsa.pub` desde el directorio del módulo y lo registra con el nombre `ansible-controller`.

```hcl
provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_ssh_key" "ansible_controller" {
  name       = "ansible-controller"
  public_key = file("${path.module}/id_rsa.pub")
}
```

![Registrar la clave pública en DigitalOcean](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-public-key-with-digitalocean.png)

##### 22. Definir el Droplet

El recurso `os3vm` usa Ubuntu 22.04 x64, la región `nyc1` y el tamaño `s-1vcpu-1gb`. La lista de claves SSH referencia la huella del recurso anterior.

```hcl
resource "digitalocean_droplet" "os3vm" {
  image    = "ubuntu-22-04-x64"
  name     = "OS3vm"
  region   = "nyc1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [digitalocean_ssh_key.ansible_controller.fingerprint]
}
```

![Definir el Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/define-the-droplet.png)

##### 23. Definir la dirección asignada como salida

Nombra la salida `droplet_ip` y referencia `digitalocean_droplet.os3vm.ipv4_address`. Más adelante el comando SSH lee directamente esa salida.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Definir la dirección asignada como salida](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/expose-the-assigned-address-as-an-output.png)

#### Instalación del proveedor y plan de ejecución

##### 24. Inicializar el directorio

`terraform init` inicializa el backend, busca versiones compatibles del proveedor e inicia la instalación de `digitalocean/digitalocean v2.62.0`.

![Inicializar el directorio](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/initialize-the-directory.png)

##### 25. Verificar el archivo de bloqueo del proveedor

La inicialización registra la versión elegida en `.terraform.lock.hcl`. A continuación, Terraform confirma que el proceso terminó correctamente.

![Verificar el archivo de bloqueo del proveedor](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-provider-lock-file.png)

##### 26. Generar el plan e identificar el dato pendiente

`terraform plan` pide `var.do_token`. Terraform no carga automáticamente un archivo de variables guardado en el directorio personal cuando se ejecuta desde esta carpeta.

![Generar el plan e identificar el dato pendiente](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/run-the-plan-and-identify-the-missing-input.png)

##### 27. Revisar los atributos previstos del Droplet

El símbolo `+` identifica un recurso nuevo. Terraform ya conoce la imagen, pero la dirección asignada y otros datos aparecen como `known after apply`.

![Revisar los atributos previstos del Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-planned-droplet-attributes.png)

##### 28. Comprobar el segundo recurso

El plan enumera `OS3vm` en `nyc1` y un segundo recurso, `digitalocean_ssh_key.ansible_controller`, para la clave pública.

![Comprobar el segundo recurso](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-second-resource.png)

##### 29. Verificar el recuento de recursos

El plan indica `2 to add, 0 to change, 0 to destroy`. La dirección de salida aún está pendiente.

![Verificar el recuento de recursos](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-resource-count.png)

#### Aprobación, interrupción y creación de recursos

##### 30. Iniciar la aplicación interactiva

La primera ejecución usa `terraform apply`. Vuelve a pedir la variable porque se trata de una invocación nueva.

![Iniciar la aplicación interactiva](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/start-an-interactive-apply.png)

##### 31. Revisar la solicitud de aprobación

Terraform vuelve a presentar el plan y solicita autorización para ejecutar los cambios. El indicador acepta `yes` como confirmación explícita.

![Revisar la solicitud de aprobación](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-approval-prompt.png)

##### 32. Interpretar la aprobación interrumpida

La sesión recibe `^C` en la confirmación. Terraform detiene el proceso y muestra `Error: error asking for approval: interrupted`.

![Interpretar la aprobación interrumpida](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-interrupted-approval-error.png)

##### 33. Identificar el reintento con aprobación automática

El reintento grabado usa `terraform apply -auto-approve`. Omite la confirmación y puede crear recursos con coste. Revisa primero el plan.

![Identificar el reintento con aprobación automática](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

[Abrir la captura a tamaño completo](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

##### 34. Observar la creación de la clave antes de la VM

El primer mensaje de creación corresponde a `digitalocean_ssh_key.ansible_controller`. La definición del Droplet depende de la huella de esa clave.

![Observar la creación de la clave antes de la VM](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/observe-the-key-being-created-first.png)

##### 35. Confirmar que se crearon ambos recursos

La clave SSH se crea primero. Tras tres avisos de progreso, el Droplet termina en 34 segundos. El recuento final es `2 added, 0 changed, 0 destroyed`.

![Confirmar que se crearon ambos recursos](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-that-both-resources-completed.png)

#### Dos Droplets con el mismo nombre

##### 36. Consultar el tamaño de la máquina creada

El proyecto de DigitalOcean muestra dos Droplets. La fila desplegada de `OS3vm` indica Ubuntu 22.04 LTS, una vCPU, 1 GB de memoria y 25 GB de disco.

![Consultar el tamaño de la máquina creada](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-provisioned-machine-size.png)

##### 37. Distinguir las dos entradas de OS3vm

Las dos filas comparten el nombre `OS3vm`. Compara el identificador y la dirección asignada antes de actuar sobre máquinas con el mismo nombre.

![Distinguir las dos entradas de OS3vm](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/distinguish-the-two-os3vm-entries.png)

##### 38. Revisar la pantalla de eliminación del Droplet seleccionado

En la grabación se abre **Destroy** desde el panel de DigitalOcean. Esta acción manual se realiza fuera de Terraform y puede desincronizar el estado guardado.

![Revisar la pantalla de eliminación del Droplet seleccionado](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

##### 39. Revisar la acción irreversible de la grabación

La confirmación muestra `OS3vm` y advierte de la pérdida de los datos del Droplet. El nombre por sí solo no permite distinguir las dos instancias.

![Revisar la acción irreversible de la grabación](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

##### 40. Contar las instancias restantes

Tras la acción manual, el proyecto muestra un único Droplet llamado `OS3vm`. La siguiente prueba comprueba qué máquina responde a través de la salida de Terraform.

![Contar las instancias restantes](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/count-the-remaining-instances.png)

#### Consola web y acceso SSH

##### 41. Localizar el acceso del Droplet

La página del Droplet se abre en **Graphs**. Selecciona **Access** para consultar las opciones de consola web.

![Localizar el acceso del Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/locate-access-on-the-droplet.png)

##### 42. Identificar el control de la consola web

El panel **Droplet Console** indica `root` como usuario y ofrece **Launch Droplet Console**. Este es el panel utilizado para la sesión del navegador.

![Identificar el control de la consola web](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-console-launch-control.png)

##### 43. Esperar a la consola web

El navegador muestra `Waiting for console` mientras establece la sesión. La consola queda disponible más adelante en la grabación.

![Esperar a la consola web](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/wait-for-the-browser-console.png)

##### 44. Consultar la salida de Terraform

Terraform asigna la dirección a `droplet_ip`. La dirección se oculta porque corresponde a la asignación original.

![Consultar la salida de Terraform](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-terraform-output.png)

##### 45. Conectarse mediante el valor de salida

La consola ejecuta `ssh root@$(terraform output -raw droplet_ip)`. La bienvenida remota identifica Ubuntu `22.04.4 LTS`.

![Conectarse mediante el valor de salida](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/connect-using-the-output-value.png)

##### 46. Leer la primera confirmación del servidor

El cliente SSH solicita confirmar el servidor nuevo. Tras la confirmación registra la clave de host ED25519. En un servidor nuevo, verifica la huella por un canal independiente antes de aceptarla.

![Leer la primera confirmación del servidor](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-first-host-confirmation.png)

##### 47. Confirmar el indicador remoto de la consola web

La consola web ya muestra `root@OS3vm`. El nombre de equipo coincide con el de la sesión SSH.

![Confirmar el indicador remoto de la consola web](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

##### 48. Volver al directorio de Terraform

Tras `logout`, la consola local vuelve a `~/terraform/os3vm`. Cerrar SSH deja la máquina remota en ejecución.

![Volver al directorio de Terraform](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-terraform-directory.png)

#### Comprobaciones de archivos en el servidor remoto

##### 49. Interrumpir cat cuando no se indica archivo

En la siguiente sesión remota, `cat` espera datos por la entrada estándar. `Ctrl+C` devuelve el control a la consola.

![Interrumpir cat cuando no se indica archivo](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/interrupt-cat-when-no-file-is-supplied.png)

##### 50. Enumerar los archivos remotos

`ls` muestra `jj` y `snap`. Esta comprobación se realiza en `OS3vm`.

![Enumerar los archivos remotos](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/list-the-remote-files.png)

##### 51. Consultar el archivo de prueba en nano

El editor abre `jj`. El asterisco en nano indica una modificación aún sin guardar.

![Consultar el archivo de prueba en nano](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-test-file-with-nano.png)

##### 52. Volver a la consola remota

El historial muestra `sudo nano jj` seguido del indicador `root@OS3vm`. La grabación no muestra una operación final de eliminación con Terraform.

![Volver a la consola remota](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Variante con el ZIP de Terraform 1.9.8](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.es.txt)

### Nodo de control e inventario de Ansible

#### Paquetes del controlador y Python

##### 1. Actualizar los paquetes del controlador

En la sesión de Ubuntu del controlador, actualiza el índice de paquetes. La terminal enumera los repositorios de Noble y sus canales de actualización.

```bash
sudo apt update && sudo apt upgrade -y
```

![Actualizar los paquetes del controlador](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/refresh-the-controller-packages.png)

##### 2. Leer el resultado de la actualización gradual

Hay siete paquetes con actualizaciones disponibles. APT las aplaza por el despliegue gradual. Después comprueba Ansible y pip.

![Leer el resultado de la actualización gradual](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-phased-upgrade-result.png)

##### 3. Comprobar el paquete de Ansible y sus dependencias

El paquete `ansible` de Ubuntu ya está actualizado. APT enumera nueve paquetes que se instalarán, entre ellos `python3-pip` y sus dependencias.

```bash
sudo apt install -y ansible python3-pip
```

![Comprobar el paquete de Ansible y sus dependencias](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-package-and-dependencies.png)

##### 4. Confirmar la instalación de pip

El registro indica `Setting up python3-pip`. La comprobación del kernel también confirma que la versión en uso está actualizada.

![Confirmar la instalación de pip](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-pip-setup.png)

##### 5. Reconocer el error de Python administrado

El intento de instalar `pywinrm` con `pip3` se detiene con `externally-managed-environment`. El gestor de paquetes de Ubuntu administra el Python del sistema.

![Reconocer el error de Python administrado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-managed-python-error.png)

##### 6. Consultar la alternativa del entorno virtual

El mensaje explica cómo aislar paquetes ajenos a la distribución en un entorno virtual. En este equipo Ubuntu ya ofrece un paquete de WinRM.

![Consultar la alternativa del entorno virtual](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-virtual-environment-alternative.png)

##### 7. Usar el paquete de WinRM de Ubuntu

APT confirma que `python3-winrm` está instalado en la versión `0.4.3-2` y lo marca como instalado manualmente.

```bash
sudo apt install -y python3-winrm
```

![Usar el paquete de WinRM de Ubuntu](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/use-the-ubuntu-winrm-package.png)

##### 8. Interpretar el atributo de versión ausente

La importación funciona. Consultar `winrm.__version__` provoca `AttributeError` porque el módulo carece de ese atributo. La salida anterior de APT ya muestra la versión instalada.

```bash
python3 -c "import winrm; print(winrm.__version__)"
```

![Interpretar el atributo de versión ausente](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/interpret-the-missing-version-attribute.png)

#### Identidad SSH y versión de Ansible

##### 9. Identificar la ruta de la clave SSH

La herramienta de claves SSH apunta a `~/.ssh/id_rsa`. El aviso siguiente es importante porque en este controlador ya existe una clave en esa ruta.

![Identificar la ruta de la clave SSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-key-path.png)

##### 10. Conservar la clave SSH original

Ante la pregunta `Overwrite (y/n)?`, se respondió `n`. Así se conserva la identidad existente.

![Conservar la clave SSH original](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/keep-the-original-ssh-key.png)

##### 11. Comprobar el entorno de Ansible

La terminal muestra `ansible [core 2.16.3]` y Python 3.12.3. La versión del paquete de Ubuntu y la del motor de Ansible identifican componentes diferentes.

```bash
ansible --version
```

![Comprobar el entorno de Ansible](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-runtime.png)

##### 12. Reconocer la errata en clear

La terminal no encuentra `cleazr` y sugiere `clear`. Corrige la escritura para limpiar la pantalla.

![Reconocer la errata en clear](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-clear-typo.png)

#### Acceso por SSH y actualización de Ubuntu

##### 13. Detectar un destino SSH vacío

Hay un espacio después de `root@`. SSH interpreta el primer argumento como un destino vacío y falla antes de autenticar. El usuario y el destino deben quedar unidos como `usuario@equipo`.

![Detectar un destino SSH vacío](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/diagnose-an-empty-ssh-hostname.png)

##### 14. Reintentar la conexión al controlador local

La sesión de PowerShell apunta a `holi@10.0.0.201`. SSH responde `Permission denied, please try again` y vuelve a solicitar las credenciales.

```powershell
ssh holi@10.0.0.201
```

![Reintentar la conexión al controlador local](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-the-local-controller-login.png)

##### 15. Verificar la dirección al iniciar sesión

Tras la autenticación, el mensaje de Ubuntu identifica la interfaz `enp0s3` y la dirección IPv4 local `10.0.0.201`.

![Verificar la dirección al iniciar sesión](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-address-after-login.png)

##### 16. Abrir la sesión remota de Ubuntu

El destino corregido de SSH forma un solo argumento. El servidor remoto responde con Ubuntu 22.04.5 LTS y el kernel `5.15.0-113-generic`.

```bash
ssh root@<IP_DEL_SERVIDOR>
```

![Abrir la sesión remota de Ubuntu](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-remote-ubuntu-session.png)

##### 17. Seguir el desempaquetado

En la máquina remota ya se están desempaquetando paquetes. La barra de progreso permite distinguir este proceso de las actualizaciones aplazadas del controlador.

![Seguir el desempaquetado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-package-unpacking.png)

##### 18. Identificar los paquetes del nuevo kernel

El gestor desempaqueta las cabeceras y los módulos de `5.15.0-151`. La versión en ejecución cambiará cuando el sistema arranque con ese kernel.

![Identificar los paquetes del nuevo kernel](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-new-kernel-packages.png)

##### 19. Interpretar el aviso de directorio de dpkg

`dpkg` no puede eliminar un directorio de configuración del servicio porque contiene archivos. El proceso continúa con los paquetes siguientes.

![Interpretar el aviso de directorio de dpkg](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-dpkg-directory-warning.png)

#### Configuración de OpenSSH y actualización del kernel

##### 20. Revisar la configuración local de sshd

OpenSSH detecta cambios locales en `/etc/ssh/sshd_config`. Al principio, el cuadro resalta la opción de conservar el archivo instalado.

![Revisar la configuración local de sshd](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-local-sshd-configuration.png)

##### 21. Localizar las opciones de comparación

Usa las flechas para revisar las opciones de comparación. Antes de sustituir los ajustes de SSH, comprueba las reglas locales necesarias para volver a entrar y conserva la sesión actual abierta.

![Localizar las opciones de comparación](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-comparison-options.png)

##### 22. Identificar la versión de OpenSSH seleccionada

La selección vuelve a la versión del mantenedor del paquete. El registro siguiente confirma lo que ocurrió con el archivo.

![Identificar la versión de OpenSSH seleccionada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-selected-openssh-version.png)

##### 23. Distinguir el aviso EFI del cambio de SSH

GRUB advierte que no puede guardar variables EFI. El instalador termina y OpenSSH informa que sustituyó `sshd_config`. Ante un aviso de arranque conviene verificar el acceso por consola antes de reiniciar a distancia.

![Distinguir el aviso EFI del cambio de SSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-efi-warning-from-the-ssh-change.png)

##### 24. Confirmar la cuenta de Linux administrada

La entrada de `ansible` muestra UID y GID 1000, directorio personal `/home/ansible` e intérprete `/bin/bash`.

![Confirmar la cuenta de Linux administrada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-managed-linux-user.png)

##### 25. Comprobar los enlaces del kernel

Durante la configuración, el instalador actualiza los enlaces `vmlinuz` e `initrd.img` a la versión `5.15.0-151-generic`.

![Comprobar los enlaces del kernel](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-kernel-links.png)

##### 26. Leer el resultado de la detección de GRUB

GRUB detecta ambas imágenes de Linux. El aviso de `os-prober` se refiere a la detección de otros sistemas arrancables. La generación termina con `done`.

![Leer el resultado de la detección de GRUB](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-grub-detection-results.png)

##### 27. Comprobar el resumen de reinicios

La actualización enumera los servicios reiniciados y devuelve el control al indicador `root@OS3vm`.

![Comprobar el resumen de reinicios](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-restart-summary.png)

#### Acceso de la cuenta administrada mediante clave pública

##### 28. Reconocer texto descriptivo pegado en PowerShell

PowerShell interpreta la primera palabra de una nota como una orden. `CommandNotFoundException` señala `Crea`. En la terminal se introducen únicamente las líneas de comandos.

![Reconocer texto descriptivo pegado en PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-prose-pasted-into-powershell.png)

##### 29. Seleccionar la clave pública para el cliente Linux

Desde el controlador, `ssh-copy-id` apunta a la cuenta `ansible`. El archivo de origen termina en `.pub`. La clave privada permanece en el controlador.

```bash
ssh-copy-id -i ~/.ssh/id_rsa.pub ansible@<IP_CLIENTE_LINUX>
```

![Seleccionar la clave pública para el cliente Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-the-public-key-for-the-linux-client.png)

##### 30. Interpretar el aviso de clave duplicada

La cuenta remota ya contiene esta clave pública. `ssh-copy-id` la omite y vuelve al indicador sin añadir una segunda copia.

![Interpretar el aviso de clave duplicada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-key-warning.png)

##### 31. Identificar el cambio en el cortafuegos

La consola indica que UFW se detuvo y quedó deshabilitado al arrancar. El cambio afecta a todos los servicios. En una instalación permanente conviene limitar SSH al controlador y mantener activo el filtrado.

![Identificar el cambio en el cortafuegos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-firewall-change.png)

##### 32. Comprobar la autenticación SSH por clave pública

La sesión detallada indica `Authenticated` mediante `publickey` en el puerto 22. Así se comprueba la clave que ya estaba en el servidor.

![Comprobar la autenticación SSH por clave pública](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-ssh-public-key-authentication.png)

##### 33. Verificar el indicador de la cuenta remota

El indicador remoto ahora muestra `ansible@OS3vm`. Los mensajes de depuración que lo rodean pertenecen al cliente SSH.

![Verificar el indicador de la cuenta remota](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-remote-account-prompt.png)

##### 34. Revisar el cierre de sesión

Al salir de la sesión, SSH imprime los últimos mensajes del canal y devuelve el control a la terminal local.

![Revisar el cierre de sesión](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-session-close.png)

##### 35. Identificar el marcador del equipo

El ejemplo pegado aún contiene `<IP_CLIENT_LINUX>`. Sustituye el marcador completo por la dirección real del inventario antes de conectar.

![Identificar el marcador del equipo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-host-placeholder.png)

##### 36. Conectar con la cuenta de automatización

La siguiente conexión usa directamente `ssh ansible@…`. La máquina remota acepta la clave existente.

```bash
ssh ansible@<IP_CLIENTE_LINUX>
```

![Conectar con la cuenta de automatización](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/connect-as-the-automation-account.png)

##### 37. Confirmar el saludo de Ubuntu

El mensaje de bienvenida de Ubuntu confirma que SSH abre otra sesión después del cambio de configuración.

![Confirmar el saludo de Ubuntu](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-ubuntu-greeting.png)

#### Ubicación de las características de Windows

##### 38. Localizar la búsqueda de Configuración

En la máquina Windows, abre Configuración y localiza el buscador que aparece encima de las categorías.

![Localizar la búsqueda de Configuración](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/find-windows-settings-search.png)

##### 39. Buscar la configuración de aplicaciones

Escribe el inicio de «Aplicaciones». La pantalla siguiente muestra dónde aparece esa categoría en la lista.

![Buscar la configuración de aplicaciones](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/search-for-the-app-settings.png)

##### 40. Seleccionar Aplicaciones

Entra en la categoría que agrupa las aplicaciones instaladas, las predeterminadas y las características opcionales.

![Seleccionar Aplicaciones](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-apps.png)

##### 41. Reconocer la pantalla de aplicaciones predeterminadas

Windows muestra las aplicaciones predeterminadas. Pulsa **Aplicaciones y características** en el panel izquierdo para consultar el software instalado.

![Reconocer la pantalla de aplicaciones predeterminadas](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-default-apps-page.png)

##### 42. Localizar las características opcionales

En esta versión de Windows, **Características opcionales** aparece por encima del filtro de aplicaciones instaladas. Un aviso indica que la organización administra algunos ajustes.

![Localizar las características opcionales](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-optional-features.png)

##### 43. Abrir el enlace al Panel de control

Desplázate hasta las opciones de configuración relacionadas y abre **Programas y características**.

![Abrir el enlace al Panel de control](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-control-panel-link.png)

##### 44. Revisar los programas instalados

El Panel de control enumera los programas instalados. Las características de Windows como OpenSSH también tienen una consulta de estado específica en PowerShell.

![Revisar los programas instalados](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-installed-desktop-software.png)

##### 45. Comprobar el resultado de la búsqueda de OpenSSH

El filtro de aplicaciones no encuentra coincidencias para `openss`. Para determinar qué componente falta, consulta directamente las características de Windows.

![Comprobar el resultado de la búsqueda de OpenSSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-openssh-search-result.png)

#### Consola administrativa y ajustes de teclado

##### 46. Abrir el menú administrativo de Windows

Usa Win+X para localizar **Windows PowerShell (Administrador)**.

![Abrir el menú administrativo de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-administrative-menu.png)

##### 47. Confirmar la consola elevada

La barra de título identifica la sesión de administrador. PowerShell se abre en `C:\Windows\system32`.

![Confirmar la consola elevada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-elevated-shell.png)

##### 48. Localizar las opciones de teclado

La búsqueda de Windows muestra el teclado en pantalla y enlaces a los ajustes de idioma y teclado.

![Localizar las opciones de teclado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-keyboard-options.png)

##### 49. Abrir el selector de idioma

En Idioma, elige la opción de agregar un idioma. Windows muestra una lista con buscador.

![Abrir el selector de idioma](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-language-selector.png)

##### 50. Seleccionar Inglés (Estados Unidos)

Selecciona la entrada de inglés de Estados Unidos y pasa a sus componentes opcionales.

![Seleccionar Inglés (Estados Unidos)](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-english-united-states.png)

##### 51. Revisar las características de idioma

La casilla del paquete de idioma está marcada. La opción para usarlo como idioma de visualización de Windows queda desmarcada.

![Revisar las características de idioma](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-language-features.png)

##### 52. Confirmar los idiomas preferidos

En la lista de idiomas preferidos ya aparecen español e inglés de Estados Unidos. Vuelve a la consola de administrador.

![Confirmar los idiomas preferidos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-preferred-languages.png)

#### Diagnóstico de la ausencia del servicio sshd

##### 53. Comparar el estado del cliente y del servidor OpenSSH

La consulta indica `Installed` para el cliente y `NotPresent` para el servidor. El cliente inicia conexiones SSH salientes. El servidor recibe las entrantes.

```powershell
Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH*'
```

![Comparar el estado del cliente y del servidor OpenSSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-openssh-client-and-server-state.png)

##### 54. Solicitar la característica del servidor

El comando de instalación devuelve `Online: True` y `RestartNeeded: False`. El siguiente paso comprueba el servicio por separado.

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

![Solicitar la característica del servidor](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/request-the-server-capability.png)

##### 55. Comprobar si existe sshd

`Get-Service` no encuentra un servicio llamado `sshd`. La respuesta anterior de instalación no confirmaba que el servicio estuviera disponible.

```powershell
Get-Service sshd
```

![Comprobar si existe sshd](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-whether-sshd-exists.png)

##### 56. Interpretar el fallo al iniciar sshd

La solicitud de inicio falla con `NoServiceFoundForGivenName`. En ese momento no hay un servicio registrado con ese nombre.

```powershell
Start-Service sshd
```

![Interpretar el fallo al iniciar sshd](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-failed-sshd-startup.png)

##### 57. Comparar los dos nombres de servicio

Probar `ssh` y volver a intentar `sshd` produce el mismo error. El ejecutable para conexiones salientes y el servicio del servidor tienen funciones distintas.

![Comparar los dos nombres de servicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-service-names.png)

##### 58. Buscar el script de instalación del servicio

La búsqueda de PowerShell recorre System32 para localizar un archivo llamado `install-sshd.ps1`.

```powershell
Get-ChildItem -Path 'C:\Windows\System32' -Filter install-sshd.ps1 -Recurse
```

![Buscar el script de instalación del servicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/look-for-the-service-installation-script.png)

##### 59. Identificar la ruta con acceso denegado

La búsqueda recursiva encuentra el directorio protegido `LogFiles\WMI\RtBackup`. La denegación de acceso corresponde a esa carpeta y deja incompleta la búsqueda.

![Identificar la ruta con acceso denegado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-access-denied-path.png)

#### Instalador histórico de OpenSSH que aparece en el video

##### 60. Reconocer el instalador histórico

La grabación pasa a un instalador independiente de OpenSSH para Windows 3.8.1p1-1. Esta versión obsoleta se muestra como contexto. Para un sistema actual, consulta la [instalación de OpenSSH compatible con Windows](https://learn.microsoft.com/es-es/windows-server/administration/openssh/openssh_install_firstuse).

![Reconocer el instalador histórico](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-historical-setup-wizard.png)

##### 61. Identificar la licencia del instalador antiguo

La pantalla de licencia corresponde al instalador independiente. Las características opcionales de Windows siguen otro proceso.

![Identificar la licencia del instalador antiguo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-license-page.png)

##### 62. Comprobar los componentes seleccionados

El asistente enumera herramientas compartidas, cliente, servidor y accesos directos del menú Inicio.

![Comprobar los componentes seleccionados](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-which-installer-components-are-selected.png)

##### 63. Identificar el directorio de destino antiguo

El destino está en `Program Files (x86)`. Esa ubicación explica la ruta que se ve después en el Explorador.

![Identificar el directorio de destino antiguo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-destination.png)

##### 64. Comprobar la carpeta de accesos directos

La pantalla siguiente indica la carpeta de OpenSSH para Windows en el menú Inicio.

![Comprobar la carpeta de accesos directos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-shortcut-folder.png)

##### 65. Seguir el progreso de la instalación

El cuadro de progreso muestra la generación de claves de equipo. En la imagen se ve la operación y el nombre del archivo de destino.

![Seguir el progreso de la instalación](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-installer-progress.png)

##### 66. Leer la advertencia sobre cuentas del instalador antiguo

El instalador advierte que su propio archivo de cuentas requiere configuración. El aviso corresponde al paquete histórico.

![Leer la advertencia sobre cuentas del instalador antiguo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-legacy-account-warning.png)

##### 67. Distinguir el fin de la instalación de la prueba del servicio

El asistente llega a **Finish**. Para verificar el servidor de forma independiente aún haría falta una conexión SSH entrante.

![Distinguir el fin de la instalación de la prueba del servicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-setup-completion-from-a-service-test.png)

##### 68. Abrir el disco del sistema Windows

Desde **Este equipo**, localiza la unidad del sistema `C:`.

![Abrir el disco del sistema Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-system-drive.png)

##### 69. Localizar el directorio de configuración de OpenSSH

En la instalación antigua de OpenSSH, selecciona `etc` junto a `bin` y `docs`.

![Localizar el directorio de configuración de OpenSSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-openssh-configuration-directory.png)

##### 70. Comparar ssh_config y sshd_config

El directorio muestra `ssh_config` para el cliente y `sshd_config` para el servidor. Para distinguirlos basta con los nombres de archivo.

![Comparar ssh_config y sshd_config](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-ssh-config-and-sshd-config.png)

#### Conexión SSH desde Windows hacia Ubuntu

##### 71. Revisar la identidad del equipo Linux

Desde Windows, SSH inicia una conexión hacia `10.0.0.201`. Verifica la huella del servidor por un canal de confianza antes de aceptarla. Después se solicitan las credenciales.

![Revisar la identidad del equipo Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-linux-host-identity.png)

##### 72. Identificar el inicio de sesión interrumpido

El primer intento vuelve al indicador de PowerShell. Las entradas `^C` indican interrupciones antes de la siguiente conexión.

![Identificar el inicio de sesión interrumpido](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-interrupted-login.png)

##### 73. Reintentar SSH desde PowerShell

Ejecuta de nuevo el cliente con la cuenta `holi` del controlador y su dirección privada.

```powershell
ssh holi@10.0.0.201
```

![Reintentar SSH desde PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-ssh-from-powershell.png)

##### 74. Comprobar la versión del controlador

El mensaje remoto muestra Ubuntu 24.04.3 LTS. Esta sesión comprueba el cliente SSH de Windows y el servidor SSH de Linux.

![Comprobar la versión del controlador](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-controller-release.png)

##### 75. Localizar la clave pública del controlador

La terminal Linux consulta el archivo con extensión `.pub`. La captura termina en el comando para preservar el contenido de la clave.

```bash
cat ~/.ssh/id_rsa.pub
```

![Localizar la clave pública del controlador](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-controller-public-key.png)

#### Cuenta local y directorio SSH de Windows

##### 76. Crear la cuenta de automatización de Windows

De nuevo en PowerShell, Windows confirma la creación de la cuenta local `ansible`. Usa la solicitud interactiva para evitar que la contraseña quede escrita en la línea de comandos.

```powershell
net user ansible * /add
```

![Crear la cuenta de automatización de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/create-the-windows-automation-account.png)

##### 77. Verificar el cambio de grupo local

El laboratorio incorpora la cuenta al grupo local Administradores y Windows confirma el cambio. En un entorno permanente concede únicamente los permisos que necesitan las tareas.

```powershell
net localgroup Administradores ansible /add
```

![Verificar el cambio de grupo local](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-local-group-change.png)

##### 78. Detectar la ruta relativa en PowerShell

El comando empieza con `C\Users` y omite los dos puntos después de `C`. PowerShell crea `.ssh` bajo `C:\Windows\system32\C\Users\ansible`. Revisa el directorio principal que muestra la salida.

![Detectar la ruta relativa en PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-relative-path-in-powershell.png)

##### 79. Comparar la ruta absoluta en el Bloc de notas

El comando del Bloc de notas usa `C:\Users\ansible\.ssh\authorized_keys`. Esta ruta es distinta de la carpeta que se acaba de crear.

```powershell
notepad C:\Users\ansible\.ssh\authorized_keys
```

![Comparar la ruta absoluta en el Bloc de notas](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-absolute-path-in-notepad.png)

##### 80. Leer el error de ruta

Windows indica que no encuentra la ruta especificada. Comprueba la carpeta superior antes de crear el archivo de claves autorizadas.

![Leer el error de ruta](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-path-error.png)

##### 81. Localizar la carpeta C inesperada

El cuadro Guardar como se encuentra en `System32`. En la lista aparece una carpeta llamada `C`, coherente con la ruta relativa anterior.

![Localizar la carpeta C inesperada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-unexpected-c-directory.png)

##### 82. Examinar la carpeta de programas

La instalación de OpenSSH está en Archivos de programa. La ubicación de las claves de usuario depende de la cuenta y de la configuración del servidor.

![Examinar la carpeta de programas](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-program-folder.png)

##### 83. Reconocer la ruta incorrecta repetida

El siguiente comando todavía omite los dos puntos de la unidad. Para indicar una ruta absoluta en Windows, el prefijo debe ser `C:\`.

![Reconocer la ruta incorrecta repetida](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/catch-the-repeated-directory-typo.png)

##### 84. Comprobar los perfiles reales de Windows

En Usuarios solo se ven el perfil público y el de la sesión de escritorio. La grabación pasa a WinRM para administrar Windows.

![Comprobar los perfiles reales de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-actual-windows-profiles.png)

#### WinRM, estado del cortafuegos y comprobaciones locales

##### 85. Preparar la configuración de WinRM

El controlador contiene los comandos en `cdf.txt`. El destino es la terminal de Windows. La grabación usa HTTP en un laboratorio aislado. En producción utiliza un transporte protegido como HTTPS con validación de certificado.

![Preparar la configuración de WinRM](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/prepare-the-winrm-configuration.png)

##### 86. Iniciar la configuración de WinRM en Windows

Tras salir de SSH, vuelve a PowerShell con privilegios de administrador e inicializa el servicio WinRM.

```powershell
winrm quickconfig -q
```

![Iniciar la configuración de WinRM en Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/start-winrm-configuration-in-windows.png)

##### 87. Comprobar el inicio del servicio

La salida indica el inicio automático retrasado y confirma que se inició el servicio WinRM.

![Comprobar el inicio del servicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-service-startup.png)

##### 88. Distinguir el resultado del cortafuegos de los errores de sintaxis

La excepción del cortafuegos quedó habilitada. Dos operaciones posteriores devuelven `Invalid use of command line`. El inicio correcto del servicio no verifica esos ajustes.

![Distinguir el resultado del cortafuegos de los errores de sintaxis](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-firewall-result-from-command-errors.png)

##### 89. Comprobar la regla de entrada

La regla `WinRM HTTP` está habilitada y acepta tráfico de entrada. Su perfil es `Any`. En una red administrada limita el acceso a los controladores autorizados.

![Comprobar la regla de entrada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inbound-rule.png)

##### 90. Identificar la cuenta y la pertenencia existentes

Windows indica que la cuenta ya existe. El error de sistema 1378 confirma por separado que la cuenta ya pertenece al grupo indicado.

![Identificar la cuenta y la pertenencia existentes](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-account-and-membership.png)

##### 91. Seguir el reinicio de WinRM

Los avisos repetidos indican que PowerShell espera a que se detenga Administración remota de Windows. Espera a que termine antes de consultar el estado del servicio.

![Seguir el reinicio de WinRM](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-winrm-restart.png)

##### 92. Leer el error de regla de cortafuegos duplicada

El segundo intento de crear la regla devuelve el error 183 de Windows. La salida anterior ya mostraba esa regla en el almacén de directivas.

![Leer el error de regla de cortafuegos duplicada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-firewall-rule-error.png)

##### 93. Verificar que WinRM está en ejecución

`Get-Service WinRM` devuelve `Running`. Esta comprobación consulta el servicio local de Windows.

```powershell
Get-Service WinRM
```

![Verificar que WinRM está en ejecución](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-winrm-is-running.png)

##### 94. Consultar el servicio WS-Management local

`Test-WSMan localhost` devuelve el proveedor Microsoft y la versión 3.0 de la pila. Falta comprobar desde Ubuntu la conexión de Ansible.

```powershell
Test-WSMan localhost
```

![Consultar el servicio WS-Management local](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/query-the-local-ws-management-endpoint.png)

#### Creación del inventario en el directorio correcto

##### 95. Volver a comprobar las dependencias del controlador

De vuelta en Linux, APT informa que tanto `ansible` como `python3-winrm` ya están instalados.

```bash
sudo apt install -y ansible python3-winrm
```

![Volver a comprobar las dependencias del controlador](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recheck-the-controller-dependencies.png)

##### 96. Leer el aviso de directorio inexistente en Nano

Al abrir `/etc/ansible/hosts`, Nano indica que todavía no existe el directorio superior `/etc/ansible`.

![Leer el aviso de directorio inexistente en Nano](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-missing-directory-message-in-nano.png)

##### 97. Reconocer el error de permisos del directorio

Crear un directorio bajo `/etc` sin permisos administrativos da `Permission denied`. El siguiente intento usa `sudo`, pero incluye el nombre del archivo en la ruta del directorio.

![Reconocer el error de permisos del directorio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-directory-permission-error.png)

##### 98. Distinguir el archivo de inventario de un directorio

La respuesta `Is a directory` revela el segundo problema. Solo `/etc/ansible` debe ser un directorio. El último componente, `hosts`, debe ser un archivo.

![Distinguir el archivo de inventario de un directorio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-the-inventory-file-from-a-directory.png)

##### 99. Corregir la carpeta vacía y volver a abrir el archivo

El primer `rmdir` tiene una errata. El siguiente carece de permisos. El último comando elevado quita el directorio vacío creado por error. En una instalación nueva, crea solo el directorio superior.

```bash
sudo mkdir -p /etc/ansible
```

![Corregir la carpeta vacía y volver a abrir el archivo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/correct-the-empty-folder-and-reopen-the-file.png)

##### 100. Comprobar el nombre del inventario en Nano

Nano ya abre `/etc/ansible/hosts` como archivo nuevo. Verifica la ruta completa en el título.

```bash
sudo nano /etc/ansible/hosts
```

![Comprobar el nombre del inventario en Nano](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inventory-filename-in-nano.png)

##### 101. Confirmar el estado de archivo nuevo

La línea de estado indica `New File`. Ya se puede escribir el inventario en la ruta correcta.

![Confirmar el estado de archivo nuevo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-new-file-state.png)

#### Diagnóstico del primer error de lectura del inventario

##### 102. Localizar la barra de continuación al final de línea

La primera entrada de `[win]` usa una barra invertida al final de la línea del equipo. Esa continuación propia de la terminal impedirá que el analizador INI lea el inventario.

![Localizar la barra de continuación al final de línea](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-trailing-continuation-character.png)

##### 103. Ejecutar el primer ping de Windows

El controlador ejecuta el módulo de Windows. El análisis falla antes de intentar una conexión WinRM. El aviso señala la segunda línea del inventario.

```bash
ansible win -m ansible.windows.win_ping
```

![Ejecutar el primer ping de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/run-the-first-windows-ping.png)

##### 104. Interpretar el error del analizador INI

`No escaped character` identifica la barra invertida final. Ansible solo dispone del equipo local implícito y no encuentra equipos en `win`.

![Interpretar el error del analizador INI](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-ini-parser-error.png)

#### Conexiones rechazadas en 5986, 5985 y 22

##### 105. Distinguir un fallo de lectura de una conexión rechazada

Tras editar el inventario, Ansible encuentra `clientwin`. El primer intento por HTTPS apunta a `10.0.0.201:5986` y devuelve `Connection refused`. Antes se vio que esa dirección pertenece a Ubuntu.

![Distinguir un fallo de lectura de una conexión rechazada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-parsing-from-a-refused-connection.png)

##### 106. Comprobar el puerto de WinRM seleccionado

Se edita el inventario para usar HTTP en el puerto 5985 del servicio Windows del laboratorio. La autenticación básica sobre HTTP puede exponer credenciales. Fuera de una red aislada usa una conexión protegida.

![Comprobar el puerto de WinRM seleccionado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-selected-winrm-port.png)

##### 107. Comparar el segundo rechazo de conexión

El error ahora menciona el puerto 5985. El destino sigue siendo `10.0.0.201` y vuelve a rechazar la conexión.

![Comparar el segundo rechazo de conexión](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-second-port-failure.png)

##### 108. Detectar el cambio a SSH por el puerto 22

El error siguiente ya indica la dirección de Windows `10.0.0.124`, pero el transporte volvió a SSH por el puerto 22. Elegir el módulo de Ansible por sí solo no selecciona WinRM.

![Detectar el cambio a SSH por el puerto 22](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-a-switch-to-ssh-on-port-22.png)

##### 109. Revisar el cambio del perfil de dominio del cortafuegos

La consola de Windows registra un cambio en todo el perfil de dominio del cortafuegos. El efecto va más allá de WinRM. En equipos permanentes conserva el filtrado y limita la regla de administración al controlador.

![Revisar el cambio del perfil de dominio del cortafuegos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-domain-firewall-change.png)

##### 110. Confirmar por separado el rechazo de SSH

Un intento directo de SSH desde PowerShell también recibe `Connection refused` en el puerto 22 de `10.0.0.124`.

![Confirmar por separado el rechazo de SSH](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-refused-ssh-connection-separately.png)

##### 111. Comprobar el transporte utilizado al reintentar

El nuevo intento sigue mostrando SSH. A continuación se comprueba directamente el servicio de escucha WinRM en la máquina Windows.

![Comprobar el transporte utilizado al reintentar](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-transport-used-on-retry.png)

#### Servicio de escucha WinRM y reparación del inventario

##### 112. Verificar la creación del servicio de escucha en Windows

La respuesta de Windows contiene `ResourceCreated`. El selector identifica el transporte HTTP del nuevo servicio de escucha.

![Verificar la creación del servicio de escucha en Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-windows-created-the-listener.png)

##### 113. Inspeccionar el servicio de escucha de Windows

La consulta muestra `Transport = HTTP`, `Port = 5985` y `Enabled = true`. Estos valores identifican el punto de conexión de la máquina virtual.

```powershell
winrm enumerate winrm/config/listener
```

![Inspeccionar el servicio de escucha de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-windows-listener.png)

##### 114. Reconocer el nuevo conflicto de reglas

El intento de crear la regla del cortafuegos vuelve a dar `ResourceExists`. Comprueba la regla existente antes de aplicar más cambios.

![Reconocer el nuevo conflicto de reglas](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-repeated-rule-conflict.png)

##### 115. Reconocer la reaparición del fallo de inventario

Una edición posterior vuelve a provocar el aviso de análisis. Comprueba que cada equipo ocupe una línea INI o coloca los ajustes comunes en una sección de variables del grupo.

![Reconocer la reaparición del fallo de inventario](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-inventory-regression.png)

##### 116. Comprobar el efecto de una lista de equipos vacía

Ansible indica que no pudo leer el inventario. Hasta corregirlo, el módulo carece de un destino Windows.

![Comprobar el efecto de una lista de equipos vacía](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-effect-of-an-empty-host-list.png)

#### Pruebas independientes de Linux y Windows

##### 117. Separar el grupo de Linux en el inventario

Define el alias de Linux `client01` con el usuario SSH `ansible` y el archivo de identidad del controlador. El equipo Windows pertenece a otro grupo.

![Separar el grupo de Linux en el inventario](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-linux-inventory-group.png)

##### 118. Verificar el intérprete Python de Linux

`client01` devuelve `SUCCESS`, `/usr/bin/python3`, `changed: false` y `pong`. El módulo ping de Ansible se ejecuta en la máquina administrada.

```bash
ansible linux -m ping
```

![Verificar el intérprete Python de Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-linux-python-interpreter.png)

##### 119. Comparar el resultado del grupo de Windows

La prueba de Windows todavía apunta a la dirección del controlador por el puerto 5985. El rechazo de esa conexión es independiente del éxito en Linux.

![Comparar el resultado del grupo de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-windows-group-result.png)

##### 120. Comprobar WinRM después de reiniciarlo

Después de `Restart-Service WinRM`, el servicio vuelve a `Running`. Verifica la dirección de escucha antes de repetir la prueba de Ansible.

```powershell
Restart-Service WinRM
Get-Service WinRM
```

![Comprobar WinRM después de reiniciarlo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-winrm-after-its-restart.png)

##### 121. Verificar el prefijo de URL de WS-Management

El servicio sigue habilitado en el puerto 5985. El valor de `URLPrefix` es `wsman`, que coincide con la ruta de los errores de conexión de Ansible.

![Verificar el prefijo de URL de WS-Management](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-ws-management-url-prefix.png)

##### 122. Leer la dirección de escucha

La lista de escucha incluye `10.0.0.124`. Compara este valor con la dirección terminada en `.201` que aparecía en las solicitudes fallidas.

![Leer la dirección de escucha](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-listener-address.png)

#### Corrección del destino y comprobación de la autenticación

##### 123. Reconocer el nuevo error de autenticación

El servidor devuelve `The specified credentials were rejected by the server`. La conexión ya llega a la fase de autenticación.

![Reconocer el nuevo error de autenticación](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-new-authentication-failure.png)

##### 124. Verificar la conectividad TCP hacia Windows

Netcat muestra `succeeded` en `10.0.0.124:5985`. El puerto acepta conexiones independientemente de la cuenta que utiliza Ansible.

```bash
nc -vz 10.0.0.124 5985
```

![Verificar la conectividad TCP hacia Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-tcp-connectivity-to-windows.png)

##### 125. Comparar ambos grupos del inventario

Desde el mismo controlador, `client01` responde `pong` y `clientwin` rechaza las credenciales. La conexión de Linux sigue funcionando.

![Comparar ambos grupos del inventario](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-inventory-groups-together.png)

##### 126. Verificar la dirección IPv4 en Windows

El adaptador Ethernet indica `10.0.0.124` con máscara `255.255.255.0`. Así se confirma la dirección de la prueba TCP que respondió correctamente.

```powershell
ipconfig
```

![Verificar la dirección IPv4 en Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-ipv4-directly-on-windows.png)

##### 127. Confirmar el destino Windows corregido

En Nano, el grupo `[win]` ya asocia `clientwin` con `10.0.0.124`. Los demás datos de la cuenta se mantienen privados.

```ini
[win]
clientwin ansible_host=10.0.0.124 ansible_user=ansible ansible_connection=winrm ansible_winrm_transport=basic ansible_winrm_scheme=http ansible_port=5985
```

![Confirmar el destino Windows corregido](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-corrected-windows-destination.png)

##### 128. Guardar y reintentar el módulo de Windows

Después de editar el inventario, vuelve a ejecutar `ansible.windows.win_ping`. El módulo utiliza el equipo y el transporte definidos para `win`.

```bash
ansible win -m ansible.windows.win_ping
```

![Guardar y reintentar el módulo de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/save-and-retry-the-windows-module.png)

##### 129. Confirmar el primer pong de Windows

`clientwin` ya devuelve `SUCCESS`, `changed: false` y `ping: pong`. El resultado confirma que el módulo se puede ejecutar mediante la conexión de Windows configurada.

![Confirmar el primer pong de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-first-windows-pong.png)

#### Comprobación final de ambos sistemas

##### 130. Verificar la ruta absoluta de la clave de Linux

La última entrada de Linux muestra `/home/holi/.ssh/id_rsa` como ruta de la clave en el controlador. En el inventario basta con la ruta.

```ini
[linux]
client01 ansible_host=<IP_CLIENTE_LINUX> ansible_user=ansible ansible_ssh_private_key_file=/home/holi/.ssh/id_rsa
```

![Verificar la ruta absoluta de la clave de Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-absolute-linux-key-path.png)

##### 131. Confirmar la lectura del inventario en Nano

El editor indica `Read 5 lines` al leer el inventario compacto de dos grupos.

![Confirmar la lectura del inventario en Nano](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-that-nano-read-the-inventory.png)

##### 132. Repetir la comprobación de Windows

La última ejecución de Windows vuelve a devolver `pong` sin cambios. Así se verifica la conexión después de la última edición del inventario.

![Repetir la comprobación de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/repeat-the-windows-check.png)

##### 133. Confirmar que Linux sigue respondiendo

Termina comprobando de nuevo `linux`. El mismo controlador ya puede ejecutar módulos en ambos sistemas.

```bash
ansible linux -m ping
```

![Confirmar que Linux sigue respondiendo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-linux-still-responds.png)

[Video](https://youtu.be/V73lVDKVRG8) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.es.txt)

### Comandos ad hoc de Ansible

#### Preparación del archivo de prueba en Windows

##### 1. Abrir el perfil de Windows

En el Explorador de archivos, abre el perfil `ansible`. Las dos carpetas que intervienen en esta copia son `Desktop` y `Documents`.

![Abrir el perfil de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/open-the-windows-user-profile.png)

##### 2. Comprobar el destino antes de copiar

Al principio, Documentos contiene `archivo1` y `archivo2`. El Explorador oculta las extensiones de los archivos de texto.

![Comprobar el destino antes de copiar](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-destination-before-copying.png)

##### 3. Crear un documento de texto

En el menú contextual de Windows, selecciona **Nuevo** y **Documento de texto**. Así se crea el tercer archivo vacío de prueba.

![Crear un documento de texto](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/create-a-text-document.png)

##### 4. Nombrar el archivo archivo3

Escribe `archivo3` en el campo de nombre. El nombre completo utilizado por Ansible es `archivo3.txt`.

![Nombrar el archivo archivo3](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/name-the-file-archivo3.png)

##### 5. Mover el archivo nuevo a la carpeta del perfil

Arrastra el tercer documento hasta `ansible` en la barra de ruta. El indicador de Windows confirma que se moverá al directorio del perfil.

![Mover el archivo nuevo a la carpeta del perfil](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-new-file-to-the-profile-folder.png)

##### 6. Localizar el archivo en el perfil

`archivo3` aparece junto a los subdirectorios del perfil. Su tamaño es cero bytes, igual que en la salida posterior del módulo.

![Localizar el archivo en el perfil](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/find-the-file-in-the-profile.png)

##### 7. Mover el archivo a Desktop

Mueve el archivo seleccionado a `Desktop`. Este directorio será el origen en el equipo Windows remoto.

![Mover el archivo a Desktop](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-file-to-desktop.png)

##### 8. Verificar la ruta de origen

Abre `Desktop`. Aparecen los tres archivos, incluido `archivo3`. Este es el origen que el módulo remoto debe poder leer.

![Verificar la ruta de origen](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-source-path.png)

#### Copia dentro de Windows con win_copy

##### 9. Identificar el comando inicial de copia

El borrador usa `win_copy` sobre `clientwin`. Las dos rutas todavía apuntan a `archivo1.txt` y `remote_src=yes` le indica a Ansible que lea el origen en Windows.

![Identificar el comando inicial de copia](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/identify-the-initial-copy-command.png)

##### 10. Cambiar el nombre de destino

El destino ya termina en `Documents/archivo3.txt`. El origen todavía apunta al primer archivo. La edición continúa antes de ejecutar el comando.

![Cambiar el nombre de destino](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/change-the-destination-filename.png)

##### 11. Ajustar ambas rutas y ejecutar la copia

Ambas rutas ya indican `archivo3.txt`. El controlador Linux solicita al equipo Windows que copie el archivo de su propio escritorio a Documentos.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Ajustar ambas rutas y ejecutar la copia](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/match-both-paths-and-run-the-copy.png)

##### 12. Interpretar el resultado de win_copy

`clientwin` devuelve `CHANGED`, `changed: true` y `operation: file_copy`. La salida muestra las dos rutas y un tamaño de cero bytes.

![Interpretar el resultado de win_copy](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-win-copy-result.png)

##### 13. Comprobar la copia en Documentos

El destino ahora contiene `archivo3`. La información emergente confirma que es un documento de texto y que ocupa cero bytes, como indicó Ansible.

![Comprobar la copia en Documentos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-new-copy-in-documents.png)

##### 14. Comprobar que se conserva el original

Vuelve a `Desktop`. El archivo original `archivo3` sigue presente después de la copia.

![Comprobar que se conserva el original](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-that-the-source-remains.png)

#### Reinicio del equipo Linux administrado

##### 15. Ejecutar reboot sobre client01

Selecciona el equipo Linux `client01` del inventario. El módulo `reboot` usa `--become` para solicitar los privilegios necesarios para el reinicio.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Ejecutar reboot sobre client01](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/run-reboot-on-client01.png)

##### 16. Observar la desconexión de la consola

Durante el reinicio, la consola de DigitalOcean indica `Console Disconnected`. El comando de Ansible sigue en curso.

![Observar la desconexión de la consola](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/observe-the-console-disconnect.png)

##### 17. Verificar el resultado del reinicio

Ansible informa `changed: true`, `elapsed: 42` y `rebooted: true`. El módulo completó la operación en 42 segundos.

![Verificar el resultado del reinicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-reboot-result.png)

##### 18. Volver a conectar con el Droplet

El navegador indica `Connecting to droplet` mientras la consola inicia otra sesión.

![Volver a conectar con el Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/reconnect-to-the-droplet.png)

##### 19. Comprobar el estado conectado

El aviso de conexión de la consola web cambia a `Connected`.

![Comprobar el estado conectado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-connected-status.png)

##### 20. Comprobar la consola tras el reinicio

Vuelve a aparecer el indicador `root@OS3vm`. La consola está disponible tras el reinicio administrado.

![Comprobar la consola tras el reinicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/commands.es.txt)

### Playbooks de Ansible para Windows y Linux

#### Preparación de los dos playbooks

##### 1. Abrir el primer playbook de Windows

En el nodo de control, abre `install_notepadadd.yml` con Nano. La terminación `add` explica el error que aparece más adelante.

```bash
sudo nano install_notepadadd.yml
```

![Abrir el primer playbook de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-first-windows-playbook.png)

##### 2. Seleccionar el grupo de Windows y el paquete

La primera versión usa el grupo `win`, omite la recopilación de datos y solicita `notepadplusplus`. También especifica `become_method: runas`. Más adelante cambian el módulo y la elevación de privilegios.

![Seleccionar el grupo de Windows y el paquete](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/choose-the-windows-group-and-package.png)

##### 3. Confirmar el nombre del archivo de Windows

Pulsa Ctrl+O y revisa el nombre antes de pulsar Enter. Nano guarda `install_notepadadd.yml` en el directorio actual.

![Confirmar el nombre del archivo de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-the-windows-filename.png)

##### 4. Abrir el playbook de Linux

Crea en la misma terminal un segundo archivo para instalar NGINX.

```bash
sudo nano install_nginx.yml
```

![Abrir el playbook de Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-linux-playbook.png)

##### 5. Actualizar APT en los equipos Linux

Selecciona `hosts: linux` y habilita `become` para todo el play. La primera tarea actualiza el índice de paquetes con `ansible.builtin.apt`.

![Actualizar APT en los equipos Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/refresh-apt-on-the-linux-hosts.png)

##### 6. Solicitar el paquete nginx

En la siguiente tarea de APT, indica `name: nginx` y `state: present`. Ansible comprueba si el paquete ya está instalado.

![Solicitar el paquete nginx](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/request-the-nginx-package.png)

##### 7. Iniciar NGINX y habilitarlo al arrancar

La tarea del servicio usa `state: started` para la sesión actual y `enabled: yes` para los siguientes arranques.

![Iniciar NGINX y habilitarlo al arrancar](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/start-nginx-and-enable-it-at-boot.png)

##### 8. Comprobar que se guardó el archivo

Nano confirma la escritura con `Wrote 19 lines`. Sal del editor con Ctrl+X.

![Comprobar que se guardó el archivo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-write-confirmation.png)

#### Corrección del nombre y del directorio de trabajo

##### 9. Identificar por qué falta el playbook

La primera ejecución busca `install_notepadpp.yml`. El archivo guardado termina en `add.yml` y Ansible responde `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Identificar por qué falta el playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/diagnose-the-missing-playbook.png)

##### 10. Comprobar la ruta de los playbooks

Al intentar entrar en `~/playbooks` aparece `No such file or directory`. La terminal sigue en el directorio personal.

![Comprobar la ruta de los playbooks](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-playbooks-path.png)

##### 11. Crear el directorio y entrar en él

Crea la carpeta con `mkdir -p` y entra en ella. El indicador cambia a `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Crear el directorio y entrar en él](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/create-and-enter-the-directory.png)

##### 12. Interpretar los dos errores de copia

Los dos intentos con `cp` usan como origen el directorio personal completo. La barra final sigue apuntando a la carpeta. El origen que se necesita es un archivo YAML.

![Interpretar los dos errores de copia](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-two-copy-errors.png)

##### 13. Corregir el editor y la extensión

La terminal rechaza `nanop`. El siguiente intento usa `nano`, pero el nombre todavía termina en `.ym`. En el paso siguiente se usa la extensión completa `.yml`.

![Corregir el editor y la extensión](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/correct-the-editor-and-extension.png)

##### 14. Escribir el archivo de Windows en la carpeta correcta

El comando `cat > install_notepadpp.yml << 'EOF'` escribe el playbook en la carpeta actual. Cierra la entrada con `EOF` en una línea independiente.

![Escribir el archivo de Windows en la carpeta correcta](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-windows-file-in-place.png)

##### 15. Guardar las tres tareas de NGINX

Guarda `install_nginx.yml` en el mismo directorio. Respeta la sangría bajo `tasks` para separar la actualización de APT, la instalación y el arranque del servicio.

```yaml
---
- name: Instalar y arrancar NGINX en la máquina Linux (client01)
  hosts: linux
  become: yes
  tasks:
    - name: Actualizar la caché de APT
      ansible.builtin.apt:
        update_cache: yes

    - name: Instalar el paquete NGINX
      ansible.builtin.apt:
        name: nginx
        state: present

    - name: Asegurar que el servicio NGINX esté iniciado y habilitado
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

![Guardar las tres tareas de NGINX](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-three-nginx-tasks.png)

#### Diagnóstico del error de módulo

##### 16. Localizar el módulo que Ansible no encuentra

Ansible ya encuentra el archivo. Se detiene al analizar la tarea de Windows porque no logra resolver `ansible.windows.win_chocolatey`. El mensaje señala la línea 6.

![Localizar el módulo que Ansible no encuentra](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-unresolved-module.png)

##### 17. Listar los dos archivos

Ejecuta `ls`. En `~/playbooks` aparecen `install_nginx.yml` e `install_notepadpp.yml`.

![Listar los dos archivos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/list-both-files.png)

##### 18. Revisar la tarea guardada

Usa `cat` para revisar el nombre exacto del módulo y las dos opciones de elevación antes de volver a probar Windows.

```bash
cat install_notepadpp.yml
```

![Revisar la tarea guardada](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/inspect-the-saved-task.png)

#### Instalación de NGINX en client01

##### 19. Ejecutar el playbook de Linux

Ejecuta por separado el playbook de NGINX. La primera tarea recopila datos de `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Ejecutar el playbook de Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-linux-playbook.png)

##### 20. Verificar la respuesta del equipo administrado

`ok: [client01]` confirma que terminó la recopilación de datos. Ansible ya puede actualizar APT en ese equipo.

![Verificar la respuesta del equipo administrado](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-the-managed-host-responded.png)

##### 21. Seguir el cambio de APT

La actualización de la caché devuelve `changed`. A continuación comienza la instalación de NGINX.

![Seguir el cambio de APT](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/follow-the-apt-change.png)

##### 22. Comprobar la instalación y el servicio

La instalación del paquete modifica el equipo. La tarea del servicio responde `ok` porque ya se cumple el estado solicitado.

![Comprobar la instalación y el servicio](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-installation-and-service-state.png)

##### 23. Interpretar el resumen de Linux

El resumen de `client01` muestra `ok=4`, `changed=2`, `unreachable=0` y `failed=0`.

![Interpretar el resumen de Linux](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-linux-recap.png)

##### 24. Verificar NGINX en el destino

En el cliente Linux, consulta la unidad directamente. El servicio está habilitado y figura como `active (running)`. Se ven el proceso principal y el proceso de trabajo.

```bash
sudo systemctl status nginx
```

![Verificar NGINX en el destino](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-nginx-on-the-target.png)

#### Corrección de los errores de instalación en Windows

##### 25. Separar nano del nombre del archivo

La terminal interpreta `nanoinstall_notepadpp.yml` como un solo comando. Inserta el espacio que falta para abrir el archivo.

```bash
sudo nano install_notepadpp.yml
```

![Separar nano del nombre del archivo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/separate-nano-from-the-filename.png)

##### 26. Usar el nombre corto del módulo

El archivo editado declara `collections` y llama a `win_chocolatey` por su nombre corto. Funcionó con las colecciones instaladas en este controlador. El nombre completo actual es `chocolatey.chocolatey.win_chocolatey`.

![Usar el nombre corto del módulo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/switch-to-the-short-module-name.png)

##### 27. Identificar el error de elevación

Ansible llega a `clientwin` e indica que falta un ajuste del complemento `become`. El resumen muestra `failed=1` y `unreachable=0`.

![Identificar el error de elevación](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/identify-the-privilege-error.png)

##### 28. Localizar las opciones de runas

En Nano, ubica `become: yes` y `become_method: runas` debajo de la tarea de Windows. Estas opciones solicitan otro contexto de ejecución en Windows.

![Localizar las opciones de runas](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-runas-options.png)

##### 29. Usar la sesión actual de Windows

Retira esas dos líneas de la tarea de Windows. En esta demostración la cuenta de conexión ya tiene permiso para instalar el paquete.

```yaml
---
- name: Instalar Notepad++ en la máquina Windows (clientwin)
  hosts: win
  gather_facts: no
  collections:
    - ansible.windows

  tasks:
    - name: Instalar Notepad++ vía Chocolatey
      win_chocolatey:
        name: notepadplusplus
        state: present
```

![Usar la sesión actual de Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/use-the-current-windows-session.png)

##### 30. Guardar el playbook corregido

Comprueba que Nano todavía muestra `install_notepadpp.yml` y confirma la escritura.

![Guardar el playbook corregido](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/save-the-corrected-playbook.png)

#### Verificación del despliegue en Windows

##### 31. Ejecutar el play de Windows corregido

Ejecuta de nuevo el mismo comando. La tarea llega a la instalación del paquete en `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Ejecutar el play de Windows corregido](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-corrected-windows-play.png)

##### 32. Interpretar la advertencia de Chocolatey

La advertencia indica que faltaba Chocolatey y que se instaló durante la tarea. La línea siguiente indica `changed: [clientwin]`.

![Interpretar la advertencia de Chocolatey](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/interpret-the-chocolatey-warning.png)

##### 33. Confirmar que Windows terminó el play

El resumen de Windows muestra un cambio aplicado, ningún equipo inaccesible y ningún fallo.

![Confirmar que Windows terminó el play](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-windows-completed-the-play.png)

##### 34. Buscar Notepad++ en Windows

Escribe las primeras letras en el buscador de Windows. Selecciona la aplicación Notepad++ y pulsa **Abrir**.

![Buscar Notepad++ en Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/find-notepad-in-windows-search.png)

##### 35. Abrir Notepad++ en Windows

Abre Notepad++ en la máquina virtual de Windows. La barra de título, las herramientas del editor y la pestaña vacía `new 1` confirman que la aplicación abre.

![Abrir Notepad++ en Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/commands.es.txt)

[Guía del módulo](labs/09-infrastructure-as-code-and-mixed-fleets/README.es.md)

<a id="issabel"></a>

## Telefonía IP con Issabel

En QEMU, `noapic` me permitió superar el fallo del temporizador y abrir el instalador de Issabel 5. Primero probé el audio con una instancia temporal. En otra instalación di de alta dos extensiones desde Issabel, recuperé la central tras un reinicio y comprobé una llamada con audio en ambos sentidos. Las pruebas se hicieron con clientes de software dentro de una sola máquina virtual.

### 1. Localizar el fallo de arranque en Q35

Al arrancar la ISO de Issabel 5 en QEMU, el kernel se detuvo antes de presentar el instalador. La consola identifica `Q35 + ICH9` y muestra `8254 timer not connected to IO-APIC`. Guardé esa línea para compararla con el segundo arranque.

![Localizar el fallo de arranque en Q35](labs/10-issabel-on-rocky-linux/issabel/images/q35-timer-panic.png)

### 2. Repetir el arranque con otro chipset virtual

Probé el tipo de máquina `pc`. La línea de hardware cambió a `i440FX + PIIX` y volvió a aparecer `IO-APIC + timer doesn't work!`. Cambiar únicamente el chipset virtual no permitió superar ese punto.

![Repetir el arranque con otro chipset virtual](labs/10-issabel-on-rocky-linux/issabel/images/pc-timer-panic.png)

### 3. Cambiar los parámetros para un solo arranque

El mensaje del kernel sugería probar `noapic`. En el menú de la ISO edité la entrada seleccionada, añadí un espacio y `noapic` después de `quiet` y arranqué con esa entrada. La última línea muestra el parámetro temporal. La prueba no modificó el gestor de arranque de un sistema instalado.

![Cambiar los parámetros para un solo arranque](labs/10-issabel-on-rocky-linux/issabel/images/one-time-noapic.png)

### 4. Leer el registro del instalador

Esta vez arrancó Anaconda y ejecutó los scripts previos a la instalación. Avisó de un dispositivo de red ya definido en Kickstart. Conviene revisar el adaptador seleccionado antes de configurar la red. El aviso no permite atribuirle el fallo anterior.

![Leer el registro del instalador](labs/10-issabel-on-rocky-linux/issabel/images/anaconda-kickstart-warning.png)

### 5. Abrir el selector de idioma

Anaconda llegó a `WELCOME TO ISSABEL 5.` y ofreció el selector de idioma. Aquí terminó la prueba gráfica. Las dos pantallas siguientes de VirtualBox sirven de referencia para reconocer las opciones del instalador. La instalación en mi segundo disco virtual empieza en el paso 8.

![Abrir el selector de idioma](labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

### 6. Distinguir los discos del ejemplo y del laboratorio

En el [tutorial de instalación de Issabel](https://www.youtube.com/watch?v=1Rp6VzMY4fw), el autor marca `ATA VBOX HARDDISK` y la opción `Custom`. El disco de 12,22 GiB pertenece a su máquina de VirtualBox. Antes de confirmar una instalación, comprueba el modelo y la capacidad del destino. En mi segunda prueba usé otro disco vacío.

![Distinguir los discos del ejemplo y del laboratorio](labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 7. Comprobar qué versión ofrece la ISO

En la pantalla `SOFTWARE SELECTION` del vídeo está marcado Asterisk 18. El instalador de mi prueba permitía elegir Asterisk 20. Para saber qué versión acabó en el disco consulté el paquete y el ejecutable tras arrancar.

![Comprobar qué versión ofrece la ISO](labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 8. Instalar desde el medio local en un disco vacío

Abrí una segunda máquina QEMU con dos CPU virtuales, 3056 MiB de RAM y un disco de 26 GiB. Arranqué el núcleo y la imagen inicial de la ISO con `inst.text`, `noapic` y un archivo Kickstart separado. Limité el destino al disco virtual `vda`. Anaconda indica `Local media`, conecta `ens3` y crea sistemas ext4.

![Instalar desde el medio local en un disco vacío](labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

### 9. Localizar los paquetes de telefonía

Seleccioné el entorno `@^issabelast20`. En la lista aparecen `asterisk20`, `asterisk20-core` e `issabelPBX`. La última línea de la captura corresponde al paquete 904 de 1140. Todavía faltaba verificar el arranque del servicio.

![Localizar los paquetes de telefonía](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

### 10. Esperar a que termine la verificación

Anaconda verificó el paquete 1140 de 1140, pasó al gestor de arranque y ejecutó la posinstalación. La máquina se apagó al terminar. Para el siguiente arranque retiré la ISO y el medio de Kickstart.

![Esperar a que termine la verificación](labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

### 11. Resolver la aparente ausencia de Asterisk

El sistema del disco arrancó con `noapic`. La raíz estaba en `/dev/vda5` y `ens3` aparecía conectada. La consulta `rpm -q asterisk` devolvió `package asterisk is not installed`. Busqué el paquete dueño del ejecutable con `rpm -qf /usr/sbin/asterisk` y obtuve `asterisk20-core`. Después `asterisk -V` confirmó la versión 20.12.0.

![Resolver la aparente ausencia de Asterisk](labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 12. Identificar la cuenta que pide el asistente

La pantalla 1 de 4 pide configurar la cuenta de administración de MariaDB. Es la contraseña de la base de datos. Guardé la imagen con el campo vacío y utilicé un valor temporal exclusivo de la máquina de prueba.

![Identificar la cuenta que pide el asistente](labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

### 13. Repetir una confirmación que quedó a medias

Al retomar el asistente en la segunda pantalla, introduje una confirmación diferente. Apareció `Password and confirmation do not match!`. Acepté el aviso, volví al primer campo y escribí el mismo valor nuevo en ambas pantallas. El asistente avanzó al paso 3.

![Repetir una confirmación que quedó a medias](labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

### 14. Separar el acceso web del acceso a la base

En el paso 3 configuré una contraseña distinta para `admin` de Issabel y la confirmé en el paso 4. Terminar los diálogos solo indica que el asistente aceptó los campos. A continuación comprobé qué servicios habían arrancado.

![Separar el acceso web del acceso a la base](labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

### 15. Distinguir el servidor web de la aplicación

Consulté cada servicio con `systemctl is-active`. MariaDB y Apache estaban activos. Asterisk seguía en `activating` y la consola no conectaba. La petición HTTP recibió una redirección 302 y la petición HTTPS devolvió 500. La unidad `issabel-firstboot` también figuraba como fallida.

![Distinguir el servidor web de la aplicación](labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 16. Comprobar el directorio de ejecución

Al comparar `rpm -V asterisk20-core` con `stat /run/asterisk` vi diferencias de propietario, grupo y modo. Usé `systemd-tmpfiles` para crear el directorio con los atributos del paquete y `restorecon` para recuperar la etiqueta esperada. `matchpathcon -V /run/asterisk` ya lo reconocía, pero la unidad volvía a `auto-restart`.

![Comprobar el directorio de ejecución](labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 17. Seguir la denegación hasta la base local

El registro de auditoría mostraba denegaciones de `map` para `astdb.sqlite3-shm` incluso con la etiqueta correcta. En esta VM añadí una regla local para esa operación de `asterisk_t` sobre archivos del tipo `asterisk_var_lib_t`. El permiso se aplica a ese tipo de archivo. Comprobé que Asterisk permanecía en `running` con SELinux en `Enforcing`. El contador acumulado dejó de aumentar en 204.

![Seguir la denegación hasta la base local](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 18. Comprobar la respuesta del formulario

PHP-FPM registró denegaciones de escritura en el directorio de plantillas y las bases `settings.db` y `acl.db`. Ajusté las etiquetas de esas rutas y sus archivos auxiliares con `semanage` y `restorecon`. Repetí la consulta local. El título `Issabel - Login page` y el código 200 identifican la página de entrada. La consulta `pjsip show endpoints` todavía devolvía `No objects found.`

![Comprobar la respuesta del formulario](labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 19. Reconocer la entrada de Issabel

Esta imagen del [tutorial de instalación por terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) muestra el formulario vacío. Busca los campos de usuario y contraseña. En mi comprobación anterior consulté el HTML desde la máquina de prueba. La imagen de referencia procede del vídeo.

![Reconocer la entrada de Issabel](labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 20. Diferenciar el idioma de la central

El vídeo de instalación con VirtualBox muestra `Select PBX language` con `English` marcado. Este menú corresponde a la central. La pantalla de idioma del paso 5 pertenecía al instalador del sistema operativo.

![Diferenciar el idioma de la central](labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 21. Leer qué controlador SIP está marcado

En el segundo tutorial, la fila resaltada es `chan_sip`, pero el asterisco de selección está junto a `chan_pjsip`. El cuadro indica los puertos 5060 y 5066. En la prueba de software usé PJSIP y un puerto local separado para no interferir con el servicio principal.

![Leer qué controlador SIP está marcado](labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 22. Corregir el inicio de la instancia temporal

Probé el binario instalado con un directorio temporal y una configuración separada. Aunque estaban presentes los módulos solicitados, apareció `Stasis initialization failed.  ASTERISK EXITING!`. El registro también indicaba que faltaba documentación XML. Al enlazar el directorio instalado `/var/lib/asterisk/documentation` en los datos de la prueba, la instancia terminó de arrancar.

![Corregir el inicio de la instancia temporal](labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 23. Registrar dos terminales de software

Creé las extensiones temporales 2221 y 2220 con credenciales distintas. Ambos clientes se registraron por UDP en `127.0.0.1:15060` dentro de la máquina. Cada registro recibió 200. La extensión 2221 llamó a la 2220, recibió `200 OK` y al colgar se confirmó `BYE` en ambos canales.

![Registrar dos terminales de software](labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 24. Comprobar el audio en las dos direcciones

El registro de llamada (CDR) indica `ANSWERED` y cuatro segundos desde que se contestó. Para verificar el audio envié un tono diferente desde cada extensión. La 2221 recibió los 200 paquetes de 950 Hz y la 2220 recibió los 200 de 600 Hz. Se decodificó el audio PCMU y en cada extremo se midió el tono del otro.

![Comprobar el audio en las dos direcciones](labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 25. Esperar a que termine el arranque desde el disco

Apagué la máquina y volví a arrancar sin la ISO. Aunque la unidad ya aparecía activa, algunas consultas de consola todavía devolvían `No such command`. Esperé a `asterisk -rx 'core waitfullybooted'` y repetí la comprobación. El servicio respondió con `NRestarts=0`, la etiqueta del directorio seguía siendo correcta y HTTPS volvió a responder con 200.

![Esperar a que termine el arranque desde el disco](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 26. Comparar la llamada después del reinicio

Volví a crear los dos terminales temporales. De 2220 a 2221 recibí 199 de 200 paquetes. En sentido inverso recibí 200 de 200. El audio llegó a ambos lados y el registro volvió a marcar cuatro segundos. El recuento por sí solo no identifica por qué faltó un paquete. Al terminar se cerró la instancia de prueba y se retiró su configuración temporal.

![Comparar la llamada después del reinicio](labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 27. Delimitar lo que funcionó en esta instalación

En el servicio principal seguían faltando los archivos de gestión de la PBX. Las unidades `issabel-firstboot`, `amportal-reload` y `fail2ban` aparecían fallidas. La llamada anterior prueba el motor de telefonía con dos clientes de software dentro de una VM. Para comprobar el alta desde Issabel preparé otra instalación. Las pruebas siguientes corresponden a esa máquina.

![Delimitar lo que funcionó en esta instalación](labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 28. Separar el primer arranque del asistente

Para probar la central de Issabel preparé una tercera VM aislada. Hice que el asistente esperara una condición local. Con `systemctl show asterisk -p NRestarts` vi 1128 reinicios aunque el servicio figuraba activo. Faltaba el socket de control, la página devolvía 500 y el instalador aún estaba pendiente.

![Separar el primer arranque del asistente](labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 29. Esperar a que Asterisk acepte consultas

Contrasté las denegaciones con las del ensayo anterior y apliqué en la VM los ajustes de la base local y las rutas de la aplicación. Esperé a que MariaDB respondiera, a que `asterisk -rx 'core waitfullybooted'` confirmara el arranque y a que apareciera el formulario. Con el contador estable en 1130, cumplí la condición del laboratorio e inicié `issabel-firstboot.service`.

![Esperar a que Asterisk acepte consultas](labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 30. Identificar el inicio de la instalación de IssabelPBX

En la consola del huésped apareció `Installing IssabelPBX, please wait...`. Dejé que avanzara antes de consultar los archivos. El mensaje confirma que la instalación empezó.

![Identificar el inicio de la instalación de IssabelPBX](labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

### 31. Seguir la instalación de las tablas

El asistente pasó a `Applying MariaDB script` e identificó `endpointconfig_install.sql`. Dejé que el propio asistente ejecutara el script. Esta pantalla muestra la fase de carga de la base de datos.

![Seguir la instalación de las tablas](labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

### 32. Comprobar qué archivos aparecieron

Busqué `amportal`, el archivo de entrada del administrador y la configuración de Asterisk. En esta VM ya existían `config.php`, `extensions.conf` y `pjsip.conf`. Comprobé la presencia de las dos carpetas de MariaDB sin mostrar su contenido. El asistente seguía en curso.

![Comprobar qué archivos aparecieron](labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 33. Elegir el idioma de la central

En `Select PBX language` marqué `Spanish` y confirmé con `OK`. El asterisco señala la selección de esta máquina. El ejemplo anterior de VirtualBox mostraba la selección del autor del vídeo.

![Elegir el idioma de la central](labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

### 34. Seleccionar el controlador predeterminado

Elegí `chan_pjsip`. La pantalla anuncia el puerto principal 5060 y el secundario 5066. Comprobé después cuál utilizaba realmente el transporte UDP antes de configurar los clientes.

![Seleccionar el controlador predeterminado](labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

### 35. Localizar el registro que necesita Fail2Ban

Durante la instalación consulté `systemctl is-active fail2ban` y probé la configuración con `fail2ban-client -t`. El mensaje identifica el filtro de Asterisk. Faltaba un registro utilizable en `/var/log/asterisk/messages`.

![Localizar el registro que necesita Fail2Ban](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 36. Registrar cómo terminó el asistente

La marca `/installamp` desapareció, pero `journalctl -b -u issabel-firstboot` mostró `status=1/HUP`. Conservé ese resultado y comprobé cada servicio por separado. En esta consulta todavía no había extensiones PJSIP.

![Registrar cómo terminó el asistente](labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 37. Seguir los enlaces de configuración

Con `readlink -e` comparé las rutas de Asterisk con sus destinos. Quince enlaces llevaban a archivos de configuración con etiquetas de contenido web. Ajusté únicamente esos destinos en la VM, recargué el registro y comprobé con `asterisk -rx 'logger show channels'` que aparecieran `messages`, `security` y `full`.

![Seguir los enlaces de configuración](labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 38. Comprobar Fail2Ban después de recuperar el registro

Repetí `fail2ban-client -t` e inicié el servicio. Tras recibir `pong` de `fail2ban-client ping`, consulté `fail2ban-client status asterisk` y `fail2ban-client status apache-auth`. Ambas consultas devolvieron el estado del filtro solicitado.

![Comprobar Fail2Ban después de recuperar el registro](labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 39. Llegar al formulario de extensiones

La dirección directa había devuelto 500. Con una cuenta de prueba inicié sesión en el panel, seguí **PBX → Configuración PBX → Extensiones** y encontré el dispositivo PJSIP genérico. En esta VM usé un cliente local que envió los formularios del panel. Este registro resume el recorrido. No pude aislar la causa del primer 500.

![Llegar al formulario de extensiones](labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 40. Detectar un alta que no se guardó

Seleccioné PJSIP genérico e introduje `2220` y el nombre `Lab 2220`. Dejé el buzón desactivado. El envío terminó, pero al consultar de nuevo la lista seguía habiendo cero extensiones. La última línea corresponde a la comprobación que exigía ver el número guardado.

![Detectar un alta que no se guardó](labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 41. Comprobar la lectura de la plantilla del buzón

El error apuntaba al guardado de una configuración vacía en el módulo de buzón. El registro de auditoría confirmó que PHP no podía leer `voicemail.conf`. Verifiqué que la plantilla solo incluía dos archivos locales y ninguna cuenta de abonado. Apliqué la etiqueta de lectura de la VM a esa plantilla y conservé propietario, grupo y modo.

![Comprobar la lectura de la plantilla del buzón](labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 42. Guardar 2220 y 2221 desde el panel

Repetí el alta de 2220. Una nueva visita al menú confirmó el número, aunque mi primer informe de respuesta había fallado al mostrar caracteres. Añadí 2221 con otro nombre y una clave distinta. Al volver a abrir Extensiones aparecieron ambos números. Los dos usan el contexto `from-internal`.

![Guardar 2220 y 2221 desde el panel](labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 43. Leer el selector y la lista de extensiones

A la izquierda se ve `Dispositivo PJSIP genérico - Port:5060`. A la derecha aparecen `2220: Lab 2220` y `2221: Lab 2221`. Tomé estos dos fragmentos del panel tras el reinicio, cuando los números ya estaban guardados. Para comprobar si los clientes están registrados hace falta consultar los contactos.

![Leer el selector y la lista de extensiones](labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png) · Vista parcial del formulario y del menú de la VM. Rendericé juntos los dos fragmentos con sus estilos locales, sin controles de envío ni datos de acceso.

### 44. Aplicar la configuración guardada

Comprobé que no hubiera canales activos e inicié `amportal-reload.service`. La unidad terminó con `ExecMainStatus=0`. En `asterisk -rx 'pjsip show transports'` conté cuatro transportes. El que usé para la prueba fue UDP 5060.

![Aplicar la configuración guardada](labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 45. Comprobar los números en el plan de marcado

`pjsip show endpoints` ya incluía 2220 y 2221. Consulté `dialplan show 2220@from-internal` y repetí la consulta para 2221. Ninguno tenía una ruta de marcado activa. El panel ya había guardado los dos dispositivos.

![Comprobar los números en el plan de marcado](labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 46. Identificar qué módulo faltaba

`extensions_additional.conf` contenía los números. Sin embargo, `module show like pbx_config.so` devolvió `Not Running`. El controlador PJSIP y la aplicación de marcado estaban activos. Al intentar recargar el módulo, la consola indicó que primero debía cargarlo.

![Identificar qué módulo faltaba](labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 47. Cargar el plan de marcado

Con la central sin llamadas ejecuté `asterisk -rx 'module load pbx_config.so'`. Aparecieron `from-internal` y `ext-local`. El resumen de 363 extensiones cuenta las entradas del plan completo, incluidas las internas de la aplicación. Solo creé dos cuentas de prueba.

![Cargar el plan de marcado](labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 48. Llamar a través de la central de Issabel

Registré dos clientes de software en `127.0.0.1:5060` y llamé de 2221 a 2220. Los dos registros y la invitación recibieron una respuesta 200. Tras colgar comprobé los tonos PCMU. Llegaron 199 de 200 paquetes con el tono de 950 Hz y los 200 con el de 600 Hz.

![Llamar a través de la central de Issabel](labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 49. Volver a arrancar desde el disco

Apagué la VM y arranqué la misma instalación sin la ISO. El panel volvió a responder con 200, pero `systemctl show asterisk -p NRestarts` pasó de 2 a 3 durante la consulta y acabó en 13 antes de detener el servicio. El asistente había quedado fuera de este arranque por la condición del laboratorio.

![Volver a arrancar desde el disco](labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 50. Aislar el fallo de arranque

Guardé `modules.conf`. Probé por separado el orden de carga, el reconocimiento de voz, los componentes de medios y otros módulos opcionales. El fallo persistió. Al apartar temporalmente los siete módulos ODBC en la copia de laboratorio, Asterisk terminó de arrancar. Esta fue una prueba de diagnóstico y restauré la lista original más adelante.

![Aislar el fallo de arranque](labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 51. Seguir la referencia a la carpeta ODBC

Al abrir de nuevo el panel encontré los dos números y repetí la llamada. El CSV local ya contabilizaba dos llamadas contestadas. Seguí la directiva `#include odbc/*.conf` de `func_odbc.conf`. La carpeta era un enlace a un directorio del módulo web con un solo archivo de configuración.

![Seguir la referencia a la carpeta ODBC](labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 52. Restaurar los módulos de la central

La auditoría registró una denegación de lectura de Asterisk sobre ese directorio. Comprobé el destino con `readlink -e` y las etiquetas con `matchpathcon`. Ajusté las etiquetas de la carpeta y de su único archivo en la VM. Con cero canales activos recuperé el `modules.conf` original y lo comparé byte a byte con la copia.

![Restaurar los módulos de la central](labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 53. Buscar una regresión en el acceso web

Asterisk arrancó con la configuración original y los módulos ODBC, pero el formulario web volvió a dar 500. La traza de `index.php` apuntó al listado del directorio. El registro de auditoría confirmó que esta vez quien no podía leerlo era PHP.

![Buscar una regresión en el acceso web](labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 54. Comprobar el acceso de los dos servicios

Apliqué una etiqueta específica a ese directorio de la VM para permitir su lectura por los dos servicios. No añadí reglas de escritura. El archivo incluido conservó la etiqueta de Asterisk. Repetí la consulta web, obtuve 200 y comprobé que el contador de reinicios seguía a cero con SELinux en `Enforcing`.

![Comprobar el acceso de los dos servicios](labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 55. Reiniciar Asterisk con su configuración original

Comprobé que no hubiera llamadas y reinicié el servicio con `systemctl restart asterisk`. Esperé a `core waitfullybooted`. Volvieron los siete módulos ODBC y `pbx_config.so`. Verifiqué por separado la respuesta HTTPS y `fail2ban-client ping`. En este punto aún no había clientes registrados.

![Reiniciar Asterisk con su configuración original](labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 56. Revisar de nuevo las rutas de 2220 y 2221

Abrí otra sesión en el panel y confirmé que conservaba las extensiones. Consulté ambos números en `from-internal` y en `ext-local`. Las cuatro consultas devolvieron rutas. El total de tres objetos PJSIP incluye un objeto adicional de la central. Los dos números de este ensayo fueron 2220 y 2221.

![Revisar de nuevo las rutas de 2220 y 2221](labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 57. Medir el audio tras restaurar los módulos

Registré de nuevo los clientes y repetí la llamada. Los dos extremos confirmaron el cierre. Cada lado recibió 200 de 200 paquetes RTP con el tono generado por el otro. Esta medición corresponde al bucle local de la VM. Una llamada entre equipos puede recorrer una red distinta.

![Medir el audio tras restaurar los módulos](labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 58. Contrastar la duración y el estado final

Filtré el CSV local por origen 2221, destino 2220 y estado `ANSWERED`. Encontré tres llamadas en esta instalación. La última registró cuatro segundos tras la respuesta. El contador de canales quedó a cero. Comprobé el audio con los tonos y los paquetes, y la duración con el registro de llamadas.

![Contrastar la duración y el estado final](labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png)

[Abrir la imagen a tamaño completo](labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png) · Extracto del registro local, maquetado para facilitar la lectura.

El último reinicio fue del servicio Asterisk. No repetí un arranque completo de la máquina después del ajuste final. `issabel-firstboot` había terminado con `HUP` y `fixfonts.service` seguía fallando por la ausencia de `hyla.conf`. Quedan por comprobar dos teléfonos en equipos separados. No se probaron troncales, fax ni llamadas externas.

Para interpretar el formulario usé la [guía de extensiones de Issabel](https://ccmanual.issabel.com/es/pbx-setup/extensions-creation.html). Para revisar el arranque consulté la documentación de Asterisk sobre [carga de módulos](https://docs.asterisk.org/Configuration/Core-Configuration/Configuring-the-Asterisk-Module-Loader/) y [conexiones ODBC](https://docs.asterisk.org/Configuration/Interfaces/Back-end-Database-and-Realtime-Connectivity/ODBC/Configuring-res_odbc/).

Consulté la [especificación de registros de llamada de Asterisk](https://docs.asterisk.org/Configuration/Reporting/Call-Detail-Records-CDR/CDR-Specification/) para distinguir el tiempo desde la respuesta (`billsec`) de la duración total. Para interpretar las denegaciones usé la [guía de diagnóstico de SELinux de Red Hat](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/using_selinux/troubleshooting-problems-related-to-selinux_using-selinux). Los cambios de política corresponden a esta VM.

Los fotogramas atribuidos a Issabel Unified Communications conservan su licencia CC BY. La licencia MIT del repositorio se aplica al material propio.

[Comandos, resultados y pruebas con teléfonos pendientes](labs/10-issabel-on-rocky-linux/issabel/commands.es.txt) · [Guía del tema](labs/10-issabel-on-rocky-linux/issabel/README.es.md)

[Guía del módulo](labs/10-issabel-on-rocky-linux/README.es.md)

---

Michael Robles · [Licencia MIT](docs/LICENSE.es.md)
