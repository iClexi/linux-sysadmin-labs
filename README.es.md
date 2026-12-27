<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

Usé Ubuntu Server y Rocky Linux para alojar servicios web, compartir almacenamiento y automatizar la administración de equipos Linux y Windows. Las guías siguen las configuraciones que grabé, con los errores que encontré y los resultados de cada prueba.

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

#### 1. Medio de instalación de Ubuntu Server

El punto de partida es la [descarga de Ubuntu Server](https://ubuntu.com/download/server). La máquina utiliza la imagen ISO de Ubuntu Server 24.04.2 LTS para AMD64.

![Medio de instalación de Ubuntu Server](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Crear la máquina virtual

En VirtualBox, elige `Nueva` y asigna un nombre a la máquina. En el video se llama `Ubuntu Server Adrian Lab 1`. VirtualBox identifica Linux y Ubuntu de 64 bits.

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

[Video](https://youtu.be/eeVui2rOAEc)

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

Ejecuta `groupadd guest` y luego `adduser --ingroup guest adrian`. La cuenta recibe el UID 1002, el grupo principal `guest` y el directorio personal `/home/adrian`.

![Crear un grupo y asignarlo como principal](labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirmar la segunda cuenta

La segunda cuenta sigue la misma secuencia de contraseña y confirmación. Ubuntu también añade a `adrian` al grupo suplementario `users`.

![Confirmar la segunda cuenta](labs/01-interfaces-users-and-file-permissions/local-accounts/images/confirm-the-second-account.png)

#### 6. Consultar los grupos de la cuenta invitada

`id adrian` devuelve `gid=1002(guest)` y `100(users)`. La cuenta no aparece en el grupo `sudo`.

![Consultar los grupos de la cuenta invitada](labs/01-interfaces-users-and-file-permissions/local-accounts/images/inspect-the-guest-account.png)

#### 7. Corregir el nombre de usuario

Durante la limpieza, `deluser --remove-home adrina` falla porque el nombre está mal escrito. Al usar `deluser --remove-home adrian` se eliminan la cuenta temporal y su directorio personal.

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

<a id="packages-scheduled-jobs-and-disks"></a>

## Paquetes, programación de procesos y almacenamiento

### Repositorios de APT y actualización de paquetes

#### 1. El repositorio de Noble devuelve HTTP 404

`apt update` alcanza los repositorios de Ubuntu, pero el PPA de Bashtop devuelve `404 Not Found` para Noble. El fallo corresponde a una fuente concreta.

![El repositorio de Noble devuelve HTTP 404](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

#### 2. Búsqueda del paquete después de desinstalarlo

`apt-cache search bashtop` todavía muestra el paquete aunque ejecutar `bashtop` devuelve `command not found`. Que el paquete aparezca en la búsqueda no demuestra que esté instalado.

![Búsqueda del paquete después de desinstalarlo](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

#### 3. Retirada del PPA de Bashtop

Se ejecuta `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifica la fuente de Noble y elimina la entrada correspondiente.

![Retirada del PPA de Bashtop](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

#### 4. Ocho actualizaciones aplazadas por la distribución gradual

`apt list --upgradable` enumera ocho paquetes. Después, `apt upgrade` informa que se aplazaron por la distribución gradual. Es un resultado distinto del error del PPA.

![Ocho actualizaciones aplazadas por la distribución gradual](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.es.txt)

### Programación de procesos con cron y at

#### 1. Mantenimiento diario a las 23:00

La entrada `0 23 * * * apt update && apt upgrade -y` programa la actualización diaria a las 23:00. El segundo comando depende de que el primero termine correctamente.

![Mantenimiento diario a las 23:00](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

#### 2. Crontab guardado y disponibilidad de at

La terminal confirma que se instaló el nuevo crontab. `apt install at -y` informa que ya estaba instalada la versión disponible más reciente de `at`.

![Crontab guardado y disponibilidad de at](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

#### 3. Proceso de una sola ejecución y hora programada

`at now + 1 minute` acepta la tarea 3 y avisa que usará `/bin/sh`. Después se compara `date` con la hora programada y se ejecuta `ls /tmp`. La limpieza de esta VM borra archivos temporales. Evita repetirla en un equipo compartido.

![Proceso de una sola ejecución y hora programada](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.es.txt)

### Particiones y montaje de un volumen ext4

#### 1. Tabla de particiones y sistema de archivos ext4

La VM informa de una partición nueva de 20 GiB. Tras escribir la tabla con `fdisk`, `mkfs.ext4 /dev/sdb1` crea el sistema de archivos. El formateo sustituye el contenido de la partición elegida.

![Tabla de particiones y sistema de archivos ext4](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

#### 2. Escritura de un archivo en el volumen montado

`mount /dev/sdb1 ~/DiscoAdrian` monta el disco. Tras `touch AdrianAlcantara.txt`, el listado muestra el archivo nuevo junto a `lost+found`.

![Escritura de un archivo en el volumen montado](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

#### 3. Corrección del comando de desmontaje

El historial conserva un error útil. Falló `unmount` y se usó `umount ~/DiscoAdrian`. Las dos últimas comprobaciones fueron `mount /dev/sdb1 /mnt` y `ls /mnt`.

![Corrección del comando de desmontaje](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Comandos](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.es.txt)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Arranque, Bash y SSH

### Menú de arranque y tiempo de espera de GRUB

#### 1. Configuración inicial de arranque

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

#### 2. Detección del kernel y aviso de os-prober

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. Espera de veinte segundos

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

#### 4. Menú tras el reinicio

El menú de GRUB en el siguiente arranque permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.es.txt)

### Respaldos e informes de red con Bash

#### 1. Permisos del script

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

#### 2. Fallo al listar el respaldo

El script informa que creó un archivo, pero `tar -tzvf bak_11-06-2025:19:09.tar.gz` falla con `Cannot connect` y estado 128. Los dos puntos del nombre coinciden con el lugar donde tar divide la cadena. Este intento no permite validar el respaldo.

![Fallo al listar el respaldo](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

#### 3. Informe de red guardado en el escritorio

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `AdrianSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.es.txt)

### Administración remota con OpenSSH

#### 1. OpenSSH escucha en el puerto 22

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

#### 2. El directorio oculto .ssh

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

#### 3. Archivo de identidad en PowerShell

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Archivo de identidad en PowerShell](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

#### 4. Regla del cortafuegos y permisos de administración

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Comandos](labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.es.txt)

<a id="web-mail-and-print-services"></a>

## Servicios web, correo e impresión

### Apache y NGINX en el mismo servidor

#### 1. Sitio virtual de Apache

`a2ensite michaelrobles.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

#### 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

#### 4. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 5. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Comandos](labs/04-web-mail-and-print-services/apache-nginx/commands.es.txt)

### Correo saliente con Postfix y Gmail

#### 1. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

#### 2. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 3. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

#### 4. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Comandos](labs/04-web-mail-and-print-services/postfix/commands.es.txt)

### Impresión en PDF desde Windows con CUPS

#### 1. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

#### 2. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

#### 3. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf`, el archivo generado por la impresión desde Windows.

![Archivo PDF en el servidor](labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Comandos](labs/04-web-mail-and-print-services/cups/commands.es.txt)

<a id="file-replication-and-http-failover"></a>

## Replicación y disponibilidad de servicios

### Replicación de directorios con rsync

#### 1. Conjunto de 100 archivos

Dentro de `sync_folder`, `touch file{001..100}.txt` crea 100 archivos con nombres de tres dígitos.

![Conjunto de 100 archivos](labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

#### 2. Origen y destino de rsync

En `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` replica el contenido de la carpeta de origen en `holi@10.0.0.201:/home/holi/sync_folder`. También elimina del destino los archivos que faltan en el origen.

![Origen y destino de rsync](labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

#### 3. Una sincronización por minuto

La entrada `* * * * * /home/michael20250845/sync.sh` ejecuta el script cada minuto.

![Una sincronización por minuto](labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

#### 4. Archivo nuevo en la réplica

El segundo `ls` en el destino muestra `adrianmambru.txt` junto a los archivos numerados. El archivo se acababa de crear en el servidor de origen.

![Archivo nuevo en la réplica](labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Comandos](labs/05-file-replication-and-http-failover/rsync/commands.es.txt)

### Clúster de dos nodos con Heartbeat

#### 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

#### 3. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

#### 4. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Comandos](labs/05-file-replication-and-http-failover/heartbeat/commands.es.txt)

### Conmutación de HTTP con Keepalived

#### 1. Apache no consigue abrir el puerto

`sudo systemctl start apache2` falla. El registro muestra `Address already in use` y `no listening sockets available`. El conflicto de puertos impide probar HTTP en ese momento.

![Apache no consigue abrir el puerto](labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 2. Dirección del primer equipo

En el primer nodo, `ip a` muestra `10.0.0.200/24` y la dirección secundaria `10.0.0.101/24` en `enp0s3`.

![Dirección del primer equipo](labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

#### 3. Condición de arranque incumplida

El diario registra arranques anteriores omitidos al no cumplirse `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf`. El mensaje identifica el archivo de configuración.

![Condición de arranque incumplida](labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

#### 4. IP virtual en el segundo equipo

En el segundo nodo, `10.0.0.201`, ya aparece `10.0.0.101/24`. Los dos listados muestran que la dirección cambió de nodo. Medir la recuperación de la aplicación requeriría además la respuesta HTTP.

![IP virtual en el segundo equipo](labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Comandos](labs/05-file-replication-and-http-failover/keepalived/commands.es.txt)

<a id="file-protection-and-access-controls"></a>

## Protección de archivos y control de acceso

### Cifrado de archivos con GnuPG

#### 1. Destinatario ausente del llavero

El primer intento con `gpg -e -r michael20250845 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

#### 2. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

#### 3. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Comandos](labs/06-file-protection-and-access-controls/gnupg/commands.es.txt)

### Reglas de cortafuegos con iptables y UFW

#### 1. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

#### 2. Reglas de UFW para SSH y FTP

`sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 3. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Comandos](labs/06-file-protection-and-access-controls/iptables-ufw/commands.es.txt)

### Alertas de red con Snort

#### 1. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

#### 2. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

#### 3. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Comandos](labs/06-file-protection-and-access-controls/snort/commands.es.txt)

### Autenticación de dos factores para SSH

#### 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

#### 4. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Comandos](labs/06-file-protection-and-access-controls/ssh-mfa/commands.es.txt)

<a id="nfs-samba-and-directory-services"></a>

## Archivos compartidos y servicios de directorio

### Archivos compartidos entre equipos Linux con NFS

#### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `Adrian{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch Adrian{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](labs/07-nfs-samba-and-directory-services/nfs/images/brace-expansion-for-test-filenames.png)

#### 2. Exportación NFS para un cliente

El servidor exporta `/home/michael20250845/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](labs/07-nfs-samba-and-directory-services/nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Montaje del recurso](labs/07-nfs-samba-and-directory-services/nfs/images/mounting-the-share.png)

#### 4. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](labs/07-nfs-samba-and-directory-services/nfs/images/persistent-mount-entry.png)

#### 5. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](labs/07-nfs-samba-and-directory-services/nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Comandos](labs/07-nfs-samba-and-directory-services/nfs/commands.es.txt)

### Servidor Samba para clientes Windows

#### 1. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](labs/07-nfs-samba-and-directory-services/samba/images/access-rules-for-os3.png)

#### 2. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](labs/07-nfs-samba-and-directory-services/samba/images/windows-network-error.png)

#### 3. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `adrian81.txt` hasta `adrian87.txt`.

![Carpeta compartida en el Explorador](labs/07-nfs-samba-and-directory-services/samba/images/the-shared-folder-in-file-explorer.png)

#### 4. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U michael20250845` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](labs/07-nfs-samba-and-directory-services/samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Comandos](labs/07-nfs-samba-and-directory-services/samba/commands.es.txt)

### Controlador de dominio Samba para Windows

#### 1. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-identity.png)

#### 2. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](labs/07-nfs-samba-and-directory-services/domain-controller/images/samba-configuration-check.png)

#### 3. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](labs/07-nfs-samba-and-directory-services/domain-controller/images/account-selection-in-windows.png)

#### 4. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Comandos](labs/07-nfs-samba-and-directory-services/domain-controller/commands.es.txt)

<a id="containers-and-persistent-wordpress"></a>

## Contenedores y almacenamiento persistente

### Docker Engine en Ubuntu

#### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](labs/08-containers-and-persistent-wordpress/docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](labs/08-containers-and-persistent-wordpress/docker-engine/images/client-and-server-versions.png)

#### 3. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](labs/08-containers-and-persistent-wordpress/docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Comandos](labs/08-containers-and-persistent-wordpress/docker-engine/commands.es.txt)

### Administración de contenedores con Portainer

#### 1. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/persistent-portainer-data.png)

#### 2. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](labs/08-containers-and-persistent-wordpress/portainer/images/local-docker-connection.png)

#### 3. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Comandos](labs/08-containers-and-persistent-wordpress/portainer/commands.es.txt)

### WordPress con Docker Compose

#### 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/process-id-and-container-id.png)

#### 4. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 5. Panel de WordPress

El panel de administración carga y muestra la versión instalada, WordPress `6.8.2`.

![Panel de WordPress](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Comandos](labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.es.txt)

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

Ansible reúne los equipos administrados en un inventario. Los grupos de Linux y Windows usan parámetros de conexión diferentes.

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

<a id="issabel"></a>

## Telefonía IP con Issabel

La configuración de Issabel 5 en Rocky Linux conecta las extensiones SIP `2221` y `2220`. La señalización SIP usa el puerto UDP `5060`. El audio viaja por RTP en los puertos UDP `10000–20000`. La consola de Asterisk se abre con `asterisk -rvvvvv`. Los registros se consultan con `sip show peers` en chan_sip o `pjsip show endpoints` en PJSIP. Una llamada entre las extensiones prueba el enrutamiento. El servicio de eco `*43` permite comprobar el audio en ambos sentidos.

[Configuración y comandos](labs/10-issabel-on-rocky-linux/issabel/commands.es.txt)

---

Michael Robles · [Licencia MIT](docs/LICENSE.es.md)
