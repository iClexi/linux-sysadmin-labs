[English](README.md) &nbsp; / &nbsp; **Español**

## 03 &nbsp; / &nbsp; Arranque, scripts de Bash y SSH

Recupera el acceso a una máquina de prueba diferenciando el arranque, la ejecución de Bash y el servicio SSH.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Valores de GRUB

Compara las opciones solicitadas con las del arranque actual. Conserva una copia de la configuración anterior antes de probar el menú.

```sh
grep '^GRUB_' /etc/default/grub
cat /proc/cmdline
```

[Video 3.1](https://youtu.be/GGjDnubMXc8) · [English notes](notes/03-01.en.txt) · [Apuntes en español](notes/03-01.es.txt)

### 2. Sintaxis de Bash

Un cero indica que Bash entendió la sintaxis. Todavía quedan por comprobar los permisos, las variables de entorno y los programas necesarios.

```sh
printf '%s\n' 'echo "Lab ready"' | bash -n
echo "$?"
```

[Video 3.2](https://youtu.be/fGu3YiPTCR0) · [English notes](notes/03-02.en.txt) · [Apuntes en español](notes/03-02.es.txt)

### 3. Servicio SSH

Revisa la sintaxis antes de recargar. Compara el puerto configurado con el socket y prueba una segunda sesión desde un cliente autorizado.

```sh
systemctl is-active ssh
sudo sshd -t
ss -ltn
```

[Video 3.3](https://youtu.be/AWlR5x99_SU) · [English notes](notes/03-03.en.txt) · [Apuntes en español](notes/03-03.es.txt)

### Qué registrar

Mantén disponible la consola de la máquina. Una sesión de SSH abierta no demuestra que puedas iniciar otra.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Servicios web, correo e impresión](../04-web-mail-and-print-services/README.es.md)
