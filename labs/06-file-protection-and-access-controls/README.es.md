<p align="right"><a href="README.md">English</a></p>

# Protección de archivos y control de acceso

## Cifrado de archivos con GnuPG

#### 1. Destinatario ausente del llavero

El primer intento con `gpg -e -r michael20250845 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](gnupg/images/recipient-missing-from-the-keyring.png)

#### 2. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](gnupg/images/the-output-option-in-gnupg.png)

#### 3. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Comandos](gnupg/commands.es.txt)

## Reglas de cortafuegos con iptables y UFW

#### 1. Numeración de las reglas después de una eliminación

`sudo iptables -L INPUT -v -n --line-numbers` muestra las posiciones de las reglas. Tras `sudo iptables -D INPUT 6`, el intento de borrar la posición 7 devuelve `Index of deletion too big`. La siguiente consulta muestra la cadena actualizada.

![Numeración de las reglas después de una eliminación](iptables-ufw/images/rule-numbers-after-deletion.png)

#### 2. Reglas de UFW para SSH y FTP

`sudo ufw enable` activa el cortafuegos y configura su inicio con el sistema. La terminal muestra cómo `sudo ufw deny 22/tcp` actualiza las reglas para IPv4 e IPv6. A continuación aparece `sudo ufw deny 21/tcp`.

![Reglas de UFW para SSH y FTP](iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 3. Conexiones FTP desde Windows

El cliente Windows ejecuta `ftp 10.0.0.200` varias veces. La primera conexión recibe un saludo `220`, la siguiente agota el tiempo de espera y la última vuelve a llegar a vsFTPd.

![Conexiones FTP desde Windows](iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Comandos](iptables-ufw/commands.es.txt)

## Alertas de red con Snort

#### 1. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](snort/images/local-protocol-rules.png)

#### 2. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](snort/images/live-icmp-alerts.png)

#### 3. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Comandos](snort/commands.es.txt)

## Autenticación de dos factores para SSH

#### 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](ssh-mfa/images/rejected-sign-in.png)

#### 4. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Comandos](ssh-mfa/commands.es.txt)
