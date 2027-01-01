<p align="right"><a href="README.md">English</a></p>

# WordPress con Docker Compose

La base de datos y la aplicación web se comprueban por separado. En un equipo compartido, elige un puerto libre para WordPress antes de interrumpir otro servicio.

## 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](images/permission-denied-by-the-docker-api.png)

[Abrir la captura a tamaño completo](images/permission-denied-by-the-docker-api.png)

## 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](images/port-conflict-on-8000.png)

## 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](images/process-id-and-container-id.png)

## 4. Comprobar la base de datos antes de abrir WordPress

En el siguiente registro de Compose, `wp_db` muestra `mysqld: ready for connections.` Es la comprobación de la base de datos. Después abrí WordPress en el navegador para comprobar el servicio web.

![Comprobar la base de datos antes de abrir WordPress](images/check-mysql-readiness.png)

## 5. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](images/wordpress-installation-in-the-browser.png)

## 6. Panel de WordPress

Abrí el panel de administración y vi el mensaje `Welcome to WordPress!`. El enlace `Learn more about the 6.8.2 version.` ofrece información sobre esa versión. Para confirmar cuál está instalada, consulta la sección de actualizaciones del panel.

![Panel de WordPress](images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Apuntes y comandos](commands.es.txt)

[Contenedores y almacenamiento persistente](../README.es.md) · [Colección](../../../README.es.md#containers-and-persistent-wordpress)
