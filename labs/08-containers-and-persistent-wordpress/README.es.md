<p align="right"><a href="README.md">English</a></p>

# Contenedores y almacenamiento persistente

## Docker Engine en Ubuntu

### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](docker-engine/images/docker-service-on-ubuntu.png)

### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](docker-engine/images/client-and-server-versions.png)

### 3. Descargar la imagen de NGINX

Ejecuta `sudo docker pull nginx:latest`. El mensaje `Downloaded newer image for nginx:latest` identifica la imagen que descargó Docker. El puerto web se publica al crear el contenedor en el siguiente paso.

![Descargar la imagen de NGINX](docker-engine/images/download-nginx-image.png)

### 4. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Apuntes y comandos](docker-engine/commands.es.txt) · [Guía del tema](docker-engine/README.es.md)

## Administración de contenedores con Portainer

Antes de iniciar el contenedor, revisa qué puertos publica en el servidor. La asignación `8000:8000` será importante en la prueba de WordPress.

### 1. Identificar la imagen de Portainer

Revisa la última línea de la descarga. Docker resuelve `portainer/portainer-ce:latest` como `docker.io/portainer/portainer-ce:latest`. La siguiente orden crea un volumen independiente para los datos de la aplicación.

![Identificar la imagen de Portainer](portainer/images/download-portainer-image.png)

### 2. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](portainer/images/persistent-portainer-data.png)

### 3. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](portainer/images/local-docker-connection.png)

### 4. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Apuntes y comandos](portainer/commands.es.txt) · [Guía del tema](portainer/README.es.md)

## WordPress con Docker Compose

La base de datos y la aplicación web se comprueban por separado. En un equipo compartido, elige un puerto libre para WordPress antes de interrumpir otro servicio.

### 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](wordpress-compose/images/permission-denied-by-the-docker-api.png)

[Abrir la captura a tamaño completo](wordpress-compose/images/permission-denied-by-the-docker-api.png)

### 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](wordpress-compose/images/port-conflict-on-8000.png)

### 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](wordpress-compose/images/process-id-and-container-id.png)

### 4. Comprobar la base de datos antes de abrir WordPress

En el siguiente registro de Compose, `wp_db` muestra `mysqld: ready for connections.` Es la comprobación de la base de datos. Después abrí WordPress en el navegador para comprobar el servicio web.

![Comprobar la base de datos antes de abrir WordPress](wordpress-compose/images/check-mysql-readiness.png)

### 5. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](wordpress-compose/images/wordpress-installation-in-the-browser.png)

### 6. Panel de WordPress

Abrí el panel de administración y vi el mensaje `Welcome to WordPress!`. El enlace `Learn more about the 6.8.2 version.` ofrece información sobre esa versión. Para confirmar cuál está instalada, consulta la sección de actualizaciones del panel.

![Panel de WordPress](wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Apuntes y comandos](wordpress-compose/commands.es.txt) · [Guía del tema](wordpress-compose/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#containers-and-persistent-wordpress)
