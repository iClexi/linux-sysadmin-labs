<p align="right"><a href="README.md">English</a></p>

# Impresión en PDF desde Windows con CUPS

#### 1. Conexión de la impresora virtual

La cola `PDFlol` usa `cups-pdf:/` como destino de impresión virtual en Ubuntu.

![Conexión de la impresora virtual](images/virtual-printer-connection.png)

#### 2. Dos colas disponibles para imprimir

CUPS muestra las colas `PDF` y `PDFlol`, ambas en estado `Idle`.

![Dos colas disponibles para imprimir](images/two-queues-ready-to-print.png)

#### 3. Archivo PDF en el servidor

`ls -l /var/spool/cups-pdf/ANONYMOUS` muestra `Microsoft_Word_-_HOLA.docx.pdf`, el archivo generado por la impresión desde Windows.

![Archivo PDF en el servidor](images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Comandos](commands.es.txt)
