<p align="right"><a href="README.es.md">Español</a></p>

# Printing to PDF from Windows with CUPS

## 1. Identify the PDF printer driver

Run `apt install cups cups-pdf -y`. APT selects `printer-driver-cups-pdf` for `cups-pdf`. Use the selected name when checking the installed packages.

![Identify the PDF printer driver](images/resolve-cups-pdf-driver.png)

## 2. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](images/virtual-printer-connection.png)

## 3. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](images/two-queues-ready-to-print.png)

## 4. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` lists `Microsoft_Word_-_HOLA.docx.pdf` at 4,257 bytes. The exercise called for printing from Windows. The listing confirms the file on the server. Identifying the client that submitted the job would require checking the queue log.

![PDF output on the server](images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Notes and commands](commands.en.txt)

[Web, mail and print services](../README.md) · [Collection](../../../README.md#web-mail-and-print-services)
