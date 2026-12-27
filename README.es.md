[English](README.md) &nbsp; / &nbsp; **Español**

# Laboratorios de administración Linux

**31 videos de laboratorio** · Los módulos 01 a 09 incluyen enlaces directos a cada práctica. La referencia de comandos y el laboratorio de Issabel se basan en apuntes. Todos los archivos de consulta están aquí y se pueden leer sin entrar en otro repositorio.

Sigue una solicitud desde una interfaz de Linux hasta un servidor web, un disco compartido o una extensión telefónica. Cada módulo parte de un problema concreto y acompaña los apuntes originales con comandos para comprobar el resultado.

**16 capturas en 4 prácticas** · [Seguir un error real de Netplan](labs/01-interfaces-users-and-file-permissions/evidence/01-02.es.md)

Primero falla la sangría. Después aparece una clave desconocida. La última captura muestra la IP configurada y un aviso que aún sigue presente.

[Plantilla para el informe](REPORT.es.md)

## Por dónde empezar

- **Primer servidor Ubuntu** · Completa 01, 02 y 03 antes de cambiar el acceso remoto.
- **Operación de servicios** · Sigue un sitio desde Apache en 04 hasta la alta disponibilidad en 05 y los contenedores en 08.
- **Redes mixtas** · Compara los controles de 06 con las cuentas de 07 y los grupos de inventario de 09.

| Módulo | Prácticas |
|---|---|
| [00 · Referencia de comandos de Ubuntu](labs/00-ubuntu-command-reference/README.es.md) | Carga del sistema, Almacenamiento, Conectividad, Servicios y registros |
| [01 · Interfaces, usuarios y permisos](labs/01-interfaces-users-and-file-permissions/README.es.md) | Estado inicial de la red, Dirección persistente, Identidades locales, Acceso a directorios |
| [02 · Paquetes, tareas programadas y discos](labs/02-packages-scheduled-jobs-and-disks/README.es.md) | Estado de paquetes, Cron y at, Verificación de montajes |
| [03 · Arranque, scripts de Bash y SSH](labs/03-boot-settings-shell-scripts-and-ssh/README.es.md) | Valores de GRUB, Sintaxis de Bash, Servicio SSH |
| [04 · Servicios web, correo e impresión](labs/04-web-mail-and-print-services/README.es.md) | Sitios virtuales de Apache, Relay de Postfix, Impresora PDF de CUPS |
| [05 · Réplica de archivos y continuidad HTTP](labs/05-file-replication-and-http-failover/README.es.md) | Vista previa de rsync, Miembros de Heartbeat, Keepalived y Apache |
| [06 · Protección de archivos y controles de acceso](labs/06-file-protection-and-access-controls/README.es.md) | Comprobación con GnuPG, Filtrado local, Visibilidad con Snort, SSH y PAM |
| [07 · NFS, Samba y servicios de directorio](labs/07-nfs-samba-and-directory-services/README.es.md) | Recursos NFS, Archivos compartidos con Windows, Controlador de dominio Samba |
| [08 · Contenedores y persistencia en WordPress](labs/08-containers-and-persistent-wordpress/README.es.md) | Motor de Docker, Portainer y Nginx, WordPress con Compose |
| [09 · Infraestructura como código y equipos mixtos](labs/09-infrastructure-as-code-and-mixed-fleets/README.es.md) | Servicio Webmin, Terraform en DigitalOcean, Inventario de Ansible, Comprobaciones puntuales, Playbooks repetibles |
| [10 · Issabel en Rocky Linux](labs/10-issabel-on-rocky-linux/README.es.md) | Central y clientes de telefonía |

## Reproducir una práctica

Empieza con una instantánea de la máquina y una red privada de pruebas. Abre un módulo y compara las comprobaciones con los apuntes originales enlazados en cada ejercicio. Anota tus resultados reales, incluidos los fallos. Las comprobaciones presuponen que ya instalaste los servicios correspondientes.

---

[MIT](LICENSE) · [Traducción](docs/LICENSE.es.md) para las aportaciones originales de Michael Robles. Las dependencias, marcas y obras de terceros conservan sus propias condiciones.
