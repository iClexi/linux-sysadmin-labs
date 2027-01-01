<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

These 11 labs cover Ubuntu Server and Rocky Linux administration. Open a lab title for the full walkthrough or pick a topic to jump straight to its steps and screenshots.

[Full walkthrough in eight pages](collection/00-ubuntu-command-reference/README.md)

## Linux fundamentals

<a id="ubuntu-terminal"></a>**[Lab 00 · Ubuntu commands](labs/00-ubuntu-command-reference/README.md)**<br>
The [terminal reference](labs/00-ubuntu-command-reference/ubuntu-terminal/README.md) covers processes, disks, SSH connections, permissions and recovering tools offline.

<a id="interfaces-users-and-file-permissions"></a>**[Lab 01 · Installation, networking and users](labs/01-interfaces-users-and-file-permissions/README.md)**<br>
I installed [Ubuntu Server in VirtualBox](labs/01-interfaces-users-and-file-permissions/ubuntu-server/README.md), set a static IP with [Netplan](labs/01-interfaces-users-and-file-permissions/netplan/README.md) and checked [users and groups](labs/01-interfaces-users-and-file-permissions/local-accounts/README.md) and [file permissions](labs/01-interfaces-users-and-file-permissions/file-permissions/README.md).

<a id="packages-scheduled-jobs-and-disks"></a>**[Lab 02 · Packages, jobs and disks](labs/02-packages-scheduled-jobs-and-disks/README.md)**<br>
I investigated an [APT](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/README.md) 404 error, scheduled jobs with [cron and at](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/README.md) and checked an [ext4 volume](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/README.md) after remounting it.

<a id="boot-settings-shell-scripts-and-ssh"></a>**[Lab 03 · Boot settings, Bash and remote access](labs/03-boot-settings-shell-scripts-and-ssh/README.md)**<br>
I adjusted the [GRUB](labs/03-boot-settings-shell-scripts-and-ssh/grub/README.md) menu, used [Bash](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/README.md) for backups and reports, and checked remote access with [OpenSSH](labs/03-boot-settings-shell-scripts-and-ssh/openssh/README.md).

## Services and security

<a id="web-mail-and-print-services"></a>**[Lab 04 · Web, mail and printing](labs/04-web-mail-and-print-services/README.md)**<br>
I diagnosed a port conflict between [Apache and NGINX](labs/04-web-mail-and-print-services/apache-nginx/README.md), checked outgoing mail with [Postfix](labs/04-web-mail-and-print-services/postfix/README.md) and located the PDF on the [CUPS](labs/04-web-mail-and-print-services/cups/README.md) server.

<a id="file-replication-and-http-failover"></a>**[Lab 05 · Replication and high availability](labs/05-file-replication-and-http-failover/README.md)**<br>
I reviewed file replication with [rsync](labs/05-file-replication-and-http-failover/rsync/README.md), checked both nodes with [Heartbeat](labs/05-file-replication-and-http-failover/heartbeat/README.md) and tracked a virtual IP moving between hosts with [Keepalived](labs/05-file-replication-and-http-failover/keepalived/README.md).

<a id="file-protection-and-access-controls"></a>**[Lab 06 · File and connection security](labs/06-file-protection-and-access-controls/README.md)**<br>
I tested [GnuPG](labs/06-file-protection-and-access-controls/gnupg/README.md) file encryption, [iptables and UFW](labs/06-file-protection-and-access-controls/iptables-ufw/README.md) rules, [Snort](labs/06-file-protection-and-access-controls/snort/README.md) alerts and [two-factor authentication for SSH](labs/06-file-protection-and-access-controls/ssh-mfa/README.md).

<a id="nfs-samba-and-directory-services"></a>**[Lab 07 · File sharing and domain services](labs/07-nfs-samba-and-directory-services/README.md)**<br>
I corrected an [NFS](labs/07-nfs-samba-and-directory-services/nfs/README.md) export, shared files with Windows through [Samba](labs/07-nfs-samba-and-directory-services/samba/README.md) and configured a [domain controller](labs/07-nfs-samba-and-directory-services/domain-controller/README.md).

## Containers, automation and telephony

<a id="containers-and-persistent-wordpress"></a>**[Lab 08 · Containers and WordPress](labs/08-containers-and-persistent-wordpress/README.md)**<br>
I started [Docker Engine](labs/08-containers-and-persistent-wordpress/docker-engine/README.md), managed containers with [Portainer](labs/08-containers-and-persistent-wordpress/portainer/README.md) and checked ports and persistent data for [WordPress with Compose](labs/08-containers-and-persistent-wordpress/wordpress-compose/README.md).

<a id="infrastructure-as-code-and-mixed-fleets"></a>**[Lab 09 · Administration and automation](labs/09-infrastructure-as-code-and-mixed-fleets/README.md)**<br>
I managed servers with [Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/README.md) and provisioned a virtual machine with [Terraform](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/README.md). In Ansible I worked with the [inventory](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/README.md), [ad hoc commands](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/README.md) and [playbooks for Linux and Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/README.md).

<a id="issabel"></a>**[Lab 10 · IP telephony with Issabel](labs/10-issabel-on-rocky-linux/README.md)**<br>
I resolved a boot error in [Issabel on Rocky Linux](labs/10-issabel-on-rocky-linux/issabel/README.md), registered two extensions and verified two-way audio on a call.

---

[MIT license](LICENSE)
