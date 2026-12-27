<p align="right"><a href="README.md">English</a></p>

# Ubuntu Server, redes y cuentas locales

## Ubuntu Server en VirtualBox

#### 1. Medio de instalación de Ubuntu Server

El punto de partida es la [descarga de Ubuntu Server](https://ubuntu.com/download/server). La máquina utiliza la imagen ISO de Ubuntu Server 24.04.2 LTS para AMD64.

![Medio de instalación de Ubuntu Server](ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Crear la máquina virtual

En VirtualBox, elige `Nueva` y asigna un nombre a la máquina. En el video se llama `Ubuntu Server Adrian Lab 1`. VirtualBox identifica Linux y Ubuntu de 64 bits.

![Crear la máquina virtual](ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Elegir la carpeta de destino y la ISO

Selecciona la carpeta de la máquina en el disco que alojará el almacenamiento virtual. Abre el selector de imágenes y elige `ubuntu-24.04.2-live-server-amd64.iso`.

![Elegir la carpeta de destino y la ISO](ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Revisar el aviso de instalación desatendida

La instalación desatendida marca el nombre de host propuesto. En la instalación manual se asigna el nombre del servidor dentro de Ubuntu.

![Revisar el aviso de instalación desatendida](ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Usar el instalador interactivo

Activa `Omitir instalación desatendida`. Las opciones de teclado, almacenamiento y cuenta se definirán en el instalador de Ubuntu.

![Usar el instalador interactivo](ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Asignar memoria y procesadores

En `Hardware`, asigna 2048 MB de memoria y dos procesadores virtuales. La opción EFI permanece desmarcada en esta máquina.

![Asignar memoria y procesadores](ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Crear el disco VDI

Selecciona la opción de crear un disco duro virtual, usa el formato VDI y fija una capacidad de 25 GB. Deja desmarcada la reserva del tamaño completo y termina el asistente.

![Crear el disco VDI](ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Localizar el adaptador NAT

Con la máquina apagada, abre `Configuración` y entra en `Red`. El adaptador 1 empieza en modo NAT.

![Localizar el adaptador NAT](ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Conectar la máquina a la red mediante un puente

Cambia a `Adaptador puente` y selecciona la interfaz activa del equipo anfitrión. En este caso se usa una Intel I211 Gigabit y el modo promiscuo permanece en `Denegar`.

![Conectar la máquina a la red mediante un puente](ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Comprobar la máquina antes de arrancar

El resumen muestra los dos procesadores, la ISO en la unidad óptica, el disco VDI en SATA y el adaptador puente. Inicia la máquina.

![Comprobar la máquina antes de arrancar](ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Menú de inicio del instalador

En el menú GRUB, elige `Try or Install Ubuntu Server` y pulsa Intro para arrancar desde la ISO.

![Menú de inicio del instalador](ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detección del disco y de la interfaz

El kernel identifica el disco como `sda` y cambia el nombre de la interfaz de `eth0` a `enp0s3`. Ambos nombres reaparecen durante la instalación.

![Detección del disco y de la interfaz](ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. Traza del kernel durante el arranque

Los mensajes de arranque se detienen y aparece una traza del kernel. Las líneas visibles no permiten identificar la causa.

![Traza del kernel durante el arranque](ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Mantener la máquina en ejecución

Durante la pausa aparece el cuadro de cierre de VirtualBox. Al elegir `Cancelar`, la máquina sigue encendida y el arranque puede continuar.

![Mantener la máquina en ejecución](ubuntu-server/images/keep-the-vm-running.png)

#### 15. Continuación del arranque

El arranque continúa. El registro avanza por la preparación del sistema de archivos, la configuración regional y el nombre del equipo antes de abrir el instalador.

![Continuación del arranque](ubuntu-server/images/resume-initialization.png)

#### 16. Seleccionar el idioma del instalador

Usa las flechas y pulsa Intro. El video usa `English`, de ahí los rótulos que aparecen en las pantallas siguientes.

![Seleccionar el idioma del instalador](ubuntu-server/images/select-the-installer-language.png)

#### 17. Configurar la distribución del teclado

La distribución y la variante son `English (US)`. Selecciona la distribución que corresponda al teclado antes de escribir la contraseña de la cuenta.

![Configurar la distribución del teclado](ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Elegir el tipo de servidor

Mantén seleccionada la instalación estándar de `Ubuntu Server`. Las opciones de instalación mínima y búsqueda de controladores de terceros quedan desmarcadas.

![Elegir el tipo de servidor](ubuntu-server/images/select-the-server-installation.png)

#### 19. Comprobar la dirección por DHCP

Espera a que `enp0s3` reciba una dirección. El instalador obtiene `10.0.0.154/24` antes de pasar a la configuración del proxy.

![Comprobar la dirección por DHCP](ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Dejar vacío el campo del proxy

Esta red tiene acceso directo a los repositorios. Deja vacío el campo de dirección del proxy y continúa.

![Dejar vacío el campo del proxy](ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Comprobar el repositorio de Ubuntu

La prueba de `http://do.archive.ubuntu.com/ubuntu/` finaliza correctamente. El instalador obtiene los índices de Noble, actualizaciones y paquetes retroportados.

![Comprobar el repositorio de Ubuntu](ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Elegir almacenamiento guiado con LVM

Elige el disco virtual de 25 GB y mantén activada la agrupación con LVM. En esta máquina el cifrado LUKS queda desmarcado.

![Elegir almacenamiento guiado con LVM](ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Revisar las particiones

El esquema reserva 2 GB para `/boot` y asigna unos 11,5 GB al volumen lógico raíz. Quedan unos 11,5 GB libres en el grupo de volúmenes.

![Revisar las particiones](ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirmar el disco seleccionado

Comprueba que el destino sea el disco virtual nuevo y vacío. La opción `Continue` aplica los cambios de particiones y formatea los volúmenes seleccionados.

![Confirmar el disco seleccionado](ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Crear la cuenta local

Escribe el nombre visible, el del servidor, el usuario y una contraseña. Para iniciar sesión se usa el valor del campo `Pick a username`.

![Crear la cuenta local](ubuntu-server/images/create-the-local-account.png)

#### 26. Posponer Ubuntu Pro

Elige `Skip for now` para continuar con la instalación estándar.

![Posponer Ubuntu Pro](ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Revisar el acceso SSH

En esta etapa queda desmarcada la opción `Install OpenSSH server`. El primer inicio de sesión se realiza desde la consola de VirtualBox.

![Revisar el acceso SSH](ubuntu-server/images/review-ssh-access.png)

#### 28. Revisar los paquetes opcionales

La lista de paquetes snap incluye MicroK8s, Nextcloud y Docker. Continúa sin seleccionar paquetes para mantener la instalación base.

![Revisar los paquetes opcionales](ubuntu-server/images/review-optional-server-packages.png)

#### 29. Aplicar las particiones al disco

El registro muestra cómo Curtin crea las particiones del disco virtual y el grupo de volúmenes LVM.

![Aplicar las particiones al disco](ubuntu-server/images/write-the-disk-layout.png)

#### 30. Instalar los paquetes del sistema

El registro detallado continúa con el desempaquetado del firmware, los módulos y la imagen del kernel de Linux.

![Instalar los paquetes del sistema](ubuntu-server/images/install-the-system-packages.png)

#### 31. Aviso del monitor de CPU durante la instalación

El sistema muestra `soft lockup - CPU#1 stuck for 25s!`. La pantalla siguiente confirma que la instalación terminó.

![Aviso del monitor de CPU durante la instalación](ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Instalación en el disco virtual

El instalador indica `Installation complete!`. Vuelve al menú del instalador y reinicia la máquina.

![Instalación en el disco virtual](ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. Aviso al desmontar el CD-ROM

Al aparecer `Failed unmounting cdrom.mount - /cdrom`, comprueba que la ISO esté desmontada antes de pulsar Intro. Después la máquina arranca desde el disco virtual.

![Aviso al desmontar el CD-ROM](ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Revisar los mensajes de apagado

Durante el apagado también aparecen dispositivos de bucle ocupados. La máquina se reinicia sin repetir la instalación.

![Revisar los mensajes de apagado](ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Esperar a que termine cloud-init

La consola llega a `tty1`. Aparecen mensajes de `cloud-init` mientras Ubuntu termina de preparar la configuración regional.

![Esperar a que termine cloud-init](ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Iniciar sesión en la consola virtual

Escribe el usuario creado en el perfil y su contraseña. La consola no muestra los caracteres de la contraseña.

![Iniciar sesión en la consola virtual](ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. Primer inicio de sesión en Ubuntu 24.04.2 LTS

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dirección dinámica en enp0s3

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

## Dirección IP estática con Netplan

#### 1. Error de sangría en YAML

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](netplan/images/yaml-indentation-error.png)

#### 2. Error al escribir la clave de DNS

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](netplan/images/a-misspelled-dns-key.png)

#### 3. Lista de servidores DNS corregida

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](netplan/images/corrected-nameserver-list.png)

#### 4. IP estática y puerta de enlace

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](netplan/images/static-ip-and-gateway.png)

#### 5. Dirección confirmada en enp0s3

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](netplan/commands.es.txt)

## Usuarios locales y pertenencia a grupos

#### 1. Dos cuentas con grupos distintos

Tras cancelar un comando incompleto, `usermod -aG sudo michael` e `id michael` muestran la nueva pertenencia al grupo. Siguen `groupadd guest` y `adduser --ingroup guest adrian`.

![Dos cuentas con grupos distintos](local-accounts/images/two-accounts-with-different-groups.png)

#### 2. Nombre mal escrito y opción no válida

`id adrian` muestra `guest` como grupo principal. En el primer intento de limpieza se escribe `adrina`. Al corregir el nombre, se elimina la cuenta. Después, `--remove-hombre` produce `Unknown option`.

![Nombre mal escrito y opción no válida](local-accounts/images/a-transposed-username-and-an-invalid-option.png)

#### 3. Eliminación de la cuenta temporal

El último comando es `deluser --remove-home michael`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](local-accounts/commands.es.txt)

## Permisos de archivos y directorios personales

#### 1. Permisos del propietario y del grupo

En la sesión se cambia `~/materia/estudiante.txt` primero con `chmod 700` y luego con `chmod 070`. El primer modo asigna todos los permisos al propietario y el segundo al grupo.

![Permisos del propietario y del grupo](file-permissions/images/owner-and-group-permission-bits.png)

#### 2. Falta la virgulilla en la ruta de destino

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 3. La ruta completa del directorio personal

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](file-permissions/commands.es.txt)
