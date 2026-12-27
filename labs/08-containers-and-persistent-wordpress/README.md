<p align="right"><a href="README.es.md">Español</a></p>

# Containers and persistent storage

## Docker Engine on Ubuntu

#### 1. Docker service on Ubuntu

`sudo systemctl enable --now docker` starts the daemon and enables it at boot. `sudo systemctl status docker` reports `active (running)`.

![Docker service on Ubuntu](docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Client and server versions

`sudo docker version` reports Docker Engine Community `28.3.2` and API `1.51` on both the client and server.

![Client and server versions](docker-engine/images/client-and-server-versions.png)

#### 3. NGINX on host port 8888

The `mi-nginx` container uses `nginx:latest` with `-p 8888:80`. The host directory `/home/website` is mounted read-only at `/usr/share/nginx/html`. `sudo docker ps` confirms the running container and port mapping.

![NGINX on host port 8888](docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Commands](docker-engine/commands.en.txt)

## Container management with Portainer

#### 1. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](portainer/images/persistent-portainer-data.png)

#### 2. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](portainer/images/local-docker-connection.png)

#### 3. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Commands](portainer/commands.en.txt)

## WordPress with Docker Compose

#### 1. Permission denied by the Docker API

Compose cannot read the Docker API version and reports `PermissionError(13, 'Permission denied')`.

![Permission denied by the Docker API](wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Port conflict on 8000

After `sudo docker-compose up`, the database container `wp_db` is current. WordPress fails to start because `0.0.0.0:8000` is already allocated.

![Port conflict on 8000](wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Process ID and container ID

`sudo lsof -i TCP:8000` returns process ID `39202`. Docker rejects `sudo docker stop 39202` with `No such container`. Filtering `docker ps` by `publish=8000` identifies Portainer. The next command, `sudo docker stop a8fa0e30b007`, uses its container ID.

![Process ID and container ID](wordpress-compose/images/process-id-and-container-id.png)

#### 4. WordPress installation in the browser

The web server now responds with the WordPress language selector.

![WordPress installation in the browser](wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 5. The WordPress dashboard

The administrator dashboard loads and identifies the installed version as WordPress `6.8.2`.

![The WordPress dashboard](wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Commands](wordpress-compose/commands.en.txt)
