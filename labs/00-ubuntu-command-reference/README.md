**English** &nbsp; / &nbsp; [Español](README.es.md)

## 00 &nbsp; / &nbsp; Ubuntu command reference

An unfamiliar server is slow. Establish what is under pressure before restarting anything.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

This module is based on the lab notes. No matching recording has been identified. Use your own values for placeholders.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. System load

Compare the three load averages with the CPU count from nproc. Record available memory and the busiest process.

```sh
uptime
free -h
ps -eo pid,comm,%cpu,%mem --sort=-%cpu | head
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 2. Storage

Identify both the filesystem and its free inodes. A directory full of tiny files can prevent new writes while bytes remain available.

```sh
df -hT
df -i
lsblk -f
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 3. Connectivity

Distinguish a missing address from a missing route. Resolving localhost only checks the local name service path.

```sh
ip -br addr
ip route
getent hosts localhost
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 4. Services and logs

Pick the first error in the time window, then examine only the affected unit. Redact hostnames before sharing logs.

```sh
systemctl --failed
journalctl -p err -b -n 20 --no-pager
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### What to record

A process can wait on storage while CPU usage looks low. Compare the same workload at two different times.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Interfaces, users and file permissions](../01-interfaces-users-and-file-permissions/README.md)
