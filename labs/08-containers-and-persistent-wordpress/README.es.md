<p align="right"><a href="README.md">English</a></p>

# Contenedores y almacenamiento persistente

## Docker Engine en Ubuntu

#### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](docker-engine/images/client-and-server-versions.png)

#### 3. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Comandos](docker-engine/commands.es.txt)

## Administración de contenedores con Portainer

#### 1. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](portainer/images/persistent-portainer-data.png)

#### 2. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](portainer/images/local-docker-connection.png)

#### 3. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Comandos](portainer/commands.es.txt)

## WordPress con Docker Compose

#### 1. Acceso denegado a la API de Docker

Compose no puede consultar la versión de la API de Docker y devuelve `PermissionError(13, 'Permission denied')`.

![Acceso denegado a la API de Docker](wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Conflicto en el puerto 8000

Después de `sudo docker-compose up`, el contenedor de base de datos `wp_db` está actualizado. WordPress no arranca porque `0.0.0.0:8000` ya está ocupado.

![Conflicto en el puerto 8000](wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Identificador de proceso e identificador de contenedor

`sudo lsof -i TCP:8000` devuelve el número de proceso `39202`. Docker rechaza `sudo docker stop 39202` con `No such container`. Al filtrar `docker ps` por `publish=8000` se identifica Portainer. El siguiente comando, `sudo docker stop a8fa0e30b007`, usa el identificador del contenedor.

![Identificador de proceso e identificador de contenedor](wordpress-compose/images/process-id-and-container-id.png)

#### 4. Instalación de WordPress en el navegador

El servidor web ya responde con el selector de idioma de WordPress.

![Instalación de WordPress en el navegador](wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 5. Panel de WordPress

El panel de administración carga y muestra la versión instalada, WordPress `6.8.2`.

![Panel de WordPress](wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Comandos](wordpress-compose/commands.es.txt)
