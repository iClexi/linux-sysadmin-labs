<p align="right"><a href="README.es.md">Español</a></p>

# Apache and NGINX on the same server

I checked syntax, the listening port and the response from a second machine in that order. A successful syntax check can still leave the site offline.

## 1. Apache virtual host

In this example, `a2ensite sitio-lab.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](images/apache-virtual-host.png)

## 2. Missing semicolon in the NGINX server block

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](images/missing-semicolon-in-the-nginx-server-block.png)

## 3. Port 80 already in use

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](images/port-80-already-in-use.png)

## 4. Check the second port in the NGINX log

After changing the listener, the log still reports `Address already in use`, this time for `0.0.0.0:8080`. Check the port in each error before testing the site from Windows. These lines do not identify the process that held it.

![Check the second port in the NGINX log](images/check-the-second-port.png)

## 5. HTTP response in the Windows terminal

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](images/http-response-in-the-windows-terminal.png)

## 6. The NGINX site in the browser

The browser renders the page served on port 8080.

![The NGINX site in the browser](images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Notes and commands](commands.en.txt)

[Web, mail and print services](../README.md) · [Collection](../../../README.md#web-mail-and-print-services)
