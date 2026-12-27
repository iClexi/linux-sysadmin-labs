<p align="right"><a href="README.md">English</a></p>

# Archivos compartidos entre equipos Linux con NFS

#### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `Adrian{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch Adrian{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](images/brace-expansion-for-test-filenames.png)

#### 2. Exportación NFS para un cliente

El servidor exporta `/home/michael20250845/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](images/nfs-export-restricted-to-one-client.png)

#### 3. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Montaje del recurso](images/mounting-the-share.png)

#### 4. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](images/persistent-mount-entry.png)

#### 5. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Comandos](commands.es.txt)
