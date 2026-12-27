**English** &nbsp; / &nbsp; [Español](README.es.md)

## 08 &nbsp; / &nbsp; Containers and persistent WordPress

A blog survives a container restart. Will it survive recreation? Trace the web files and the database to separate persistent volumes.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Docker Engine

Distinguish a working command-line client from a reachable engine. Record the version returned by the server.

```sh
docker version
docker info --format '{{.ServerVersion}}'
docker ps
```

[Video 8.1](https://youtu.be/NU4SpaCJSgE) · [English notes](notes/08-01.en.txt) · [Apuntes en español](notes/08-01.es.txt)

### 2. Portainer and Nginx

Match the configured upstream with the port published by the container. Check that the admin endpoint is restricted to trusted clients.

```sh
docker ps --format 'table {{.Names}}\t{{.Ports}}'
sudo nginx -t
```

[Video 8.2](https://youtu.be/HE86PGQovWc) · [English notes](notes/08-02.en.txt) · [Apuntes en español](notes/08-02.es.txt)

### 3. WordPress with Compose

From the Compose directory, identify the app and database services. Confirm a test post and its media are still present after a controlled restart.

```sh
docker compose config --services
docker compose ps
docker volume ls
```

[Video 8.3](https://youtu.be/eQ6FjgvSb0M) · [English notes](notes/08-03.en.txt) · [Apuntes en español](notes/08-03.es.txt)

### What to record

Capture the volume names and take a backup before any recreation. Keep the management console on an isolated network.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Infrastructure as code and mixed fleets](../09-infrastructure-as-code-and-mixed-fleets/README.md)
