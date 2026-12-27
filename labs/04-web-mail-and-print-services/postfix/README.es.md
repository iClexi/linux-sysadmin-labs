<p align="right"><a href="README.md">English</a></p>

# Correo saliente con Postfix y Gmail

#### 1. Error de la tabla de contraseñas SASL

Postfix se detiene al no encontrar la tabla de contraseñas de SASL. El registro indica el nombre del parámetro que espera, `smtp_sasl_password_maps`.

![Error de la tabla de contraseñas SASL](images/sasl-password-table-error.png)

#### 2. Una letra de más en el nombre del parámetro

En `main.cf`, `smtp_sasl_passwords_maps` tiene una `s` de más al final de `password`. Postfix no reconoce esa opción.

![Una letra de más en el nombre del parámetro](images/an-extra-letter-in-the-parameter-name.png)

#### 3. Ruta corregida de la tabla en Postfix

El parámetro queda como `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Ruta corregida de la tabla en Postfix](images/corrected-postfix-map.png)

#### 4. Aceptación del mensaje

El servidor de retransmisión acepta el mensaje. Postfix registra `dsn=2.0.0`, `status=sent` y una respuesta SMTP `250`.

![Aceptación del mensaje](images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Comandos](commands.es.txt)
