**English** &nbsp; / &nbsp; [Español](README.es.md)

## 04 &nbsp; / &nbsp; Web, mail and print services

An active service can still answer the wrong website, queue a message forever or reject a print job. Check the result a client sees.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Apache virtual hosts

Compare the default host with the name configured for the lab. Repeat the request with the intended Host header if the wrong site responds.

```sh
apache2ctl configtest
apache2ctl -S
curl -I http://127.0.0.1/
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%201%20-%20Servidor%20HTTP.txt)

### 2. Postfix relay

Check the chosen relay, then distinguish a queued test message from confirmed delivery. Keep recipient addresses out of screenshots.

```sh
postconf -h relayhost
systemctl is-active postfix
postqueue -p
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%202%20-%20Servidor%20Postfix.txt)

### 3. CUPS PDF printer

Find the default printer, submit a synthetic page from the lab client and compare the job identifier with the resulting PDF.

```sh
systemctl is-active cups
lpstat -t
lpstat -W completed -o
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-4-Adrian-Alcantara/blob/main/Practica%203%20-%20Instalar%20un%20servidor%20de%20Impresion.txt)

### What to record

Treat relay credentials as secrets. Keep print administration inside the lab and inspect queue metadata locally.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · File replication and HTTP failover](../05-file-replication-and-http-failover/README.md)
