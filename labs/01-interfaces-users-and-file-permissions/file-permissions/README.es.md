<p align="right"><a href="README.md">English</a></p>

# Permisos de archivos y directorios personales

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## 1. Crear el directorio y abrir el archivo

Ejecuta `mkdir ~/materia` y abre `vi ~/materia/estudiante.txt`. La sesión se ejecuta como root y, en este caso, `~` equivale a `/root`.

![Crear el directorio y abrir el archivo](images/create-the-directory-and-open-the-file.png)

## 2. Entrar en modo de inserción en vi

Pulsa `i` para editar el archivo. En la esquina inferior izquierda aparece `-- INSERT --`.

![Entrar en modo de inserción en vi](images/enter-insert-mode-in-vi.png)

## 3. Guardar el texto y definir los permisos del propietario

El editor confirma dos líneas y 24 bytes escritos. El primer cambio es `chmod 700 ~/materia/estudiante.txt`. El propietario obtiene permisos de lectura, escritura y ejecución.

![Guardar el texto y definir los permisos del propietario](images/save-the-text-and-set-owner-permissions.png)

## 4. Comparar los permisos del grupo

`chmod 070 ~/materia/estudiante.txt` asigna los tres permisos al grupo. El primer y el último dígito son cero. A continuación, `mkdir ~/materia2` prepara el destino de la copia.

![Comparar los permisos del grupo](images/compare-the-group-permissions.png)

## 5. Falta la virgulilla en la ruta de destino

La copia a `/materia2/` devuelve `Not a directory`. Se repite con `cp ~/materia/estudiante.txt ~/materia2/`. La virgulilla inicial cambia el destino.

![Falta la virgulilla en la ruta de destino](images/a-missing-tilde-in-the-copy-destination.png)

## 6. Revisar la limpieza y la primera consulta

En el video se elimina la carpeta original de prueba. El comando `ls -ls ~materia2` devuelve `No such file or directory` porque falta la barra en la ruta.

![Revisar la limpieza y la primera consulta](images/review-cleanup-and-the-first-lookup.png)

## 7. La ruta completa del directorio personal

`ls -ld ~materia2` falla. Al reponer la barra, `ls -ld ~/materia2` resuelve a `/root/materia2`. El listado final comprueba el directorio, sin mostrar su contenido.

![La ruta completa del directorio personal](images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#interfaces-users-and-file-permissions)
