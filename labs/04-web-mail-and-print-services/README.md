<p align="right"><a href="README.es.md">Español</a></p>

# Web, mail and print services

## Apache and NGINX on the same server

#### 1. Apache virtual host

`a2ensite michaelrobles.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](apache-nginx/images/apache-virtual-host.png)

#### 2. Missing semicolon in the NGINX server block

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. Port 80 already in use

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](apache-nginx/images/port-80-already-in-use.png)

#### 4. HTTP response in the Windows terminal

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 5. The NGINX site in the browser

The browser renders the page served on port 8080.

![The NGINX site in the browser](apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Commands](apache-nginx/commands.en.txt)

## Outgoing mail with Postfix and Gmail

#### 1. SASL password table error

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](postfix/images/sasl-password-table-error.png)

#### 2. An extra letter in the parameter name

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 3. Corrected Postfix map

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](postfix/images/corrected-postfix-map.png)

#### 4. Relay acceptance

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Commands](postfix/commands.en.txt)

## Printing to PDF from Windows with CUPS

#### 1. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](cups/images/virtual-printer-connection.png)

#### 2. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](cups/images/two-queues-ready-to-print.png)

#### 3. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` shows `Microsoft_Word_-_HOLA.docx.pdf`, the output from the Windows print job.

![PDF output on the server](cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Commands](cups/commands.en.txt)
