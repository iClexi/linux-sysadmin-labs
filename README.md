<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

I used Ubuntu Server and Rocky Linux to run web services, share storage and automate administration across Linux and Windows. The guides follow the configurations I recorded, including errors and the results of each check.

- [Ubuntu command reference](#ubuntu-terminal)
- [Ubuntu Server, networking and local accounts](#interfaces-users-and-file-permissions)
- [Package management, scheduling and storage](#packages-scheduled-jobs-and-disks)
- [Boot configuration, Bash and SSH](#boot-settings-shell-scripts-and-ssh)
- [Web, mail and print services](#web-mail-and-print-services)
- [Replication and service availability](#file-replication-and-http-failover)
- [File protection and access controls](#file-protection-and-access-controls)
- [File sharing and directory services](#nfs-samba-and-directory-services)
- [Containers and persistent storage](#containers-and-persistent-wordpress)
- [Provisioning and automation](#infrastructure-as-code-and-mixed-fleets)
- [IP telephony with Issabel](#issabel)

<a id="ubuntu-terminal"></a>

## Ubuntu command reference

On an Ubuntu host, `uname -a` identifies the running kernel. `free -h` and `df -h` distinguish memory pressure from a full filesystem. `du -sh *` narrows disk usage down to individual entries in the current directory.

[Command reference](labs/00-ubuntu-command-reference/ubuntu-terminal/commands.en.txt)

<a id="interfaces-users-and-file-permissions"></a>

## Ubuntu Server, networking and local accounts

### Ubuntu Server in VirtualBox

#### 1. Ubuntu Server installation media

Start with the [Ubuntu Server download](https://ubuntu.com/download/server). This VM uses the AMD64 live server ISO for Ubuntu 24.04.2 LTS.

![Ubuntu Server installation media](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-server-installation-media.png)

#### 2. Create the virtual machine

In VirtualBox, select `New` and name the VM. The name in this example is `Ubuntu Server Adrian Lab 1`. VirtualBox identifies Linux and Ubuntu (64-bit).

![Create the virtual machine](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-virtual-machine.png)

#### 3. Choose the storage folder and ISO

Set the VM folder on the drive where the virtual disk will live. Open the ISO selector and choose `ubuntu-24.04.2-live-server-amd64.iso`.

![Choose the storage folder and ISO](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/choose-the-storage-folder-and-iso.png)

#### 4. Check the unattended setup warning

The unattended setup flags the proposed hostname. The manual installation below sets a separate hostname inside Ubuntu.

![Check the unattended setup warning](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/check-the-unattended-setup-warning.png)

#### 5. Use the interactive installer

Select `Skip Unattended Installation`. The wizard now leaves the keyboard, storage and account choices to the Ubuntu installer.

![Use the interactive installer](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/use-the-interactive-installer.png)

#### 6. Allocate memory and processors

Under `Hardware`, assign 2048 MB of memory and two virtual CPUs. EFI stays unchecked in this VM.

![Allocate memory and processors](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/allocate-memory-and-processors.png)

#### 7. Create a VDI disk

Select `Create a Virtual Hard Disk Now`. Use a 25 GB VDI and leave full pre-allocation off. Finish the wizard to create the VM.

![Create a VDI disk](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-a-vdi-disk.png)

#### 8. Locate the NAT adapter

With the VM powered off, open `Settings`, then `Network`. Adapter 1 starts in NAT mode.

![Locate the NAT adapter](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/locate-the-nat-adapter.png)

#### 9. Bridge the VM to the host network

Switch to `Bridged Adapter` and choose the host’s active interface. This setup uses an Intel I211 Gigabit adapter and keeps promiscuous mode at `Deny`.

![Bridge the VM to the host network](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/bridge-the-vm-to-the-host-network.png)

#### 10. Review the VM before booting

The summary shows two processors, the ISO in the optical drive, the VDI on SATA and the bridged adapter. Start this VM.

![Review the VM before booting](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-vm-before-booting.png)

#### 11. Ubuntu installer boot menu

At the GRUB menu, select `Try or Install Ubuntu Server` and press Enter to boot from the ISO.

![Ubuntu installer boot menu](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

#### 12. Detect the virtual disk and interface

The kernel identifies the virtual drive as `sda` and renames the network interface from `eth0` to `enp0s3`. Both names reappear during setup.

![Detect the virtual disk and interface](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/detect-the-virtual-disk-and-interface.png)

#### 13. A kernel trace during startup

The boot messages pause and a kernel trace appears. The lines on screen do not establish the cause.

![A kernel trace during startup](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-kernel-trace-during-startup.png)

#### 14. Keep the VM running

The VirtualBox close dialog opens during the pause. Selecting `Cancel` keeps the guest running so the boot can continue.

![Keep the VM running](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/keep-the-vm-running.png)

#### 15. Resume initialization

Startup resumes. The log reaches filesystem setup, locales and hostname configuration before the installer appears.

![Resume initialization](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/resume-initialization.png)

#### 16. Select the installer language

Use the arrow keys and press Enter. The recording uses `English`, which determines the labels in the following screens.

![Select the installer language](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-installer-language.png)

#### 17. Set the keyboard layout

The layout and variant are both `English (US)`. Choose the layout that matches the keyboard before entering the account password.

![Set the keyboard layout](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/set-the-keyboard-layout.png)

#### 18. Select the server installation

Keep the standard `Ubuntu Server` option selected. The minimized installation and third-party driver search are both unchecked.

![Select the server installation](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-the-server-installation.png)

#### 19. Confirm the DHCP lease

Wait for `enp0s3` to receive a lease. The installer obtains `10.0.0.154/24` before moving on to the proxy screen.

![Confirm the DHCP lease](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-dhcp-lease.png)

#### 20. Leave the proxy field empty

This network uses direct access to the repositories. Leave the proxy address blank and continue.

![Leave the proxy field empty](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/leave-the-proxy-field-empty.png)

#### 21. Test the Ubuntu mirror

The mirror test for `http://do.archive.ubuntu.com/ubuntu/` passes. The installer retrieves the Noble release, updates and backports indexes.

![Test the Ubuntu mirror](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/test-the-ubuntu-mirror.png)

#### 22. Select guided storage with LVM

Choose the entire 25 GB VirtualBox disk and keep LVM enabled. This VM leaves LUKS encryption unchecked.

![Select guided storage with LVM](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/select-guided-storage-with-lvm.png)

#### 23. Review the partition layout

The proposed layout gives `/boot` 2 GB and assigns about 11.5 GB to the root logical volume. The volume group still has about 11.5 GB free.

![Review the partition layout](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-the-partition-layout.png)

#### 24. Confirm the selected disk

Verify that the target is the new, empty virtual disk. `Continue` commits the partition changes and formats the selected volumes.

![Confirm the selected disk](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/confirm-the-selected-disk.png)

#### 25. Create the local account

Set a display name, a server name, a username and a password. The login name is the value under `Pick a username`.

![Create the local account](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/create-the-local-account.png)

#### 26. Defer Ubuntu Pro

Choose `Skip for now` to continue with the standard installation.

![Defer Ubuntu Pro](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/defer-ubuntu-pro.png)

#### 27. Review SSH access

`Install OpenSSH server` remains unchecked at this stage. The first sign-in takes place on the VirtualBox console.

![Review SSH access](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-ssh-access.png)

#### 28. Review optional server packages

The featured snap list includes MicroK8s, Nextcloud and Docker. Continue with the boxes unselected to keep the base system unchanged.

![Review optional server packages](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/review-optional-server-packages.png)

#### 29. Write the disk layout

The installation log shows Curtin creating the virtual disk partitions and the LVM volume group.

![Write the disk layout](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/write-the-disk-layout.png)

#### 30. Install the system packages

The detailed log moves on to unpacking firmware, kernel modules and the Linux kernel image.

![Install the system packages](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/install-the-system-packages.png)

#### 31. A watchdog warning during installation

The system prints `soft lockup - CPU#1 stuck for 25s!`. The next screen reports that installation completed.

![A watchdog warning during installation](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/a-watchdog-warning-during-installation.png)

#### 32. Installation on the virtual disk

The installer reports `Installation complete!`. Return to the installer menu and reboot the VM.

![Installation on the virtual disk](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

#### 33. The CD-ROM unmount warning

At the message `Failed unmounting cdrom.mount - /cdrom`, check that the ISO is detached before pressing Enter. The VM subsequently boots from the virtual disk.

![The CD-ROM unmount warning](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

#### 34. Inspect the shutdown messages

The shutdown log also reports busy loop devices. The VM restarts without a second installation.

![Inspect the shutdown messages](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/inspect-the-shutdown-messages.png)

#### 35. Wait for cloud-init

The console reaches `tty1`. Messages from `cloud-init` appear while Ubuntu finishes setting up the locale.

![Wait for cloud-init](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/wait-for-cloud-init.png)

#### 36. Sign in from the virtual console

Enter the username from the profile screen and the password. The password prompt does not echo the characters.

![Sign in from the virtual console](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/sign-in-from-the-virtual-console.png)

#### 37. First login on Ubuntu 24.04.2 LTS

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

#### 38. Dynamic address on enp0s3

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

### Static addressing with Netplan

#### 1. Identify the two IPv4 addresses

Run `ip a` in the VM console. The first listing shows `10.0.0.200/24` and the secondary DHCP address `10.0.0.154/24` on `enp0s3`. This is why the configuration needs a closer look.

![Identify the two IPv4 addresses](labs/01-interfaces-users-and-file-permissions/netplan/images/identify-the-two-ipv4-addresses.png)

#### 2. Clear the live interface in the VM

The session runs `ip addr flush dev enp0s3` from the VirtualBox console. A new `ip a` shows the link up without an IPv4 address. This step interrupts connections using that interface.

![Clear the live interface in the VM](labs/01-interfaces-users-and-file-permissions/netplan/images/clear-the-live-interface-in-the-vm.png)

#### 3. Check the addresses again

In the next listing both IPv4 addresses appear again. The live interface state and the settings stored in Netplan require separate checks.

![Check the addresses again](labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-addresses-again.png)

#### 4. Specify the device when removing an address

`ip addr del 10.0.0.200/24` returns `"dev" argument is required`. The full command is `ip addr del 10.0.0.200/24 dev enp0s3`.

![Specify the device when removing an address](labs/01-interfaces-users-and-file-permissions/netplan/images/specify-the-device-when-removing-an-address.png)

#### 5. Remove the remaining lease from the test interface

After the first deletion, only the dynamic address remains. The next command is `ip addr del 10.0.0.154/24 dev enp0s3`. The listing below it has no `inet` line for this adapter.

![Remove the remaining lease from the test interface](labs/01-interfaces-users-and-file-permissions/netplan/images/remove-the-remaining-lease-from-the-test-interface.png)

#### 6. Inspect the static configuration

Open `nano /etc/netplan/01-netcfg.yaml`. This file supplies `10.0.0.200/24`, gateway `10.0.0.1` and two DNS servers.

![Inspect the static configuration](labs/01-interfaces-users-and-file-permissions/netplan/images/inspect-the-static-configuration.png)

#### 7. Locate the cloud-init file

The directory contains a second YAML file. Open it with `nano /etc/netplan/50-cloud-init.yaml` to check whether the same interface is configured twice.

![Locate the cloud-init file](labs/01-interfaces-users-and-file-permissions/netplan/images/locate-the-cloud-init-file.png)

#### 8. Find the missing network interface

The draft puts `dhcp4` directly below `ethernets`. The interface name is missing, so the parser cannot associate the setting with `enp0s3`.

![Find the missing network interface](labs/01-interfaces-users-and-file-permissions/netplan/images/find-the-missing-network-interface.png)

#### 9. YAML indentation error

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

#### 10. Add the interface block

Insert `enp0s3:` under `ethernets:`. Align the interface properties at the same indentation level. Here the DNS line still starts too far to the right.

![Add the interface block](labs/01-interfaces-users-and-file-permissions/netplan/images/add-the-interface-block.png)

#### 11. Correct inconsistent indentation

On the second run, `netplan apply` identifies line 7, column 21 with `Invalid YAML: inconsistent indentation`. Align the DNS key with `dhcp4`.

![Correct inconsistent indentation](labs/01-interfaces-users-and-file-permissions/netplan/images/correct-inconsistent-indentation.png)

#### 12. A misspelled DNS key

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

#### 13. Corrected nameserver list

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

#### 14. Check the result with DHCP enabled

The YAML now parses, but `ip a` still lists both addresses. The static settings in one file coexist with `dhcp4: true` in the other.

![Check the result with DHCP enabled](labs/01-interfaces-users-and-file-permissions/netplan/images/check-the-result-with-dhcp-enabled.png)

#### 15. Disable DHCP in the second file

Change `dhcp4` to `false` in `50-cloud-init.yaml`, save the file and run `netplan apply` again from the VM console.

![Disable DHCP in the second file](labs/01-interfaces-users-and-file-permissions/netplan/images/disable-dhcp-in-the-second-file.png)

#### 16. Verify the single address

The listing now contains just `10.0.0.200/24` on `enp0s3`. The dynamic address no longer appears.

![Verify the single address](labs/01-interfaces-users-and-file-permissions/netplan/images/verify-the-single-address.png)

#### 17. Static IP and gateway

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

#### 18. Save the second addressing example

The editor confirms the destination `/etc/netplan/01-netcfg.yaml`. The address in this second example belongs to a different subnet, so its gateway changes as well.

![Save the second addressing example](labs/01-interfaces-users-and-file-permissions/netplan/images/save-the-second-addressing-example.png)

#### 19. Review the gateway and DNS list

The saved file contains `192.168.1.100/24`, `192.168.1.1` and the inline DNS list `[8.8.8.8, 8.8.4.4]`.

![Review the gateway and DNS list](labs/01-interfaces-users-and-file-permissions/netplan/images/review-the-gateway-and-dns-list.png)

#### 20. Separate the remaining warnings

Netplan warns about permissions on `01-netcfg.yaml` and the deprecated `gateway4` setting. These warnings remain visible after the earlier YAML errors have been fixed.

![Separate the remaining warnings](labs/01-interfaces-users-and-file-permissions/netplan/images/separate-the-remaining-warnings.png)

#### 21. Address confirmed on enp0s3

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](labs/01-interfaces-users-and-file-permissions/netplan/commands.en.txt)

### Local users and group membership

#### 1. Create a local test account

From the administrator shell, run `adduser michael`. Ubuntu creates group `michael`, assigns UID 1001 and prepares `/home/michael` from `/etc/skel`.

![Create a local test account](labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-local-test-account.png)

#### 2. Complete the account profile

Enter the new password twice, review the optional profile fields and confirm with `y`. Ubuntu adds the new account to the supplementary group `users`.

![Complete the account profile](labs/01-interfaces-users-and-file-permissions/local-accounts/images/complete-the-account-profile.png)

#### 3. Add the user to sudo and check membership

A trailing backslash leaves the shell waiting for another line. After Ctrl+C, `usermod -aG sudo michael` completes. `id michael` lists `27(sudo)` alongside the original groups.

![Add the user to sudo and check membership](labs/01-interfaces-users-and-file-permissions/local-accounts/images/add-the-user-to-sudo-and-check-membership.png)

#### 4. Create a group and set it as the primary group

Run `groupadd guest` followed by `adduser --ingroup guest adrian`. The account gets UID 1002, primary group `guest` and home directory `/home/adrian`.

![Create a group and set it as the primary group](labs/01-interfaces-users-and-file-permissions/local-accounts/images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirm the second account

The second profile follows the same password and confirmation sequence. Ubuntu adds `adrian` to the supplementary group `users` as well.

![Confirm the second account](labs/01-interfaces-users-and-file-permissions/local-accounts/images/confirm-the-second-account.png)

#### 6. Inspect the guest account

`id adrian` returns `gid=1002(guest)` and `100(users)`. This account does not appear in the `sudo` group.

![Inspect the guest account](labs/01-interfaces-users-and-file-permissions/local-accounts/images/inspect-the-guest-account.png)

#### 7. Correct a misspelled username

During cleanup, `deluser --remove-home adrina` fails because the username is misspelled. The corrected `deluser --remove-home adrian` removes only the temporary account and its home directory.

![Correct a misspelled username](labs/01-interfaces-users-and-file-permissions/local-accounts/images/correct-a-misspelled-username.png)

#### 8. Remove the group and correct the option

After `groupdel guest`, the next command contains `--remove-hombre`. The terminal replies `Unknown option` and lists `--remove-home` as the valid option.

![Remove the group and correct the option](labs/01-interfaces-users-and-file-permissions/local-accounts/images/remove-the-group-and-correct-the-option.png)

#### 9. Removing the temporary account

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](labs/01-interfaces-users-and-file-permissions/local-accounts/commands.en.txt)

### File permissions and home directories

#### 1. Create the directory and open the file

Run `mkdir ~/materia` and open `vi ~/materia/estudiante.txt`. The shell is running as root, so `~` resolves to `/root` in this session.

![Create the directory and open the file](labs/01-interfaces-users-and-file-permissions/file-permissions/images/create-the-directory-and-open-the-file.png)

#### 2. Enter insert mode in vi

Press `i` to edit the file. The lower left corner shows `-- INSERT --`.

![Enter insert mode in vi](labs/01-interfaces-users-and-file-permissions/file-permissions/images/enter-insert-mode-in-vi.png)

#### 3. Save the text and set owner permissions

The editor reports two lines and 24 bytes written. The first permission change is `chmod 700 ~/materia/estudiante.txt`. The owner gets read, write and execute permissions.

![Save the text and set owner permissions](labs/01-interfaces-users-and-file-permissions/file-permissions/images/save-the-text-and-set-owner-permissions.png)

#### 4. Compare the group permissions

`chmod 070 ~/materia/estudiante.txt` moves the three permissions to the group bits. The first and last digits are zero. Then `mkdir ~/materia2` prepares the copy destination.

![Compare the group permissions](labs/01-interfaces-users-and-file-permissions/file-permissions/images/compare-the-group-permissions.png)

#### 5. A missing tilde in the copy destination

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

#### 6. Review cleanup and the first lookup

The recording removes the original test directory. The command `ls -ls ~materia2` fails with `No such file or directory` because the path is missing its slash.

![Review cleanup and the first lookup](labs/01-interfaces-users-and-file-permissions/file-permissions/images/review-cleanup-and-the-first-lookup.png)

#### 7. The resolved home directory

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](labs/01-interfaces-users-and-file-permissions/file-permissions/commands.en.txt)

<a id="packages-scheduled-jobs-and-disks"></a>

## Package management, scheduling and storage

### APT repositories and package upgrades

#### 1. Noble repository returns HTTP 404

`apt update` reaches the Ubuntu mirrors, but the Bashtop PPA returns `404 Not Found` for Noble. The failure is tied to one source.

![Noble repository returns HTTP 404](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

#### 2. Package search after removal

`apt-cache search bashtop` still lists the package even though invoking `bashtop` now gives `command not found`. A search result is not proof of installation.

![Package search after removal](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

#### 3. Removal of the Bashtop PPA

The recording shows `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifies the Noble source and removes its entry.

![Removal of the Bashtop PPA](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

#### 4. Eight updates deferred by phasing

`apt list --upgradable` lists eight packages. `apt upgrade` then says they were deferred due to phasing. This is a separate result from the PPA error.

![Eight updates deferred by phasing](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.en.txt)

### Scheduled jobs with cron and at

#### 1. Daily maintenance at 23:00

The crontab entry `0 23 * * * apt update && apt upgrade -y` schedules the update for 23:00 every day. The second command depends on the first succeeding.

![Daily maintenance at 23:00](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

#### 2. Crontab saved and at installed

The terminal confirms that the new crontab was installed. `apt install at -y` reports that the latest available version of `at` was already present.

![Crontab saved and at installed](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

#### 3. One-time job and execution time

`at now + 1 minute` accepts job 3 and warns that it will use `/bin/sh`. The recording then compares `date` with the scheduled time and runs `ls /tmp`. The cleanup in this VM removes temporary files. Do not replay it on a shared machine.

![One-time job and execution time](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.en.txt)

### Partitioning and mounting an ext4 volume

#### 1. Partition table and ext4 filesystem

The VM reports a new 20 GiB partition. After `fdisk` writes the table, `mkfs.ext4 /dev/sdb1` creates a fresh filesystem. Formatting replaces the contents of the selected partition.

![Partition table and ext4 filesystem](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

#### 2. A file written to the mounted volume

`mount /dev/sdb1 ~/DiscoAdrian` attaches the disk. After `touch AdrianAlcantara.txt`, the listing shows the new file next to `lost+found`.

![A file written to the mounted volume](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

#### 3. The correct unmount command

The history preserves a useful typo. `unmount` failed and `umount ~/DiscoAdrian` was used instead. The last two checks were `mount /dev/sdb1 /mnt` and `ls /mnt`.

![The correct unmount command](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.en.txt)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Boot configuration, Bash and SSH

### GRUB boot menu and timeout

#### 1. Initial boot settings

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

#### 2. Kernel detection and the os-prober warning

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. A twenty-second timeout

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

#### 4. Boot menu after restart

The GRUB menu on the next boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.en.txt)

### Bash backups and network reports

#### 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

#### 2. The archive listing fails

The backup script reports a file, but `tar -tzvf bak_11-06-2025:19:09.tar.gz` fails with `Cannot connect` and status 128. The colon in the name coincides with the point where tar splits the string. This attempt does not verify the archive.

![The archive listing fails](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

#### 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `AdrianSo3` and reports a text file on the desktop.

![A network report on the desktop](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.en.txt)

### Remote administration with OpenSSH

#### 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

#### 2. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

#### 3. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Identity file in PowerShell](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

#### 4. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.en.txt)

<a id="web-mail-and-print-services"></a>

## Web, mail and print services

### Apache and NGINX on the same server

#### 1. Apache virtual host

`a2ensite michaelrobles.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

#### 2. Missing semicolon in the NGINX server block

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. Port 80 already in use

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

#### 4. HTTP response in the Windows terminal

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 5. The NGINX site in the browser

The browser renders the page served on port 8080.

![The NGINX site in the browser](labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Commands](labs/04-web-mail-and-print-services/apache-nginx/commands.en.txt)

### Outgoing mail with Postfix and Gmail

#### 1. SASL password table error

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

#### 2. An extra letter in the parameter name

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 3. Corrected Postfix map

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

#### 4. Relay acceptance

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Commands](labs/04-web-mail-and-print-services/postfix/commands.en.txt)

### Printing to PDF from Windows with CUPS

#### 1. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

#### 2. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

#### 3. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` shows `Microsoft_Word_-_HOLA.docx.pdf`, the output from the Windows print job.

![PDF output on the server](labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Commands](labs/04-web-mail-and-print-services/cups/commands.en.txt)

<a id="file-replication-and-http-failover"></a>

## Replication and service availability

### Directory replication with rsync

#### 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

#### 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `holi@10.0.0.201:/home/holi/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

#### 3. One synchronization per minute

The entry `* * * * * /home/michael20250845/sync.sh` runs the script every minute.

![One synchronization per minute](labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

#### 4. New file on the replica

A second `ls` on the destination shows `adrianmambru.txt` alongside the numbered files. The file had just been created on the source server.

![New file on the replica](labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Commands](labs/05-file-replication-and-http-failover/rsync/commands.en.txt)

### A two-node Heartbeat cluster

#### 1. Node names and heartbeat intervals

In `/etc/ha.d/ha.cf`, `keepalive 2` sets a two-second heartbeat interval. The cluster declares a node unavailable after `deadtime 15`. Both nodes use `enp0s3` and automatic failback is off.

![Node names and heartbeat intervals](labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Shared IP address

The `haresources` entry assigns `IPaddr2::10.0.0.101/24/enp0s3` to the preferred node.

![Shared IP address](labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

#### 3. Replies resume after an interruption

On Windows, `ping -t 10.0.0.101` shows a run of timeouts followed by replies from the same address. The interruption is visible from the client.

![Replies resume after an interruption](labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

#### 4. An unreachable destination in a second test

In a later test, `10.0.0.92` returns `Destination host unreachable`. That address belongs to the system reporting the error. The shared IP remains `10.0.0.101`.

![An unreachable destination in a second test](labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Commands](labs/05-file-replication-and-http-failover/heartbeat/commands.en.txt)

### HTTP failover with Keepalived

#### 1. Apache cannot bind its listening socket

`sudo systemctl start apache2` fails. The service log contains `Address already in use` and `no listening sockets available`. The listener conflict must be resolved before HTTP can be tested.

![Apache cannot bind its listening socket](labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 2. Address on the first host

On the first node, `ip a` lists `10.0.0.200/24` and the secondary address `10.0.0.101/24` on `enp0s3`.

![Address on the first host](labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

#### 3. A failed startup condition

The journal records earlier starts skipped because `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf` was not met. That message concerns the configuration file.

![A failed startup condition](labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

#### 4. Virtual IP on the second host

The second node at `10.0.0.201` now lists `10.0.0.101/24`. The two interface listings document the change in address ownership. An HTTP response would be needed to measure the application’s recovery time.

![Virtual IP on the second host](labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Commands](labs/05-file-replication-and-http-failover/keepalived/commands.en.txt)

<a id="file-protection-and-access-controls"></a>

## File protection and access controls

### File encryption with GnuPG

#### 1. Recipient missing from the keyring

The initial `gpg -e -r michael20250845 secreto.txt` attempt ends with `No public key`. GnuPG cannot select a recipient from that identifier in the local keyring.

![Recipient missing from the keyring](labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

#### 2. The output option in GnuPG

The terminal first rejects `pgp`. Then `gpg` rejects `-0`, the digit zero. The command that specifies an output file uses a lowercase letter o, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![The output option in GnuPG](labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

#### 3. The recovered test file

`ls` shows the input, its encrypted copy and `secretodes.txt`. Running `cat secretodes.txt` displays the recovered test message.

![The recovered test file](labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Commands](labs/06-file-protection-and-access-controls/gnupg/commands.en.txt)

### Linux firewall rules with iptables and UFW

#### 1. Rule numbers after deletion

`sudo iptables -L INPUT -v -n --line-numbers` displays the rule positions. After `sudo iptables -D INPUT 6`, a deletion at position 7 returns `Index of deletion too big`. The next listing shows the updated chain.

![Rule numbers after deletion](labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

#### 2. UFW rules for SSH and FTP

`sudo ufw enable` activates the firewall and enables it at boot. The terminal shows `sudo ufw deny 22/tcp` updating the IPv4 and IPv6 rules, followed by `sudo ufw deny 21/tcp`.

![UFW rules for SSH and FTP](labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 3. FTP connections from Windows

The Windows client runs `ftp 10.0.0.200` several times. The first connection receives a `220` banner, the next attempt times out and the last reaches vsFTPd again.

![FTP connections from Windows](labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Commands](labs/06-file-protection-and-access-controls/iptables-ufw/commands.en.txt)

### Network alerts with Snort

#### 1. Local protocol rules

The local rules distinguish ICMP from TCP traffic on ports 21, 22 and 80. Each rule has its own identifier so the console output can be matched to a protocol.

![Local protocol rules](labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

#### 2. Live ICMP alerts

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` sends alerts to the terminal. The first ICMP entries carry rule ID `1000001`, revision 2.

![Live ICMP alerts](labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

#### 3. HTTP and FTP alerts

The HTTP and FTP tests trigger `1000004` for port 80 and `1000002` for port 21. The messages show which traffic Snort detected.

![HTTP and FTP alerts](labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Commands](labs/06-file-protection-and-access-controls/snort/commands.en.txt)

### Two-factor authentication for SSH

#### 1. PAM module for SSH

The PAM stack for SSH includes `pam_google_authenticator.so` above `@include common-auth`. The recorded line still has `nullok`, so behavior can differ for accounts without a configured factor.

![PAM module for SSH](labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Authentication methods in sshd_config

The SSH daemon configuration shows `UsePAM yes` and `AuthenticationMethods password,keyboard-interactive`.

![Authentication methods in sshd_config](labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Rejected sign-in

An early sign-in attempt returns `Permission denied, please try again`. The message alone does not identify which check failed.

![Rejected sign-in](labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

#### 4. Repeated verification prompt

The Windows SSH client now prompts for a verification code, a password and a code again. The repeated prompt is visible here. This attempt does not show a completed session.

![Repeated verification prompt](labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Commands](labs/06-file-protection-and-access-controls/ssh-mfa/commands.en.txt)

<a id="nfs-samba-and-directory-services"></a>

## File sharing and directory services

### NFS file sharing between Linux systems

#### 1. Brace expansion for test filenames

Escaping the braces treats `Adrian{1..100}.txt` as one literal filename. After `No such file or directory`, `touch Adrian{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](labs/07-nfs-samba-and-directory-services/nfs/images/brace-expansion-for-test-filenames.png)

#### 2. NFS export restricted to one client

The server exports `/home/michael20250845/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](labs/07-nfs-samba-and-directory-services/nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Mounting the share](labs/07-nfs-samba-and-directory-services/nfs/images/mounting-the-share.png)

#### 4. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](labs/07-nfs-samba-and-directory-services/nfs/images/persistent-mount-entry.png)

#### 5. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](labs/07-nfs-samba-and-directory-services/nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Commands](labs/07-nfs-samba-and-directory-services/nfs/commands.en.txt)

### Samba file server for Windows clients

#### 1. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](labs/07-nfs-samba-and-directory-services/samba/images/access-rules-for-os3.png)

#### 2. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](labs/07-nfs-samba-and-directory-services/samba/images/windows-network-error.png)

#### 3. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `adrian81.txt` through `adrian87.txt`.

![The shared folder in File Explorer](labs/07-nfs-samba-and-directory-services/samba/images/the-shared-folder-in-file-explorer.png)

#### 4. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U michael20250845` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](labs/07-nfs-samba-and-directory-services/samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Commands](labs/07-nfs-samba-and-directory-services/samba/commands.en.txt)

### A Samba domain controller for Windows

#### 1. Domain identity

Samba reports the server role as `active directory domain controller`, hostname `dc`, NetBIOS domain `SO3` and DNS domain `so3.inet`.

![Domain identity](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-identity.png)

#### 2. Samba configuration check

`testparm` loads `/etc/samba/smb.conf` successfully and returns `ROLE_ACTIVE_DIRECTORY_DC`. The same output flags legacy cryptography in the compatibility settings.

![Samba configuration check](labs/07-nfs-samba-and-directory-services/domain-controller/images/samba-configuration-check.png)

#### 3. Account selection in Windows

The Windows domain setup dialog shows the account field and the local account type selection.

![Account selection in Windows](labs/07-nfs-samba-and-directory-services/domain-controller/images/account-selection-in-windows.png)

#### 4. Domain session after restart

After restart, `whoami` returns a name prefixed with `so3\`. The prefix identifies the domain of the Windows session.

![Domain session after restart](labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Commands](labs/07-nfs-samba-and-directory-services/domain-controller/commands.en.txt)

<a id="containers-and-persistent-wordpress"></a>

## Containers and persistent storage

### Docker Engine on Ubuntu

#### 1. Docker service on Ubuntu

`sudo systemctl enable --now docker` starts the daemon and enables it at boot. `sudo systemctl status docker` reports `active (running)`.

![Docker service on Ubuntu](labs/08-containers-and-persistent-wordpress/docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Client and server versions

`sudo docker version` reports Docker Engine Community `28.3.2` and API `1.51` on both the client and server.

![Client and server versions](labs/08-containers-and-persistent-wordpress/docker-engine/images/client-and-server-versions.png)

#### 3. NGINX on host port 8888

The `mi-nginx` container uses `nginx:latest` with `-p 8888:80`. The host directory `/home/website` is mounted read-only at `/usr/share/nginx/html`. `sudo docker ps` confirms the running container and port mapping.

![NGINX on host port 8888](labs/08-containers-and-persistent-wordpress/docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Commands](labs/08-containers-and-persistent-wordpress/docker-engine/commands.en.txt)

### Container management with Portainer

#### 1. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](labs/08-containers-and-persistent-wordpress/portainer/images/persistent-portainer-data.png)

#### 2. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](labs/08-containers-and-persistent-wordpress/portainer/images/local-docker-connection.png)

#### 3. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](labs/08-containers-and-persistent-wordpress/portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Commands](labs/08-containers-and-persistent-wordpress/portainer/commands.en.txt)

### WordPress with Docker Compose

#### 1. Permission denied by the Docker API

Compose cannot read the Docker API version and reports `PermissionError(13, 'Permission denied')`.

![Permission denied by the Docker API](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Port conflict on 8000

After `sudo docker-compose up`, the database container `wp_db` is current. WordPress fails to start because `0.0.0.0:8000` is already allocated.

![Port conflict on 8000](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Process ID and container ID

`sudo lsof -i TCP:8000` returns process ID `39202`. Docker rejects `sudo docker stop 39202` with `No such container`. Filtering `docker ps` by `publish=8000` identifies Portainer. The next command, `sudo docker stop a8fa0e30b007`, uses its container ID.

![Process ID and container ID](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/process-id-and-container-id.png)

#### 4. WordPress installation in the browser

The web server now responds with the WordPress language selector.

![WordPress installation in the browser](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 5. The WordPress dashboard

The administrator dashboard loads and identifies the installed version as WordPress `6.8.2`.

![The WordPress dashboard](labs/08-containers-and-persistent-wordpress/wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Commands](labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.en.txt)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Provisioning and automation

### Server administration with Webmin

#### Package installation and access

##### 1. Check the kernel update

The update finishes with `Pending kernel upgrade`. Ubuntu is running `6.8.0-64-generic` and reports `6.8.0-71-generic` as the new kernel. The switch requires a reboot.

![Check the kernel update](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-kernel-update.png)

##### 2. Download the Webmin package

Run `wget https://www.webmin.com/download/deb/webmin-current.deb` from the home directory.

![Download the Webmin package](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/download-the-webmin-package.png)

##### 3. Read the saved filename

The download follows redirects and returns `200 OK`. Wget saves `webmin-current.deb.1` because the original filename already exists.

![Read the saved filename](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-saved-filename.png)

##### 4. Identify the package passed to dpkg

`sudo dpkg -i webmin-current.deb` uses the existing file. The terminal reports that Webmin `2.402` is being unpacked over the same version.

![Identify the package passed to dpkg](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-package-passed-to-dpkg.png)

##### 5. Read the interrupted configuration error

`^C` interrupts the post-installation script. The next command, `sudo apt --fix-broken install -y`, stops because dpkg is pending. APT suggests `sudo dpkg --configure -a`. The recording moves to the browser before showing that command running.

![Read the interrupted configuration error](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-interrupted-configuration-error.png)

##### 6. Open the Webmin sign-in screen

Browse to `https://10.0.0.202:10000` on the private network. The login form identifies the target server before sign-in.

![Open the Webmin sign-in screen](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-webmin-sign-in-screen.png)

##### 7. Verify the host and version

The dashboard identifies Ubuntu Linux `24.04.3` and Webmin `2.402`. The reboot warning remains visible even though the console is accessible.

![Verify the host and version](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-host-and-version.png)

#### Local users and home directories

##### 8. Open the local accounts module

Under **System**, open **Users and Groups**. The local users table lists each login, its user ID and its primary group.

![Open the local accounts module](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-local-accounts-module.png)

##### 9. Read the Unix account database

In a second session use `cat /etc/passwd` to compare the console account list with Webmin.

![Read the Unix account database](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-unix-account-database.png)

##### 10. Establish the starting account list

The list ends with `hola` and `holi`. Their user IDs are `1001` and `1002`.

![Establish the starting account list](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/establish-the-starting-account-list.png)

##### 11. Create the test user holo

Choose **Create a new user**, enter `holo` and leave the ID on automatic. Webmin proposes `1003` and displays `/bin/sh` as the shell.

![Create the test user holo](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-test-user-holo.png)

##### 12. Create the home directory

Under **Upon Creation**, keep home directory creation enabled and submit with **Create**.

![Create the home directory](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-home-directory.png)

##### 13. Verify the new line in passwd

The last entry now contains `holo`, UID `1003`, group ID `100`, home `/home/holo` and shell `/bin/sh`.

![Verify the new line in passwd](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-new-line-in-passwd.png)

##### 14. Select only the test account

Back in **Local Users**, select the row for `holo`. Its group is `users`. The existing accounts remain unchecked.

![Select only the test account](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-only-the-test-account.png)

##### 15. Check the deletion scope

The confirmation dialog lists one selected user and `16 KiB` in its home directory. **Delete Users and Home Directories** removes both the test account and its files.

![Check the deletion scope](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-deletion-scope.png)

##### 16. Confirm that holo is gone

The account list ends at `holi` again. The entry for UID `1003` has disappeared.

![Confirm that holo is gone](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-that-holo-is-gone.png)

#### SSH services and remote access

##### 17. Find all matches for SSH

Open **Bootup and Shutdown** and search for `ssh`. One match is `rescue-ssh.target`. The service and socket have separate rows farther down.

![Find all matches for SSH](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-all-matches-for-ssh.png)

##### 18. Identify the OpenSSH units

`ssh.service` runs the server. `ssh.socket` can start the service on demand. An independent console is important when changing the only remote access path.

![Identify the OpenSSH units](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-openssh-units.png)

##### 19. Stop the selected units

The **Stop** action operates on every checked row. This test temporarily affects new SSH connections to the VM.

![Stop the selected units](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/stop-the-selected-units.png)

##### 20. Read the socket activation warning

The log includes `rescue-ssh.target`, `ssh.service` and `ssh.socket`. The warning says the socket is still active when the service stops. The final line then reports the socket stop.

![Read the socket activation warning](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-socket-activation-warning.png)

##### 21. Try a new session from Windows

In PowerShell, `ssh holi@10.0.0.202` returns to the local prompt without opening a remote shell. There is no error message in this attempt.

![Try a new session from Windows](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/try-a-new-session-from-windows.png)

##### 22. Start the services again

The Webmin results list shows the target, service and socket starting again. Each action ends in `done`.

![Start the services again](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/start-the-services-again.png)

##### 23. Distinguish a rejected login from a stopped service

The new connection reaches the password prompt. After `Permission denied, please try again`, the next attempt displays the Ubuntu welcome message. That response confirms access has returned.

![Distinguish a rejected login from a stopped service](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

#### Static network configuration

##### 24. Inspect the boot-time interface

Open **Network Interfaces** and select **Activated at Boot**. The configured row for `enp0s3` shows `10.0.0.202` with mask `255.255.255.0`.

![Inspect the boot-time interface](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-the-boot-time-interface.png)

##### 25. Check the static IPv4 settings

Open the Ethernet entry and check **Static configuration**. The original address ends in `.202`, with an automatic broadcast of `10.0.0.255`.

![Check the static IPv4 settings](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-static-ipv4-settings.png)

##### 26. Change the last octet

Replace `10.0.0.202` with `10.0.0.201` on the same subnet. The netmask remains `255.255.255.0`.

![Change the last octet](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/change-the-last-octet.png)

##### 27. Verify access on the second address

The recording checks `ssh holi@10.0.0.201` before returning to the save controls. The Ubuntu banner confirms that address answers at this point.

![Verify access on the second address](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-access-on-the-second-address.png)

##### 28. Review save and apply options

Webmin offers **Save** and **Save and Apply**. Applying network changes can interrupt the current browser session.

![Review save and apply options](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-save-and-apply-options.png)

##### 29. Check the address stored for startup

The startup table now lists `10.0.0.201` for `enp0s3`. This table describes boot settings. The active interface can be checked separately under **Active Now**.

![Check the address stored for startup](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-address-stored-for-startup.png)

##### 30. Locate the network apply action

On the network configuration page, **Apply Configuration** reloads the interface and routing settings. The page warns that an incorrect change can disconnect Webmin.

![Locate the network apply action](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-network-apply-action.png)

#### Removing and reinstalling Bashtop

##### 31. Find bashtop in Software Packages

Search for `bashtop` on the **Installed packages** tab. This search checks the local package database.

![Find bashtop in Software Packages](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-bashtop-in-software-packages.png)

##### 32. Read the installed package details

The open Webmin session shows version `0.9.25-1` and an **Uninstall** button. The terminal session is checked separately next.

![Read the installed package details](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-installed-package-details.png)

##### 33. Review the bashtop removal dialog

The demonstration removes `bashtop` before reinstalling it. The confirmation lists up to 24 files. The purge and unused-dependency options remain set to **No**.

![Review the bashtop removal dialog](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-bashtop-removal-dialog.png)

##### 34. Confirm the missing command in the shell

Running `bashtop` here returns `Command 'bashtop' not found`. The shell suggests Snap or APT. The recorded installation uses APT through Webmin.

![Confirm the missing command in the shell](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-missing-command-in-the-shell.png)

##### 35. Choose the APT package source

Open **Install a new package**, select **Package from APT**, enter `bashtop` and choose **Install**.

![Choose the APT package source](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/choose-the-apt-package-source.png)

##### 36. Confirm the package list

Webmin prepares the list and asks for confirmation before installing the package and any required dependencies. Continue with **Install Now**.

![Confirm the package list](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-package-list.png)

##### 37. Watch Webmin invoke APT

The progress log displays `apt-get -y install bashtop`. The first visible configuration line is `Setting up webmin (2.402)`.

![Watch Webmin invoke APT](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/watch-webmin-invoke-apt.png)

##### 38. Review the installation plan

APT lists one new package, `bashtop`. It reports no removals and `255 kB` of additional disk use.

![Review the installation plan](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-installation-plan.png)

##### 39. Read the live monitor

The terminal now displays Bashtop. The monitor separates memory, swap, disks, network activity and running processes.

![Read the live monitor](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-live-monitor.png)

##### 40. Verify the package setup and service notice

The log shows the unpacking and setup of `bashtop`. The deferred restart notice refers to `webmin.service`.

![Verify the package setup and service notice](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-package-setup-and-service-notice.png)

##### 41. Confirm successful installation

Webmin reports one successfully installed package and refreshes the list of available packages.

![Confirm successful installation](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-successful-installation.png)

#### System status and filesystems

##### 42. Confirm the host address after reconnecting

The system information now lists `10.0.0.201`. It also reports six packages with available updates.

![Confirm the host address after reconnecting](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-host-address-after-reconnecting.png)

##### 43. Compare the Webmin dashboard in dark mode

The dark dashboard retains the same host information and shows CPU, memory and storage consumption alongside the pending reboot alert.

![Compare the Webmin dashboard in dark mode](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

##### 44. Locate the administration tools

Expand **Tools** to find **File Manager**, **Terminal** and **Upload and Download**.

![Locate the administration tools](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-administration-tools.png)

##### 45. Review mounted filesystems

The mount list distinguishes the root filesystem, temporary filesystems and virtual memory. Check the mount point and filesystem type together.

![Review mounted filesystems](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-mounted-filesystems.png)

##### 46. Open the filesystem root

In **File Manager**, start at `/` and open `home`. The directory tree on the left tracks the current location.

![Open the filesystem root](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-filesystem-root.png)

#### Editing a file in nano and Webmin

##### 47. Create a file from the terminal

Run `pwd` to confirm `/home/holi` and open a test file with `sudo nano adsa`.

![Create a file from the terminal](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-a-file-from-the-terminal.png)

##### 48. Write the first line in nano

The first line appears in the editor. The filename appears in the top bar.

![Write the first line in nano](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/write-the-first-line-in-nano.png)

##### 49. Confirm the write

Nano displays `Wrote 1 line`. Refresh the directory in Webmin to see the file.

![Confirm the write](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-write.png)

##### 50. Select the file in the home directory

In `/home/holi`, select `adsa`. Both `webmin-current.deb` and the later `webmin-current.deb.1` are visible in the same directory.

![Select the file in the home directory](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-the-file-in-the-home-directory.png)

##### 51. Edit the file in Webmin

Open `adsa` in the built-in text editor and add a line. The tab shows the directory in which it will be saved.

![Edit the file in Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/edit-the-file-in-webmin.png)

##### 52. Save and close the editor

The editor warns about unsaved changes. Select **Save and close** before reading the same file in a terminal.

![Save and close the editor](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/save-and-close-the-editor.png)

##### 53. Compare with GNU nano

GNU nano opens `adsa` and shows the same line entered in Webmin. This checks the saved content from a second interface.

![Compare with GNU nano](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-with-gnu-nano.png)

##### 54. Delete only the temporary file

The confirmation is for `adsa` in `/home/holi`. **Permanently delete** removes that test file from the server.

![Delete only the temporary file](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/delete-only-the-temporary-file.png)

##### 55. Reopen the same path in the shell

Repeat `sudo nano adsa` in the same working directory after deleting the file.

![Reopen the same path in the shell](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/reopen-the-same-path-in-the-shell.png)

##### 56. Recognize a new buffer

Later, nano opens the same name with the status `New File`. An empty editor buffer is different from the saved line shown in the previous check.

![Recognize a new buffer](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/recognize-a-new-buffer.png)

##### 57. Check the directory again

The refreshed file listing no longer includes `adsa`. The two Webmin packages are still present.

![Check the directory again](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-directory-again.png)

#### Running processes and available updates

##### 58. Inspect process memory

In **Running Processes**, select **Memory**. The table identifies the process, owner, memory use and command.

![Inspect process memory](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-process-memory.png)

##### 59. Switch to CPU consumption

Select **CPU** to compare busy processes using the same process IDs and owners. The percentages reflect this sample of the server.

![Switch to CPU consumption](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/switch-to-cpu-consumption.png)

##### 60. Review the available updates

The package update screen shows six selected entries, including `python3-apt` and `snapd`. **Update Selected Packages** opens the version comparison.

![Review the available updates](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-available-updates.png)

##### 61. Compare current and proposed versions

The final screen lists each current and proposed version and offers **Install Now**. The video ends on this confirmation screen, before the result of the upgrade.

![Compare current and proposed versions](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.en.txt)

### Provisioning a DigitalOcean VM with Terraform

#### Ubuntu packages and the HashiCorp repository

##### 1. Refresh the Ubuntu package lists

Run `sudo apt-get update && sudo apt-get upgrade -y`. The output lists the Ubuntu Noble repositories and reports no pending upgrades.

![Refresh the Ubuntu package lists](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/refresh-the-ubuntu-package-lists.png)

##### 2. Install the repository tools

Use `sudo apt-get install -y gnupg software-properties-common curl lsb-release` to prepare APT and identify the Ubuntu release.

![Install the repository tools](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-repository-tools.png)

##### 3. Check the installed dependencies

APT reports that GnuPG, curl and the other tools are already current. It marks the requested packages as manually installed.

![Check the installed dependencies](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-installed-dependencies.png)

##### 4. Add the HashiCorp signing key

Download the public signing key with `curl -fsSL` and use `gpg --dearmor` to write the APT keyring. The following repository entry references that file.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Add the HashiCorp signing key](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/add-the-hashicorp-signing-key.png)

##### 5. Diagnose the package lookup failure

The first `sudo apt-get update && sudo apt-get install -y terraform` ends with `Unable to locate package terraform`. The keyring exists, but the HashiCorp repository has yet to be added to APT.

![Diagnose the package lookup failure](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/diagnose-the-package-lookup-failure.png)

##### 6. Read the Snap confinement warning

`terraform version` initially returns `Command 'terraform' not found`. The suggested `sudo snap install terraform` stops at the classic confinement warning. The installation continues with APT.

![Read the Snap confinement warning](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-snap-confinement-warning.png)

##### 7. Repeat the lookup before adding the source

A second refresh still lists only the Ubuntu sources and returns the same package error. The missing step is the source list entry.

![Repeat the lookup before adding the source](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/repeat-the-lookup-before-adding-the-source.png)

##### 8. Register the signed repository

Use `signed-by` to reference the keyring, resolve the release with `lsb_release -cs` and write the source to `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Register the signed repository](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-signed-repository.png)

##### 9. Confirm the Noble package index

The same APT command now retrieves `noble InRelease` and the `amd64` package list from `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirm the Noble package index](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-noble-package-index.png)

##### 10. Install the Terraform package

APT selects one new package, downloads `terraform` and finishes with `Setting up terraform (1.12.2-1)`.

![Install the Terraform package](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-terraform-package.png)

##### 11. Verify the binary

`terraform version` prints `Terraform v1.12.2` and `linux_amd64`. This is the version used for the deployment.

![Verify the binary](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-binary.png)

##### 12. Verify the Ubuntu codename

`lsb_release -cs` prints `noble` after the message `No LSB modules are available`. The codename matches the APT entry.

![Verify the Ubuntu codename](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-ubuntu-codename.png)

#### DigitalOcean access and SSH credentials

##### 13. Open the DigitalOcean API settings

Under **Applications & API**, open **Tokens**. The table shows the name, scope and usage of existing tokens.

![Open the DigitalOcean API settings](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-the-digitalocean-api-settings.png)

##### 14. Set an expiration period

The new-token form offers a name, an expiration period and a set of permissions. The recorded window shows a 90-day lifetime.

![Set an expiration period](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/set-an-expiration-period.png)

##### 15. Review the selected permissions

The video selects **Full Access**. For a new deployment, limit access to the Droplet and SSH key operations the project actually needs. Do not reuse a credential from a recording.

![Review the selected permissions](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-selected-permissions.png)

##### 16. Keep the token out of source control

The terminal writes `do_token` to a local `terraform.tfvars` file. Its value is masked here. The shell is still in the home directory, which explains the later variable prompt in the project directory.

![Keep the token out of source control](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/keep-the-token-out-of-source-control.png)

#### Project directory and main.tf

##### 17. Generate the SSH key pair

The recorded `ssh-keygen` command produces `id_rsa` and `id_rsa.pub` for this VM. Only the public key goes into the project. Use a unique path if a key already exists.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generate the SSH key pair](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/generate-the-ssh-key-pair.png)

##### 18. Create a working directory for OS3vm

Check the public key with `ls -l`, create `~/terraform/os3vm` and enter it. Copy `/home/holi/.ssh/id_rsa.pub` into that directory. The final `ls` shows the public file.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Create a working directory for OS3vm](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/create-a-working-directory-for-os3vm.png)

##### 19. Open main.tf in nano

In the new directory, open `sudo nano main.tf`. All paths relative to `path.module` now refer to this project.

![Open main.tf in nano](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-main-tf-in-nano.png)

##### 20. Declare the provider and token variable

The configuration selects `digitalocean/digitalocean` with version constraint `~> 2.0`. A separate `do_token` variable supplies the API credential.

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

![Declare the provider and token variable](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/declare-the-provider-and-token-variable.png)

##### 21. Register the public key with DigitalOcean

The provider reads `var.do_token`. The `ansible_controller` resource loads `id_rsa.pub` from the module directory and registers it under the name `ansible-controller`.

```hcl
provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_ssh_key" "ansible_controller" {
  name       = "ansible-controller"
  public_key = file("${path.module}/id_rsa.pub")
}
```

![Register the public key with DigitalOcean](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-public-key-with-digitalocean.png)

##### 22. Define the Droplet

The resource `os3vm` uses Ubuntu 22.04 x64, region `nyc1` and size `s-1vcpu-1gb`. Its SSH key list references the fingerprint of the resource above.

```hcl
resource "digitalocean_droplet" "os3vm" {
  image    = "ubuntu-22-04-x64"
  name     = "OS3vm"
  region   = "nyc1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [digitalocean_ssh_key.ansible_controller.fingerprint]
}
```

![Define the Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/define-the-droplet.png)

##### 23. Expose the assigned address as an output

Name the output `droplet_ip` and reference `digitalocean_droplet.os3vm.ipv4_address`. The SSH command later reads this output directly.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Expose the assigned address as an output](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/expose-the-assigned-address-as-an-output.png)

#### Provider installation and execution plan

##### 24. Initialize the directory

`terraform init` initializes the backend, finds the matching provider versions and starts installing `digitalocean/digitalocean v2.62.0`.

![Initialize the directory](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/initialize-the-directory.png)

##### 25. Check the provider lock file

Initialization records the selected version in `.terraform.lock.hcl`. Terraform then reports that initialization succeeded.

![Check the provider lock file](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-provider-lock-file.png)

##### 26. Run the plan and identify the missing input

`terraform plan` prompts for `var.do_token`. A variable file stored in the parent home directory is not automatically loaded from this working directory.

![Run the plan and identify the missing input](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/run-the-plan-and-identify-the-missing-input.png)

##### 27. Read the planned Droplet attributes

The `+` marks a new resource. Terraform already knows the image, while the assigned address and other provider-generated values remain `known after apply`.

![Read the planned Droplet attributes](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-planned-droplet-attributes.png)

##### 28. Check the second resource

The plan lists `OS3vm` in `nyc1` and a second resource, `digitalocean_ssh_key.ansible_controller`, for the public key.

![Check the second resource](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-second-resource.png)

##### 29. Check the resource count

The plan reports `2 to add, 0 to change, 0 to destroy`. The output address has not yet been assigned.

![Check the resource count](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-resource-count.png)

#### Approval, interruption and provisioning

##### 30. Start an interactive apply

The first execution uses `terraform apply`. It prompts again for the variable because this is a new invocation.

![Start an interactive apply](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/start-an-interactive-apply.png)

##### 31. Inspect the approval prompt

Terraform displays the plan again and asks whether to perform the actions. The prompt accepts `yes` as explicit confirmation.

![Inspect the approval prompt](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-approval-prompt.png)

##### 32. Read the interrupted approval error

The session receives `^C` at the confirmation prompt. Terraform shuts down and reports `Error: error asking for approval: interrupted`.

![Read the interrupted approval error](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-interrupted-approval-error.png)

##### 33. Identify the retry with automatic approval

The recorded retry uses `terraform apply -auto-approve`. This skips the confirmation and can create billable resources. Review the plan first.

![Identify the retry with automatic approval](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

##### 34. Observe the key being created first

The first creation message belongs to `digitalocean_ssh_key.ansible_controller`. The Droplet definition depends on that key's fingerprint.

![Observe the key being created first](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/observe-the-key-being-created-first.png)

##### 35. Verify that both resources completed

The SSH key completes first. After three progress messages, the Droplet finishes in 34 seconds. The final count is `2 added, 0 changed, 0 destroyed`.

![Verify that both resources completed](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-that-both-resources-completed.png)

#### Two Droplets with the same name

##### 36. Read the provisioned machine size

The DigitalOcean project shows two Droplets. The expanded row for `OS3vm` shows Ubuntu 22.04 LTS, one vCPU, 1 GB of memory and a 25 GB disk.

![Read the provisioned machine size](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-provisioned-machine-size.png)

##### 37. Distinguish the two OS3vm entries

Both rows have the display name `OS3vm`. Compare the resource ID and assigned address before acting on a machine with a duplicate name.

![Distinguish the two OS3vm entries](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/distinguish-the-two-os3vm-entries.png)

##### 38. Inspect the selected Droplet's removal screen

The recording opens **Destroy** in the DigitalOcean control panel. This is a manual action outside Terraform and can leave the saved state out of sync.

![Inspect the selected Droplet's removal screen](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

##### 39. Review the irreversible action shown in the recording

The confirmation displays `OS3vm` and warns that all Droplet data will be lost. A matching name alone cannot distinguish the two instances.

![Review the irreversible action shown in the recording](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

##### 40. Count the remaining instances

After the manual action, the project lists one Droplet named `OS3vm`. The following connection test checks the machine reachable through Terraform's output.

![Count the remaining instances](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/count-the-remaining-instances.png)

#### Web console and SSH access

##### 41. Locate Access on the Droplet

The Droplet page opens on **Graphs**. Select **Access** to reach the browser console options.

![Locate Access on the Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/locate-access-on-the-droplet.png)

##### 42. Identify the console launch control

The **Droplet Console** panel identifies `root` as the login and provides **Launch Droplet Console**. This is the panel used for the browser session.

![Identify the console launch control](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-console-launch-control.png)

##### 43. Wait for the browser console

The browser displays `Waiting for console` while establishing the session. The shell becomes available later in the recording.

![Wait for the browser console](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/wait-for-the-browser-console.png)

##### 44. Read the Terraform output

Terraform assigns the address to `droplet_ip`. The address is masked here because the value belongs to the original allocation.

![Read the Terraform output](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-terraform-output.png)

##### 45. Connect using the output value

The shell runs `ssh root@$(terraform output -raw droplet_ip)`. The remote banner identifies Ubuntu `22.04.4 LTS`.

![Connect using the output value](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/connect-using-the-output-value.png)

##### 46. Read the first host confirmation

The SSH client prompts for the new host. After confirmation it records the ED25519 host key. For a new server, verify the fingerprint independently before accepting it.

![Read the first host confirmation](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-first-host-confirmation.png)

##### 47. Confirm the remote prompt in the web console

The browser console now displays `root@OS3vm`. It identifies the same hostname as the SSH session.

![Confirm the remote prompt in the web console](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

##### 48. Return to the Terraform directory

After `logout`, the local shell returns to `~/terraform/os3vm`. Closing SSH leaves the remote machine running.

![Return to the Terraform directory](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-terraform-directory.png)

#### File checks on the remote server

##### 49. Interrupt cat when no file is supplied

In the next remote session, `cat` waits for standard input. `Ctrl+C` returns control to the shell.

![Interrupt cat when no file is supplied](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/interrupt-cat-when-no-file-is-supplied.png)

##### 50. List the remote files

`ls` lists `jj` and `snap`. The file check takes place on `OS3vm`.

![List the remote files](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/list-the-remote-files.png)

##### 51. Inspect the test file with nano

The editor opens `jj`. The asterisk in nano marks an unsaved edit to the file.

![Inspect the test file with nano](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-test-file-with-nano.png)

##### 52. Return to the remote shell

The history shows `sudo nano jj` followed by the `root@OS3vm` prompt. The recording does not show a final Terraform destroy operation.

![Return to the remote shell](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Alternative setup with the Terraform 1.9.8 ZIP](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.en.txt)

### Ansible control node and inventory

Ansible uses an inventory to group the managed hosts. Linux and Windows use different connection settings.

[Video](https://youtu.be/V73lVDKVRG8) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.en.txt)

### Ansible ad hoc commands

#### Prepare the Windows test file

##### 1. Open the Windows user profile

In File Explorer, open the `ansible` profile. The two folders used for this transfer are `Desktop` and `Documents`.

![Open the Windows user profile](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/open-the-windows-user-profile.png)

##### 2. Check the destination before copying

The Documents folder initially contains `archivo1` and `archivo2`. Explorer hides the text file extensions.

![Check the destination before copying](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-destination-before-copying.png)

##### 3. Create a text document

The Windows context menu offers a new text document under **New**. This creates the third empty test file.

![Create a text document](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/create-a-text-document.png)

##### 4. Name the file archivo3

Enter `archivo3` in the rename field. The full filename used by Ansible is `archivo3.txt`.

![Name the file archivo3](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/name-the-file-archivo3.png)

##### 5. Move the new file to the profile folder

Drag the third document to the `ansible` breadcrumb. The tooltip shows that Windows is moving it into the profile directory.

![Move the new file to the profile folder](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-new-file-to-the-profile-folder.png)

##### 6. Find the file in the profile

`archivo3` is now a file alongside the profile subdirectories. Its size is zero bytes, which will match the module result.

![Find the file in the profile](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/find-the-file-in-the-profile.png)

##### 7. Move the file to Desktop

Move the selected text file into `Desktop`. That directory will be the source on the remote Windows host.

![Move the file to Desktop](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-file-to-desktop.png)

##### 8. Verify the source path

Open `Desktop`. All three files appear, including `archivo3`. This is the source the remote module must be able to read.

![Verify the source path](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-source-path.png)

#### Copy within the Windows host with win_copy

##### 9. Identify the initial copy command

The first draft targets `clientwin` with `win_copy`. Both paths still refer to `archivo1.txt`, and `remote_src=yes` tells Ansible to read the source on Windows.

![Identify the initial copy command](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/identify-the-initial-copy-command.png)

##### 10. Change the destination filename

The destination now ends in `Documents/archivo3.txt`. The source still points to the first file, so this is an intermediate edit.

![Change the destination filename](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/change-the-destination-filename.png)

##### 11. Match both paths and run the copy

Both paths now name `archivo3.txt`. The Linux controller asks the Windows host to copy from its own desktop to its Documents folder.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Match both paths and run the copy](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/match-both-paths-and-run-the-copy.png)

##### 12. Read the win_copy result

`clientwin` returns `CHANGED`, `changed: true` and `operation: file_copy`. The result lists both paths and a size of zero bytes.

![Read the win_copy result](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-win-copy-result.png)

##### 13. Check the new copy in Documents

The destination now includes `archivo3`. Its tooltip confirms the text document type and the zero-byte size reported by Ansible.

![Check the new copy in Documents](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-new-copy-in-documents.png)

##### 14. Check that the source remains

Return to `Desktop`. The original `archivo3` is still present after the copy.

![Check that the source remains](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-that-the-source-remains.png)

#### Reboot the managed Linux host

##### 15. Run reboot on client01

Target the Linux inventory host `client01`. The `reboot` module uses `--become` to request the privileges required for the restart.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Run reboot on client01](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/run-reboot-on-client01.png)

##### 16. Observe the console disconnect

During the restart, the DigitalOcean console displays `Console Disconnected`. The Ansible command remains in progress.

![Observe the console disconnect](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/observe-the-console-disconnect.png)

##### 17. Verify the reboot result

Ansible reports `changed: true`, `elapsed: 42` and `rebooted: true`. The module finished after 42 seconds.

![Verify the reboot result](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-reboot-result.png)

##### 18. Reconnect to the Droplet

The browser displays `Connecting to droplet` as the console starts a new session.

![Reconnect to the Droplet](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/reconnect-to-the-droplet.png)

##### 19. Read the connected status

The browser console changes from the connection prompt to `Connected`.

![Read the connected status](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-connected-status.png)

##### 20. Check the shell after the restart

The `root@OS3vm` prompt appears again. The console is available after the managed restart.

![Check the shell after the restart](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/commands.en.txt)

### Ansible playbooks for Windows and Linux

#### Draft the Windows and Linux plays

##### 1. Open the first Windows playbook

On the control node, open `install_notepadadd.yml` in Nano. The ending `add` matters when the file is run later.

```bash
sudo nano install_notepadadd.yml
```

![Open the first Windows playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-first-windows-playbook.png)

##### 2. Choose the Windows group and package

The first draft targets `win`, skips fact gathering and requests `notepadplusplus`. It also sets `become_method: runas`. The module name and privilege settings will change.

![Choose the Windows group and package](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/choose-the-windows-group-and-package.png)

##### 3. Confirm the Windows filename

Press Ctrl+O and review the name before pressing Enter. Nano is saving `install_notepadadd.yml` in the current directory.

![Confirm the Windows filename](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-the-windows-filename.png)

##### 4. Open the Linux playbook

Create a second file in the same shell for the NGINX installation.

```bash
sudo nano install_nginx.yml
```

![Open the Linux playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-linux-playbook.png)

##### 5. Refresh APT on the Linux hosts

Select `hosts: linux` and enable `become` for the play. Its first task updates the package index with `ansible.builtin.apt`.

![Refresh APT on the Linux hosts](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/refresh-apt-on-the-linux-hosts.png)

##### 6. Request the nginx package

In the next APT task, set `name: nginx` and `state: present`. Ansible checks whether the package is already installed.

![Request the nginx package](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/request-the-nginx-package.png)

##### 7. Start NGINX and enable it at boot

The service task uses `state: started` for the current session and `enabled: yes` for future boots.

![Start NGINX and enable it at boot](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/start-nginx-and-enable-it-at-boot.png)

##### 8. Check the write confirmation

Nano reports `Wrote 19 lines`. Exit the editor with Ctrl+X.

![Check the write confirmation](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-write-confirmation.png)

#### Fix the filename and working directory

##### 9. Diagnose the missing playbook

The first run asks for `install_notepadpp.yml`. The editor saved a different filename ending in `add.yml`, so Ansible reports `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Diagnose the missing playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/diagnose-the-missing-playbook.png)

##### 10. Check the playbooks path

The attempt to enter `~/playbooks` returns `No such file or directory`. The working directory is still the home folder.

![Check the playbooks path](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-playbooks-path.png)

##### 11. Create and enter the directory

Use `mkdir -p` and change directories. The prompt switches to `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Create and enter the directory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/create-and-enter-the-directory.png)

##### 12. Read the two copy errors

Both `cp` attempts name the home directory itself as the source. Adding a trailing slash still selects a directory. The required source is one YAML file.

![Read the two copy errors](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-two-copy-errors.png)

##### 13. Correct the editor and extension

The shell rejects `nanop`. The next edit uses `nano` but still ends in `.ym`. Use the full `.yml` suffix in the following step.

![Correct the editor and extension](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/correct-the-editor-and-extension.png)

##### 14. Write the Windows file in place

The command `cat > install_notepadpp.yml << 'EOF'` writes the playbook in the current folder. Finish the input with `EOF` on its own line.

![Write the Windows file in place](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-windows-file-in-place.png)

##### 15. Write the three NGINX tasks

Write `install_nginx.yml` in the same directory. Keep the indentation under `tasks` so that APT updates, package installation and service startup are separate tasks.

```yaml
---
- name: Install and start NGINX on Linux (client01)
  hosts: linux
  become: yes
  tasks:
    - name: Update the APT cache
      ansible.builtin.apt:
        update_cache: yes

    - name: Install the NGINX package
      ansible.builtin.apt:
        name: nginx
        state: present

    - name: Start NGINX and enable it at boot
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

![Write the three NGINX tasks](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-three-nginx-tasks.png)

#### Trace the failed module lookup

##### 16. Locate the unresolved module

The filename now resolves. Ansible stops while parsing the Windows task because it cannot resolve `ansible.windows.win_chocolatey`. The message points to line 6.

![Locate the unresolved module](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-unresolved-module.png)

##### 17. List both files

Run `ls`. Both `install_nginx.yml` and `install_notepadpp.yml` are in `~/playbooks`.

![List both files](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/list-both-files.png)

##### 18. Inspect the saved task

Use `cat` to check the exact module name and the two privilege settings before retrying Windows.

```bash
cat install_notepadpp.yml
```

![Inspect the saved task](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/inspect-the-saved-task.png)

#### Install NGINX on client01

##### 19. Run the Linux playbook

Start the independent NGINX play. The first task gathers host information from `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Run the Linux playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-linux-playbook.png)

##### 20. Verify the managed host responded

`ok: [client01]` confirms fact gathering completed. Ansible can now refresh APT on that host.

![Verify the managed host responded](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-the-managed-host-responded.png)

##### 21. Follow the APT change

The cache update returns `changed`. The next task starts the NGINX installation.

![Follow the APT change](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/follow-the-apt-change.png)

##### 22. Check installation and service state

The package task changes the host. The following service task reports `ok` because the requested state already holds.

![Check installation and service state](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-installation-and-service-state.png)

##### 23. Read the Linux recap

The recap for `client01` shows `ok=4`, `changed=2`, `unreachable=0` and `failed=0`.

![Read the Linux recap](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-linux-recap.png)

##### 24. Verify NGINX on the target

On the Linux client, check the unit directly. The service is enabled and `active (running)`. The process list shows a master and a worker.

```bash
sudo systemctl status nginx
```

![Verify NGINX on the target](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-nginx-on-the-target.png)

#### Resolve the Windows installation errors

##### 25. Separate nano from the filename

The shell treats `nanoinstall_notepadpp.yml` as one command. Insert the missing space to open the file.

```bash
sudo nano install_notepadpp.yml
```

![Separate nano from the filename](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/separate-nano-from-the-filename.png)

##### 26. Switch to the short module name

The edited file declares `collections` and calls `win_chocolatey` by its short name. This worked with the collections installed on this controller. The current fully qualified name is `chocolatey.chocolatey.win_chocolatey`.

![Switch to the short module name](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/switch-to-the-short-module-name.png)

##### 27. Identify the privilege error

Ansible reaches `clientwin` and reports a missing setting for the `become` plugin. The recap shows `failed=1` and `unreachable=0`.

![Identify the privilege error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/identify-the-privilege-error.png)

##### 28. Locate the runas options

In Nano, find `become: yes` and `become_method: runas` under the Windows task. This configuration asks for a separate Windows execution context.

![Locate the runas options](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-runas-options.png)

##### 29. Use the current Windows session

Remove those two lines from the Windows task. The connection account in this demonstration already has permission to install the package.

```yaml
---
- name: Install Notepad++ on Windows (clientwin)
  hosts: win
  gather_facts: no
  collections:
    - ansible.windows

  tasks:
    - name: Install Notepad++ with Chocolatey
      win_chocolatey:
        name: notepadplusplus
        state: present
```

![Use the current Windows session](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/use-the-current-windows-session.png)

##### 30. Save the corrected playbook

Check that Nano still shows `install_notepadpp.yml` and confirm the write.

![Save the corrected playbook](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/save-the-corrected-playbook.png)

#### Verify the Windows deployment

##### 31. Run the corrected Windows play

Run the same command again. The task now reaches the package installation on `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Run the corrected Windows play](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-corrected-windows-play.png)

##### 32. Interpret the Chocolatey warning

The warning says that Chocolatey was missing and was installed during the task. The next line reports `changed: [clientwin]`.

![Interpret the Chocolatey warning](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/interpret-the-chocolatey-warning.png)

##### 33. Confirm Windows completed the play

The Windows recap shows one successful change, no unreachable hosts and no failures.

![Confirm Windows completed the play](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-windows-completed-the-play.png)

##### 34. Find Notepad++ in Windows Search

Type the first letters in Windows Search. Select the Notepad++ application and use **Open**.

![Find Notepad++ in Windows Search](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/find-notepad-in-windows-search.png)

##### 35. Open Notepad++ on Windows

On the Windows VM, open Notepad++. The title bar, editor toolbar and blank `new 1` tab confirm that the application launches.

![Open Notepad++ on Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/commands.en.txt)

<a id="issabel"></a>

## IP telephony with Issabel

The Issabel 5 configuration on Rocky Linux pairs SIP extensions `2221` and `2220`. SIP signaling uses UDP port `5060`. RTP carries the call audio over UDP ports `10000–20000`. The Asterisk console opens with `asterisk -rvvvvv`. The peer list is available through `sip show peers` for chan_sip or `pjsip show endpoints` for PJSIP. A call between the extensions tests routing. The echo service at `*43` checks audio in both directions.

[Configuration and commands](labs/10-issabel-on-rocky-linux/issabel/commands.en.txt)

---

Michael Robles · [MIT License](LICENSE)
