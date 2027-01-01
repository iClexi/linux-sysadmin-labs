<p align="right"><a href="README.md">English</a></p>

# Correo saliente con Postfix y Gmail

Omití las credenciales de las capturas. La respuesta SMTP final confirma la aceptación por el servidor de retransmisión. Para acreditar la entrega habría que comprobar el buzón de destino.

## 1. Revisar la configuración inicial de Postfix

El instalador resalta `Internet Site`. Esa pantalla describe la entrega directa por SMTP. Para usar después el servidor de retransmisión hay que configurar otros parámetros en `main.cf`, entre ellos la tabla SASL.

![Revisar la configuración inicial de Postfix](images/postfix-configuration-type.png)

## 2. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](images/sasl-password-table-error.png)

## 3. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](images/an-extra-letter-in-the-parameter-name.png)

## 4. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](images/corrected-postfix-map.png)

## 5. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](images/relay-acceptance.png)

[Abrir la captura a tamaño completo](images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Apuntes y comandos](commands.es.txt)

[Servicios web, correo e impresión](../README.es.md) · [Colección](../../../README.es.md#web-mail-and-print-services)
