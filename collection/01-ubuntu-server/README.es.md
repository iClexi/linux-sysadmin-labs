<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 2 de 8** · [Índice](../../README.es.md) · [Siguiente · Paquetes y discos](../02-packages-and-storage/README.es.md)

<a id="interfaces-users-and-file-permissions"></a>

## Ubuntu Server, redes y cuentas locales

### Ubuntu Server en VirtualBox

#### 1. Medio de instalación de Ubuntu Server

El punto de partida es la [descarga de Ubuntu Server](https://ubuntu.com/download/server). La máquina utiliza la imagen ISO de Ubuntu Server 24.04.2 LTS para AMD64.

![Medio de instalación de Ubuntu Server](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Crear la máquina virtual

En VirtualBox, elige `Nueva` y asigna un nombre a la máquina. En esta guía usaremos `Ubuntu Server Lab 1`. VirtualBox identifica Linux y Ubuntu de 64 bits.

![Crear la máquina virtual](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Elegir la carpeta de destino y la ISO

Selecciona la carpeta de la máquina en el disco que alojará el almacenamiento virtual. Abre el selector de imágenes y elige `ubuntu-24.04.2-live-server-amd64.iso`.

![Elegir la carpeta de destino y la ISO](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Revisar el aviso de instalación desatendida

La instalación desatendida marca el nombre de host propuesto. En la instalación manual se asigna el nombre del servidor dentro de Ubuntu.

![Revisar el aviso de instalación desatendida](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Usar el instalador interactivo

Activa `Omitir instalación desatendida`. Las opciones de teclado, almacenamiento y cuenta se definirán en el instalador de Ubuntu.

![Usar el instalador interactivo](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Asignar memoria y procesadores

En `Hardware`, asigna 2048 MB de memoria y dos procesadores virtuales. La opción EFI permanece desmarcada en esta máquina.

![Asignar memoria y procesadores](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Crear el disco VDI

Selecciona la opción de crear un disco duro virtual, usa el formato VDI y fija una capacidad de 25 GB. Deja desmarcada la reserva del tamaño completo y termina el asistente.

![Crear el disco VDI](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Localizar el adaptador NAT

Con la máquina apagada, abre `Configuración` y entra en `Red`. El adaptador 1 empieza en modo NAT.

![Localizar el adaptador NAT](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Conectar la máquina a la red mediante un puente

Cambia a `Adaptador puente` y selecciona la interfaz activa del equipo anfitrión. En este caso se usa una Intel I211 Gigabit y el modo promiscuo permanece en `Denegar`.

![Conectar la máquina a la red mediante un puente](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Comprobar la máquina antes de arrancar

El resumen muestra los dos procesadores, la ISO en la unidad óptica, el disco VDI en SATA y el adaptador puente. Inicia la máquina.

![Comprobar la máquina antes de arrancar](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Menú de inicio del instalador

En el menú GRUB, elige `Try or Install Ubuntu Server` y pulsa Intro para arrancar desde la ISO.

![Menú de inicio del instalador](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detección del disco y de la interfaz

El kernel identifica el disco como `sda` y cambia el nombre de la interfaz de `eth0` a `enp0s3`. Ambos nombres reaparecen durante la instalación.

![Detección del disco y de la interfaz](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. Traza del kernel durante el arranque

Los mensajes de arranque se detienen y aparece una traza del kernel. Las líneas visibles no permiten identificar la causa.

![Traza del kernel durante el arranque](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Mantener la máquina en ejecución

Durante la pausa aparece el cuadro de cierre de VirtualBox. Al elegir `Cancelar`, la máquina sigue encendida y el arranque puede continuar.

![Mantener la máquina en ejecución](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/keep-the-vm-running.png)

#### 15. Continuación del arranque

El arranque continúa. El registro avanza por la preparación del sistema de archivos, la configuración regional y el nombre del equipo antes de abrir el instalador.

![Continuación del arranque](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/resume-initialization.png)

#### 16. Seleccionar el idioma del instalador

Usa las flechas y pulsa Intro. El video usa `English`, de ahí los rótulos que aparecen en las pantallas siguientes.

![Seleccionar el idioma del instalador](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-installer-language.png)

#### 17. Configurar la distribución del teclado

La distribución y la variante son `English (US)`. Selecciona la distribución que corresponda al teclado antes de escribir la contraseña de la cuenta.

![Configurar la distribución del teclado](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Elegir el tipo de servidor

Mantén seleccionada la instalación estándar de `Ubuntu Server`. Las opciones de instalación mínima y búsqueda de controladores de terceros quedan desmarcadas.

![Elegir el tipo de servidor](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-server-installation.png)

#### 19. Comprobar la dirección por DHCP

Espera a que `enp0s3` reciba una dirección. El instalador obtiene `10.0.0.154/24` antes de pasar a la configuración del proxy.

![Comprobar la dirección por DHCP](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Dejar vacío el campo del proxy

Esta red tiene acceso directo a los repositorios. Deja vacío el campo de dirección del proxy y continúa.

![Dejar vacío el campo del proxy](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Comprobar el repositorio de Ubuntu

La prueba de `http://do.archive.ubuntu.com/ubuntu/` finaliza correctamente. El instalador obtiene los índices de Noble, actualizaciones y paquetes retroportados.

![Comprobar el repositorio de Ubuntu](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Elegir almacenamiento guiado con LVM

Elige el disco virtual de 25 GB y mantén activada la agrupación con LVM. En esta máquina el cifrado LUKS queda desmarcado.

![Elegir almacenamiento guiado con LVM](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Revisar las particiones

El esquema reserva 2 GB para `/boot` y asigna unos 11,5 GB al volumen lógico raíz. Quedan unos 11,5 GB libres en el grupo de volúmenes.

![Revisar las particiones](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirmar el disco seleccionado

Comprueba que el destino sea el disco virtual nuevo y vacío. La opción `Continue` aplica los cambios de particiones y formatea los volúmenes seleccionados.

![Confirmar el disco seleccionado](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Crear la cuenta local

Escribe el nombre visible, el del servidor, el usuario y una contraseña. Para iniciar sesión se usa el valor del campo `Pick a username`.

![Crear la cuenta local](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-local-account.png)

#### 26. Posponer Ubuntu Pro

Elige `Skip for now` para continuar con la instalación estándar.

![Posponer Ubuntu Pro](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Revisar el acceso SSH

En esta etapa queda desmarcada la opción `Install OpenSSH server`. El primer inicio de sesión se realiza desde la consola de VirtualBox.

![Revisar el acceso SSH](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-ssh-access.png)

#### 28. Revisar los paquetes opcionales

La lista de paquetes snap incluye MicroK8s, Nextcloud y Docker. Continúa sin seleccionar paquetes para mantener la instalación base.

![Revisar los paquetes opcionales](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-optional-server-packages.png)

#### 29. Aplicar las particiones al disco

El registro muestra cómo Curtin crea las particiones del disco virtual y el grupo de volúmenes LVM.

![Aplicar las particiones al disco](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/write-the-disk-layout.png)

#### 30. Instalar los paquetes del sistema

El registro detallado continúa con el desempaquetado del firmware, los módulos y la imagen del kernel de Linux.

![Instalar los paquetes del sistema](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/install-the-system-packages.png)

#### 31. Aviso del monitor de CPU durante la instalación

El sistema muestra `soft lockup - CPU#1 stuck for 25s!`. La pantalla siguiente confirma que la instalación terminó.

![Aviso del monitor de CPU durante la instalación](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Instalación en el disco virtual

El instalador indica `Installation complete!`. Vuelve al menú del instalador y reinicia la máquina.

![Instalación en el disco virtual](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. Aviso al desmontar el CD-ROM

Al aparecer `Failed unmounting cdrom.mount - /cdrom`, comprueba que la ISO esté desmontada antes de pulsar Intro. Después la máquina arranca desde el disco virtual.

![Aviso al desmontar el CD-ROM](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Revisar los mensajes de apagado

Durante el apagado también aparecen dispositivos de bucle ocupados. La máquina se reinicia sin repetir la instalación.

![Revisar los mensajes de apagado](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Esperar a que termine cloud-init

La consola llega a `tty1`. Aparecen mensajes de `cloud-init` mientras Ubuntu termina de preparar la configuración regional.

![Esperar a que termine cloud-init](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Iniciar sesión en la consola virtual

Escribe el usuario creado en el perfil y su contraseña. La consola no muestra los caracteres de la contraseña.

![Iniciar sesión en la consola virtual](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. Primer inicio de sesión en Ubuntu 24.04.2 LTS

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dirección dinámica en enp0s3

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc) · [Apuntes de la sesión](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/commands.es.txt)

### Dirección IP estática con Netplan

#### 1. Identificar las dos direcciones IPv4

Ejecuta `ip a` en la consola de la máquina virtual. La misma interfaz `enp0s3` tiene `10.0.0.200/24` y una segunda dirección obtenida por DHCP, `10.0.0.154/24`. Esta combinación explica por qué hay que revisar la configuración.

![Identificar las dos direcciones IPv4](../../labs/01-interfaces-users-and-file-permissions/netplan/images/identify-the-two-ipv4-addresses.png)

#### 2. Vaciar la configuración activa de la interfaz en la máquina virtual

La sesión ejecuta `ip addr flush dev enp0s3` desde la consola de VirtualBox. Al repetir `ip a`, el enlace está activo y sin dirección IPv4. Este cambio interrumpe las conexiones que usan la interfaz.

![Vaciar la configuración activa de la interfaz en la máquina virtual](../../labs/01-interfaces-users-and-file-permissions/netplan/images/clear-the-live-interface-in-the-vm.png)

#### 3. Volver a consultar las direcciones

En la siguiente consulta aparecen de nuevo las dos direcciones IPv4. Conviene comprobar tanto el estado activo de la interfaz como los archivos que lee Netplan.

![Volver a consultar las direcciones](../../labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-addresses-again.png)

#### 4. Indicar la interfaz al retirar una dirección

`ip addr del 10.0.0.200/24` devuelve `"dev" argument is required`. La orden completa es `ip addr del 10.0.0.200/24 dev enp0s3`.

![Indicar la interfaz al retirar una dirección](../../labs/01-interfaces-users-and-file-permissions/netplan/images/specify-the-device-when-removing-an-address.png)

#### 5. Retirar la otra dirección de la interfaz de prueba

Tras la primera eliminación queda la dirección dinámica. El siguiente comando es `ip addr del 10.0.0.154/24 dev enp0s3`. En el listado posterior desaparece la línea `inet` del adaptador.

![Retirar la otra dirección de la interfaz de prueba](../../labs/01-interfaces-users-and-file-permissions/netplan/images/remove-the-remaining-lease-from-the-test-interface.png)

#### 6. Revisar la configuración estática

Abre `nano /etc/netplan/01-netcfg.yaml`. Este archivo contiene la IP `10.0.0.200/24`, la puerta de enlace `10.0.0.1` y dos servidores DNS.

![Revisar la configuración estática](../../labs/01-interfaces-users-and-file-permissions/netplan/images/inspect-the-static-configuration.png)

#### 7. Localizar el archivo de cloud-init

El directorio contiene un segundo archivo YAML. Ábrelo con `nano /etc/netplan/50-cloud-init.yaml` para comprobar si también define la misma interfaz.

![Localizar el archivo de cloud-init](../../labs/01-interfaces-users-and-file-permissions/netplan/images/locate-the-cloud-init-file.png)

#### 8. Localizar la interfaz que falta

En este borrador, `dhcp4` aparece directamente bajo `ethernets`. Falta el nombre de la interfaz y el intérprete no puede asociar el ajuste a `enp0s3`.

![Localizar la interfaz que falta](../../labs/01-interfaces-users-and-file-permissions/netplan/images/find-the-missing-network-interface.png)

#### 9. Error de sangría en YAML

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](../../labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

#### 10. Añadir el bloque de la interfaz

Añade `enp0s3:` bajo `ethernets:`. Alinea las propiedades de la interfaz al mismo nivel. En esta captura la línea de DNS sigue demasiado a la derecha.

![Añadir el bloque de la interfaz](../../labs/01-interfaces-users-and-file-permissions/netplan/images/add-the-interface-block.png)

#### 11. Corregir la sangría irregular

En el segundo intento, `netplan apply` señala la línea 7, columna 21, con `Invalid YAML: inconsistent indentation`. Alinea la clave de DNS con `dhcp4`.

![Corregir la sangría irregular](../../labs/01-interfaces-users-and-file-permissions/netplan/images/correct-inconsistent-indentation.png)

#### 12. Error al escribir la clave de DNS

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](../../labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

#### 13. Lista de servidores DNS corregida

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](../../labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

#### 14. Comprobar el resultado con DHCP activado

El YAML ya se interpreta correctamente, pero `ip a` sigue mostrando dos direcciones. La dirección estática de un archivo convive con `dhcp4: true` en el otro.

![Comprobar el resultado con DHCP activado](../../labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-result-with-dhcp-enabled.png)

#### 15. Desactivar DHCP en el segundo archivo

Cambia `dhcp4` a `false` en `50-cloud-init.yaml`, guarda el archivo y vuelve a ejecutar `netplan apply` desde la consola de la máquina.

![Desactivar DHCP en el segundo archivo](../../labs/01-interfaces-users-and-file-permissions/netplan/images/disable-dhcp-in-the-second-file.png)

#### 16. Confirmar que queda una sola dirección

Ahora solo aparece `10.0.0.200/24` en `enp0s3`. La dirección dinámica ya no figura en el listado.

![Confirmar que queda una sola dirección](../../labs/01-interfaces-users-and-file-permissions/netplan/images/verify-the-single-address.png)

#### 17. IP estática y puerta de enlace

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](../../labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

#### 18. Guardar el segundo ejemplo de direccionamiento

El editor confirma el destino `/etc/netplan/01-netcfg.yaml`. La dirección del segundo ejemplo pertenece a otra subred y cambia también la puerta de enlace.

![Guardar el segundo ejemplo de direccionamiento](../../labs/01-interfaces-users-and-file-permissions/netplan/images/save-the-second-addressing-example.png)

#### 19. Revisar la puerta de enlace y los DNS

El archivo guardado contiene `192.168.1.100/24`, `192.168.1.1` y la lista de DNS en una línea, `[8.8.8.8, 8.8.4.4]`.

![Revisar la puerta de enlace y los DNS](../../labs/01-interfaces-users-and-file-permissions/netplan/images/review-the-gateway-and-dns-list.png)

#### 20. Distinguir los avisos pendientes

Netplan advierte sobre los permisos de `01-netcfg.yaml` y el uso obsoleto de `gateway4`. Los avisos continúan después de resolver los errores de YAML.

![Distinguir los avisos pendientes](../../labs/01-interfaces-users-and-file-permissions/netplan/images/separate-the-remaining-warnings.png)

#### 21. Dirección confirmada en enp0s3

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](../../labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](../../labs/01-interfaces-users-and-file-permissions/netplan/commands.es.txt)

### Usuarios locales y pertenencia a grupos

#### 1. Crear una cuenta local de prueba

Desde la consola de administración, ejecuta `adduser labadmin`. Ubuntu crea el grupo `labadmin`, asigna el UID 1001 y prepara `/home/labadmin` a partir de `/etc/skel`.

![Crear una cuenta local de prueba](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-local-test-account.png)

#### 2. Completar el perfil de la cuenta

Escribe la nueva contraseña dos veces, revisa los campos opcionales del perfil y confirma con `y`. Ubuntu añade la cuenta al grupo suplementario `users`.

![Completar el perfil de la cuenta](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/complete-the-account-profile.png)

#### 3. Añadir el usuario a sudo y comprobar sus grupos

Una barra invertida al final deja la consola a la espera de otra línea. Tras pulsar Ctrl+C, se completa `usermod -aG sudo labadmin`. La salida de `id labadmin` incluye `27(sudo)` junto con los grupos anteriores.

![Añadir el usuario a sudo y comprobar sus grupos](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/add-the-user-to-sudo-and-check-membership.png)

#### 4. Crear un grupo y asignarlo como principal

Ejecuta `groupadd guest` y luego `adduser --ingroup guest labguest`. La cuenta recibe el UID 1002, el grupo principal `guest` y el directorio personal `/home/labguest`.

![Crear un grupo y asignarlo como principal](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirmar la segunda cuenta

La segunda cuenta sigue la misma secuencia de contraseña y confirmación. Ubuntu también añade a `labguest` al grupo suplementario `users`.

![Confirmar la segunda cuenta](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/confirm-the-second-account.png)

#### 6. Consultar los grupos de la cuenta invitada

`id labguest` devuelve `gid=1002(guest)` y `100(users)`. La cuenta no aparece en el grupo `sudo`.

![Consultar los grupos de la cuenta invitada](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/inspect-the-guest-account.png)

#### 7. Corregir el nombre de usuario

Durante la limpieza, `deluser --remove-home labguset` falla porque el nombre está mal escrito. Al usar `deluser --remove-home labguest` se eliminan la cuenta temporal y su directorio personal.

![Corregir el nombre de usuario](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/correct-a-misspelled-username.png)

#### 8. Eliminar el grupo y corregir la opción

Tras `groupdel guest`, el siguiente comando lleva `--remove-hombre`. La terminal devuelve `Unknown option` y muestra `--remove-home` entre las opciones válidas.

![Eliminar el grupo y corregir la opción](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/remove-the-group-and-correct-the-option.png)

#### 9. Eliminación de la cuenta temporal

El último comando es `deluser --remove-home labadmin`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](../../labs/01-interfaces-users-and-file-permissions/local-accounts/commands.es.txt)

### Permisos de archivos y directorios personales

#### 1. Crear el directorio y abrir el archivo

Ejecuta `mkdir ~/materia` y abre `vi ~/materia/estudiante.txt`. La sesión se ejecuta como root y, en este caso, `~` equivale a `/root`.

![Crear el directorio y abrir el archivo](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/create-the-directory-and-open-the-file.png)

#### 2. Entrar en modo de inserción en vi

Pulsa `i` para editar el archivo. En la esquina inferior izquierda aparece `-- INSERT --`.

![Entrar en modo de inserción en vi](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/enter-insert-mode-in-vi.png)

#### 3. Guardar el texto y definir los permisos del propietario

El editor confirma dos líneas y 24 bytes escritos. El primer cambio es `chmod 700 ~/materia/estudiante.txt`. El propietario obtiene permisos de lectura, escritura y ejecución.

![Guardar el texto y definir los permisos del propietario](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/save-the-text-and-set-owner-permissions.png)

#### 4. Comparar los permisos del grupo

`chmod 070 ~/materia/estudiante.txt` asigna los tres permisos al grupo. El primer y el último dígito son cero. A continuación, `mkdir ~/materia2` prepara el destino de la copia.

![Comparar los permisos del grupo](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/compare-the-group-permissions.png)

#### 5. Falta la virgulilla en la ruta de destino

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 6. Revisar la limpieza y la primera consulta

En el video se elimina la carpeta original de prueba. El comando `ls -ls ~materia2` devuelve `No such file or directory` porque falta la barra en la ruta.

![Revisar la limpieza y la primera consulta](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/review-cleanup-and-the-first-lookup.png)

#### 7. La ruta completa del directorio personal

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](../../labs/01-interfaces-users-and-file-permissions/file-permissions/commands.es.txt)

[Guía del módulo](../../labs/01-interfaces-users-and-file-permissions/README.es.md)

---

[Anterior · Comandos de Ubuntu](../00-ubuntu-command-reference/README.es.md) · [Índice](../../README.es.md) · [Siguiente · Paquetes y discos](../02-packages-and-storage/README.es.md)
