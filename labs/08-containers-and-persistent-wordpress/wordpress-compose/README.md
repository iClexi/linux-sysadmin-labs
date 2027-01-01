<p align="right"><a href="README.es.md">Español</a></p>

# WordPress with Docker Compose

The database and the web application have separate startup checks. On a shared host, choose a free port for WordPress before interrupting another service.

## 1. Permission denied by the Docker API

Compose cannot read the Docker API version and reports `PermissionError(13, 'Permission denied')`.

![Permission denied by the Docker API](images/permission-denied-by-the-docker-api.png)

[Open the full-size screenshot](images/permission-denied-by-the-docker-api.png)

## 2. Port conflict on 8000

After `sudo docker-compose up`, the database container `wp_db` is current. WordPress fails to start because `0.0.0.0:8000` is already allocated.

![Port conflict on 8000](images/port-conflict-on-8000.png)

## 3. Process ID and container ID

`sudo lsof -i TCP:8000` returns process ID `39202`. Docker rejects `sudo docker stop 39202` with `No such container`. Filtering `docker ps` by `publish=8000` identifies Portainer. The next command, `sudo docker stop a8fa0e30b007`, uses its container ID.

![Process ID and container ID](images/process-id-and-container-id.png)

## 4. Check the database before opening WordPress

In the next Compose log, `wp_db` reports `mysqld: ready for connections.` This is the database check. I then opened WordPress in the browser to check the web service.

![Check the database before opening WordPress](images/check-mysql-readiness.png)

## 5. WordPress installation in the browser

The web server now responds with the WordPress language selector.

![WordPress installation in the browser](images/wordpress-installation-in-the-browser.png)

## 6. The WordPress dashboard

I opened the dashboard and saw `Welcome to WordPress!`. The `Learn more about the 6.8.2 version.` link points to information about that release. Check the Updates screen in the dashboard to confirm the installed version.

![The WordPress dashboard](images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Notes and commands](commands.en.txt)

[Containers and persistent storage](../README.md) · [Collection](../../../README.md#containers-and-persistent-wordpress)
