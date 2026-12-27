<p align="right"><a href="README.es.md">Español</a></p>

# Ubuntu Server, networking and local accounts

## Ubuntu Server in VirtualBox

#### 1. Ubuntu Server installation media

Start with the [Ubuntu Server download](https://ubuntu.com/download/server). This VM uses the AMD64 live server ISO for Ubuntu 24.04.2 LTS.

![Ubuntu Server installation media](ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Create the virtual machine

In VirtualBox, select `New` and name the VM. The name in this example is `Ubuntu Server Adrian Lab 1`. VirtualBox identifies Linux and Ubuntu (64-bit).

![Create the virtual machine](ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Choose the storage folder and ISO

Set the VM folder on the drive where the virtual disk will live. Open the ISO selector and choose `ubuntu-24.04.2-live-server-amd64.iso`.

![Choose the storage folder and ISO](ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Check the unattended setup warning

The unattended setup flags the proposed hostname. The manual installation below sets a separate hostname inside Ubuntu.

![Check the unattended setup warning](ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Use the interactive installer

Select `Skip Unattended Installation`. The wizard now leaves the keyboard, storage and account choices to the Ubuntu installer.

![Use the interactive installer](ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Allocate memory and processors

Under `Hardware`, assign 2048 MB of memory and two virtual CPUs. EFI stays unchecked in this VM.

![Allocate memory and processors](ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Create a VDI disk

Select `Create a Virtual Hard Disk Now`. Use a 25 GB VDI and leave full pre-allocation off. Finish the wizard to create the VM.

![Create a VDI disk](ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Locate the NAT adapter

With the VM powered off, open `Settings`, then `Network`. Adapter 1 starts in NAT mode.

![Locate the NAT adapter](ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Bridge the VM to the host network

Switch to `Bridged Adapter` and choose the host’s active interface. This setup uses an Intel I211 Gigabit adapter and keeps promiscuous mode at `Deny`.

![Bridge the VM to the host network](ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Review the VM before booting

The summary shows two processors, the ISO in the optical drive, the VDI on SATA and the bridged adapter. Start this VM.

![Review the VM before booting](ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Ubuntu installer boot menu

At the GRUB menu, select `Try or Install Ubuntu Server` and press Enter to boot from the ISO.

![Ubuntu installer boot menu](ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detect the virtual disk and interface

The kernel identifies the virtual drive as `sda` and renames the network interface from `eth0` to `enp0s3`. Both names reappear during setup.

![Detect the virtual disk and interface](ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. A kernel trace during startup

The boot messages pause and a kernel trace appears. The lines on screen do not establish the cause.

![A kernel trace during startup](ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Keep the VM running

The VirtualBox close dialog opens during the pause. Selecting `Cancel` keeps the guest running so the boot can continue.

![Keep the VM running](ubuntu-server/images/keep-the-vm-running.png)

#### 15. Resume initialization

Startup resumes. The log reaches filesystem setup, locales and hostname configuration before the installer appears.

![Resume initialization](ubuntu-server/images/resume-initialization.png)

#### 16. Select the installer language

Use the arrow keys and press Enter. The recording uses `English`, which determines the labels in the following screens.

![Select the installer language](ubuntu-server/images/select-the-installer-language.png)

#### 17. Set the keyboard layout

The layout and variant are both `English (US)`. Choose the layout that matches the keyboard before entering the account password.

![Set the keyboard layout](ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Select the server installation

Keep the standard `Ubuntu Server` option selected. The minimized installation and third-party driver search are both unchecked.

![Select the server installation](ubuntu-server/images/select-the-server-installation.png)

#### 19. Confirm the DHCP lease

Wait for `enp0s3` to receive a lease. The installer obtains `10.0.0.154/24` before moving on to the proxy screen.

![Confirm the DHCP lease](ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Leave the proxy field empty

This network uses direct access to the repositories. Leave the proxy address blank and continue.

![Leave the proxy field empty](ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Test the Ubuntu mirror

The mirror test for `http://do.archive.ubuntu.com/ubuntu/` passes. The installer retrieves the Noble release, updates and backports indexes.

![Test the Ubuntu mirror](ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Select guided storage with LVM

Choose the entire 25 GB VirtualBox disk and keep LVM enabled. This VM leaves LUKS encryption unchecked.

![Select guided storage with LVM](ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Review the partition layout

The proposed layout gives `/boot` 2 GB and assigns about 11.5 GB to the root logical volume. The volume group still has about 11.5 GB free.

![Review the partition layout](ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirm the selected disk

Verify that the target is the new, empty virtual disk. `Continue` commits the partition changes and formats the selected volumes.

![Confirm the selected disk](ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Create the local account

Set a display name, a server name, a username and a password. The login name is the value under `Pick a username`.

![Create the local account](ubuntu-server/images/create-the-local-account.png)

#### 26. Defer Ubuntu Pro

Choose `Skip for now` to continue with the standard installation.

![Defer Ubuntu Pro](ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Review SSH access

`Install OpenSSH server` remains unchecked at this stage. The first sign-in takes place on the VirtualBox console.

![Review SSH access](ubuntu-server/images/review-ssh-access.png)

#### 28. Review optional server packages

The featured snap list includes MicroK8s, Nextcloud and Docker. Continue with the boxes unselected to keep the base system unchanged.

![Review optional server packages](ubuntu-server/images/review-optional-server-packages.png)

#### 29. Write the disk layout

The installation log shows Curtin creating the virtual disk partitions and the LVM volume group.

![Write the disk layout](ubuntu-server/images/write-the-disk-layout.png)

#### 30. Install the system packages

The detailed log moves on to unpacking firmware, kernel modules and the Linux kernel image.

![Install the system packages](ubuntu-server/images/install-the-system-packages.png)

#### 31. A watchdog warning during installation

The system prints `soft lockup - CPU#1 stuck for 25s!`. The next screen reports that installation completed.

![A watchdog warning during installation](ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Installation on the virtual disk

The installer reports `Installation complete!`. Return to the installer menu and reboot the VM.

![Installation on the virtual disk](ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. The CD-ROM unmount warning

At the message `Failed unmounting cdrom.mount - /cdrom`, check that the ISO is detached before pressing Enter. The VM subsequently boots from the virtual disk.

![The CD-ROM unmount warning](ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Inspect the shutdown messages

The shutdown log also reports busy loop devices. The VM restarts without a second installation.

![Inspect the shutdown messages](ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Wait for cloud-init

The console reaches `tty1`. Messages from `cloud-init` appear while Ubuntu finishes setting up the locale.

![Wait for cloud-init](ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Sign in from the virtual console

Enter the username from the profile screen and the password. The password prompt does not echo the characters.

![Sign in from the virtual console](ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. First login on Ubuntu 24.04.2 LTS

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dynamic address on enp0s3

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

## Static addressing with Netplan

#### 1. YAML indentation error

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](netplan/images/yaml-indentation-error.png)

#### 2. A misspelled DNS key

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](netplan/images/a-misspelled-dns-key.png)

#### 3. Corrected nameserver list

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](netplan/images/corrected-nameserver-list.png)

#### 4. Static IP and gateway

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](netplan/images/static-ip-and-gateway.png)

#### 5. Address confirmed on enp0s3

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](netplan/commands.en.txt)

## Local users and group membership

#### 1. Two accounts with different groups

After canceling an unfinished command, `usermod -aG sudo michael` and `id michael` show the new group membership. The next commands are `groupadd guest` and `adduser --ingroup guest adrian`.

![Two accounts with different groups](local-accounts/images/two-accounts-with-different-groups.png)

#### 2. A transposed username and an invalid option

`id adrian` shows `guest` as the primary group. The first cleanup attempt spells the account `adrina`. The corrected name works. Then `--remove-hombre` produces `Unknown option`.

![A transposed username and an invalid option](local-accounts/images/a-transposed-username-and-an-invalid-option.png)

#### 3. Removing the temporary account

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](local-accounts/commands.en.txt)

## File permissions and home directories

#### 1. Owner and group permission bits

The session changes `~/materia/estudiante.txt` first with `chmod 700` and then with `chmod 070`. The first mode grants all permissions to the owner, the second to the group.

![Owner and group permission bits](file-permissions/images/owner-and-group-permission-bits.png)

#### 2. A missing tilde in the copy destination

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 3. The resolved home directory

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](file-permissions/commands.en.txt)
