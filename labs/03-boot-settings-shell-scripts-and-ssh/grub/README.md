<p align="right"><a href="README.es.md">Español</a></p>

# GRUB boot menu and timeout

## 1. Initial boot settings

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](images/initial-boot-settings.png)

## 2. Kernel detection and the os-prober warning

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](images/kernel-detection-and-the-os-prober-warning.png)

## 3. Check the kernel after startup

After the first restart, the login banner shows Ubuntu 24.04.2 LTS and kernel `6.8.0-60-generic`. Compare that version with the image found by `update-grub`. The menu appears on a later boot.

![Check the kernel after startup](images/confirm-ubuntu-kernel.png)

## 4. A twenty-second timeout

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](images/a-twenty-second-timeout.png)

## 5. Boot menu after restart

The GRUB menu on a later boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Notes and commands](commands.en.txt)

[Boot configuration, Bash and SSH](../README.md) · [Collection](../../../README.md#boot-settings-shell-scripts-and-ssh)
