<p align="right"><a href="README.md">English</a></p>

# Reglas de cortafuegos con iptables y UFW

#### 1. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](images/rule-numbers-after-deletion.png)

#### 2. Reglas de UFW para SSH y FTP

`sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](images/ufw-rules-for-ssh-and-ftp.png)

#### 3. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Comandos](commands.es.txt)
