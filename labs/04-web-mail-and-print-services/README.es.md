<p align="right"><a href="README.md">English</a></p>

# Servicios web, correo e impresión

## Apache y NGINX en el mismo servidor

Comprobé primero la sintaxis, luego el puerto de escucha y por último la respuesta desde otro equipo. El sitio puede seguir sin responder aunque pase la prueba de sintaxis.

### 1. Sitio virtual de Apache

En este ejemplo, `a2ensite sitio-lab.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](apache-nginx/images/apache-virtual-host.png)

### 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

### 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](apache-nginx/images/port-80-already-in-use.png)

### 4. Revisar el segundo puerto en el registro de NGINX

Tras cambiar el puerto de escucha, el registro vuelve a mostrar `Address already in use`, esta vez para `0.0.0.0:8080`. Revisa el puerto de cada error antes de probar el sitio desde Windows. Estas líneas no identifican qué proceso lo ocupaba.

![Revisar el segundo puerto en el registro de NGINX](apache-nginx/images/check-the-second-port.png)

### 5. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](apache-nginx/images/http-response-in-the-windows-terminal.png)

### 6. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Apuntes y comandos](apache-nginx/commands.es.txt) · [Guía del tema](apache-nginx/README.es.md)

## Correo saliente con Postfix y Gmail

Omití las credenciales de las capturas. La respuesta SMTP final confirma la aceptación por el servidor de retransmisión. Para acreditar la entrega habría que comprobar el buzón de destino.

### 1. Revisar la configuración inicial de Postfix

El instalador resalta `Internet Site`. Esa pantalla describe la entrega directa por SMTP. Para usar después el servidor de retransmisión hay que configurar otros parámetros en `main.cf`, entre ellos la tabla SASL.

![Revisar la configuración inicial de Postfix](postfix/images/postfix-configuration-type.png)

### 2. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](postfix/images/sasl-password-table-error.png)

### 3. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](postfix/images/an-extra-letter-in-the-parameter-name.png)

### 4. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](postfix/images/corrected-postfix-map.png)

### 5. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](postfix/images/relay-acceptance.png)

[Abrir la captura a tamaño completo](postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Apuntes y comandos](postfix/commands.es.txt) · [Guía del tema](postfix/README.es.md)

## Impresión en PDF desde Windows con CUPS

### 1. Identificar el controlador de impresión PDF

Ejecuta `apt install cups cups-pdf -y`. APT selecciona `printer-driver-cups-pdf` para satisfacer la solicitud de `cups-pdf`. Usa el nombre que eligió APT al consultar los paquetes instalados.

![Identificar el controlador de impresión PDF](cups/images/resolve-cups-pdf-driver.png)

### 2. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](cups/images/virtual-printer-connection.png)

### 3. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](cups/images/two-queues-ready-to-print.png)

### 4. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf` con un tamaño de 4257 bytes. La práctica contemplaba imprimir desde Windows. Este listado confirma el archivo en el servidor. Para identificar al cliente que envió el trabajo habría que consultar el registro de la cola.

![Archivo PDF en el servidor](cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Apuntes y comandos](cups/commands.es.txt) · [Guía del tema](cups/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#web-mail-and-print-services)
