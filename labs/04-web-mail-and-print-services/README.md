**English** &nbsp; / &nbsp; [Español](README.es.md)

## 04 &nbsp; / &nbsp; Web, mail and print services

An active service can still answer the wrong website, queue a message forever or reject a print job. Check the result a client sees.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Apache virtual hosts

Compare the default host with the name configured for the lab. Repeat the request with the intended Host header if the wrong site responds.

```sh
apache2ctl configtest
apache2ctl -S
curl -I http://127.0.0.1/
```

[Video 4.1](https://youtu.be/WX8tEPQS_rg) · [English notes](notes/04-01.en.txt) · [Apuntes en español](notes/04-01.es.txt)

### 2. Postfix relay

Check the chosen relay, then distinguish a queued test message from confirmed delivery. Keep recipient addresses out of screenshots.

```sh
postconf -h relayhost
systemctl is-active postfix
postqueue -p
```

[Video 4.2](https://youtu.be/3D6ZiT-LnDs) · [English notes](notes/04-02.en.txt) · [Apuntes en español](notes/04-02.es.txt)

### 3. CUPS PDF printer

Find the default printer, submit a synthetic page from the lab client and compare the job identifier with the resulting PDF.

```sh
systemctl is-active cups
lpstat -t
lpstat -W completed -o
```

[Video 4.3](https://youtu.be/5o1l3VROgRs) · [English notes](notes/04-03.en.txt) · [Apuntes en español](notes/04-03.es.txt)

### What to record

Treat relay credentials as secrets. Keep print administration inside the lab and inspect queue metadata locally.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · File replication and HTTP failover](../05-file-replication-and-http-failover/README.md)
