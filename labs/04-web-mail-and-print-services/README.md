<p align="right"><a href="README.es.md">Español</a></p>

# Web, mail and print services

## Apache and NGINX on the same server

I checked syntax, the listening port and the response from a second machine in that order. A successful syntax check can still leave the site offline.

### 1. Apache virtual host

In this example, `a2ensite sitio-lab.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](apache-nginx/images/apache-virtual-host.png)

### 2. Missing semicolon in the NGINX server block

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

### 3. Port 80 already in use

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](apache-nginx/images/port-80-already-in-use.png)

### 4. Check the second port in the NGINX log

After changing the listener, the log still reports `Address already in use`, this time for `0.0.0.0:8080`. Check the port in each error before testing the site from Windows. These lines do not identify the process that held it.

![Check the second port in the NGINX log](apache-nginx/images/check-the-second-port.png)

### 5. HTTP response in the Windows terminal

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](apache-nginx/images/http-response-in-the-windows-terminal.png)

### 6. The NGINX site in the browser

The browser renders the page served on port 8080.

![The NGINX site in the browser](apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Notes and commands](apache-nginx/commands.en.txt) · [Topic guide](apache-nginx/README.md)

## Outgoing mail with Postfix and Gmail

I kept the credentials out of the recording excerpts. The final SMTP response confirms acceptance by the relay. Delivery to the recipient would require a separate check.

### 1. Review the initial Postfix configuration

The installer highlights `Internet Site`. That screen describes direct SMTP delivery. The later relay setup uses separate settings in `main.cf`, including the SASL lookup table.

![Review the initial Postfix configuration](postfix/images/postfix-configuration-type.png)

### 2. SASL password table error

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](postfix/images/sasl-password-table-error.png)

### 3. An extra letter in the parameter name

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](postfix/images/an-extra-letter-in-the-parameter-name.png)

### 4. Corrected Postfix map

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](postfix/images/corrected-postfix-map.png)

### 5. Relay acceptance

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](postfix/images/relay-acceptance.png)

[Open the full-size screenshot](postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Notes and commands](postfix/commands.en.txt) · [Topic guide](postfix/README.md)

## Printing to PDF from Windows with CUPS

### 1. Identify the PDF printer driver

Run `apt install cups cups-pdf -y`. APT selects `printer-driver-cups-pdf` for `cups-pdf`. Use the selected name when checking the installed packages.

![Identify the PDF printer driver](cups/images/resolve-cups-pdf-driver.png)

### 2. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](cups/images/virtual-printer-connection.png)

### 3. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](cups/images/two-queues-ready-to-print.png)

### 4. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` lists `Microsoft_Word_-_HOLA.docx.pdf` at 4,257 bytes. The exercise called for printing from Windows. The listing confirms the file on the server. Identifying the client that submitted the job would require checking the queue log.

![PDF output on the server](cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Notes and commands](cups/commands.en.txt) · [Topic guide](cups/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#web-mail-and-print-services)
