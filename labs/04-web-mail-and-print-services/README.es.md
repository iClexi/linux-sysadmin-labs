[English](README.md) &nbsp; / &nbsp; **Español**

## 04 &nbsp; / &nbsp; Servicios web, correo e impresión

Un servicio activo puede mostrar otro sitio, dejar el correo en cola o rechazar un trabajo de impresión. Comprueba el resultado que recibe el cliente.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Sitios virtuales de Apache

Compara el sitio predeterminado con el nombre configurado. Si responde la página equivocada, repite la solicitud con el encabezado Host correspondiente.

```sh
apache2ctl configtest
apache2ctl -S
curl -I http://127.0.0.1/
```

[Video 4.1](https://youtu.be/WX8tEPQS_rg) · [English notes](notes/04-01.en.txt) · [Apuntes en español](notes/04-01.es.txt)

### 2. Relay de Postfix

Revisa el relay elegido y distingue un mensaje en cola de una entrega confirmada. Evita mostrar destinatarios en capturas.

```sh
postconf -h relayhost
systemctl is-active postfix
postqueue -p
```

[Video 4.2](https://youtu.be/3D6ZiT-LnDs) · [English notes](notes/04-02.en.txt) · [Apuntes en español](notes/04-02.es.txt)

### 3. Impresora PDF de CUPS

Identifica la impresora predeterminada, envía una página de prueba desde el cliente y compara el identificador del trabajo con el PDF resultante.

```sh
systemctl is-active cups
lpstat -t
lpstat -W completed -o
```

[Video 4.3](https://youtu.be/5o1l3VROgRs) · [English notes](notes/04-03.en.txt) · [Apuntes en español](notes/04-03.es.txt)

### Qué registrar

Protege las credenciales del relay. Limita la administración de impresión al laboratorio y revisa las colas de forma local.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Réplica de archivos y continuidad HTTP](../05-file-replication-and-http-failover/README.es.md)
