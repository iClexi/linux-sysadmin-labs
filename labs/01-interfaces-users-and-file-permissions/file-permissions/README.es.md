<p align="right"><a href="README.md">English</a></p>

# Permisos de archivos y directorios personales

#### 1. Permisos del propietario y del grupo

En la sesión se cambia `~/materia/estudiante.txt` primero con `chmod 700` y luego con `chmod 070`. El primer modo asigna todos los permisos al propietario y el segundo al grupo.

![Permisos del propietario y del grupo](images/owner-and-group-permission-bits.png)

#### 2. Falta la virgulilla en la ruta de destino

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](images/a-missing-tilde-in-the-copy-destination.png)

#### 3. La ruta completa del directorio personal

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](commands.es.txt)
