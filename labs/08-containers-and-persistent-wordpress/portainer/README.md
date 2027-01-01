<p align="right"><a href="README.es.md">Español</a></p>

# Container management with Portainer

Before starting the container, check which host ports it publishes. The mapping `8000:8000` matters in the WordPress exercise.

## 1. Identify the Portainer image

Check the final line of the download. Docker resolves `portainer/portainer-ce:latest` to `docker.io/portainer/portainer-ce:latest`. The next command creates a separate volume for the application data.

![Identify the Portainer image](images/download-portainer-image.png)

## 2. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](images/persistent-portainer-data.png)

## 3. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](images/local-docker-connection.png)

## 4. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Notes and commands](commands.en.txt)

[Containers and persistent storage](../README.md) · [Collection](../../../README.md#containers-and-persistent-wordpress)
