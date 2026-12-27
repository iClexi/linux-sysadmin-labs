<p align="right"><a href="README.md">English</a></p>

# Servicios web, correo e impresión

## Apache y NGINX en el mismo servidor

#### 1. Sitio virtual de Apache

`a2ensite michaelrobles.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](apache-nginx/images/apache-virtual-host.png)

#### 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](apache-nginx/images/port-80-already-in-use.png)

#### 4. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 5. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Comandos](apache-nginx/commands.es.txt)

## Correo saliente con Postfix y Gmail

#### 1. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](postfix/images/sasl-password-table-error.png)

#### 2. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 3. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](postfix/images/corrected-postfix-map.png)

#### 4. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Comandos](postfix/commands.es.txt)

## Impresión en PDF desde Windows con CUPS

#### 1. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](cups/images/virtual-printer-connection.png)

#### 2. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](cups/images/two-queues-ready-to-print.png)

#### 3. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf`, el archivo generado por la impresión desde Windows.

![Archivo PDF en el servidor](cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Comandos](cups/commands.es.txt)
