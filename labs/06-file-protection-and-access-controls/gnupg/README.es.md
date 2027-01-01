<p align="right"><a href="README.md">English</a></p>

# Cifrado de archivos con GnuPG

Usé un archivo de prueba. `lab01` sustituye al identificador local del destinatario en el comando.

## 1. Instalar las herramientas de GnuPG

Ejecuta `sudo apt install gnupg2 -y`. APT selecciona el paquete y llega a `Setting up gnupg2`. El paso siguiente comprueba la clave del destinatario en el llavero de la cuenta actual.

![Instalar las herramientas de GnuPG](images/install-gnupg-tools.png)

## 2. Destinatario ausente del llavero

El primer intento con `gpg -e -r lab01 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](images/recipient-missing-from-the-keyring.png)

## 3. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](images/the-output-option-in-gnupg.png)

## 4. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Apuntes y comandos](commands.es.txt)

[Protección de archivos y control de acceso](../README.es.md) · [Colección](../../../README.es.md#file-protection-and-access-controls)
