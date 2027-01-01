<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 4 de 8** · [Índice](../../README.es.md) · [Siguiente · Webmin y Terraform](../09-webmin-terraform/README.es.md)

- [Arranque, Bash y SSH](#boot-settings-shell-scripts-and-ssh)
- [Servicios web, correo e impresión](#web-mail-and-print-services)
- [Replicación y disponibilidad de servicios](#file-replication-and-http-failover)
- [Protección de archivos y control de acceso](#file-protection-and-access-controls)
- [Archivos compartidos y servicios de directorio](#nfs-samba-and-directory-services)
- [Contenedores y almacenamiento persistente](#containers-and-persistent-wordpress)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Arranque, Bash y SSH

### Menú de arranque y tiempo de espera de GRUB

#### 1. Configuración inicial de arranque

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

#### 2. Detección del kernel y aviso de os-prober

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. Comprobar el kernel tras el arranque

Tras el primer reinicio, la pantalla de acceso muestra Ubuntu 24.04.2 LTS con el kernel `6.8.0-60-generic`. Compara esa versión con la imagen que detectó `update-grub`. El menú aparece en un arranque posterior.

![Comprobar el kernel tras el arranque](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/confirm-ubuntu-kernel.png)

#### 4. Espera de veinte segundos

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

#### 5. Menú tras el reinicio

El menú de GRUB en un arranque posterior permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Apuntes y comandos](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.es.txt) · [Guía del tema](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/README.es.md)

### Respaldos e informes de red con Bash

El informe y el respaldo son archivos distintos. El listado posterior solo comprueba el informe.

#### 1. Permisos del script

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

#### 2. Fallo al listar el respaldo

El script anuncia que creó el respaldo. Al ejecutar `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` intenta conectar con `bak_11-06-2025` y muestra `Cannot connect`. El corte coincide con los dos puntos del nombre. La línea `tar: Child returned status 128` corresponde al proceso hijo. El listado falló y quedó pendiente verificar el contenido.

![Fallo al listar el respaldo](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

#### 3. Informe de red guardado en el escritorio

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `reportSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

#### 4. Localizar el informe en la carpeta de destino

Ejecuta `ls` en `~/Desktop`. El listado incluye `reportSo3.txt`, el nombre elegido al ejecutar el script. Así se comprueba que existe el archivo. Para revisar el contenido hay que abrirlo.

![Localizar el informe en la carpeta de destino](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Apuntes y comandos](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.es.txt) · [Guía del tema](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/README.es.md)

### Administración remota con OpenSSH

`lab01` representa la cuenta oculta en las capturas. Sustitúyela por tu usuario de la máquina virtual.

#### 1. OpenSSH escucha en el puerto 22

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

#### 2. Comprobar el paquete de OpenSSH

Más adelante, `apt install -y openssh-server` indica que la versión `1:9.6p1-3ubuntu13.12` ya está al día. Esta consulta comprueba la versión del paquete. La anterior, `systemctl status ssh`, mostraba el servicio en ejecución.

![Comprobar el paquete de OpenSSH](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/check-openssh-package.png)

#### 3. El directorio oculto .ssh

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

#### 4. Archivo de identidad en PowerShell

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Archivo de identidad en PowerShell](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

#### 5. Regla del cortafuegos y permisos de administración

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Apuntes y comandos](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.es.txt) · [Guía del tema](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/README.es.md)

[Guía del módulo](../../labs/03-boot-settings-shell-scripts-and-ssh/README.es.md)

<a id="web-mail-and-print-services"></a>

## Servicios web, correo e impresión

### Apache y NGINX en el mismo servidor

Comprobé primero la sintaxis, luego el puerto de escucha y por último la respuesta desde otro equipo. El sitio puede seguir sin responder aunque pase la prueba de sintaxis.

#### 1. Sitio virtual de Apache

En este ejemplo, `a2ensite sitio-lab.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](../../labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

#### 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](../../labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](../../labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

#### 4. Revisar el segundo puerto en el registro de NGINX

Tras cambiar el puerto de escucha, el registro vuelve a mostrar `Address already in use`, esta vez para `0.0.0.0:8080`. Revisa el puerto de cada error antes de probar el sitio desde Windows. Estas líneas no identifican qué proceso lo ocupaba.

![Revisar el segundo puerto en el registro de NGINX](../../labs/04-web-mail-and-print-services/apache-nginx/images/check-the-second-port.png)

#### 5. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](../../labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 6. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](../../labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Apuntes y comandos](../../labs/04-web-mail-and-print-services/apache-nginx/commands.es.txt) · [Guía del tema](../../labs/04-web-mail-and-print-services/apache-nginx/README.es.md)

### Correo saliente con Postfix y Gmail

Omití las credenciales de las capturas. La respuesta SMTP final confirma la aceptación por el servidor de retransmisión. Para acreditar la entrega habría que comprobar el buzón de destino.

#### 1. Revisar la configuración inicial de Postfix

El instalador resalta `Internet Site`. Esa pantalla describe la entrega directa por SMTP. Para usar después el servidor de retransmisión hay que configurar otros parámetros en `main.cf`, entre ellos la tabla SASL.

![Revisar la configuración inicial de Postfix](../../labs/04-web-mail-and-print-services/postfix/images/postfix-configuration-type.png)

#### 2. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](../../labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

#### 3. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](../../labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 4. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](../../labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

#### 5. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](../../labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Abrir la captura a tamaño completo](../../labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Apuntes y comandos](../../labs/04-web-mail-and-print-services/postfix/commands.es.txt) · [Guía del tema](../../labs/04-web-mail-and-print-services/postfix/README.es.md)

### Impresión en PDF desde Windows con CUPS

#### 1. Identificar el controlador de impresión PDF

Ejecuta `apt install cups cups-pdf -y`. APT selecciona `printer-driver-cups-pdf` para satisfacer la solicitud de `cups-pdf`. Usa el nombre que eligió APT al consultar los paquetes instalados.

![Identificar el controlador de impresión PDF](../../labs/04-web-mail-and-print-services/cups/images/resolve-cups-pdf-driver.png)

#### 2. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](../../labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

#### 3. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](../../labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

#### 4. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf` con un tamaño de 4257 bytes. La práctica contemplaba imprimir desde Windows. Este listado confirma el archivo en el servidor. Para identificar al cliente que envió el trabajo habría que consultar el registro de la cola.

![Archivo PDF en el servidor](../../labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Apuntes y comandos](../../labs/04-web-mail-and-print-services/cups/commands.es.txt) · [Guía del tema](../../labs/04-web-mail-and-print-services/cups/README.es.md)

[Guía del módulo](../../labs/04-web-mail-and-print-services/README.es.md)

<a id="file-replication-and-http-failover"></a>

## Replicación y disponibilidad de servicios

### Replicación de directorios con rsync

`lab01` y `lab02` representan las dos cuentas de prueba. Usa carpetas desechables. Simula la copia con `--dry-run` y comprueba la dirección antes de usar `--delete`.

#### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](../../labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

#### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `lab02@10.0.0.201:/home/lab02/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](../../labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

#### 3. Elegir el editor de la cuenta de sincronización

La primera edición abre un crontab vacío para la cuenta que ejecutará rsync. El menú `Choose 1-4 [1]` ofrece `/bin/nano` como primera opción. Comprueba el nombre de la cuenta antes de guardar el horario.

![Elegir el editor de la cuenta de sincronización](../../labs/05-file-replication-and-http-failover/rsync/images/choose-crontab-editor.png)

#### 4. Una sincronización por minuto

La entrada `* * * * * /home/lab01/sync.sh` programa el script cada minuto. La entrada por sí sola no demuestra que se haya ejecutado.

![Una sincronización por minuto](../../labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

#### 5. Comprobar el contenido de la réplica

En el destino, `ls` muestra archivos numerados y un nombre parcialmente oculto. Con un solo listado no se puede saber cuándo llegó ese archivo ni si lo copió la tarea de cron. Para comprobar la réplica, guarda un listado del destino, crea en el origen un archivo de prueba como `replica-test.txt` y compara el listado después de la siguiente ejecución programada. Contrasta la hora con el registro de la tarea.

![Comprobar el contenido de la réplica](../../labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Apuntes y comandos](../../labs/05-file-replication-and-http-failover/rsync/commands.es.txt) · [Guía del tema](../../labs/05-file-replication-and-http-failover/rsync/README.es.md)

### Clúster de dos nodos con Heartbeat

Compara las dos direcciones fijas con la compartida. Una respuesta de la dirección compartida por sí sola no indica qué nodo contestó.

#### 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](../../labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Relacionar los nombres de los nodos con sus direcciones

En `/etc/hosts`, `10.0.0.201` corresponde al clon y `10.0.0.200` al primer nodo. Compara los nombres locales con las dos entradas `node` de Heartbeat. Oculté los nombres en las capturas.

![Relacionar los nombres de los nodos con sus direcciones](../../labs/05-file-replication-and-http-failover/heartbeat/images/map-heartbeat-nodes.png)

#### 3. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](../../labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

#### 4. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](../../labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

#### 5. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](../../labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Apuntes y comandos](../../labs/05-file-replication-and-http-failover/heartbeat/commands.es.txt) · [Guía del tema](../../labs/05-file-replication-and-http-failover/heartbeat/README.es.md)

### Conmutación de HTTP con Keepalived

#### 1. Comprobar los dos paquetes del nodo

Ejecuta `sudo apt install -y apache2 keepalived`. Ambos paquetes ya están al día en la máquina virtual. Si el servidor web sigue sin arrancar, revisa el registro del servicio antes de reinstalarlo.

![Comprobar los dos paquetes del nodo](../../labs/05-file-replication-and-http-failover/keepalived/images/check-apache-keepalived.png)

#### 2. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](../../labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 3. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](../../labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

#### 4. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](../../labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

[Abrir la captura a tamaño completo](../../labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

#### 5. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](../../labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Apuntes y comandos](../../labs/05-file-replication-and-http-failover/keepalived/commands.es.txt) · [Guía del tema](../../labs/05-file-replication-and-http-failover/keepalived/README.es.md)

[Guía del módulo](../../labs/05-file-replication-and-http-failover/README.es.md)

<a id="file-protection-and-access-controls"></a>

## Protección de archivos y control de acceso

### Cifrado de archivos con GnuPG

Usé un archivo de prueba. `lab01` sustituye al identificador local del destinatario en el comando.

#### 1. Instalar las herramientas de GnuPG

Ejecuta `sudo apt install gnupg2 -y`. APT selecciona el paquete y llega a `Setting up gnupg2`. El paso siguiente comprueba la clave del destinatario en el llavero de la cuenta actual.

![Instalar las herramientas de GnuPG](../../labs/06-file-protection-and-access-controls/gnupg/images/install-gnupg-tools.png)

#### 2. Destinatario ausente del llavero

El primer intento con `gpg -e -r lab01 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](../../labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

#### 3. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](../../labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

#### 4. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](../../labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Apuntes y comandos](../../labs/06-file-protection-and-access-controls/gnupg/commands.es.txt) · [Guía del tema](../../labs/06-file-protection-and-access-controls/gnupg/README.es.md)

### Reglas de cortafuegos con iptables y UFW

Usa la consola de la máquina virtual. Bloquear el puerto 22 puede interrumpir el acceso remoto. Los números de regla solo corresponden a las tablas de las capturas.

#### 1. Leer los números de regla antes de hacer cambios

En la consola de la máquina virtual, ejecuta `sudo iptables -L INPUT -v -n --line-numbers`. La regla 7 descarta tráfico TCP al puerto 80 y el contador de paquetes está a cero. Consulta de nuevo la lista tras cada eliminación porque las posiciones cambian.

![Leer los números de regla antes de hacer cambios](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/inspect-input-before-deletion.png)

#### 2. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

#### 3. Reglas de UFW para SSH y FTP

Desde la consola de la máquina virtual, `sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 4. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Apuntes y comandos](../../labs/06-file-protection-and-access-controls/iptables-ufw/commands.es.txt) · [Guía del tema](../../labs/06-file-protection-and-access-controls/iptables-ufw/README.es.md)

### Alertas de red con Snort

#### 1. Comprobar el inicio de Snort

La salida llega a `Initialization Complete` e identifica Snort `2.9.20 GRE (Build 82)`. A continuación compara los identificadores de las reglas locales con las alertas de consola.

![Comprobar el inicio de Snort](../../labs/06-file-protection-and-access-controls/snort/images/snort-initialization.png)

#### 2. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](../../labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

#### 3. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](../../labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

#### 4. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](../../labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Apuntes y comandos](../../labs/06-file-protection-and-access-controls/snort/commands.es.txt) · [Guía del tema](../../labs/06-file-protection-and-access-controls/snort/README.es.md)

### Autenticación de dos factores para SSH

Mantén disponible una consola. Como precaución, valida la configuración con `sudo sshd -t` antes de reiniciar el servicio. Esta comprobación no aparece en la grabación.

#### 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

#### 4. Reiniciar SSH desde la consola de la máquina

Tras el primer rechazo volví a editar `/etc/ssh/sshd_config` y `/etc/pam.d/sshd` y ejecuté `sudo systemctl restart sshd`. Conviene conservar abierta la consola para probar otra sesión.

![Reiniciar SSH desde la consola de la máquina](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/restart-sshd-from-console.png)

#### 5. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Apuntes y comandos](../../labs/06-file-protection-and-access-controls/ssh-mfa/commands.es.txt) · [Guía del tema](../../labs/06-file-protection-and-access-controls/ssh-mfa/README.es.md)

[Guía del módulo](../../labs/06-file-protection-and-access-controls/README.es.md)

<a id="nfs-samba-and-directory-services"></a>

## Archivos compartidos y servicios de directorio

### Archivos compartidos entre equipos Linux con NFS

El vídeo usa directorios personales. `lab01` y `lab02` sustituyen a las cuentas del servidor y del cliente. El ejemplo alternativo de los apuntes usa `/srv/nfs/OS3`. Mantén la misma ruta de exportación durante cada prueba.

#### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `sample{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch sample{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](../../labs/07-nfs-samba-and-directory-services/nfs/images/brace-expansion-for-test-filenames.png)

#### 2. Exportación NFS para un cliente

El servidor exporta `/home/lab01/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](../../labs/07-nfs-samba-and-directory-services/nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Aplicar la exportación NFS con el comando correcto

`sudo exports -a` devuelve `command not found`. El archivo se llama `exports` y la orden es `sudo exportfs -a`. Después de `sudo systemctl restart nfs-kernel-server`, la consulta `sudo systemctl status nfs-kernel-server` muestra `active (exited)` con `status=0/SUCCESS`. Comprueba ahora el montaje desde el cliente.

![Aplicar la exportación NFS con el comando correcto](../../labs/07-nfs-samba-and-directory-services/nfs/images/correct-exportfs.png)

#### 4. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Montaje del recurso](../../labs/07-nfs-samba-and-directory-services/nfs/images/mounting-the-share.png)

#### 5. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](../../labs/07-nfs-samba-and-directory-services/nfs/images/persistent-mount-entry.png)

#### 6. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](../../labs/07-nfs-samba-and-directory-services/nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Apuntes y comandos](../../labs/07-nfs-samba-and-directory-services/nfs/commands.es.txt) · [Guía del tema](../../labs/07-nfs-samba-and-directory-services/nfs/README.es.md)

### Servidor Samba para clientes Windows

Comprobé el recurso `OS3`. `lab01` sustituye a la cuenta local. Los apuntes también incluyen un ejemplo con otro nombre de recurso.

#### 1. Habilitar el arranque de los servicios de Samba

Ejecuta `sudo systemctl enable smbd nmbd`. Los dos mensajes muestran cómo systemd sincroniza la configuración de arranque de cada servicio. Comprueba el acceso desde Windows después de configurar el recurso.

![Habilitar el arranque de los servicios de Samba](../../labs/07-nfs-samba-and-directory-services/samba/images/enable-samba-services.png)

#### 2. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](../../labs/07-nfs-samba-and-directory-services/samba/images/access-rules-for-os3.png)

#### 3. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](../../labs/07-nfs-samba-and-directory-services/samba/images/windows-network-error.png)

#### 4. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `sample81.txt` hasta `sample87.txt`.

![Carpeta compartida en el Explorador](../../labs/07-nfs-samba-and-directory-services/samba/images/the-shared-folder-in-file-explorer.png)

#### 5. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U lab01` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](../../labs/07-nfs-samba-and-directory-services/samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Apuntes y comandos](../../labs/07-nfs-samba-and-directory-services/samba/commands.es.txt) · [Guía del tema](../../labs/07-nfs-samba-and-directory-services/samba/README.es.md)

### Controlador de dominio Samba para Windows

#### 1. Habilitar el servicio del controlador de dominio

En el equipo dedicado al controlador de dominio, ejecuta `sudo systemctl unmask samba-ad-dc` y después `sudo systemctl enable --now samba-ad-dc`. La salida muestra la configuración de arranque. Las siguientes comprobaciones identifican el dominio configurado y la función del servidor.

![Habilitar el servicio del controlador de dominio](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/enable-samba-ad-dc.png)

#### 2. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-identity.png)

#### 3. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/samba-configuration-check.png)

#### 4. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/account-selection-in-windows.png)

#### 5. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Apuntes y comandos](../../labs/07-nfs-samba-and-directory-services/domain-controller/commands.es.txt) · [Guía del tema](../../labs/07-nfs-samba-and-directory-services/domain-controller/README.es.md)

[Guía del módulo](../../labs/07-nfs-samba-and-directory-services/README.es.md)

<a id="containers-and-persistent-wordpress"></a>

## Contenedores y almacenamiento persistente

### Docker Engine en Ubuntu

#### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/client-and-server-versions.png)

#### 3. Descargar la imagen de NGINX

Ejecuta `sudo docker pull nginx:latest`. El mensaje `Downloaded newer image for nginx:latest` identifica la imagen que descargó Docker. El puerto web se publica al crear el contenedor en el siguiente paso.

![Descargar la imagen de NGINX](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/download-nginx-image.png)

#### 4. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Apuntes y comandos](../../labs/08-containers-and-persistent-wordpress/docker-engine/commands.es.txt) · [Guía del tema](../../labs/08-containers-and-persistent-wordpress/docker-engine/README.es.md)

### Administración de contenedores con Portainer

Antes de iniciar el contenedor, revisa qué puertos publica en el servidor. La asignación `8000:8000` será importante en la prueba de WordPress.

#### 1. Identificar la imagen de Portainer

Revisa la última línea de la descarga. Docker resuelve `portainer/portainer-ce:latest` como `docker.io/portainer/portainer-ce:latest`. La siguiente orden crea un volumen independiente para los datos de la aplicación.

![Identificar la imagen de Portainer](../../labs/08-containers-and-persistent-wordpress/portainer/images/download-portainer-image.png)

#### 2. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](../../labs/08-containers-and-persistent-wordpress/portainer/images/persistent-portainer-data.png)

#### 3. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](../../labs/08-containers-and-persistent-wordpress/portainer/images/local-docker-connection.png)

#### 4. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](../../labs/08-containers-and-persistent-wordpress/portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Apuntes y comandos](../../labs/08-containers-and-persistent-wordpress/portainer/commands.es.txt) · [Guía del tema](../../labs/08-containers-and-persistent-wordpress/portainer/README.es.md)

### WordPress con Docker Compose

La base de datos y la aplicación web se comprueban por separado. En un equipo compartido, elige un puerto libre para WordPress antes de interrumpir otro servicio.

#### 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

[Abrir la captura a tamaño completo](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/process-id-and-container-id.png)

#### 4. Comprobar la base de datos antes de abrir WordPress

En el siguiente registro de Compose, `wp_db` muestra `mysqld: ready for connections.` Es la comprobación de la base de datos. Después abrí WordPress en el navegador para comprobar el servicio web.

![Comprobar la base de datos antes de abrir WordPress](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/check-mysql-readiness.png)

#### 5. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 6. Panel de WordPress

Abrí el panel de administración y vi el mensaje `Welcome to WordPress!`. El enlace `Learn more about the 6.8.2 version.` ofrece información sobre esa versión. Para confirmar cuál está instalada, consulta la sección de actualizaciones del panel.

![Panel de WordPress](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Apuntes y comandos](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.es.txt) · [Guía del tema](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/README.es.md)

[Guía del módulo](../../labs/08-containers-and-persistent-wordpress/README.es.md)

---

[Anterior · Paquetes y discos](../02-packages-and-storage/README.es.md) · [Índice](../../README.es.md) · [Siguiente · Webmin y Terraform](../09-webmin-terraform/README.es.md)
