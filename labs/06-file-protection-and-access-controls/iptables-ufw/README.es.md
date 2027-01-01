<p align="right"><a href="README.md">English</a></p>

# Reglas de cortafuegos con iptables y UFW

Usa la consola de la máquina virtual. Bloquear el puerto 22 puede interrumpir el acceso remoto. Los números de regla solo corresponden a las tablas de las capturas.

## 1. Leer los números de regla antes de hacer cambios

En la consola de la máquina virtual, ejecuta `sudo iptables -L INPUT -v -n --line-numbers`. La regla 7 descarta tráfico TCP al puerto 80 y el contador de paquetes está a cero. Consulta de nuevo la lista tras cada eliminación porque las posiciones cambian.

![Leer los números de regla antes de hacer cambios](images/inspect-input-before-deletion.png)

## 2. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](images/rule-numbers-after-deletion.png)

## 3. Reglas de UFW para SSH y FTP

Desde la consola de la máquina virtual, `sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](images/ufw-rules-for-ssh-and-ftp.png)

## 4. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Apuntes y comandos](commands.es.txt)

[Protección de archivos y control de acceso](../README.es.md) · [Colección](../../../README.es.md#file-protection-and-access-controls)
