<p align="right"><a href="README.md">English</a></p>

# Protección de archivos y control de acceso

## Cifrado de archivos con GnuPG

Usé un archivo de prueba. `lab01` sustituye al identificador local del destinatario en el comando.

### 1. Instalar las herramientas de GnuPG

Ejecuta `sudo apt install gnupg2 -y`. APT selecciona el paquete y llega a `Setting up gnupg2`. El paso siguiente comprueba la clave del destinatario en el llavero de la cuenta actual.

![Instalar las herramientas de GnuPG](gnupg/images/install-gnupg-tools.png)

### 2. Destinatario ausente del llavero

El primer intento con `gpg -e -r lab01 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](gnupg/images/recipient-missing-from-the-keyring.png)

### 3. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](gnupg/images/the-output-option-in-gnupg.png)

### 4. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Apuntes y comandos](gnupg/commands.es.txt) · [Guía del tema](gnupg/README.es.md)

## Reglas de cortafuegos con iptables y UFW

Usa la consola de la máquina virtual. Bloquear el puerto 22 puede interrumpir el acceso remoto. Los números de regla solo corresponden a las tablas de las capturas.

### 1. Leer los números de regla antes de hacer cambios

En la consola de la máquina virtual, ejecuta `sudo iptables -L INPUT -v -n --line-numbers`. La regla 7 descarta tráfico TCP al puerto 80 y el contador de paquetes está a cero. Consulta de nuevo la lista tras cada eliminación porque las posiciones cambian.

![Leer los números de regla antes de hacer cambios](iptables-ufw/images/inspect-input-before-deletion.png)

### 2. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](iptables-ufw/images/rule-numbers-after-deletion.png)

### 3. Reglas de UFW para SSH y FTP

Desde la consola de la máquina virtual, `sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

### 4. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Apuntes y comandos](iptables-ufw/commands.es.txt) · [Guía del tema](iptables-ufw/README.es.md)

## Alertas de red con Snort

### 1. Comprobar el inicio de Snort

La salida llega a `Initialization Complete` e identifica Snort `2.9.20 GRE (Build 82)`. A continuación compara los identificadores de las reglas locales con las alertas de consola.

![Comprobar el inicio de Snort](snort/images/snort-initialization.png)

### 2. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](snort/images/local-protocol-rules.png)

### 3. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](snort/images/live-icmp-alerts.png)

### 4. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Apuntes y comandos](snort/commands.es.txt) · [Guía del tema](snort/README.es.md)

## Autenticación de dos factores para SSH

Mantén disponible una consola. Como precaución, valida la configuración con `sudo sshd -t` antes de reiniciar el servicio. Esta comprobación no aparece en la grabación.

### 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](ssh-mfa/images/pam-module-for-ssh.png)

### 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](ssh-mfa/images/authentication-methods-in-sshd-config.png)

### 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](ssh-mfa/images/rejected-sign-in.png)

### 4. Reiniciar SSH desde la consola de la máquina

Tras el primer rechazo volví a editar `/etc/ssh/sshd_config` y `/etc/pam.d/sshd` y ejecuté `sudo systemctl restart sshd`. Conviene conservar abierta la consola para probar otra sesión.

![Reiniciar SSH desde la consola de la máquina](ssh-mfa/images/restart-sshd-from-console.png)

### 5. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Apuntes y comandos](ssh-mfa/commands.es.txt) · [Guía del tema](ssh-mfa/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#file-protection-and-access-controls)
