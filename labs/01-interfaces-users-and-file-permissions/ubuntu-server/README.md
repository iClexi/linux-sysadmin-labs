<p align="right"><a href="README.es.md">Español</a></p>

# Ubuntu Server in VirtualBox

**Ubuntu installer boot menu**

GRUB offers `Try or Install Ubuntu Server`.

![Ubuntu installer boot menu](images/ubuntu-installer-boot-menu.png)

**Installation on the virtual disk**

The installer reports `Installation complete!` after writing the system to disk.

![Installation on the virtual disk](images/installation-on-the-virtual-disk.png)

**The CD-ROM unmount warning**

The message `Failed unmounting cdrom.mount - /cdrom` appears during the restart. The VM then boots from disk and accepts a login.

![The CD-ROM unmount warning](images/the-cd-rom-unmount-warning.png)

**First login on Ubuntu 24.04.2 LTS**

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](images/first-login-on-ubuntu-24-04-2-lts.png)

**Dynamic address on enp0s3**

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)
