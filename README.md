<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

I built these environments on Ubuntu Server and Rocky Linux. The work ranges from fixing a Netplan configuration in a new VM to running web services, managing shared storage and automating Linux and Windows hosts.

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

**Ubuntu installer boot menu**

GRUB offers `Try or Install Ubuntu Server`.

![Ubuntu installer boot menu](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/ubuntu-installer-boot-menu.png)

**Installation on the virtual disk**

The installer reports `Installation complete!` after writing the system to disk.

![Installation on the virtual disk](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/installation-on-the-virtual-disk.png)

**The CD-ROM unmount warning**

The message `Failed unmounting cdrom.mount - /cdrom` appears during the restart. The VM then boots from disk and accepts a login.

![The CD-ROM unmount warning](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/the-cd-rom-unmount-warning.png)

**First login on Ubuntu 24.04.2 LTS**

The session banner identifies Ubuntu 24.04.2 LTS and the running kernel.

![First login on Ubuntu 24.04.2 LTS](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/first-login-on-ubuntu-24-04-2-lts.png)

**Dynamic address on enp0s3**

`ip a` shows `enp0s3` up with the dynamic address `10.0.0.154/24`. Netplan later replaces this DHCP lease with a static address.

![Dynamic address on enp0s3](labs/01-interfaces-users-and-file-permissions/ubuntu-server/images/dynamic-address-on-enp0s3.png)

[Video](https://youtu.be/eeVui2rOAEc)

### Static addressing with Netplan

**YAML indentation error**

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](labs/01-interfaces-users-and-file-permissions/netplan/images/yaml-indentation-error.png)

**A misspelled DNS key**

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](labs/01-interfaces-users-and-file-permissions/netplan/images/a-misspelled-dns-key.png)

**Corrected nameserver list**

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](labs/01-interfaces-users-and-file-permissions/netplan/images/corrected-nameserver-list.png)

**Static IP and gateway**

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](labs/01-interfaces-users-and-file-permissions/netplan/images/static-ip-and-gateway.png)

**Address confirmed on enp0s3**

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](labs/01-interfaces-users-and-file-permissions/netplan/images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](labs/01-interfaces-users-and-file-permissions/netplan/commands.en.txt)

### Local users and group membership

**Two accounts with different groups**

After canceling an unfinished command, `usermod -aG sudo michael` and `id michael` show the new group membership. The next commands are `groupadd guest` and `adduser --ingroup guest adrian`.

![Two accounts with different groups](labs/01-interfaces-users-and-file-permissions/local-accounts/images/two-accounts-with-different-groups.png)

**A transposed username and an invalid option**

`id adrian` shows `guest` as the primary group. The first cleanup attempt spells the account `adrina`. The corrected name works. Then `--remove-hombre` produces `Unknown option`.

![A transposed username and an invalid option](labs/01-interfaces-users-and-file-permissions/local-accounts/images/a-transposed-username-and-an-invalid-option.png)

**Removing the temporary account**

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](labs/01-interfaces-users-and-file-permissions/local-accounts/images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](labs/01-interfaces-users-and-file-permissions/local-accounts/commands.en.txt)

### File permissions and home directories

**Owner and group permission bits**

The session changes `~/materia/estudiante.txt` first with `chmod 700` and then with `chmod 070`. The first mode grants all permissions to the owner, the second to the group.

![Owner and group permission bits](labs/01-interfaces-users-and-file-permissions/file-permissions/images/owner-and-group-permission-bits.png)

**A missing tilde in the copy destination**

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](labs/01-interfaces-users-and-file-permissions/file-permissions/images/a-missing-tilde-in-the-copy-destination.png)

**The resolved home directory**

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](labs/01-interfaces-users-and-file-permissions/file-permissions/images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](labs/01-interfaces-users-and-file-permissions/file-permissions/commands.en.txt)

<a id="packages-scheduled-jobs-and-disks"></a>

## Package management, scheduling and storage

### APT repositories and package upgrades

**Noble repository returns HTTP 404**

`apt update` reaches the Ubuntu mirrors, but the Bashtop PPA returns `404 Not Found` for Noble. The failure is tied to one source.

![Noble repository returns HTTP 404](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

**Package search after removal**

`apt-cache search bashtop` still lists the package even though invoking `bashtop` now gives `command not found`. A search result is not proof of installation.

![Package search after removal](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

**Removal of the Bashtop PPA**

The recording shows `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifies the Noble source and removes its entry.

![Removal of the Bashtop PPA](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

**Eight updates deferred by phasing**

`apt list --upgradable` lists eight packages. `apt upgrade` then says they were deferred due to phasing. This is a separate result from the PPA error.

![Eight updates deferred by phasing](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.en.txt)

### Scheduled jobs with cron and at

**Daily maintenance at 23:00**

The crontab entry `0 23 * * * apt update && apt upgrade -y` schedules the update for 23:00 every day. The second command depends on the first succeeding.

![Daily maintenance at 23:00](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

**Crontab saved and at installed**

The terminal confirms that the new crontab was installed. `apt install at -y` reports that the latest available version of `at` was already present.

![Crontab saved and at installed](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

**One-time job and execution time**

`at now + 1 minute` accepts job 3 and warns that it will use `/bin/sh`. The recording then compares `date` with the scheduled time and runs `ls /tmp`. The cleanup in this VM removes temporary files. Do not replay it on a shared machine.

![One-time job and execution time](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.en.txt)

### Partitioning and mounting an ext4 volume

**Partition table and ext4 filesystem**

The VM reports a new 20 GiB partition. After `fdisk` writes the table, `mkfs.ext4 /dev/sdb1` creates a fresh filesystem. Formatting replaces the contents of the selected partition.

![Partition table and ext4 filesystem](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

**A file written to the mounted volume**

`mount /dev/sdb1 ~/DiscoAdrian` attaches the disk. After `touch AdrianAlcantara.txt`, the listing shows the new file next to `lost+found`.

![A file written to the mounted volume](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

**The correct unmount command**

The history preserves a useful typo. `unmount` failed and `umount ~/DiscoAdrian` was used instead. The last two checks were `mount /dev/sdb1 /mnt` and `ls /mnt`.

![The correct unmount command](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.en.txt)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Boot configuration, Bash and SSH

### GRUB boot menu and timeout

**Initial boot settings**

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

**Kernel detection and the os-prober warning**

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

**A twenty-second timeout**

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

**Boot menu after restart**

The GRUB menu on the next boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.en.txt)

### Bash backups and network reports

**Script permissions**

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

**The archive listing fails**

The backup script reports a file, but `tar -tzvf bak_11-06-2025:19:09.tar.gz` fails with `Cannot connect` and status 128. The colon in the name coincides with the point where tar splits the string. This attempt does not verify the archive.

![The archive listing fails](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

**A network report on the desktop**

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `AdrianSo3` and reports a text file on the desktop.

![A network report on the desktop](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.en.txt)

### Remote administration with OpenSSH

**OpenSSH listening on port 22**

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

**The hidden .ssh directory**

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

**Identity file in PowerShell**

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Identity file in PowerShell](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

**Firewall rule and administrator privileges**

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Commands](labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.en.txt)

<a id="web-mail-and-print-services"></a>

## Web, mail and print services

### Apache and NGINX on the same server

**Apache virtual host**

`a2ensite michaelrobles.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

**Missing semicolon in the NGINX server block**

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

**Port 80 already in use**

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

**HTTP response in the Windows terminal**

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

**The NGINX site in the browser**

The browser renders the page served on port 8080.

![The NGINX site in the browser](labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Commands](labs/04-web-mail-and-print-services/apache-nginx/commands.en.txt)

### Outgoing mail with Postfix and Gmail

**SASL password table error**

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

**An extra letter in the parameter name**

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

**Corrected Postfix map**

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

**Relay acceptance**

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Commands](labs/04-web-mail-and-print-services/postfix/commands.en.txt)

### Printing to PDF from Windows with CUPS

**Virtual printer connection**

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

**Two queues ready to print**

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

**PDF output on the server**

`ls -l /var/spool/cups-pdf/ANONYMOUS` shows `Microsoft_Word_-_HOLA.docx.pdf`, the output from the Windows print job.

![PDF output on the server](labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Commands](labs/04-web-mail-and-print-services/cups/commands.en.txt)

<a id="file-replication-and-http-failover"></a>

## Replication and service availability

### Directory replication with rsync

The two Ubuntu hosts use `rsync` over SSH. The source directory contains 100 test files. The `--delete` option also propagates deletions to the destination.

[Video](https://youtu.be/Kh-dhhee4X4) · [Commands](labs/05-file-replication-and-http-failover/rsync/commands.en.txt)

### A two-node Heartbeat cluster

Heartbeat tracks the availability of two nodes. The node names in the cluster configuration determine which system can take over the shared address.

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Commands](labs/05-file-replication-and-http-failover/heartbeat/commands.en.txt)

### HTTP failover with Keepalived

Keepalived gives clients one address for the HTTP service. The two hosts have separate addresses and different VRRP priorities.

[Video](https://youtu.be/yE9frwjjyFg) · [Commands](labs/05-file-replication-and-http-failover/keepalived/commands.en.txt)

<a id="file-protection-and-access-controls"></a>

## File protection and access controls

### File encryption with GnuPG

The GnuPG session follows a file from its original contents to its encrypted form and back.

[Video](https://youtu.be/L_KQGVYKEIA) · [Commands](labs/06-file-protection-and-access-controls/gnupg/commands.en.txt)

### Linux firewall rules with iptables and UFW

The rules distinguish traffic to the web server, file transfers and remote administration. The session covers both iptables and UFW.

[Video](https://youtu.be/rWNp0gQYzog) · [Commands](labs/06-file-protection-and-access-controls/iptables-ufw/commands.en.txt)

### Network alerts with Snort

Snort inspects traffic on a selected interface. Local rules identify which packets should generate an alert.

[Video](https://youtu.be/IR3yOwuf90I) · [Commands](labs/06-file-protection-and-access-controls/snort/commands.en.txt)

### Two-factor authentication for SSH

SSH delegates a second authentication step to PAM and Google Authenticator. The time-based codes are specific to the enrolled account.

[Video](https://youtu.be/b1b7la-8czM) · [Commands](labs/06-file-protection-and-access-controls/ssh-mfa/commands.en.txt)

<a id="nfs-samba-and-directory-services"></a>

## File sharing and directory services

### NFS file sharing between Linux systems

An Ubuntu server exports a directory over NFS. A second Linux host mounts the share in its local directory tree.

[Video](https://youtu.be/EsyWZVW4ZCY) · [Commands](labs/07-nfs-samba-and-directory-services/nfs/commands.en.txt)

### Samba file server for Windows clients

Samba exposes a Linux directory to Windows clients over SMB. Access depends on the share definition and the permissions of the underlying directory.

[Video](https://youtu.be/TQyzKhZ2USY) · [Commands](labs/07-nfs-samba-and-directory-services/samba/commands.en.txt)

### A Samba domain controller for Windows

The domain controller combines Samba, DNS and Kerberos. Windows clients use DNS to locate the domain services.

[Video](https://youtu.be/YQltBDej7a0) · [Commands](labs/07-nfs-samba-and-directory-services/domain-controller/commands.en.txt)

<a id="containers-and-persistent-wordpress"></a>

## Containers and persistent storage

### Docker Engine on Ubuntu

This Ubuntu host runs Docker Engine. The service and a test container provide two separate checks of the installation.

[Video](https://youtu.be/NU4SpaCJSgE) · [Commands](labs/08-containers-and-persistent-wordpress/docker-engine/commands.en.txt)

### Container management with Portainer

Portainer connects to the local Docker environment and manages a web container through its browser interface.

[Video](https://youtu.be/HE86PGQovWc) · [Commands](labs/08-containers-and-persistent-wordpress/portainer/commands.en.txt)

### WordPress with Docker Compose

The Compose project separates WordPress from its database and uses volumes for persistent data.

[Video](https://youtu.be/eQ6FjgvSb0M) · [Commands](labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.en.txt)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Provisioning and automation

### Server administration with Webmin

Webmin exposes the administration console for the Ubuntu host in a browser.

[Video](https://youtu.be/iwKF5mHQSPQ) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.en.txt)

### Provisioning a DigitalOcean VM with Terraform

The Terraform configuration describes a DigitalOcean Droplet. The provider reads the credentials separately from the resource definition.

[Video](https://youtu.be/xD0Umh3cSxg) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.en.txt)

### Ansible control node and inventory

Ansible uses an inventory to group the managed hosts. Linux and Windows use different connection settings.

[Video](https://youtu.be/V73lVDKVRG8) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.en.txt)

### Ansible ad hoc commands

An ad hoc command copies a file between directories on the Windows host. Another command sends a restart request to the Linux client.

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/commands.en.txt)

### Ansible playbooks for Windows and Linux

The playbooks group software installation and configuration steps by target operating system.

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/commands.en.txt)

<a id="issabel"></a>

## IP telephony with Issabel

The Issabel 5 configuration on Rocky Linux pairs SIP extensions `2221` and `2220`. SIP signaling uses UDP port `5060`. RTP carries the call audio over UDP ports `10000–20000`. The Asterisk console opens with `asterisk -rvvvvv`. The peer list is available through `sip show peers` for chan_sip or `pjsip show endpoints` for PJSIP. A call between the extensions tests routing. The echo service at `*43` checks audio in both directions.

[Configuration and commands](labs/10-issabel-on-rocky-linux/issabel/commands.en.txt)

---

Michael Robles · [MIT License](LICENSE)
