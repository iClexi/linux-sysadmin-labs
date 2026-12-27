<p align="right"><a href="README.md">English</a></p>

# Cifrado de archivos con GnuPG

#### 1. Destinatario ausente del llavero

El primer intento con `gpg -e -r michael20250845 secreto.txt` termina con `No public key`. GnuPG no encuentra una clave pública para ese identificador en el llavero local.

![Destinatario ausente del llavero](images/recipient-missing-from-the-keyring.png)

#### 2. Opción de salida en GnuPG

La terminal primero rechaza `pgp`. Luego `gpg` rechaza `-0`, escrito con el número cero. La opción que indica el archivo de salida lleva una o minúscula, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![Opción de salida en GnuPG](images/the-output-option-in-gnupg.png)

#### 3. Archivo de prueba recuperado

`ls` muestra el archivo de entrada, la copia cifrada y `secretodes.txt`. Al ejecutar `cat secretodes.txt` se lee el mensaje de prueba recuperado.

![Archivo de prueba recuperado](images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Comandos](commands.es.txt)
