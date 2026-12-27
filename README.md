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

These console captures come from a fresh run on isolated Ubuntu 24.04.5 virtual machines. The working folder is `~/demo`. The volume labeled `demo` is a separate 128 MiB test disk.

### Identify the operating system and its workload

#### 1. Read the Ubuntu release

Read `PRETTY_NAME` and `VERSION_CODENAME`. This guest runs Ubuntu 24.04.5 LTS, code name `noble`.

```bash
cat /etc/os-release | head -n 6
```

![Read the Ubuntu release](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-ubuntu-release.png)

#### 2. Identify the running kernel

`uname` reports the hostname, running kernel and CPU architecture. Here the kernel is `6.8.0-155-generic` on `x86_64`.

```bash
uname -a
```

![Identify the running kernel](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-running-kernel.png)

#### 3. Check the working directory

Start in `/home/ubuntu/demo`. This folder contains two small directories and a test file. The long listing includes hidden entries, owner, group and permissions.

```bash
pwd && ls -la
```

![Check the working directory](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-working-directory.png)

#### 4. Estimate usable memory

Compare `free` with `available`. Linux has 860 MiB free and estimates that applications can use 927 MiB after reclaiming cache. Swap is zero.

```bash
free -h
```

![Estimate usable memory](labs/00-ubuntu-command-reference/ubuntu-terminal/images/estimate-usable-memory.png)

#### 5. Read one sample from top

Run `top` in batch mode for one sample. Read the task count, idle CPU percentage and process columns. Run `top` alone for a live view and press `q` to exit.

```bash
top -b -n 1 | head -n 15
```

![Read one sample from top](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-one-sample-from-top.png)

#### 6. Read the interactive process list

The two CPU meters appear above the process list. Sort with F6, search with F3 and return to the shell with F10.

```bash
htop
```

![Read the interactive process list](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-interactive-process-list.png)

### Measure disk usage and check a test filesystem

#### 7. Find space on the root filesystem

Find the row mounted at `/`. This VM uses 24% of `/dev/vda1` with 5.2 GiB available. The boot volumes have their own rows.

```bash
df -h
```

![Find space on the root filesystem](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-space-on-the-root-filesystem.png)

#### 8. Compare files and directories

From `~/demo`, summarize each visible entry. The folders `config` and `logs` occupy 8 KiB each. The small file `readme.txt` occupies a 4 KiB block.

```bash
du -sh *
```

![Compare files and directories](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-files-and-directories.png)

#### 9. Identify the unmounted test disk

Match type, size, filesystem and mount point. `vda1` is mounted at `/`. The disposable disk `vdb` has an ext4 filesystem and an empty mount point.

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
```

![Identify the unmounted test disk](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-unmounted-test-disk.png)

#### 10. Check ext4 without making changes

Confirm the label `demo` and check only the unmounted test device. `fsck -n` opens it read-only. The result is `clean`. Device names vary between machines.

```bash
sudo blkid /dev/vdb && sudo fsck -n /dev/vdb
```

![Check ext4 without making changes](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-ext4-without-making-changes.png)

### Trace a local SSH connection

#### 11. Find the active interface

The loopback interface `lo` has `127.0.0.1`. The virtual Ethernet interface `enp0s2` is up with address `10.0.2.15/24`.

```bash
ip a
```

![Find the active interface](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-active-interface.png)

#### 12. Interpret the routing table

Traffic for `10.0.2.0/24` uses `enp0s2` and source address `10.0.2.15`. This isolated run has no default route.

```bash
ip route
```

![Interpret the routing table](labs/00-ubuntu-command-reference/ubuntu-terminal/images/interpret-the-routing-table.png)

#### 13. Test the loopback interface

Send three ICMP requests to the guest itself. Three replies and 0% packet loss confirm the local IP stack responds. Internet access needs a separate test.

```bash
ping -c 3 127.0.0.1
```

![Test the loopback interface](labs/00-ubuntu-command-reference/ubuntu-terminal/images/test-the-loopback-interface.png)

#### 14. Locate the SSH listener

Look for `LISTEN` on TCP port 22. The output shows both IPv4 and IPv6 sockets. Remove the display filters after `ss -lntup` to read the complete table.

```bash
sudo ss -lntup | cut -c1-95 | head -n 13
```

![Locate the SSH listener](labs/00-ubuntu-command-reference/ubuntu-terminal/images/locate-the-ssh-listener.png)

#### 15. Match the port to its process

Check the `COMMAND` and `PID` columns next to `*:22 (LISTEN)`. Here systemd initially holds the socket and activates SSH when a connection arrives.

```bash
sudo lsof -i -P -n | head -n 12
```

![Match the port to its process](labs/00-ubuntu-command-reference/ubuntu-terminal/images/match-the-port-to-its-process.png)

#### 16. Connect to TCP port 22

Netcat reports `succeeded` when the local listener accepts a TCP connection. No SSH credentials are supplied in this test.

```bash
nc -zv 127.0.0.1 22
```

![Connect to TCP port 22](labs/00-ubuntu-command-reference/ubuntu-terminal/images/connect-to-tcp-port-22.png)

#### 17. Find the same connection in the journal

The service starts, listens on port 22 and logs `Connection closed by 127.0.0.1`. The local check closed its connection before login.

```bash
sudo journalctl -u ssh -n 6 --no-pager
```

![Find the same connection in the journal](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-same-connection-in-the-journal.png)

#### 18. Compare a refused TCP connection

Repeat the local check on port 8098. Here the result is `Connection refused`. The next check looks for a listener on the same machine.

```bash
nc -zv 127.0.0.1 8098
```

![Compare a refused TCP connection](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-a-refused-tcp-connection.png)

#### 19. Look for a listener on the refused port

The filter for source port 8098 returns the header alone. At the time of the check no local TCP socket was listening on that port.

```bash
ss -ltn 'sport = :8098'
```

![Look for a listener on the refused port](labs/00-ubuntu-command-reference/ubuntu-terminal/images/look-for-a-listener-on-the-refused-port.png)

### Manage a test account and file permissions

#### 20. Check the current identity

The session belongs to `ubuntu` with UID 1000. The group list includes `sudo`, which is needed for the administrative changes below.

```bash
id
```

![Check the current identity](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-current-identity.png)

#### 21. Create the local account

Create `demo-user` with password login disabled. Ubuntu creates its primary group and home directory and copies the files from `/etc/skel`.

```bash
sudo adduser --disabled-password --gecos "" demo-user
```

![Create the local account](labs/00-ubuntu-command-reference/ubuntu-terminal/images/create-the-local-account.png)

#### 22. Read the assigned UID and GID

The account receives UID 1001 and GID 1001. Its supplementary groups include `users`. Check this list before changing memberships.

```bash
id demo-user
```

![Read the assigned UID and GID](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-assigned-uid-and-gid.png)

#### 23. Add one supplementary group

In the isolated VM, append `sudo` with `-aG`. The second command verifies that `users` is still present. A new login is needed to refresh an existing session.

```bash
sudo usermod -aG sudo demo-user && groups demo-user
```

![Add one supplementary group](labs/00-ubuntu-command-reference/ubuntu-terminal/images/add-one-supplementary-group.png)

#### 24. Read the initial mode

The file belongs to `ubuntu:ubuntu`. The mode `-rw-r--r--` lets its owner write while the group and other users can read.

```bash
ls -l readme.txt
```

![Read the initial mode](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-initial-mode.png)

#### 25. Change the owner and group

Run `chown` on the single test file. The following listing shows `demo-user` in both ownership columns with the same permission bits.

```bash
sudo chown demo-user:demo-user readme.txt && ls -l readme.txt
```

![Change the owner and group](labs/00-ubuntu-command-reference/ubuntu-terminal/images/change-the-owner-and-group.png)

#### 26. Check the effect of mode 750

The new mode is `-rwxr-x---`. The owner gets all three permissions, the group can read and execute, and other users get none. The example illustrates the bits on a disposable file.

```bash
sudo chmod 750 readme.txt && ls -l readme.txt
```

![Check the effect of mode 750](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-the-effect-of-mode-750.png)

#### 27. Inspect a script before running it

The demo file starts with `#!/bin/sh` and prints a message. Its initial mode `-rw-r--r--` lacks the execute bit.

```bash
ls -l example.sh && cat example.sh
```

![Inspect a script before running it](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-a-script-before-running-it.png)

#### 28. Give the script mode 755

The owner can now read, write and execute. The group and other users can read and execute. The listing displays `-rwxr-xr-x`.

```bash
chmod 755 example.sh && ls -l example.sh
```

![Give the script mode 755](labs/00-ubuntu-command-reference/ubuntu-terminal/images/give-the-script-mode-755.png)

#### 29. Run the local script

The `./` prefix selects the file in the current folder. The message `Ubuntu demo` confirms the shell ran the file.

```bash
./example.sh
```

![Run the local script](labs/00-ubuntu-command-reference/ubuntu-terminal/images/run-the-local-script.png)

#### 30. Remove temporary administrative access

Remove only the `sudo` membership and run `id` again. The account remains in its primary group and `users`.

```bash
sudo deluser demo-user sudo && id demo-user
```

![Remove temporary administrative access](labs/00-ubuntu-command-reference/ubuntu-terminal/images/remove-temporary-administrative-access.png)

### Check packages and the boot log

#### 31. Audit package state

`dpkg --audit` returns to the prompt with no findings in this guest. If it prints package names, check the reported state before making changes.

```bash
sudo dpkg --audit
```

![Audit package state](labs/00-ubuntu-command-reference/ubuntu-terminal/images/audit-package-state.png)

#### 32. Finish pending package configuration

`dpkg --configure -a` processes unpacked packages that still need configuration. It finished successfully with no output on this clean installation.

```bash
sudo dpkg --configure -a
```

![Finish pending package configuration](labs/00-ubuntu-command-reference/ubuntu-terminal/images/finish-pending-package-configuration.png)

#### 33. Identify the configured repositories

Ubuntu 24.04 stores these entries in `ubuntu.sources`. Look for the base distribution, updates, backports and security suites.

```bash
grep -E '^(Types|URIs|Suites):' /etc/apt/sources.list.d/ubuntu.sources
```

![Identify the configured repositories](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-configured-repositories.png)

#### 34. Inspect package metadata

Use `apt-cache show` to inspect the Bash version, architecture, source and dependencies before planning a change.

```bash
apt-cache show bash | head -n 14
```

![Inspect package metadata](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-package-metadata.png)

#### 35. Compare installed and candidate versions

Read `Installed` and `Candidate` for Bash and Coreutils. Both match the versions in the guest’s cached APT index.

```bash
apt-cache policy bash coreutils
```

![Compare installed and candidate versions](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-installed-and-candidate-versions.png)

#### 36. Preview an APT installation

The `-s` flag asks APT to calculate changes only. Bash is already at the candidate version, so the summary lists zero new packages.

```bash
sudo apt-get -s install bash | tail -n 10
```

![Preview an APT installation](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-an-apt-installation.png)

#### 37. Preview pending upgrades

APT calculates the upgrade using the local package lists. This isolated image reports zero upgrades in the simulation.

```bash
apt-get -s upgrade | tail -n 8
```

![Preview pending upgrades](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-pending-upgrades.png)

#### 38. Check whether dependencies need repair

Run the repair calculation with `-s` first. The zero counts indicate that APT proposed no dependency repairs here.

```bash
apt-get --fix-broken install -s
```

![Check whether dependencies need repair](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-whether-dependencies-need-repair.png)

#### 39. Preview automatic removal

Inspect the proposed removal list before applying any change. This simulation leaves every package in place.

```bash
apt-get autoremove --purge -s
```

![Preview automatic removal](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-automatic-removal.png)

#### 40. Read recent kernel messages

The kernel log includes the ext4 resize of `vda1` during VM initialization. Use the device name to relate this event to the root partition above.

```bash
sudo dmesg | tail -n 9
```

![Read recent kernel messages](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-recent-kernel-messages.png)

#### 41. Read the latest system events

`journalctl -xe` includes explanatory messages. The excerpt records the resources used by `snapd.service` and the opening of a local sudo session.

```bash
sudo journalctl -xe --no-pager | tail -n 9
```

![Read the latest system events](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-the-latest-system-events.png)

#### 42. Identify the current boot

The boot index `0` denotes the current boot. Compare its journal entries with the start time reported by `uptime -s`.

```bash
sudo journalctl --list-boots --no-pager; uptime -s
```

![Identify the current boot](labs/00-ubuntu-command-reference/ubuntu-terminal/images/identify-the-current-boot.png)

#### 43. Locate GRUB recovery settings

The generated menu lives in `/boot/grub/grub.cfg`. The line that would disable recovery entries is commented out in `/etc/default/grub`. The boot menu walkthrough below shows the console view.

```bash
ls /boot/grub; grep -i recovery /etc/default/grub
```

![Locate GRUB recovery settings](labs/00-ubuntu-command-reference/ubuntu-terminal/images/locate-grub-recovery-settings.png)

#### 44. Check for failed systemd units

The list is empty on this guest. When a unit appears here, use `systemctl status` and `journalctl -u` with its name to inspect the failure.

```bash
systemctl --failed --no-pager
```

![Check for failed systemd units](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-for-failed-systemd-units.png)

### Restore missing network utilities on an offline VM

#### 45. Check which tools are available

The shell resolves `htop`, `ss`, `ip` and `lsof`. The requested `netstat` and `ifconfig` paths are absent.

```bash
command -v htop netstat ifconfig ss ip lsof
```

![Check which tools are available](labs/00-ubuntu-command-reference/ubuntu-terminal/images/check-which-tools-are-available.png)

#### 46. Reproduce the ifconfig error

Running `ifconfig` returns `command not found`. The earlier `ip a` command still works on this installation.

```bash
ifconfig
```

![Reproduce the ifconfig error](labs/00-ubuntu-command-reference/ubuntu-terminal/images/reproduce-the-ifconfig-error.png)

#### 47. Reproduce the netstat error

The second utility fails in the same way. Both commands belong to the Ubuntu `net-tools` package.

```bash
netstat -tulnp
```

![Reproduce the netstat error](labs/00-ubuntu-command-reference/ubuntu-terminal/images/reproduce-the-netstat-error.png)

#### 48. Find the net-tools candidate

The package index lists `Installed: (none)` and candidate `2.10-0.1ubuntu4.4` for `net-tools`. The test VM received the official AMD64 package on read-only media.

```bash
apt-cache policy htop net-tools tree
```

![Find the net-tools candidate](labs/00-ubuntu-command-reference/ubuntu-terminal/images/find-the-net-tools-candidate.png)

#### 49. Compare the package checksum

Compare the downloaded package’s SHA-256 with the candidate in the trusted APT index. The two values match for this exact build.

```bash
sha256sum net-tools*.deb; apt-cache show net-tools | grep -m 1 SHA256
```

![Compare the package checksum](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-the-package-checksum.png)

#### 50. Simulate the local package installation

APT proposes one new package and no removals. A simulation checks the package plan before fetching the file.

```bash
sudo apt-get -s install ./net-tools*.deb | tail -n 9
```

![Simulate the local package installation](labs/00-ubuntu-command-reference/ubuntu-terminal/images/simulate-the-local-package-installation.png)

#### 51. Trace the local package read failure

The actual installation reports `Permission denied` for the package under `/home/ubuntu/demo`. The progress lines alone cannot confirm success.

```bash
sudo apt-get install ./net-tools*.deb | tail -n 8
```

![Trace the local package read failure](labs/00-ubuntu-command-reference/ubuntu-terminal/images/trace-the-local-package-read-failure.png)

#### 52. Verify the failed installation

`dpkg-query` still finds no installed `net-tools` package. Check the path before trying again.

```bash
dpkg-query -W net-tools; command -v ifconfig netstat
```

![Verify the failed installation](labs/00-ubuntu-command-reference/ubuntu-terminal/images/verify-the-failed-installation.png)

#### 53. Inspect permissions along the path

In a fresh copy of the same VM, `namei` shows the parent directory `/home/ubuntu` has mode `drwxr-x---`. Other users cannot traverse it even though the file itself is readable.

```bash
namei -l "$PWD"/net-tools*.deb
```

![Inspect permissions along the path](labs/00-ubuntu-command-reference/ubuntu-terminal/images/inspect-permissions-along-the-path.png)

#### 54. Test access as the APT user

Test read access as `_apt`. The printed status `1` confirms the file is inaccessible to that account at its original location.

```bash
sudo -u _apt test -r "$PWD"/net-tools*.deb; echo $?
```

![Test access as the APT user](labs/00-ubuntu-command-reference/ubuntu-terminal/images/test-access-as-the-apt-user.png)

#### 55. Place the verified package in the APT cache

Copy the verified file with mode 644 to APT’s archive cache. This leaves the home directory permissions unchanged.

```bash
sudo install -m 644 net-tools*.deb /var/cache/apt/archives/
```

![Place the verified package in the APT cache](labs/00-ubuntu-command-reference/ubuntu-terminal/images/place-the-verified-package-in-the-apt-cache.png)

#### 56. Confirm the cached file

The cache listing shows the package owned by `root:root` and readable by other accounts.

```bash
ls -l /var/cache/apt/archives/net-tools*.deb
```

![Confirm the cached file](labs/00-ubuntu-command-reference/ubuntu-terminal/images/confirm-the-cached-file.png)

#### 57. Repeat the read test

The same read check against the cached copy returns `0`. The APT account can now access it.

```bash
sudo -u _apt test -r /var/cache/apt/archives/net-tools*.deb; echo $?
```

![Repeat the read test](labs/00-ubuntu-command-reference/ubuntu-terminal/images/repeat-the-read-test.png)

#### 58. Install from the local cache

`--no-download` keeps the installation offline. A warning mentions the noninteractive input stream. The log then shows unpacking, `Setting up net-tools` and completion of the package triggers.

```bash
sudo apt-get --no-download install -y net-tools
```

![Install from the local cache](labs/00-ubuntu-command-reference/ubuntu-terminal/images/install-from-the-local-cache.png)

#### 59. Confirm both executable paths

The installed version matches the candidate. The commands now resolve to `/usr/sbin/ifconfig` and `/usr/bin/netstat`.

```bash
dpkg-query -W net-tools; command -v ifconfig netstat
```

![Confirm both executable paths](labs/00-ubuntu-command-reference/ubuntu-terminal/images/confirm-both-executable-paths.png)

#### 60. Read interface counters with ifconfig

The interface `enp0s2` now appears with IPv4 address `10.0.2.15`, its netmask and transmit and receive counters.

```bash
ifconfig enp0s2
```

![Read interface counters with ifconfig](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-interface-counters-with-ifconfig.png)

#### 61. Read listening ports with netstat

Compare the TCP and UDP rows with the earlier `ss` output. Both show the SSH listener on port 22.

```bash
sudo netstat -tulnp
```

![Read listening ports with netstat](labs/00-ubuntu-command-reference/ubuntu-terminal/images/read-listening-ports-with-netstat.png)

#### 62. Preview removing the package

The simulation prints `Remv net-tools`. A normal removal can retain configuration files managed by the package.

```bash
apt-get -s remove net-tools | tail -n 8
```

![Preview removing the package](labs/00-ubuntu-command-reference/ubuntu-terminal/images/preview-removing-the-package.png)

#### 63. Compare removal with purge

The purge simulation lists `Purg net-tools`. A purge would also remove package-managed configuration files. Both previews used `-s`, so the utilities remain installed.

```bash
apt-get -s purge net-tools | tail -n 8
```

![Compare removal with purge](labs/00-ubuntu-command-reference/ubuntu-terminal/images/compare-removal-with-purge.png)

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

#### Controller packages and Python

##### 1. Refresh the controller packages

In the Ubuntu controller session, refresh the package index. The terminal lists the Noble repositories and their update channels.

```bash
sudo apt update && sudo apt upgrade -y
```

![Refresh the controller packages](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/refresh-the-controller-packages.png)

##### 2. Read the phased upgrade result

Seven packages are upgradable. APT defers them because of phased rollout. It then checks Ansible and pip.

![Read the phased upgrade result](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-phased-upgrade-result.png)

##### 3. Check the Ansible package and dependencies

The Ubuntu package `ansible` is already current. APT lists nine packages to install, including `python3-pip` and its dependencies.

```bash
sudo apt install -y ansible python3-pip
```

![Check the Ansible package and dependencies](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-package-and-dependencies.png)

##### 4. Confirm pip setup

The package log shows `Setting up python3-pip`. The kernel check also reports that the running kernel is up to date.

![Confirm pip setup](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-pip-setup.png)

##### 5. Recognize the managed Python error

The recorded `pip3` attempt to install `pywinrm` stops with `externally-managed-environment`. The system Python belongs to Ubuntu’s package manager.

![Recognize the managed Python error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-managed-python-error.png)

##### 6. Read the virtual environment alternative

The message describes a separate Python environment for packages outside the distribution. Here Ubuntu already provides a WinRM package.

![Read the virtual environment alternative](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-virtual-environment-alternative.png)

##### 7. Use the Ubuntu WinRM package

APT confirms that `python3-winrm` version `0.4.3-2` is installed and marks it as manually installed.

```bash
sudo apt install -y python3-winrm
```

![Use the Ubuntu WinRM package](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/use-the-ubuntu-winrm-package.png)

##### 8. Interpret the missing version attribute

The import succeeds. Reading `winrm.__version__` raises `AttributeError` because this module does not expose that attribute. The package version appears in the preceding APT output.

```bash
python3 -c "import winrm; print(winrm.__version__)"
```

![Interpret the missing version attribute](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/interpret-the-missing-version-attribute.png)

#### SSH identity and Ansible version

##### 9. Identify the existing key path

The SSH key tool targets `~/.ssh/id_rsa`. The next prompt matters because this controller already has a key at that path.

![Identify the existing key path](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-key-path.png)

##### 10. Keep the original SSH key

When asked `Overwrite (y/n)?`, the answer is `n`. The existing identity remains in place.

![Keep the original SSH key](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/keep-the-original-ssh-key.png)

##### 11. Check the Ansible runtime

The CLI reports `ansible [core 2.16.3]` with Python 3.12.3. The Ubuntu package version and the core runtime version identify different components.

```bash
ansible --version
```

![Check the Ansible runtime](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-runtime.png)

##### 12. Recognize the clear typo

The shell cannot find `cleazr` and suggests `clear`. Correct the spelling to clear the terminal.

![Recognize the clear typo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-clear-typo.png)

#### SSH login and Ubuntu upgrades

##### 13. Diagnose an empty SSH hostname

There is a space after `root@`. SSH treats the first argument as an empty hostname and fails before authentication. Keep the username and address together as `user@host`.

![Diagnose an empty SSH hostname](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/diagnose-an-empty-ssh-hostname.png)

##### 14. Retry the local controller login

The PowerShell session targets `holi@10.0.0.201`. SSH returns `Permission denied, please try again` and prompts again for credentials.

```powershell
ssh holi@10.0.0.201
```

![Retry the local controller login](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-the-local-controller-login.png)

##### 15. Verify the address after login

After authentication, the Ubuntu banner identifies the interface `enp0s3` and the local IPv4 address `10.0.0.201`.

![Verify the address after login](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-address-after-login.png)

##### 16. Open the remote Ubuntu session

The corrected SSH destination is a single argument. The remote banner reports Ubuntu 22.04.5 LTS and kernel `5.15.0-113-generic`.

```bash
ssh root@<SERVER_IP>
```

![Open the remote Ubuntu session](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-remote-ubuntu-session.png)

##### 17. Follow package unpacking

On the remote machine the upgrade is already unpacking packages. The progress line distinguishes this from the controller’s deferred upgrades.

![Follow package unpacking](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-package-unpacking.png)

##### 18. Identify the new kernel packages

The package manager unpacks headers and modules for `5.15.0-151`. The version currently running changes only after booting that kernel.

![Identify the new kernel packages](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-new-kernel-packages.png)

##### 19. Read the dpkg directory warning

`dpkg` cannot delete a nonempty service override directory. Package processing continues with the following entries.

![Read the dpkg directory warning](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-dpkg-directory-warning.png)

#### OpenSSH configuration and kernel update

##### 20. Review the local sshd configuration

OpenSSH detects local changes to `/etc/ssh/sshd_config`. Initially, the dialog highlights the option to keep the installed file.

![Review the local sshd configuration](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-local-sshd-configuration.png)

##### 21. Locate the comparison options

Use the arrow keys to review the comparison choices. Before replacing remote SSH settings, check any local rules needed to reconnect and keep the current session open.

![Locate the comparison options](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-comparison-options.png)

##### 22. Identify the selected OpenSSH version

The selection returns to the package maintainer’s version. The package log below confirms what happened to the file.

![Identify the selected OpenSSH version](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-selected-openssh-version.png)

##### 23. Separate the EFI warning from the SSH change

GRUB warns that EFI variables cannot be set. The installer finishes and OpenSSH reports replacing `sshd_config`. Check console access before a remote reboot when a bootloader warning appears.

![Separate the EFI warning from the SSH change](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-efi-warning-from-the-ssh-change.png)

##### 24. Confirm the managed Linux user

The account entry for `ansible` shows UID and GID 1000, home directory `/home/ansible` and shell `/bin/bash`.

![Confirm the managed Linux user](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-managed-linux-user.png)

##### 25. Check the kernel links

During setup the installer updates the `vmlinuz` and `initrd.img` links to version `5.15.0-151-generic`.

![Check the kernel links](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-kernel-links.png)

##### 26. Read the GRUB detection results

GRUB detects both Linux images. The `os-prober` warning concerns discovery of other bootable systems. Generation completes with `done`.

![Read the GRUB detection results](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-grub-detection-results.png)

##### 27. Check the restart summary

The update lists service restarts and returns control to the `root@OS3vm` prompt.

![Check the restart summary](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-restart-summary.png)

#### Public key login for the managed account

##### 28. Recognize prose pasted into PowerShell

PowerShell interprets the first word of a note as a command. `CommandNotFoundException` points to `Crea`. Only the command lines belong in the shell.

![Recognize prose pasted into PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-prose-pasted-into-powershell.png)

##### 29. Select the public key for the Linux client

From the controller, `ssh-copy-id` targets the `ansible` account. The source path ends in `.pub`. Keep the private key on the controller.

```bash
ssh-copy-id -i ~/.ssh/id_rsa.pub ansible@<LINUX_CLIENT_IP>
```

![Select the public key for the Linux client](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-the-public-key-for-the-linux-client.png)

##### 30. Read the duplicate key warning

The remote account already contains this public key. `ssh-copy-id` skips it and returns to the prompt without adding another copy.

![Read the duplicate key warning](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-key-warning.png)

##### 31. Identify the firewall change

The VM console reports that UFW stopped and was disabled at startup. This broad change affects every service. For a permanent setup, restrict SSH to the controller and keep firewall filtering active.

![Identify the firewall change](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-firewall-change.png)

##### 32. Check SSH public key authentication

The verbose session reports `Authenticated` using `publickey` on port 22. This verifies the key already present on the server.

![Check SSH public key authentication](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-ssh-public-key-authentication.png)

##### 33. Verify the remote account prompt

The remote prompt now reads `ansible@OS3vm`. The surrounding debug messages belong to the SSH client.

![Verify the remote account prompt](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-remote-account-prompt.png)

##### 34. Review the session close

When the session exits, the SSH client prints its final channel messages and returns control to the local terminal.

![Review the session close](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-session-close.png)

##### 35. Identify the host placeholder

A pasted example still contains `<IP_CLIENT_LINUX>`. Replace the bracketed text with the actual inventory address before connecting.

![Identify the host placeholder](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-host-placeholder.png)

##### 36. Connect as the automation account

The next connection uses `ssh ansible@…` directly. The remote machine accepts the existing key.

```bash
ssh ansible@<LINUX_CLIENT_IP>
```

![Connect as the automation account](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/connect-as-the-automation-account.png)

##### 37. Confirm the Ubuntu greeting

The remote Ubuntu welcome message confirms that SSH opens a new session after the configuration change.

![Confirm the Ubuntu greeting](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-ubuntu-greeting.png)

#### Locate Windows features

##### 38. Find Windows Settings search

On the Windows VM, open Settings and locate the search field above the categories.

![Find Windows Settings search](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/find-windows-settings-search.png)

##### 39. Search for the app settings

Enter the beginning of the local name for Applications. The next screen shows where the category appears in the list.

![Search for the app settings](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/search-for-the-app-settings.png)

##### 40. Select Apps

Choose the category that includes installed apps, default apps and optional features.

![Select Apps](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-apps.png)

##### 41. Identify the default apps page

Windows opens the default app settings. Select **Apps & features** in the left pane to reach the installed software list.

![Identify the default apps page](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-default-apps-page.png)

##### 42. Locate optional features

On this Windows build, **Optional features** appears above the filter for installed apps. The banner also identifies settings managed by the organization.

![Locate optional features](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-optional-features.png)

##### 43. Follow the Control Panel link

Scroll to related settings and open **Programs and Features**.

![Follow the Control Panel link](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-control-panel-link.png)

##### 44. Review installed desktop software

Control Panel lists installed programs. Windows capabilities such as OpenSSH also have a separate status query in PowerShell.

![Review installed desktop software](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-installed-desktop-software.png)

##### 45. Check the OpenSSH search result

The installed-apps filter returns no match for `openss`. Check the Windows capabilities directly before deciding which component is missing.

![Check the OpenSSH search result](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-openssh-search-result.png)

#### Administrative shell and keyboard settings

##### 46. Open the Windows administrative menu

Use Win+X to find **Windows PowerShell (Admin)**.

![Open the Windows administrative menu](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-administrative-menu.png)

##### 47. Confirm the elevated shell

The title bar identifies the administrator session. PowerShell opens under `C:\Windows\system32`.

![Confirm the elevated shell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-elevated-shell.png)

##### 48. Locate the keyboard options

Windows Search shows the on-screen keyboard and links to language and keyboard settings.

![Locate the keyboard options](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-keyboard-options.png)

##### 49. Open the language selector

In Language settings, choose the option to add a language. Windows opens a searchable list.

![Open the language selector](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-language-selector.png)

##### 50. Select English (United States)

Choose the US English entry and continue to its optional components.

![Select English (United States)](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-english-united-states.png)

##### 51. Review language features

The language pack is checked. The option to make it the Windows display language is left unchecked.

![Review language features](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-language-features.png)

##### 52. Confirm the preferred languages

Both Spanish and US English appear in the preferred languages list. Return to the administrative terminal.

![Confirm the preferred languages](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-preferred-languages.png)

#### Diagnose the missing sshd service

##### 53. Compare OpenSSH client and server state

The query returns `Installed` for the client and `NotPresent` for the server. The client makes outbound SSH connections. The server accepts incoming ones.

```powershell
Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH*'
```

![Compare OpenSSH client and server state](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-openssh-client-and-server-state.png)

##### 54. Request the server capability

The installation command returns `Online: True` and `RestartNeeded: False`. A separate service check follows.

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

![Request the server capability](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/request-the-server-capability.png)

##### 55. Check whether sshd exists

`Get-Service` cannot find a service named `sshd`. The preceding installation response did not establish that the service was available.

```powershell
Get-Service sshd
```

![Check whether sshd exists](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-whether-sshd-exists.png)

##### 56. Read the failed sshd startup

The start request fails with `NoServiceFoundForGivenName`. There is no registered service by that name at this point.

```powershell
Start-Service sshd
```

![Read the failed sshd startup](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-failed-sshd-startup.png)

##### 57. Compare both service names

Trying `ssh` and then `sshd` again produces the same error. The executable for outgoing SSH and the server service have different roles.

![Compare both service names](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-service-names.png)

##### 58. Look for the service installation script

The PowerShell search looks under System32 for a file called `install-sshd.ps1`.

```powershell
Get-ChildItem -Path 'C:\Windows\System32' -Filter install-sshd.ps1 -Recurse
```

![Look for the service installation script](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/look-for-the-service-installation-script.png)

##### 59. Identify the access denied path

The recursive search encounters the protected `LogFiles\WMI\RtBackup` directory. Access denied applies to that folder, so the search is incomplete.

![Identify the access denied path](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-access-denied-path.png)

#### Historical OpenSSH installer shown in the recording

##### 60. Recognize the historical setup wizard

The recording switches to a separate OpenSSH for Windows 3.8.1p1-1 installer. This obsolete build is shown for context. For a current system, use [Microsoft’s supported OpenSSH installation](https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh_install_firstuse).

![Recognize the historical setup wizard](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-historical-setup-wizard.png)

##### 61. Identify the legacy license page

The license page belongs to the separate installer. Windows optional features use a different setup flow.

![Identify the legacy license page](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-license-page.png)

##### 62. Check which installer components are selected

The wizard lists shared tools, client, server and Start menu shortcuts.

![Check which installer components are selected](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-which-installer-components-are-selected.png)

##### 63. Identify the legacy destination

The destination is under `Program Files (x86)`, which explains the path shown later in File Explorer.

![Identify the legacy destination](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-destination.png)

##### 64. Check the shortcut folder

The next screen names the Start menu folder for OpenSSH for Windows.

![Check the shortcut folder](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-shortcut-folder.png)

##### 65. Follow the installer progress

The progress dialog shows host key generation. The view contains only the operation and destination filename.

![Follow the installer progress](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-installer-progress.png)

##### 66. Read the legacy account warning

The installer warns that its own account file needs configuration. This warning belongs to the historical package.

![Read the legacy account warning](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-legacy-account-warning.png)

##### 67. Distinguish setup completion from a service test

The wizard reaches **Finish**. An incoming SSH connection would still be needed to verify this server independently.

![Distinguish setup completion from a service test](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-setup-completion-from-a-service-test.png)

##### 68. Open the Windows system drive

From **This PC**, locate the system volume `C:`.

![Open the Windows system drive](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-system-drive.png)

##### 69. Locate the OpenSSH configuration directory

In the legacy OpenSSH installation, select `etc` alongside `bin` and `docs`.

![Locate the OpenSSH configuration directory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-openssh-configuration-directory.png)

##### 70. Compare ssh_config and sshd_config

The directory lists `ssh_config` for client settings and `sshd_config` for server settings. No host key contents are needed.

![Compare ssh_config and sshd_config](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-ssh-config-and-sshd-config.png)

#### Outbound SSH from Windows to Ubuntu

##### 71. Review the Linux host identity

From Windows, SSH connects outward to `10.0.0.201`. Verify the host fingerprint through a trusted channel before accepting it. The prompt then requests authentication.

![Review the Linux host identity](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-linux-host-identity.png)

##### 72. Identify the interrupted login

The first login attempt returns to the PowerShell prompt. The `^C` entries show interruptions before the next connection.

![Identify the interrupted login](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-interrupted-login.png)

##### 73. Retry SSH from PowerShell

Run the client again with the controller account `holi` and the private address.

```powershell
ssh holi@10.0.0.201
```

![Retry SSH from PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-ssh-from-powershell.png)

##### 74. Verify the controller release

The remote welcome banner reports Ubuntu 24.04.3 LTS. This successful session tests the Windows SSH client and the Linux SSH server.

![Verify the controller release](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-controller-release.png)

##### 75. Locate the controller public key

The Linux shell reads the file with the `.pub` extension. The screenshot ends at the command to keep key material out of the guide.

```bash
cat ~/.ssh/id_rsa.pub
```

![Locate the controller public key](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-controller-public-key.png)

#### Local Windows account and SSH directory

##### 76. Create the Windows automation account

Back in PowerShell, Windows confirms creation of the local `ansible` account. Use an interactive password prompt to avoid placing a credential on the command line.

```powershell
net user ansible * /add
```

![Create the Windows automation account](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/create-the-windows-automation-account.png)

##### 77. Check the local group change

The lab adds the account to the local Administrators group and Windows reports success. For a permanent environment, grant only the permissions required by its tasks.

```powershell
net localgroup Administradores ansible /add
```

![Check the local group change](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-local-group-change.png)

##### 78. Spot the relative path in PowerShell

The command starts with `C\Users` and omits the colon after `C`. PowerShell creates `.ssh` under `C:\Windows\system32\C\Users\ansible`. Check the printed parent directory.

![Spot the relative path in PowerShell](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-relative-path-in-powershell.png)

##### 79. Compare the absolute path in Notepad

The Notepad command uses `C:\Users\ansible\.ssh\authorized_keys`. This is a different path from the folder just created.

```powershell
notepad C:\Users\ansible\.ssh\authorized_keys
```

![Compare the absolute path in Notepad](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-absolute-path-in-notepad.png)

##### 80. Read the path error

Windows cannot find the specified path. Check the parent folder before creating an authorized keys file.

![Read the path error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-path-error.png)

##### 81. Locate the unexpected C directory

The Save As dialog is in `System32`. The list contains a folder named `C`, consistent with the earlier relative path.

![Locate the unexpected C directory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-unexpected-c-directory.png)

##### 82. Inspect the program folder

The OpenSSH installation is under Program Files. Per-user key files belong to a separate location determined by the account and server configuration.

![Inspect the program folder](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-program-folder.png)

##### 83. Catch the repeated directory typo

The next command still omits the drive colon. For an absolute Windows path, the drive prefix must be `C:\`.

![Catch the repeated directory typo](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/catch-the-repeated-directory-typo.png)

##### 84. Check the actual Windows profiles

The Users directory shows only the public and existing desktop profiles. The recording then switches to WinRM for Windows management.

![Check the actual Windows profiles](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-actual-windows-profiles.png)

#### WinRM, firewall state and local checks

##### 85. Prepare the WinRM configuration

The controller holds the commands in `cdf.txt`. They target the Windows terminal. The recording uses an isolated lab with HTTP. Use a protected transport such as HTTPS with certificate validation for a production environment.

![Prepare the WinRM configuration](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/prepare-the-winrm-configuration.png)

##### 86. Start WinRM configuration in Windows

After leaving SSH, return to the elevated PowerShell window and initialize the WinRM service.

```powershell
winrm quickconfig -q
```

![Start WinRM configuration in Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/start-winrm-configuration-in-windows.png)

##### 87. Check service startup

The output reports a delayed automatic startup type and confirms the WinRM service has started.

![Check service startup](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-service-startup.png)

##### 88. Separate the firewall result from command errors

The firewall exception is enabled. Two subsequent operations report `Invalid use of command line`. A successful service start does not verify those settings.

![Separate the firewall result from command errors](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-firewall-result-from-command-errors.png)

##### 89. Check the inbound rule

The rule is named `WinRM HTTP`, enabled and set to allow inbound traffic. Its profile is `Any`. Restrict access to authorized controllers on a managed network.

![Check the inbound rule](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inbound-rule.png)

##### 90. Identify the existing account and membership

Windows reports that the account already exists. System error 1378 separately confirms it is already a member of the selected group.

![Identify the existing account and membership](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-account-and-membership.png)

##### 91. Follow the WinRM restart

Repeated warnings show PowerShell waiting for the Windows Remote Management service to stop. Wait for the command to finish before checking service status.

![Follow the WinRM restart](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-winrm-restart.png)

##### 92. Read the duplicate firewall rule error

The second attempt to create the rule returns Windows error 183. The earlier output already showed the rule in the policy store.

![Read the duplicate firewall rule error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-firewall-rule-error.png)

##### 93. Verify that WinRM is running

`Get-Service WinRM` now returns `Running`. This check concerns the local Windows service.

```powershell
Get-Service WinRM
```

![Verify that WinRM is running](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-winrm-is-running.png)

##### 94. Query the local WS-Management endpoint

`Test-WSMan localhost` returns the Microsoft vendor information and stack version 3.0. A separate Ansible test is needed from Ubuntu.

```powershell
Test-WSMan localhost
```

![Query the local WS-Management endpoint](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/query-the-local-ws-management-endpoint.png)

#### Create the inventory in the correct directory

##### 95. Recheck the controller dependencies

Back on Linux, APT reports that both `ansible` and `python3-winrm` are already installed.

```bash
sudo apt install -y ansible python3-winrm
```

![Recheck the controller dependencies](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recheck-the-controller-dependencies.png)

##### 96. Read the missing directory message in Nano

Opening `/etc/ansible/hosts` fails because the parent directory `/etc/ansible` does not exist yet.

![Read the missing directory message in Nano](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-missing-directory-message-in-nano.png)

##### 97. Recognize the directory permission error

Creating a directory under `/etc` without administrative privileges fails with `Permission denied`. The next attempt uses `sudo` but includes the filename in the directory path.

![Recognize the directory permission error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-directory-permission-error.png)

##### 98. Distinguish the inventory file from a directory

The response `Is a directory` exposes the second mistake. Only `/etc/ansible` should be a directory. The last component, `hosts`, must be a file.

![Distinguish the inventory file from a directory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-the-inventory-file-from-a-directory.png)

##### 99. Correct the empty folder and reopen the file

The first `rmdir` has a typo. The next lacks permission. The final elevated command removes the empty directory created by mistake. For a fresh setup, create the parent only.

```bash
sudo mkdir -p /etc/ansible
```

![Correct the empty folder and reopen the file](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/correct-the-empty-folder-and-reopen-the-file.png)

##### 100. Check the inventory filename in Nano

Nano now opens `/etc/ansible/hosts` as a new file. Verify the full path in the title bar.

```bash
sudo nano /etc/ansible/hosts
```

![Check the inventory filename in Nano](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inventory-filename-in-nano.png)

##### 101. Confirm the new file state

The status line reads `New File`. The new inventory can now be entered at the correct path.

![Confirm the new file state](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-new-file-state.png)

#### Diagnose the first inventory parse error

##### 102. Spot the trailing continuation character

The first `[win]` entry uses a backslash at the end of its host line. That shell-style continuation will prevent the INI parser from reading this inventory.

![Spot the trailing continuation character](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-trailing-continuation-character.png)

##### 103. Run the first Windows ping

The controller runs the Windows module. Parsing fails before any connection to WinRM. The warning points to the second line of the inventory.

```bash
ansible win -m ansible.windows.win_ping
```

![Run the first Windows ping](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/run-the-first-windows-ping.png)

##### 104. Read the INI parser error

`No escaped character` identifies the trailing backslash. Ansible falls back to implicit localhost and has no hosts matching `win`.

![Read the INI parser error](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-ini-parser-error.png)

#### Connection refusals on 5986, 5985 and 22

##### 105. Distinguish parsing from a refused connection

After the inventory edit, Ansible finds `clientwin`. Its first HTTPS attempt targets `10.0.0.201:5986` and returns `Connection refused`. The earlier login screen showed that address belongs to Ubuntu.

![Distinguish parsing from a refused connection](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-parsing-from-a-refused-connection.png)

##### 106. Check the selected WinRM port

The inventory is edited for HTTP on port 5985 to match the lab’s Windows listener. HTTP with Basic authentication can expose credentials. Use a protected connection outside an isolated lab.

![Check the selected WinRM port](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-selected-winrm-port.png)

##### 107. Compare the second port failure

The error now names port 5985. The destination remains `10.0.0.201` and still refuses the connection.

![Compare the second port failure](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-second-port-failure.png)

##### 108. Identify a switch to SSH on port 22

The next error names the Windows address `10.0.0.124`, but the transport has fallen back to SSH on port 22. The chosen Ansible module alone does not select WinRM.

![Identify a switch to SSH on port 22](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-a-switch-to-ssh-on-port-22.png)

##### 109. Review the domain firewall change

The Windows console records a change to the entire domain firewall profile. This affects more than WinRM. Keep filtering active and scope the management rule to the controller on permanent systems.

![Review the domain firewall change](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-domain-firewall-change.png)

##### 110. Confirm the refused SSH connection separately

A direct SSH attempt from PowerShell also receives `Connection refused` on port 22 of `10.0.0.124`.

![Confirm the refused SSH connection separately](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-refused-ssh-connection-separately.png)

##### 111. Check the transport used on retry

The retry still reports SSH. The next check goes back to the WinRM listener in the Windows VM.

![Check the transport used on retry](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-transport-used-on-retry.png)

#### WinRM listener and inventory repair

##### 112. Verify that Windows created the listener

The Windows response contains `ResourceCreated`. The selector identifies the HTTP transport for the new listener.

![Verify that Windows created the listener](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-windows-created-the-listener.png)

##### 113. Inspect the Windows listener

The listener query shows `Transport = HTTP`, `Port = 5985` and `Enabled = true`. These values identify the endpoint used by this VM.

```powershell
winrm enumerate winrm/config/listener
```

![Inspect the Windows listener](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-windows-listener.png)

##### 114. Recognize the repeated rule conflict

The attempted firewall rule creation returns `ResourceExists` again. Inspect the existing rule before making further changes.

![Recognize the repeated rule conflict](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-repeated-rule-conflict.png)

##### 115. Recognize the inventory regression

A later edit brings back the parse warning. Verify that each host occupies one INI line or place common settings in a group variables section.

![Recognize the inventory regression](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-inventory-regression.png)

##### 116. Check the effect of an empty host list

Ansible reports that the inventory could not be parsed. Until this is corrected there is no Windows target for the module.

![Check the effect of an empty host list](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-effect-of-an-empty-host-list.png)

#### Separate Linux and Windows tests

##### 117. Separate the Linux inventory group

Define the Linux alias `client01` with SSH user `ansible` and the controller’s identity file. The Windows host belongs in its own group.

![Separate the Linux inventory group](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-linux-inventory-group.png)

##### 118. Verify the Linux Python interpreter

`client01` returns `SUCCESS`, `/usr/bin/python3`, `changed: false` and `pong`. The Ansible ping module runs on the managed machine.

```bash
ansible linux -m ping
```

![Verify the Linux Python interpreter](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-linux-python-interpreter.png)

##### 119. Compare the Windows group result

The Windows test still targets the controller’s address on port 5985. Its refusal is independent of the Linux success.

![Compare the Windows group result](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-windows-group-result.png)

##### 120. Check WinRM after its restart

After `Restart-Service WinRM`, the service status returns to `Running`. Recheck the listener address before retrying Ansible.

```powershell
Restart-Service WinRM
Get-Service WinRM
```

![Check WinRM after its restart](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-winrm-after-its-restart.png)

##### 121. Verify the WS-Management URL prefix

The listener remains enabled on port 5985. Its `URLPrefix` value is `wsman`, which matches the path in the Ansible connection errors.

![Verify the WS-Management URL prefix](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-ws-management-url-prefix.png)

##### 122. Read the listener address

The listener includes `10.0.0.124`. Compare this value with the `.201` address in the earlier failed requests.

![Read the listener address](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-listener-address.png)

#### Fix the host address and check authentication

##### 123. Recognize the new authentication failure

The server responds with `The specified credentials were rejected by the server`. The connection now reaches authentication.

![Recognize the new authentication failure](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-new-authentication-failure.png)

##### 124. Verify TCP connectivity to Windows

Netcat reports `succeeded` on `10.0.0.124:5985`. This proves the port accepts a connection independently of the account used by Ansible.

```bash
nc -vz 10.0.0.124 5985
```

![Verify TCP connectivity to Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-tcp-connectivity-to-windows.png)

##### 125. Compare both inventory groups together

From the same controller, `client01` answers `pong` and `clientwin` rejects the credentials. The Linux connection is still working.

![Compare both inventory groups together](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-inventory-groups-together.png)

##### 126. Verify IPv4 directly on Windows

The Ethernet adapter reports `10.0.0.124` with subnet mask `255.255.255.0`. This confirms the address used for the successful TCP test.

```powershell
ipconfig
```

![Verify IPv4 directly on Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-ipv4-directly-on-windows.png)

##### 127. Confirm the corrected Windows destination

In Nano, the `[win]` group now maps `clientwin` to `10.0.0.124`. The remaining account settings are kept private.

```ini
[win]
clientwin ansible_host=10.0.0.124 ansible_user=ansible ansible_connection=winrm ansible_winrm_transport=basic ansible_winrm_scheme=http ansible_port=5985
```

![Confirm the corrected Windows destination](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-corrected-windows-destination.png)

##### 128. Save and retry the Windows module

After the inventory edit, run `ansible.windows.win_ping` again. It uses the host and transport configured for `win`.

```bash
ansible win -m ansible.windows.win_ping
```

![Save and retry the Windows module](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/save-and-retry-the-windows-module.png)

##### 129. Confirm the first Windows pong

`clientwin` now returns `SUCCESS`, `changed: false` and `ping: pong`. This verifies that the module can run through the configured Windows connection.

![Confirm the first Windows pong](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-first-windows-pong.png)

#### Retest both systems

##### 130. Check the absolute Linux key path

The final Linux host entry shows `/home/holi/.ssh/id_rsa` as the key path on the controller. Only the path is needed in the inventory.

```ini
[linux]
client01 ansible_host=<LINUX_CLIENT_IP> ansible_user=ansible ansible_ssh_private_key_file=/home/holi/.ssh/id_rsa
```

![Check the absolute Linux key path](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-absolute-linux-key-path.png)

##### 131. Confirm that Nano read the inventory

The editor reports `Read 5 lines` for the compact two-group inventory.

![Confirm that Nano read the inventory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-that-nano-read-the-inventory.png)

##### 132. Repeat the Windows check

The final Windows run again returns `pong` with no changes. This verifies the connection after the last inventory edit.

![Repeat the Windows check](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/repeat-the-windows-check.png)

##### 133. Confirm Linux still responds

Finish by testing `linux` again. The same controller can now execute modules on both systems.

```bash
ansible linux -m ping
```

![Confirm Linux still responds](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-linux-still-responds.png)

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
