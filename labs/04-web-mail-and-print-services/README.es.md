[English](README.md) &nbsp; / &nbsp; **Español**

## 04 &nbsp; / &nbsp; Servicios web, correo e impresión

Un servicio activo puede mostrar otro sitio, dejar el correo en cola o rechazar un trabajo de impresión. Comprueba el resultado que recibe el cliente.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Sitios virtuales de Apache

Compara el sitio predeterminado con el nombre configurado. Si responde la página equivocada, repite la solicitud con el encabezado Host correspondiente.

```sh
apache2ctl configtest
apache2ctl -S
curl -I http://127.0.0.1/
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%201%20-%20Servidor%20HTTP.txt)

### 2. Relay de Postfix

Revisa el relay elegido y distingue un mensaje en cola de una entrega confirmada. Evita mostrar destinatarios en capturas.

```sh
postconf -h relayhost
systemctl is-active postfix
postqueue -p
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%202%20-%20Servidor%20Postfix.txt)

### 3. Impresora PDF de CUPS

Identifica la impresora predeterminada, envía una página de prueba desde el cliente y compara el identificador del trabajo con el PDF resultante.

```sh
systemctl is-active cups
lpstat -t
lpstat -W completed -o
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%203%20-%20Instalar%20un%20servidor%20de%20Impresion.txt)

### Qué registrar

Protege las credenciales del relay. Limita la administración de impresión al laboratorio y revisa las colas de forma local.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Réplica de archivos y continuidad HTTP](../05-file-replication-and-http-failover/README.es.md)
