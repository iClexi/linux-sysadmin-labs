<p align="right"><a href="README.md">English</a></p>

# Ubuntu Server, redes y cuentas locales

## Ubuntu Server en VirtualBox

**Menú de inicio del instalador**

En GRUB aparece `Try or Install Ubuntu Server`.

![Menú de inicio del instalador](ubuntu-server/images/ubuntu-installer-boot-menu.png)

**Instalación en el disco virtual**

El instalador muestra `Installation complete!` tras escribir el sistema en disco.

![Instalación en el disco virtual](ubuntu-server/images/installation-on-the-virtual-disk.png)

**Aviso al desmontar el CD-ROM**

Durante el reinicio aparece `Failed unmounting cdrom.mount - /cdrom`. La máquina virtual arranca desde el disco y permite iniciar sesión.

![Aviso al desmontar el CD-ROM](ubuntu-server/images/the-cd-rom-unmount-warning.png)

**Primer inicio de sesión en Ubuntu 24.04.2 LTS**

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

**Dirección dinámica en enp0s3**

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

## Dirección IP estática con Netplan

**Error de sangría en YAML**

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](netplan/images/yaml-indentation-error.png)

**Error al escribir la clave de DNS**

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](netplan/images/a-misspelled-dns-key.png)

**Lista de servidores DNS corregida**

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](netplan/images/corrected-nameserver-list.png)

**IP estática y puerta de enlace**

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](netplan/images/static-ip-and-gateway.png)

**Dirección confirmada en enp0s3**

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](netplan/commands.es.txt)

## Usuarios locales y pertenencia a grupos

**Dos cuentas con grupos distintos**

Tras cancelar un comando incompleto, `usermod -aG sudo michael` e `id michael` muestran la nueva pertenencia al grupo. Siguen `groupadd guest` y `adduser --ingroup guest adrian`.

![Dos cuentas con grupos distintos](local-accounts/images/two-accounts-with-different-groups.png)

**Nombre mal escrito y opción no válida**

`id adrian` muestra `guest` como grupo principal. En el primer intento de limpieza se escribe `adrina`. Al corregir el nombre, se elimina la cuenta. Después, `--remove-hombre` produce `Unknown option`.

![Nombre mal escrito y opción no válida](local-accounts/images/a-transposed-username-and-an-invalid-option.png)

**Eliminación de la cuenta temporal**

El último comando es `deluser --remove-home michael`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](local-accounts/commands.es.txt)

## Permisos de archivos y directorios personales

**Permisos del propietario y del grupo**

En la sesión se cambia `~/materia/estudiante.txt` primero con `chmod 700` y luego con `chmod 070`. El primer modo asigna todos los permisos al propietario y el segundo al grupo.

![Permisos del propietario y del grupo](file-permissions/images/owner-and-group-permission-bits.png)

**Falta la virgulilla en la ruta de destino**

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

**La ruta completa del directorio personal**

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](file-permissions/commands.es.txt)
