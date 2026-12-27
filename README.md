**English** &nbsp; / &nbsp; [Español](README.es.md)

# Linux Sysadmin Labs

**31 lab videos** · Modules 01–09 link directly to the relevant recordings. The command reference and Issabel module use written notes. Every source note is available in this repository.

Follow a request from a Linux interface to a web server, a shared disk or a phone extension. Each module starts with a concrete problem and pairs the original lab notes with commands for checking the result.

**16 screenshots across 4 exercises** · [Follow a Netplan error from the terminal to the fix](labs/01-interfaces-users-and-file-permissions/evidence/01-02.md)

First the indentation fails. A misspelled key surfaces next. The last frame shows the static address and a warning that remains.

[Download a report template](REPORT.md)

## Choose a starting point

- **First Ubuntu server** · Work through 01, 02 and 03 before touching remote access.
- **Service operations** · Follow a site from Apache in 04 to failover in 05 and containers in 08.
- **Mixed networks** · Compare the controls in 06 with accounts in 07 and inventory groups in 09.

| Module | Exercises |
|---|---|
| [00 · Ubuntu command reference](labs/00-ubuntu-command-reference/README.md) | System load, Storage, Connectivity, Services and logs |
| [01 · Interfaces, users and file permissions](labs/01-interfaces-users-and-file-permissions/README.md) | Network baseline, Persistent addressing, Local identities, Directory traversal |
| [02 · Packages, scheduled jobs and disks](labs/02-packages-scheduled-jobs-and-disks/README.md) | Package state, Cron and at, Mount verification |
| [03 · Boot settings, shell scripts and SSH](labs/03-boot-settings-shell-scripts-and-ssh/README.md) | GRUB defaults, Shell syntax, SSH service |
| [04 · Web, mail and print services](labs/04-web-mail-and-print-services/README.md) | Apache virtual hosts, Postfix relay, CUPS PDF printer |
| [05 · File replication and HTTP failover](labs/05-file-replication-and-http-failover/README.md) | Rsync preview, Heartbeat membership, Keepalived and Apache |
| [06 · File protection and access controls](labs/06-file-protection-and-access-controls/README.md) | GnuPG round trip, Local filtering, Snort visibility, SSH and PAM |
| [07 · NFS, Samba and directory services](labs/07-nfs-samba-and-directory-services/README.md) | NFS exports, Windows file sharing, Samba domain controller |
| [08 · Containers and persistent WordPress](labs/08-containers-and-persistent-wordpress/README.md) | Docker Engine, Portainer and Nginx, WordPress with Compose |
| [09 · Infrastructure as code and mixed fleets](labs/09-infrastructure-as-code-and-mixed-fleets/README.md) | Webmin service, Terraform on DigitalOcean, Ansible inventory, Single checks, Repeatable playbooks |
| [10 · Issabel on Rocky Linux](labs/10-issabel-on-rocky-linux/README.md) | PBX and softphones |

## Reproduce a lab

Start with a VM snapshot and a private test network. Open a module and compare its checks with the English or Spanish notes linked under each exercise. Record your actual result, including failures. The checks assume the relevant services are already installed.

---

[MIT](LICENSE) for original contributions by Michael Robles. Third-party code, brands and assets retain their own terms.
