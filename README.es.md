<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

Monté estos entornos en Ubuntu Server y Rocky Linux. El recorrido va desde la corrección de una configuración de Netplan en una máquina virtual hasta la administración de servicios web y almacenamiento compartido y la automatización de equipos Linux y Windows.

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

En Ubuntu, `uname -a` identifica el kernel en ejecución. `free -h` y `df -h` permiten distinguir la falta de memoria del agotamiento de espacio en disco. Con `du -sh *` se ve cuánto ocupa cada elemento del directorio actual.

[Referencia de comandos](labs/00-ubuntu-command-reference/ubuntu-terminal/commands.es.txt)

<a id="interfaces-users-and-file-permissions"></a>

## Ubuntu Server, redes y cuentas locales

### Ubuntu Server en VirtualBox

**Menú de inicio del instalador**

En GRUB aparece `Try or Install Ubuntu Server`.

![Menú de inicio del instalador](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

**Instalación en el disco virtual**

El instalador muestra `Installation complete!` tras escribir el sistema en disco.

![Instalación en el disco virtual](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

**Aviso al desmontar el CD-ROM**

Durante el reinicio aparece `Failed unmounting cdrom.mount - /cdrom`. La máquina virtual arranca desde el disco y permite iniciar sesión.

![Aviso al desmontar el CD-ROM](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

**Primer inicio de sesión en Ubuntu 24.04.2 LTS**

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

**Dirección dinámica en enp0s3**

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

### Dirección IP estática con Netplan

**Error de sangría en YAML**

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

**Error al escribir la clave de DNS**

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

**Lista de servidores DNS corregida**

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

**IP estática y puerta de enlace**

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

**Dirección confirmada en enp0s3**

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](labs/01-interfaces-users-and-file-permissions/netplan/commands.es.txt)

### Usuarios locales y pertenencia a grupos

**Dos cuentas con grupos distintos**

Tras cancelar un comando incompleto, `usermod -aG sudo michael` e `id michael` muestran la nueva pertenencia al grupo. Siguen `groupadd guest` y `adduser --ingroup guest adrian`.

![Dos cuentas con grupos distintos](labs/01-interfaces-users-and-file-permissions/local-accounts/images/two-accounts-with-different-groups.png)

**Nombre mal escrito y opción no válida**

`id adrian` muestra `guest` como grupo principal. En el primer intento de limpieza se escribe `adrina`. Al corregir el nombre, se elimina la cuenta. Después, `--remove-hombre` produce `Unknown option`.

![Nombre mal escrito y opción no válida](labs/01-interfaces-users-and-file-permissions/local-accounts/images/a-transposed-username-and-an-invalid-option.png)

**Eliminación de la cuenta temporal**

El último comando es `deluser --remove-home michael`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](labs/01-interfaces-users-and-file-permissions/local-accounts/commands.es.txt)

### Permisos de archivos y directorios personales

**Permisos del propietario y del grupo**

En la sesión se cambia `~/materia/estudiante.txt` primero con `chmod 700` y luego con `chmod 070`. El primer modo asigna todos los permisos al propietario y el segundo al grupo.

![Permisos del propietario y del grupo](labs/01-interfaces-users-and-file-permissions/file-permissions/images/owner-and-group-permission-bits.png)

**Falta la virgulilla en la ruta de destino**

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

**La ruta completa del directorio personal**

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](labs/01-interfaces-users-and-file-permissions/file-permissions/commands.es.txt)

<a id="packages-scheduled-jobs-and-disks"></a>

## Paquetes, programación de procesos y almacenamiento

### Repositorios de APT y actualización de paquetes

**El repositorio de Noble devuelve HTTP 404**

`apt update` alcanza los repositorios de Ubuntu, pero el PPA de Bashtop devuelve `404 Not Found` para Noble. El fallo corresponde a una fuente concreta.

![El repositorio de Noble devuelve HTTP 404](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

**Búsqueda del paquete después de desinstalarlo**

`apt-cache search bashtop` todavía muestra el paquete aunque ejecutar `bashtop` devuelve `command not found`. Que el paquete aparezca en la búsqueda no demuestra que esté instalado.

![Búsqueda del paquete después de desinstalarlo](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

**Retirada del PPA de Bashtop**

Se ejecuta `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifica la fuente de Noble y elimina la entrada correspondiente.

![Retirada del PPA de Bashtop](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

**Ocho actualizaciones aplazadas por la distribución gradual**

`apt list --upgradable` enumera ocho paquetes. Después, `apt upgrade` informa que se aplazaron por la distribución gradual. Es un resultado distinto del error del PPA.

![Ocho actualizaciones aplazadas por la distribución gradual](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.es.txt)

### Programación de procesos con cron y at

**Mantenimiento diario a las 23:00**

La entrada `0 23 * * * apt update && apt upgrade -y` programa la actualización diaria a las 23:00. El segundo comando depende de que el primero termine correctamente.

![Mantenimiento diario a las 23:00](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

**Crontab guardado y disponibilidad de at**

La terminal confirma que se instaló el nuevo crontab. `apt install at -y` informa que ya estaba instalada la versión disponible más reciente de `at`.

![Crontab guardado y disponibilidad de at](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

**Proceso de una sola ejecución y hora programada**

`at now + 1 minute` acepta la tarea 3 y avisa que usará `/bin/sh`. Después se compara `date` con la hora programada y se ejecuta `ls /tmp`. La limpieza de esta VM borra archivos temporales. Evita repetirla en un equipo compartido.

![Proceso de una sola ejecución y hora programada](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.es.txt)

### Particiones y montaje de un volumen ext4

**Tabla de particiones y sistema de archivos ext4**

La VM informa de una partición nueva de 20 GiB. Tras escribir la tabla con `fdisk`, `mkfs.ext4 /dev/sdb1` crea el sistema de archivos. El formateo sustituye el contenido de la partición elegida.

![Tabla de particiones y sistema de archivos ext4](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

**Escritura de un archivo en el volumen montado**

`mount /dev/sdb1 ~/DiscoAdrian` monta el disco. Tras `touch AdrianAlcantara.txt`, el listado muestra el archivo nuevo junto a `lost+found`.

![Escritura de un archivo en el volumen montado](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

**Corrección del comando de desmontaje**

El historial conserva un error útil. Falló `unmount` y se usó `umount ~/DiscoAdrian`. Las dos últimas comprobaciones fueron `mount /dev/sdb1 /mnt` y `ls /mnt`.

![Corrección del comando de desmontaje](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.es.txt)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Arranque, Bash y SSH

### Menú de arranque y tiempo de espera de GRUB

**Configuración inicial de arranque**

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

**Detección del kernel y aviso de os-prober**

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

**Espera de veinte segundos**

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

**Menú tras el reinicio**

El menú de GRUB en el siguiente arranque permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.es.txt)

### Respaldos e informes de red con Bash

**Permisos del script**

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

**Fallo al listar el respaldo**

El script informa que creó un archivo, pero `tar -tzvf bak_11-06-2025:19:09.tar.gz` falla con `Cannot connect` y estado 128. Los dos puntos del nombre coinciden con el lugar donde tar divide la cadena. Este intento no permite validar el respaldo.

![Fallo al listar el respaldo](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

**Informe de red guardado en el escritorio**

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `AdrianSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.es.txt)

### Administración remota con OpenSSH

**OpenSSH escucha en el puerto 22**

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

**El directorio oculto .ssh**

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

**Archivo de identidad en PowerShell**

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Archivo de identidad en PowerShell](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

**Regla del cortafuegos y permisos de administración**

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.es.txt)

<a id="web-mail-and-print-services"></a>

## Servicios web, correo e impresión

### Apache y NGINX en el mismo servidor

**Sitio virtual de Apache**

`a2ensite michaelrobles.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

**Falta un punto y coma en el bloque de NGINX**

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

**El puerto 80 está ocupado**

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

**Respuesta HTTP en la consola de Windows**

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

**El sitio de NGINX en el navegador**

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Comandos](labs/04-web-mail-and-print-services/apache-nginx/commands.es.txt)

### Correo saliente con Postfix y Gmail

**Error de la tabla de contraseñas SASL**

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

**Una letra de más en el nombre del parámetro**

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

**Ruta corregida de la tabla en Postfix**

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

**Aceptación del mensaje**

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Comandos](labs/04-web-mail-and-print-services/postfix/commands.es.txt)

### Impresión en PDF desde Windows con CUPS

**Conexión de la impresora virtual**

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

**Dos colas disponibles para imprimir**

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

**Archivo PDF en el servidor**

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf`, el archivo generado por la impresión desde Windows.

![Archivo PDF en el servidor](labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Comandos](labs/04-web-mail-and-print-services/cups/commands.es.txt)

<a id="file-replication-and-http-failover"></a>

## Replicación y disponibilidad de servicios

### Replicación de directorios con rsync

**Conjunto de 100 archivos**

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

**Origen y destino de rsync**

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `holi@10.0.0.201:/home/holi/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

**Una sincronización por minuto**

La entrada `* * * * * /home/michael20250845/sync.sh` ejecuta el script cada minuto.

![Una sincronización por minuto](labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

**Archivo nuevo en la réplica**

El segundo `ls` en el destino muestra `adrianmambru.txt` junto a los archivos numerados. El archivo se acababa de crear en el servidor de origen.

![Archivo nuevo en la réplica](labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Comandos](labs/05-file-replication-and-http-failover/rsync/commands.es.txt)

### Clúster de dos nodos con Heartbeat

**Nodos e intervalos de supervisión**

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

**Dirección IP compartida**

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

**Recuperación de la conectividad**

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

**Destino inalcanzable en una segunda prueba**

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Comandos](labs/05-file-replication-and-http-failover/heartbeat/commands.es.txt)

### Conmutación de HTTP con Keepalived

**Apache no consigue abrir el puerto**

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

**Dirección del primer equipo**

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

**Condición de arranque incumplida**

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

**IP virtual en el segundo equipo**

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Comandos](labs/05-file-replication-and-http-failover/keepalived/commands.es.txt)

<a id="file-protection-and-access-controls"></a>

## Protección de archivos y control de acceso

### Cifrado de archivos con GnuPG

**Destinatario ausente del llavero**

El primer intento con `gpg -e -r michael20250845 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

**Opción de salida en GnuPG**

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

**Archivo de prueba recuperado**

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Comandos](labs/06-file-protection-and-access-controls/gnupg/commands.es.txt)

### Reglas de cortafuegos con iptables y UFW

**Numeración de las reglas después de una eliminación**

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

**Reglas de UFW para SSH y FTP**

`sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

**Conexiones FTP desde Windows**

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Comandos](labs/06-file-protection-and-access-controls/iptables-ufw/commands.es.txt)

### Alertas de red con Snort

**Reglas locales por protocolo**

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

**Alertas ICMP en tiempo real**

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

**Alertas de HTTP y FTP**

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Comandos](labs/06-file-protection-and-access-controls/snort/commands.es.txt)

### Autenticación de dos factores para SSH

**Módulo PAM de SSH**

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

**Métodos de autenticación en sshd_config**

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

**Intento de acceso rechazado**

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

**Solicitud repetida de verificación**

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Comandos](labs/06-file-protection-and-access-controls/ssh-mfa/commands.es.txt)

<a id="nfs-samba-and-directory-services"></a>

## Archivos compartidos y servicios de directorio

### Archivos compartidos entre equipos Linux con NFS

Un servidor Ubuntu exporta un directorio por NFS. Un segundo equipo Linux monta el recurso dentro de su árbol de directorios.

[Video](https://youtu.be/EsyWZVW4ZCY) · [Comandos](labs/07-nfs-samba-and-directory-services/nfs/commands.es.txt)

### Servidor Samba para clientes Windows

Samba comparte un directorio de Linux con clientes Windows mediante SMB. El acceso depende de la configuración del recurso y de los permisos del directorio.

[Video](https://youtu.be/TQyzKhZ2USY) · [Comandos](labs/07-nfs-samba-and-directory-services/samba/commands.es.txt)

### Controlador de dominio Samba para Windows

El controlador de dominio combina Samba, DNS y Kerberos. Los equipos Windows localizan los servicios del dominio por DNS.

[Video](https://youtu.be/YQltBDej7a0) · [Comandos](labs/07-nfs-samba-and-directory-services/domain-controller/commands.es.txt)

<a id="containers-and-persistent-wordpress"></a>

## Contenedores y almacenamiento persistente

### Docker Engine en Ubuntu

En el servidor Ubuntu, el estado de Docker Engine y la ejecución de un contenedor de prueba permiten comprobar la instalación en dos niveles.

[Video](https://youtu.be/NU4SpaCJSgE) · [Comandos](labs/08-containers-and-persistent-wordpress/docker-engine/commands.es.txt)

### Administración de contenedores con Portainer

Portainer se conecta al entorno local de Docker y permite administrar un contenedor web desde el navegador.

[Video](https://youtu.be/HE86PGQovWc) · [Comandos](labs/08-containers-and-persistent-wordpress/portainer/commands.es.txt)

### WordPress con Docker Compose

El proyecto de Compose separa WordPress de la base de datos y mantiene los datos en volúmenes persistentes.

[Video](https://youtu.be/eQ6FjgvSb0M) · [Comandos](labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.es.txt)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Aprovisionamiento y automatización

### Administración de servidores con Webmin

Webmin ofrece acceso a la consola de administración del servidor Ubuntu desde un navegador.

[Video](https://youtu.be/iwKF5mHQSPQ) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.es.txt)

### Creación de una VM en DigitalOcean con Terraform

La configuración de Terraform describe una máquina virtual de DigitalOcean y separa los datos de acceso de la definición del recurso.

[Video](https://youtu.be/xD0Umh3cSxg) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.es.txt)

### Nodo de control e inventario de Ansible

Ansible reúne los equipos administrados en un inventario. Los grupos de Linux y Windows usan parámetros de conexión diferentes.

[Video](https://youtu.be/V73lVDKVRG8) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.es.txt)

### Comandos ad hoc de Ansible

Un comando ad hoc copia un archivo entre directorios del equipo Windows. Otro solicita el reinicio del cliente Linux.

[Video](https://youtu.be/0vhrG8fQkJ0) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/commands.es.txt)

### Playbooks de Ansible para Windows y Linux

Los playbooks agrupan los pasos de instalación y configuración según el sistema operativo de destino.

[Video](https://youtu.be/0zCXljvg0AY) · [Comandos](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/commands.es.txt)

<a id="issabel"></a>

## Telefonía IP con Issabel

La configuración de Issabel 5 en Rocky Linux conecta las extensiones SIP `2221` y `2220`. La señalización SIP usa el puerto UDP `5060`. El audio viaja por RTP en los puertos UDP `10000–20000`. La consola de Asterisk se abre con `asterisk -rvvvvv`. Los registros se consultan con `sip show peers` en chan_sip o `pjsip show endpoints` en PJSIP. Una llamada entre las extensiones prueba el enrutamiento. El servicio de eco `*43` permite comprobar el audio en ambos sentidos.

[Configuración y comandos](labs/10-issabel-on-rocky-linux/issabel/commands.es.txt)

---

Michael Robles · [Licencia MIT](docs/LICENSE.es.md)
