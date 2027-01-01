<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

Estas 11 prácticas cubren la administración de Ubuntu Server y Rocky Linux. Abre el título de una práctica para seguirla completa o elige un tema para ir directamente a sus pasos y capturas.

[Recorrido completo en ocho páginas](collection/00-ubuntu-command-reference/README.es.md)

## Fundamentos de Linux

<a id="ubuntu-terminal"></a>**[Práctica 00 · Comandos de Ubuntu](labs/00-ubuntu-command-reference/README.es.md)**<br>
La [referencia de terminal](labs/00-ubuntu-command-reference/ubuntu-terminal/README.es.md) reúne ejemplos de procesos, discos, conexiones SSH, permisos y recuperación de herramientas sin Internet.

<a id="interfaces-users-and-file-permissions"></a>**[Práctica 01 · Instalación, red y usuarios](labs/01-interfaces-users-and-file-permissions/README.es.md)**<br>
Instalé [Ubuntu Server en VirtualBox](labs/01-interfaces-users-and-file-permissions/ubuntu-server/README.es.md), asigné una IP fija con [Netplan](labs/01-interfaces-users-and-file-permissions/netplan/README.es.md) y revisé las [cuentas y grupos](labs/01-interfaces-users-and-file-permissions/local-accounts/README.es.md) y los [permisos](labs/01-interfaces-users-and-file-permissions/file-permissions/README.es.md).

<a id="packages-scheduled-jobs-and-disks"></a>**[Práctica 02 · Paquetes, tareas y discos](labs/02-packages-scheduled-jobs-and-disks/README.es.md)**<br>
Investigué un error 404 en [APT](labs/02-packages-scheduled-jobs-and-disks/apt-repositories/README.es.md), programé tareas con [cron y at](labs/02-packages-scheduled-jobs-and-disks/cron-and-at/README.es.md) y comprobé un [volumen ext4](labs/02-packages-scheduled-jobs-and-disks/ext4-storage/README.es.md) tras volver a montarlo.

<a id="boot-settings-shell-scripts-and-ssh"></a>**[Práctica 03 · Arranque, Bash y acceso remoto](labs/03-boot-settings-shell-scripts-and-ssh/README.es.md)**<br>
Ajusté el menú de [GRUB](labs/03-boot-settings-shell-scripts-and-ssh/grub/README.es.md), preparé copias e informes con [Bash](labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/README.es.md) y revisé el acceso por [OpenSSH](labs/03-boot-settings-shell-scripts-and-ssh/openssh/README.es.md).

## Servicios y seguridad

<a id="web-mail-and-print-services"></a>**[Práctica 04 · Web, correo e impresión](labs/04-web-mail-and-print-services/README.es.md)**<br>
Diagnostiqué un conflicto de puertos entre [Apache y NGINX](labs/04-web-mail-and-print-services/apache-nginx/README.es.md), revisé el correo saliente con [Postfix](labs/04-web-mail-and-print-services/postfix/README.es.md) y localicé el PDF en [CUPS](labs/04-web-mail-and-print-services/cups/README.es.md).

<a id="file-replication-and-http-failover"></a>**[Práctica 05 · Replicación y alta disponibilidad](labs/05-file-replication-and-http-failover/README.es.md)**<br>
Revisé la copia de archivos con [rsync](labs/05-file-replication-and-http-failover/rsync/README.es.md), el estado de dos nodos con [Heartbeat](labs/05-file-replication-and-http-failover/heartbeat/README.es.md) y el cambio de IP virtual con [Keepalived](labs/05-file-replication-and-http-failover/keepalived/README.es.md).

<a id="file-protection-and-access-controls"></a>**[Práctica 06 · Protección de archivos y conexiones](labs/06-file-protection-and-access-controls/README.es.md)**<br>
Probé el cifrado con [GnuPG](labs/06-file-protection-and-access-controls/gnupg/README.es.md), las reglas de [iptables y UFW](labs/06-file-protection-and-access-controls/iptables-ufw/README.es.md), las alertas de [Snort](labs/06-file-protection-and-access-controls/snort/README.es.md) y el [segundo factor para SSH](labs/06-file-protection-and-access-controls/ssh-mfa/README.es.md).

<a id="nfs-samba-and-directory-services"></a>**[Práctica 07 · Archivos compartidos y dominio](labs/07-nfs-samba-and-directory-services/README.es.md)**<br>
Corregí una exportación [NFS](labs/07-nfs-samba-and-directory-services/nfs/README.es.md), compartí archivos con Windows mediante [Samba](labs/07-nfs-samba-and-directory-services/samba/README.es.md) y configuré un [controlador de dominio](labs/07-nfs-samba-and-directory-services/domain-controller/README.es.md).

## Contenedores, automatización y telefonía

<a id="containers-and-persistent-wordpress"></a>**[Práctica 08 · Contenedores y WordPress](labs/08-containers-and-persistent-wordpress/README.es.md)**<br>
Puse en marcha [Docker Engine](labs/08-containers-and-persistent-wordpress/docker-engine/README.es.md), administré contenedores con [Portainer](labs/08-containers-and-persistent-wordpress/portainer/README.es.md) y revisé los puertos y datos persistentes de [WordPress con Compose](labs/08-containers-and-persistent-wordpress/wordpress-compose/README.es.md).

<a id="infrastructure-as-code-and-mixed-fleets"></a>**[Práctica 09 · Administración y automatización](labs/09-infrastructure-as-code-and-mixed-fleets/README.es.md)**<br>
Administré servidores con [Webmin](labs/09-infrastructure-as-code-and-mixed-fleets/webmin/README.es.md) y preparé una máquina virtual con [Terraform](labs/09-infrastructure-as-code-and-mixed-fleets/terraform/README.es.md). En Ansible trabajé con el [inventario](labs/09-infrastructure-as-code-and-mixed-fleets/ansible/README.es.md), los [comandos ad hoc](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/README.es.md) y los [playbooks para Linux y Windows](labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/README.es.md).

<a id="issabel"></a>**[Práctica 10 · Telefonía IP con Issabel](labs/10-issabel-on-rocky-linux/README.es.md)**<br>
Resolví un fallo de arranque en [Issabel sobre Rocky Linux](labs/10-issabel-on-rocky-linux/issabel/README.es.md), registré dos extensiones y comprobé una llamada con audio en ambos sentidos.

---

[Licencia MIT](docs/LICENSE.es.md)
