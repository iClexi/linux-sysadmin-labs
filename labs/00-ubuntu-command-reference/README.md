**English** &nbsp; / &nbsp; [Español](README.es.md)

## 00 &nbsp; / &nbsp; Ubuntu command reference

An unfamiliar server is slow. Establish what is under pressure before restarting anything.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/COMANDOS-ESENCIALES)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. System load

Compare the three load averages with the CPU count from nproc. Record available memory and the busiest process.

```sh
uptime
free -h
ps -eo pid,comm,%cpu,%mem --sort=-%cpu | head
```

[Source notes · Spanish](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 2. Storage

Identify both the filesystem and its free inodes. A directory full of tiny files can prevent new writes while bytes remain available.

```sh
df -hT
df -i
lsblk -f
```

[Source notes · Spanish](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 3. Connectivity

Distinguish a missing address from a missing route. Resolving localhost only checks the local name service path.

```sh
ip -br addr
ip route
getent hosts localhost
```

[Source notes · Spanish](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 4. Services and logs

Pick the first error in the time window, then examine only the affected unit. Redact hostnames before sharing logs.

```sh
systemctl --failed
journalctl -p err -b -n 20 --no-pager
```

[Source notes · Spanish](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### What to record

A process can wait on storage while CPU usage looks low. Compare the same workload at two different times.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Interfaces, users and file permissions](../01-interfaces-users-and-file-permissions/README.md)
