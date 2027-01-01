<p align="right"><a href="README.md">English</a></p>

# Archivos compartidos entre equipos Linux con NFS

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

El vídeo usa directorios personales. `lab01` y `lab02` sustituyen a las cuentas del servidor y del cliente. El ejemplo alternativo de los apuntes usa `/srv/nfs/OS3`. Mantén la misma ruta de exportación durante cada prueba.

## 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `sample{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch sample{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](images/brace-expansion-for-test-filenames.png)

## 2. Exportación NFS para un cliente

El servidor exporta `/home/lab01/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](images/nfs-export-restricted-to-one-client.png)

## 3. Aplicar la exportación NFS con el comando correcto

`sudo exports -a` devuelve `command not found`. El archivo se llama `exports` y la orden es `sudo exportfs -a`. Después de `sudo systemctl restart nfs-kernel-server`, la consulta `sudo systemctl status nfs-kernel-server` muestra `active (exited)` con `status=0/SUCCESS`. Comprueba ahora el montaje desde el cliente.

![Aplicar la exportación NFS con el comando correcto](images/correct-exportfs.png)

## 4. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Montaje del recurso](images/mounting-the-share.png)

## 5. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](images/persistent-mount-entry.png)

## 6. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Apuntes y comandos](commands.es.txt)

[Archivos compartidos y servicios de directorio](../README.es.md) · [Colección](../../../README.es.md#nfs-samba-and-directory-services)
