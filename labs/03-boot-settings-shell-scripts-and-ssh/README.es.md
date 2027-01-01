<p align="right"><a href="README.md">English</a></p>

# Arranque, Bash y SSH

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

## Menú de arranque y tiempo de espera de GRUB

### 1. Configuración inicial de arranque

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](grub/images/initial-boot-settings.png)

### 2. Detección del kernel y aviso de os-prober

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](grub/images/kernel-detection-and-the-os-prober-warning.png)

### 3. Comprobar el kernel tras el arranque

Tras el primer reinicio, la pantalla de acceso muestra Ubuntu 24.04.2 LTS con el kernel `6.8.0-60-generic`. Compara esa versión con la imagen que detectó `update-grub`. El menú aparece en un arranque posterior.

![Comprobar el kernel tras el arranque](grub/images/confirm-ubuntu-kernel.png)

### 4. Espera de veinte segundos

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](grub/images/a-twenty-second-timeout.png)

### 5. Menú tras el reinicio

El menú de GRUB en un arranque posterior permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Apuntes y comandos](grub/commands.es.txt) · [Guía del tema](grub/README.es.md)

## Respaldos e informes de red con Bash

El informe y el respaldo son archivos distintos. El listado posterior solo comprueba el informe.

### 1. Permisos del script

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](shell-scripts/images/script-permissions.png)

### 2. Fallo al listar el respaldo

El script anuncia que creó el respaldo. Al ejecutar `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` intenta conectar con `bak_11-06-2025` y muestra `Cannot connect`. El corte coincide con los dos puntos del nombre. La línea `tar: Child returned status 128` corresponde al proceso hijo. El listado falló y quedó pendiente verificar el contenido.

![Fallo al listar el respaldo](shell-scripts/images/the-archive-listing-fails.png)

### 3. Informe de red guardado en el escritorio

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `reportSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](shell-scripts/images/a-network-report-on-the-desktop.png)

### 4. Localizar el informe en la carpeta de destino

Ejecuta `ls` en `~/Desktop`. El listado incluye `reportSo3.txt`, el nombre elegido al ejecutar el script. Así se comprueba que existe el archivo. Para revisar el contenido hay que abrirlo.

![Localizar el informe en la carpeta de destino](shell-scripts/images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Apuntes y comandos](shell-scripts/commands.es.txt) · [Guía del tema](shell-scripts/README.es.md)

## Administración remota con OpenSSH

`lab01` representa la cuenta oculta en las capturas. Sustitúyela por tu usuario de la máquina virtual.

### 1. OpenSSH escucha en el puerto 22

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](openssh/images/openssh-listening-on-port-22.png)

### 2. Comprobar el paquete de OpenSSH

Más adelante, `apt install -y openssh-server` indica que la versión `1:9.6p1-3ubuntu13.12` ya está al día. Esta consulta comprueba la versión del paquete. La anterior, `systemctl status ssh`, mostraba el servicio en ejecución.

![Comprobar el paquete de OpenSSH](openssh/images/check-openssh-package.png)

### 3. El directorio oculto .ssh

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](openssh/images/the-hidden-ssh-directory.png)

### 4. Archivo de identidad en PowerShell

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Archivo de identidad en PowerShell](openssh/images/identity-file-in-powershell.png)

### 5. Regla del cortafuegos y permisos de administración

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Apuntes y comandos](openssh/commands.es.txt) · [Guía del tema](openssh/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#boot-settings-shell-scripts-and-ssh)
