<p align="right"><a href="README.es.md">Español</a></p>

# Containers and persistent storage

## Docker Engine on Ubuntu

### 1. Docker service on Ubuntu

`sudo systemctl enable --now docker` starts the daemon and enables it at boot. `sudo systemctl status docker` reports `active (running)`.

![Docker service on Ubuntu](docker-engine/images/docker-service-on-ubuntu.png)

### 2. Client and server versions

`sudo docker version` reports Docker Engine Community `28.3.2` and API `1.51` on both the client and server.

![Client and server versions](docker-engine/images/client-and-server-versions.png)

### 3. Download the NGINX image

Run `sudo docker pull nginx:latest`. The message `Downloaded newer image for nginx:latest` identifies the image Docker fetched. The next step publishes the web port when creating the container.

![Download the NGINX image](docker-engine/images/download-nginx-image.png)

### 4. NGINX on host port 8888

The `mi-nginx` container uses `nginx:latest` with `-p 8888:80`. The host directory `/home/website` is mounted read-only at `/usr/share/nginx/html`. `sudo docker ps` confirms the running container and port mapping.

![NGINX on host port 8888](docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Notes and commands](docker-engine/commands.en.txt) · [Topic guide](docker-engine/README.md)

## Container management with Portainer

Before starting the container, check which host ports it publishes. The mapping `8000:8000` matters in the WordPress exercise.

### 1. Identify the Portainer image

Check the final line of the download. Docker resolves `portainer/portainer-ce:latest` to `docker.io/portainer/portainer-ce:latest`. The next command creates a separate volume for the application data.

![Identify the Portainer image](portainer/images/download-portainer-image.png)

### 2. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](portainer/images/persistent-portainer-data.png)

### 3. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](portainer/images/local-docker-connection.png)

### 4. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Notes and commands](portainer/commands.en.txt) · [Topic guide](portainer/README.md)

## WordPress with Docker Compose

The database and the web application have separate startup checks. On a shared host, choose a free port for WordPress before interrupting another service.

### 1. Permission denied by the Docker API

Compose cannot read the Docker API version and reports `PermissionError(13, 'Permission denied')`.

![Permission denied by the Docker API](wordpress-compose/images/permission-denied-by-the-docker-api.png)

[Open the full-size screenshot](wordpress-compose/images/permission-denied-by-the-docker-api.png)

### 2. Port conflict on 8000

After `sudo docker-compose up`, the database container `wp_db` is current. WordPress fails to start because `0.0.0.0:8000` is already allocated.

![Port conflict on 8000](wordpress-compose/images/port-conflict-on-8000.png)

### 3. Process ID and container ID

`sudo lsof -i TCP:8000` returns process ID `39202`. Docker rejects `sudo docker stop 39202` with `No such container`. Filtering `docker ps` by `publish=8000` identifies Portainer. The next command, `sudo docker stop a8fa0e30b007`, uses its container ID.

![Process ID and container ID](wordpress-compose/images/process-id-and-container-id.png)

### 4. Check the database before opening WordPress

In the next Compose log, `wp_db` reports `mysqld: ready for connections.` This is the database check. I then opened WordPress in the browser to check the web service.

![Check the database before opening WordPress](wordpress-compose/images/check-mysql-readiness.png)

### 5. WordPress installation in the browser

The web server now responds with the WordPress language selector.

![WordPress installation in the browser](wordpress-compose/images/wordpress-installation-in-the-browser.png)

### 6. The WordPress dashboard

I opened the dashboard and saw `Welcome to WordPress!`. The `Learn more about the 6.8.2 version.` link points to information about that release. Check the Updates screen in the dashboard to confirm the installed version.

![The WordPress dashboard](wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Notes and commands](wordpress-compose/commands.en.txt) · [Topic guide](wordpress-compose/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#containers-and-persistent-wordpress)
