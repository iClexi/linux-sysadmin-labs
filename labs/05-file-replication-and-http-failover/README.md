**English** &nbsp; / &nbsp; [Español](README.es.md)

## 05 &nbsp; / &nbsp; File replication and HTTP failover

Two web nodes serve one address. Find out whether both respond with the same content and whether only one node holds the virtual address.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Rsync preview

Use two disposable directories with a single test file. Read the proposed changes, paying attention to the trailing slash. The dry run leaves the destination untouched.

```sh
rsync -ani ./source/ ./replica/
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%201%20-%20Syncronizacion%20de%20carpetas%20con%20Rsync.txt)

### 2. Heartbeat membership

Compare the peer names on both hosts. Record any disagreement in membership before testing failover.

```sh
systemctl status heartbeat --no-pager
journalctl -u heartbeat -n 12 --no-pager
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%202%20-%20Instalacion%20y%20configuracion%20del%20Cluster.txt)

### 3. Keepalived and Apache

Inspect both servers. Check for one virtual address owner and compare the two static page digests after confirming successful HTTP responses.

```sh
systemctl is-active keepalived apache2
ip -br addr
curl -fsS http://127.0.0.1/ | sha256sum
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%203%20-%20Cluster%20de%20Alta%20Disponibilidad%20HTTP.txt)

### What to record

A virtual address can move while the content stays stale. Capture both the address owner and the page returned to the client.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · File protection and access controls](../06-file-protection-and-access-controls/README.md)
