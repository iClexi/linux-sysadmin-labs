<p align="right"><a href="README.md">English</a></p>

# Autenticación de dos factores para SSH

Mantén disponible una consola. Como precaución, valida la configuración con `sudo sshd -t` antes de reiniciar el servicio. Esta comprobación no aparece en la grabación.

## 1. Módulo PAM de SSH

La configuración PAM de SSH incluye `pam_google_authenticator.so` encima de `@include common-auth`. La línea conserva `nullok`, por lo que el comportamiento puede variar en cuentas que no han configurado el segundo factor.

![Módulo PAM de SSH](images/pam-module-for-ssh.png)

## 2. Métodos de autenticación en sshd_config

La configuración del servicio SSH muestra `UsePAM yes` y `AuthenticationMethods password,keyboard-interactive`.

![Métodos de autenticación en sshd_config](images/authentication-methods-in-sshd-config.png)

## 3. Intento de acceso rechazado

Un primer intento devuelve `Permission denied, please try again`. El mensaje por sí solo no identifica qué comprobación falló.

![Intento de acceso rechazado](images/rejected-sign-in.png)

## 4. Reiniciar SSH desde la consola de la máquina

Tras el primer rechazo volví a editar `/etc/ssh/sshd_config` y `/etc/pam.d/sshd` y ejecuté `sudo systemctl restart sshd`. Conviene conservar abierta la consola para probar otra sesión.

![Reiniciar SSH desde la consola de la máquina](images/restart-sshd-from-console.png)

## 5. Solicitud repetida de verificación

El cliente SSH de Windows ya solicita un código de verificación, una contraseña y otro código. En este intento se repite la solicitud y no se llega a mostrar una sesión iniciada.

![Solicitud repetida de verificación](images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Apuntes y comandos](commands.es.txt)

[Protección de archivos y control de acceso](../README.es.md) · [Colección](../../../README.es.md#file-protection-and-access-controls)
