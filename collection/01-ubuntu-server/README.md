<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 2 of 8** · [Contents](../../README.md) · [Next · Packages and disks](../02-packages-and-storage/README.md)

<a id="interfaces-users-and-file-permissions"></a>

## Ubuntu Server, networking and local accounts

### Ubuntu Server in VirtualBox

#### 1. Ubuntu Server installation media

Start with the [Ubuntu Server download](https://ubuntu.com/download/server). This VM uses the AMD64 live server ISO for Ubuntu 24.04.2 LTS.

![Ubuntu Server installation media](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Create the virtual machine

In VirtualBox, select `New` and name the VM. The name in this example is `Ubuntu Server Lab 1`. VirtualBox identifies Linux and Ubuntu (64-bit).

![Create the virtual machine](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Choose the storage folder and ISO

Set the VM folder on the drive where the virtual disk will live. Open the ISO selector and choose `ubuntu-24.04.2-live-server-amd64.iso`.

![Choose the storage folder and ISO](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Check the unattended setup warning

The unattended setup flags the proposed hostname. The manual installation below sets a separate hostname inside Ubuntu.

![Check the unattended setup warning](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Use the interactive installer

Select `Skip Unattended Installation`. The wizard now leaves the keyboard, storage and account choices to the Ubuntu installer.

![Use the interactive installer](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Allocate memory and processors

Under `Hardware`, assign 2048 MB of memory and two virtual CPUs. EFI stays unchecked in this VM.

![Allocate memory and processors](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Create a VDI disk

Select `Create a Virtual Hard Disk Now`. Use a 25 GB VDI and leave full pre-allocation off. Finish the wizard to create the VM.

![Create a VDI disk](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Locate the NAT adapter

With the VM powered off, open `Settings`, then `Network`. Adapter 1 starts in NAT mode.

![Locate the NAT adapter](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Bridge the VM to the host network

Switch to `Bridged Adapter` and choose the host’s active interface. This setup uses an Intel I211 Gigabit adapter and keeps promiscuous mode at `Deny`.

![Bridge the VM to the host network](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Review the VM before booting

The summary shows two processors, the ISO in the optical drive, the VDI on SATA and the bridged adapter. Start this VM.

![Review the VM before booting](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Ubuntu installer boot menu

At the GRUB menu, select `Try or Install Ubuntu Server` and press Enter to boot from the ISO.

![Ubuntu installer boot menu](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detect the virtual disk and interface

The kernel identifies the virtual drive as `sda` and renames the network interface from `eth0` to `enp0s3`. Both names reappear during setup.

![Detect the virtual disk and interface](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. A kernel trace during startup

The boot messages pause and a kernel trace appears. The lines on screen do not establish the cause.

![A kernel trace during startup](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Keep the VM running

The VirtualBox close dialog opens during the pause. Selecting `Cancel` keeps the guest running so the boot can continue.

![Keep the VM running](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/keep-the-vm-running.png)

#### 15. Resume initialization

Startup resumes. The log reaches filesystem setup, locales and hostname configuration before the installer appears.

![Resume initialization](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/resume-initialization.png)

#### 16. Select the installer language

Use the arrow keys and press Enter. The recording uses `English`, which determines the labels in the following screens.

![Select the installer language](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-installer-language.png)

#### 17. Set the keyboard layout

The layout and variant are both `English (US)`. Choose the layout that matches the keyboard before entering the account password.

![Set the keyboard layout](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Select the server installation

Keep the standard `Ubuntu Server` option selected. The minimized installation and third-party driver search are both unchecked.

![Select the server installation](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-server-installation.png)

#### 19. Confirm the DHCP lease

Wait for `enp0s3` to receive a lease. The installer obtains `10.0.0.154/24` before moving on to the proxy screen.

![Confirm the DHCP lease](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Leave the proxy field empty

This network uses direct access to the repositories. Leave the proxy address blank and continue.

![Leave the proxy field empty](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Test the Ubuntu mirror

The mirror test for `http://do.archive.ubuntu.com/ubuntu/` passes. The installer retrieves the Noble release, updates and backports indexes.

![Test the Ubuntu mirror](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Select guided storage with LVM

Choose the entire 25 GB VirtualBox disk and keep LVM enabled. This VM leaves LUKS encryption unchecked.

![Select guided storage with LVM](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Review the partition layout

The proposed layout gives `/boot` 2 GB and assigns about 11.5 GB to the root logical volume. The volume group still has about 11.5 GB free.

![Review the partition layout](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirm the selected disk

Verify that the target is the new, empty virtual disk. `Continue` commits the partition changes and formats the selected volumes.

![Confirm the selected disk](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Create the local account

Set a display name, a server name, a username and a password. The login name is the value under `Pick a username`.

![Create the local account](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-local-account.png)

#### 26. Defer Ubuntu Pro

Choose `Skip for now` to continue with the standard installation.

![Defer Ubuntu Pro](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Review SSH access

`Install OpenSSH server` remains unchecked at this stage. The first sign-in takes place on the VirtualBox console.

![Review SSH access](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-ssh-access.png)

#### 28. Review optional server packages

The featured snap list includes MicroK8s, Nextcloud and Docker. Continue with the boxes unselected to keep the base system unchanged.

![Review optional server packages](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-optional-server-packages.png)

#### 29. Write the disk layout

The installation log shows Curtin creating the virtual disk partitions and the LVM volume group.

![Write the disk layout](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/write-the-disk-layout.png)

#### 30. Install the system packages

The detailed log moves on to unpacking firmware, kernel modules and the Linux kernel image.

![Install the system packages](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/install-the-system-packages.png)

#### 31. A watchdog warning during installation

The system prints `soft lockup - CPU#1 stuck for 25s!`. The next screen reports that installation completed.

![A watchdog warning during installation](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Installation on the virtual disk

The installer reports `Installation complete!`. Return to the installer menu and reboot the VM.

![Installation on the virtual disk](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. The CD-ROM unmount warning

At the message `Failed unmounting cdrom.mount - /cdrom`, check that the ISO is detached before pressing Enter. The VM subsequently boots from the virtual disk.

![The CD-ROM unmount warning](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Inspect the shutdown messages

The shutdown log also reports busy loop devices. The VM restarts without a second installation.

![Inspect the shutdown messages](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Wait for cloud-init

The console reaches `tty1`. Messages from `cloud-init` appear while Ubuntu finishes setting up the locale.

![Wait for cloud-init](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Sign in from the virtual console

Enter the username from the profile screen and the password. The password prompt does not echo the characters.

![Sign in from the virtual console](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. First login on Ubuntu 24.04.2 LTS

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dynamic address on enp0s3

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc) · [Session notes](../../labs/01-interfaces-users-and-file-permissions/ubuntu-server/commands.en.txt)

### Static addressing with Netplan

#### 1. Identify the two IPv4 addresses

Run `ip a` in the VM console. The first listing shows `10.0.0.200/24` and the secondary DHCP address `10.0.0.154/24` on `enp0s3`. This is why the configuration needs a closer look.

![Identify the two IPv4 addresses](../../labs/01-interfaces-users-and-file-permissions/netplan/images/identify-the-two-ipv4-addresses.png)

#### 2. Clear the live interface in the VM

The session runs `ip addr flush dev enp0s3` from the VirtualBox console. A new `ip a` shows the link up without an IPv4 address. This step interrupts connections using that interface.

![Clear the live interface in the VM](../../labs/01-interfaces-users-and-file-permissions/netplan/images/clear-the-live-interface-in-the-vm.png)

#### 3. Check the addresses again

In the next listing both IPv4 addresses appear again. The live interface state and the settings stored in Netplan require separate checks.

![Check the addresses again](../../labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-addresses-again.png)

#### 4. Specify the device when removing an address

`ip addr del 10.0.0.200/24` returns `"dev" argument is required`. The full command is `ip addr del 10.0.0.200/24 dev enp0s3`.

![Specify the device when removing an address](../../labs/01-interfaces-users-and-file-permissions/netplan/images/specify-the-device-when-removing-an-address.png)

#### 5. Remove the remaining lease from the test interface

After the first deletion, only the dynamic address remains. The next command is `ip addr del 10.0.0.154/24 dev enp0s3`. The listing below it has no `inet` line for this adapter.

![Remove the remaining lease from the test interface](../../labs/01-interfaces-users-and-file-permissions/netplan/images/remove-the-remaining-lease-from-the-test-interface.png)

#### 6. Inspect the static configuration

Open `nano /etc/netplan/01-netcfg.yaml`. This file supplies `10.0.0.200/24`, gateway `10.0.0.1` and two DNS servers.

![Inspect the static configuration](../../labs/01-interfaces-users-and-file-permissions/netplan/images/inspect-the-static-configuration.png)

#### 7. Locate the cloud-init file

The directory contains a second YAML file. Open it with `nano /etc/netplan/50-cloud-init.yaml` to check whether the same interface is configured twice.

![Locate the cloud-init file](../../labs/01-interfaces-users-and-file-permissions/netplan/images/locate-the-cloud-init-file.png)

#### 8. Find the missing network interface

The draft puts `dhcp4` directly below `ethernets`. The interface name is missing, so the parser cannot associate the setting with `enp0s3`.

![Find the missing network interface](../../labs/01-interfaces-users-and-file-permissions/netplan/images/find-the-missing-network-interface.png)

#### 9. YAML indentation error

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](../../labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

#### 10. Add the interface block

Insert `enp0s3:` under `ethernets:`. Align the interface properties at the same indentation level. Here the DNS line still starts too far to the right.

![Add the interface block](../../labs/01-interfaces-users-and-file-permissions/netplan/images/add-the-interface-block.png)

#### 11. Correct inconsistent indentation

On the second run, `netplan apply` identifies line 7, column 21 with `Invalid YAML: inconsistent indentation`. Align the DNS key with `dhcp4`.

![Correct inconsistent indentation](../../labs/01-interfaces-users-and-file-permissions/netplan/images/correct-inconsistent-indentation.png)

#### 12. A misspelled DNS key

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](../../labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

#### 13. Corrected nameserver list

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](../../labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

#### 14. Check the result with DHCP enabled

The YAML now parses, but `ip a` still lists both addresses. The static settings in one file coexist with `dhcp4: true` in the other.

![Check the result with DHCP enabled](../../labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-result-with-dhcp-enabled.png)

#### 15. Disable DHCP in the second file

Change `dhcp4` to `false` in `50-cloud-init.yaml`, save the file and run `netplan apply` again from the VM console.

![Disable DHCP in the second file](../../labs/01-interfaces-users-and-file-permissions/netplan/images/disable-dhcp-in-the-second-file.png)

#### 16. Verify the single address

The listing now contains just `10.0.0.200/24` on `enp0s3`. The dynamic address no longer appears.

![Verify the single address](../../labs/01-interfaces-users-and-file-permissions/netplan/images/verify-the-single-address.png)

#### 17. Static IP and gateway

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](../../labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

#### 18. Save the second addressing example

The editor confirms the destination `/etc/netplan/01-netcfg.yaml`. The address in this second example belongs to a different subnet, so its gateway changes as well.

![Save the second addressing example](../../labs/01-interfaces-users-and-file-permissions/netplan/images/save-the-second-addressing-example.png)

#### 19. Review the gateway and DNS list

The saved file contains `192.168.1.100/24`, `192.168.1.1` and the inline DNS list `[8.8.8.8, 8.8.4.4]`.

![Review the gateway and DNS list](../../labs/01-interfaces-users-and-file-permissions/netplan/images/review-the-gateway-and-dns-list.png)

#### 20. Separate the remaining warnings

Netplan warns about permissions on `01-netcfg.yaml` and the deprecated `gateway4` setting. These warnings remain visible after the earlier YAML errors have been fixed.

![Separate the remaining warnings](../../labs/01-interfaces-users-and-file-permissions/netplan/images/separate-the-remaining-warnings.png)

#### 21. Address confirmed on enp0s3

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](../../labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](../../labs/01-interfaces-users-and-file-permissions/netplan/commands.en.txt)

### Local users and group membership

#### 1. Create a local test account

From the administrator shell, run `adduser labadmin`. Ubuntu creates group `labadmin`, assigns UID 1001 and prepares `/home/labadmin` from `/etc/skel`.

![Create a local test account](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-local-test-account.png)

#### 2. Complete the account profile

Enter the new password twice, review the optional profile fields and confirm with `y`. Ubuntu adds the new account to the supplementary group `users`.

![Complete the account profile](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/complete-the-account-profile.png)

#### 3. Add the user to sudo and check membership

A trailing backslash leaves the shell waiting for another line. After Ctrl+C, `usermod -aG sudo labadmin` completes. `id labadmin` lists `27(sudo)` alongside the original groups.

![Add the user to sudo and check membership](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/add-the-user-to-sudo-and-check-membership.png)

#### 4. Create a group and set it as the primary group

Run `groupadd guest` followed by `adduser --ingroup guest labguest`. The account gets UID 1002, primary group `guest` and home directory `/home/labguest`.

![Create a group and set it as the primary group](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirm the second account

The second profile follows the same password and confirmation sequence. Ubuntu adds `labguest` to the supplementary group `users` as well.

![Confirm the second account](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/confirm-the-second-account.png)

#### 6. Inspect the guest account

`id labguest` returns `gid=1002(guest)` and `100(users)`. This account does not appear in the `sudo` group.

![Inspect the guest account](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/inspect-the-guest-account.png)

#### 7. Correct a misspelled username

During cleanup, `deluser --remove-home labguset` fails because the username is misspelled. The corrected `deluser --remove-home labguest` removes only the temporary account and its home directory.

![Correct a misspelled username](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/correct-a-misspelled-username.png)

#### 8. Remove the group and correct the option

After `groupdel guest`, the next command contains `--remove-hombre`. The terminal replies `Unknown option` and lists `--remove-home` as the valid option.

![Remove the group and correct the option](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/remove-the-group-and-correct-the-option.png)

#### 9. Removing the temporary account

The last command is `deluser --remove-home labadmin`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](../../labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](../../labs/01-interfaces-users-and-file-permissions/local-accounts/commands.en.txt)

### File permissions and home directories

#### 1. Create the directory and open the file

Run `mkdir ~/materia` and open `vi ~/materia/estudiante.txt`. The shell is running as root, so `~` resolves to `/root` in this session.

![Create the directory and open the file](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/create-the-directory-and-open-the-file.png)

#### 2. Enter insert mode in vi

Press `i` to edit the file. The lower left corner shows `-- INSERT --`.

![Enter insert mode in vi](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/enter-insert-mode-in-vi.png)

#### 3. Save the text and set owner permissions

The editor reports two lines and 24 bytes written. The first permission change is `chmod 700 ~/materia/estudiante.txt`. The owner gets read, write and execute permissions.

![Save the text and set owner permissions](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/save-the-text-and-set-owner-permissions.png)

#### 4. Compare the group permissions

`chmod 070 ~/materia/estudiante.txt` moves the three permissions to the group bits. The first and last digits are zero. Then `mkdir ~/materia2` prepares the copy destination.

![Compare the group permissions](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/compare-the-group-permissions.png)

#### 5. A missing tilde in the copy destination

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 6. Review cleanup and the first lookup

The recording removes the original test directory. The command `ls -ls ~materia2` fails with `No such file or directory` because the path is missing its slash.

![Review cleanup and the first lookup](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/review-cleanup-and-the-first-lookup.png)

#### 7. The resolved home directory

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](../../labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](../../labs/01-interfaces-users-and-file-permissions/file-permissions/commands.en.txt)

[Module guide](../../labs/01-interfaces-users-and-file-permissions/README.md)

---

[Previous · Ubuntu commands](../00-ubuntu-command-reference/README.md) · [Contents](../../README.md) · [Next · Packages and disks](../02-packages-and-storage/README.md)
