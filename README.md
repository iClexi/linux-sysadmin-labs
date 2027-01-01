<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

I used Ubuntu Server and Rocky Linux to run web services, share storage and automate administration across Linux and Windows. The guides follow the configurations I recorded, including errors and the results of each check.

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

## Browse by topic

- [00 · Ubuntu command reference](#ubuntu-terminal)
- <a id="interfaces-users-and-file-permissions"></a>[01 · Ubuntu Server, networking and local accounts](collection/01-ubuntu-server/README.md#interfaces-users-and-file-permissions)
- <a id="packages-scheduled-jobs-and-disks"></a>[02 · Package management, scheduling and storage](collection/02-packages-and-storage/README.md#packages-scheduled-jobs-and-disks)
- <a id="boot-settings-shell-scripts-and-ssh"></a>[03 · Boot configuration, Bash and SSH](collection/03-services-and-containers/README.md#boot-settings-shell-scripts-and-ssh)
- <a id="web-mail-and-print-services"></a>[04 · Web, mail and print services](collection/03-services-and-containers/README.md#web-mail-and-print-services)
- <a id="file-replication-and-http-failover"></a>[05 · Replication and service availability](collection/03-services-and-containers/README.md#file-replication-and-http-failover)
- <a id="file-protection-and-access-controls"></a>[06 · File protection and access controls](collection/03-services-and-containers/README.md#file-protection-and-access-controls)
- <a id="nfs-samba-and-directory-services"></a>[07 · File sharing and directory services](collection/03-services-and-containers/README.md#nfs-samba-and-directory-services)
- <a id="containers-and-persistent-wordpress"></a>[08 · Containers and persistent storage](collection/03-services-and-containers/README.md#containers-and-persistent-wordpress)
- <a id="infrastructure-as-code-and-mixed-fleets"></a>[09 · Provisioning and automation](collection/09-webmin-terraform/README.md#infrastructure-as-code-and-mixed-fleets) · [Ansible inventory](collection/09-ansible-inventory/README.md) · [Commands and playbooks](collection/09-ansible-automation/README.md)
- <a id="issabel"></a>[10 · IP telephony with Issabel](collection/10-issabel/README.md#issabel)

**Page 1 of 8** · [Next · Server and accounts](collection/01-ubuntu-server/README.md)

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

[Module guide](labs/00-ubuntu-command-reference/README.md)

---

[Next · Server and accounts](collection/01-ubuntu-server/README.md)
