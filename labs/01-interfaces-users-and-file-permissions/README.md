<p align="right"><a href="README.es.md">Español</a></p>

# Ubuntu Server, networking and local accounts

## Ubuntu Server in VirtualBox

**Ubuntu installer boot menu**

GRUB offers `Try or Install Ubuntu Server`.

![Ubuntu installer boot menu](ubuntu-server/images/ubuntu-installer-boot-menu.png)

**Installation on the virtual disk**

The installer reports `Installation complete!` after writing the system to disk.

![Installation on the virtual disk](ubuntu-server/images/installation-on-the-virtual-disk.png)

**The CD-ROM unmount warning**

The message `Failed unmounting cdrom.mount - /cdrom` appears during the restart. The VM then boots from disk and accepts a login.

![The CD-ROM unmount warning](ubuntu-server/images/the-cd-rom-unmount-warning.png)

**First login on Ubuntu 24.04.2 LTS**

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

**Dynamic address on enp0s3**

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

## Static addressing with Netplan

**YAML indentation error**

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](netplan/images/yaml-indentation-error.png)

**A misspelled DNS key**

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](netplan/images/a-misspelled-dns-key.png)

**Corrected nameserver list**

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](netplan/images/corrected-nameserver-list.png)

**Static IP and gateway**

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](netplan/images/static-ip-and-gateway.png)

**Address confirmed on enp0s3**

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](netplan/commands.en.txt)

## Local users and group membership

**Two accounts with different groups**

After canceling an unfinished command, `usermod -aG sudo michael` and `id michael` show the new group membership. The next commands are `groupadd guest` and `adduser --ingroup guest adrian`.

![Two accounts with different groups](local-accounts/images/two-accounts-with-different-groups.png)

**A transposed username and an invalid option**

`id adrian` shows `guest` as the primary group. The first cleanup attempt spells the account `adrina`. The corrected name works. Then `--remove-hombre` produces `Unknown option`.

![A transposed username and an invalid option](local-accounts/images/a-transposed-username-and-an-invalid-option.png)

**Removing the temporary account**

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](local-accounts/commands.en.txt)

## File permissions and home directories

**Owner and group permission bits**

The session changes `~/materia/estudiante.txt` first with `chmod 700` and then with `chmod 070`. The first mode grants all permissions to the owner, the second to the group.

![Owner and group permission bits](file-permissions/images/owner-and-group-permission-bits.png)

**A missing tilde in the copy destination**

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

**The resolved home directory**

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](file-permissions/commands.en.txt)
