<p align="right"><a href="README.md">English</a></p>

# Apache y NGINX en el mismo servidor

Comprobé primero la sintaxis, luego el puerto de escucha y por último la respuesta desde otro equipo. El sitio puede seguir sin responder aunque pase la prueba de sintaxis.

## 1. Sitio virtual de Apache

En este ejemplo, `a2ensite sitio-lab.conf` habilita el sitio virtual en Apache. El cambio se aplica con `systemctl reload apache2`.

![Sitio virtual de Apache](images/apache-virtual-host.png)

## 2. Falta un punto y coma en el bloque de NGINX

`nginx -t` señala la línea 9 de `/etc/nginx/sites-enabled/misitio`. A la directiva `root` le falta el punto y coma final.

![Falta un punto y coma en el bloque de NGINX](images/missing-semicolon-in-the-nginx-server-block.png)

## 3. El puerto 80 está ocupado

La sintaxis ya es válida. La recarga falla porque NGINX está inactivo. `systemctl status nginx` identifica el siguiente problema con `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![El puerto 80 está ocupado](images/port-80-already-in-use.png)

## 4. Revisar el segundo puerto en el registro de NGINX

Tras cambiar el puerto de escucha, el registro vuelve a mostrar `Address already in use`, esta vez para `0.0.0.0:8080`. Revisa el puerto de cada error antes de probar el sitio desde Windows. Estas líneas no identifican qué proceso lo ocupaba.

![Revisar el segundo puerto en el registro de NGINX](images/check-the-second-port.png)

## 5. Respuesta HTTP en la consola de Windows

Windows no reconoce `telnet`. Desde la misma consola, `curl http://10.0.0.200:8080` devuelve el HTML del sitio de NGINX.

![Respuesta HTTP en la consola de Windows](images/http-response-in-the-windows-terminal.png)

## 6. El sitio de NGINX en el navegador

El navegador presenta la página servida por el puerto 8080.

![El sitio de NGINX en el navegador](images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Apuntes y comandos](commands.es.txt)

[Servicios web, correo e impresión](../README.es.md) · [Colección](../../../README.es.md#web-mail-and-print-services)
