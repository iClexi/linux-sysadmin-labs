<p align="right"><a href="README.md">English</a></p>

# Impresión en PDF desde Windows con CUPS

## 1. Identificar el controlador de impresión PDF

Ejecuta `apt install cups cups-pdf -y`. APT selecciona `printer-driver-cups-pdf` para satisfacer la solicitud de `cups-pdf`. Usa el nombre que eligió APT al consultar los paquetes instalados.

![Identificar el controlador de impresión PDF](images/resolve-cups-pdf-driver.png)

## 2. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](images/virtual-printer-connection.png)

## 3. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](images/two-queues-ready-to-print.png)

## 4. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf` con un tamaño de 4257 bytes. La práctica contemplaba imprimir desde Windows. Este listado confirma el archivo en el servidor. Para identificar al cliente que envió el trabajo habría que consultar el registro de la cola.

![Archivo PDF en el servidor](images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Apuntes y comandos](commands.es.txt)

[Servicios web, correo e impresión](../README.es.md) · [Colección](../../../README.es.md#web-mail-and-print-services)
