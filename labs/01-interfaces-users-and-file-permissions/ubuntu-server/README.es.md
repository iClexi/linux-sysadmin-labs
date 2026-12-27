<p align="right"><a href="README.md">English</a></p>

# Ubuntu Server en VirtualBox

**Menú de inicio del instalador**

En GRUB aparece `Try or Install Ubuntu Server`.

![Menú de inicio del instalador](images/ubuntu-installer-boot-menu.png)

**Instalación en el disco virtual**

El instalador muestra `Installation complete!` tras escribir el sistema en disco.

![Instalación en el disco virtual](images/installation-on-the-virtual-disk.png)

**Aviso al desmontar el CD-ROM**

Durante el reinicio aparece `Failed unmounting cdrom.mount - /cdrom`. La máquina virtual arranca desde el disco y permite iniciar sesión.

![Aviso al desmontar el CD-ROM](images/the-cd-rom-unmount-warning.png)

**Primer inicio de sesión en Ubuntu 24.04.2 LTS**

La sesión identifica Ubuntu 24.04.2 LTS y la versión del kernel en uso.

![Primer inicio de sesión en Ubuntu 24.04.2 LTS](images/first-login-on-ubuntu-24-04-2-lts.png)

**Dirección dinámica en enp0s3**

`ip a` muestra `enp0s3` activa con la dirección dinámica `10.0.0.154/24`. Después, Netplan sustituye esta dirección obtenida por DHCP por una fija.

![Dirección dinámica en enp0s3](images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)
