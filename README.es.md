<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

Usé Ubuntu Server y Rocky Linux para alojar servicios web, compartir almacenamiento y automatizar la administración de equipos Linux y Windows. Las guías siguen las configuraciones que grabé, con los errores que encontré y los resultados de cada prueba.

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

## Guías por tema

- [00 · Referencia de comandos de Ubuntu](#ubuntu-terminal)
- <a id="interfaces-users-and-file-permissions"></a>[01 · Ubuntu Server, redes y cuentas locales](collection/01-ubuntu-server/README.es.md#interfaces-users-and-file-permissions)
- <a id="packages-scheduled-jobs-and-disks"></a>[02 · Paquetes, programación de procesos y almacenamiento](collection/02-packages-and-storage/README.es.md#packages-scheduled-jobs-and-disks)
- <a id="boot-settings-shell-scripts-and-ssh"></a>[03 · Arranque, Bash y SSH](collection/03-services-and-containers/README.es.md#boot-settings-shell-scripts-and-ssh)
- <a id="web-mail-and-print-services"></a>[04 · Servicios web, correo e impresión](collection/03-services-and-containers/README.es.md#web-mail-and-print-services)
- <a id="file-replication-and-http-failover"></a>[05 · Replicación y disponibilidad de servicios](collection/03-services-and-containers/README.es.md#file-replication-and-http-failover)
- <a id="file-protection-and-access-controls"></a>[06 · Protección de archivos y control de acceso](collection/03-services-and-containers/README.es.md#file-protection-and-access-controls)
- <a id="nfs-samba-and-directory-services"></a>[07 · Archivos compartidos y servicios de directorio](collection/03-services-and-containers/README.es.md#nfs-samba-and-directory-services)
- <a id="containers-and-persistent-wordpress"></a>[08 · Contenedores y almacenamiento persistente](collection/03-services-and-containers/README.es.md#containers-and-persistent-wordpress)
- <a id="infrastructure-as-code-and-mixed-fleets"></a>[09 · Aprovisionamiento y automatización](collection/09-webmin-terraform/README.es.md#infrastructure-as-code-and-mixed-fleets) · [Inventario de Ansible](collection/09-ansible-inventory/README.es.md) · [Comandos y playbooks](collection/09-ansible-automation/README.es.md)
- <a id="issabel"></a>[10 · Telefonía IP con Issabel](collection/10-issabel/README.es.md#issabel)

**Página 1 de 8** · [Siguiente · Servidor y cuentas](collection/01-ubuntu-server/README.es.md)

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

---

[Siguiente · Servidor y cuentas](collection/01-ubuntu-server/README.es.md)
