<p align="right"><a href="README.md">English</a></p>

# Respaldos e informes de red con Bash

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

El informe y el respaldo son archivos distintos. El listado posterior solo comprueba el informe.

## 1. Permisos del script

La terminal rechaza `LS`, mientras que `ls` funciona. `./back.sh` devuelve `Permission denied` antes de aplicar el permiso de ejecución con `chmod +x back.sh`.

![Permisos del script](images/script-permissions.png)

## 2. Fallo al listar el respaldo

El script anuncia que creó el respaldo. Al ejecutar `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` intenta conectar con `bak_11-06-2025` y muestra `Cannot connect`. El corte coincide con los dos puntos del nombre. La línea `tar: Child returned status 128` corresponde al proceso hijo. El listado falló y quedó pendiente verificar el contenido.

![Fallo al listar el respaldo](images/the-archive-listing-fails.png)

## 3. Informe de red guardado en el escritorio

El segundo script también empieza con un error de permisos. Tras `chmod +x ifconfig1.sh`, `./ifconfig1.sh` acepta el nombre `reportSo3` e indica que creó un archivo de texto en el escritorio.

![Informe de red guardado en el escritorio](images/a-network-report-on-the-desktop.png)

## 4. Localizar el informe en la carpeta de destino

Ejecuta `ls` en `~/Desktop`. El listado incluye `reportSo3.txt`, el nombre elegido al ejecutar el script. Así se comprueba que existe el archivo. Para revisar el contenido hay que abrirlo.

![Localizar el informe en la carpeta de destino](images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Apuntes y comandos](commands.es.txt)

[Arranque, Bash y SSH](../README.es.md) · [Colección](../../../README.es.md#boot-settings-shell-scripts-and-ssh)
