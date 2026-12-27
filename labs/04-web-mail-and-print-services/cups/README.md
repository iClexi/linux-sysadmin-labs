<p align="right"><a href="README.es.md">Español</a></p>

# Printing to PDF from Windows with CUPS

#### 1. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](images/virtual-printer-connection.png)

#### 2. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](images/two-queues-ready-to-print.png)

#### 3. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` shows `Microsoft_Word_-_HOLA.docx.pdf`, the output from the Windows print job.

![PDF output on the server](images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Commands](commands.en.txt)
