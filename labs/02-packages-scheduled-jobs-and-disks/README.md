**English** &nbsp; / &nbsp; [Español](README.es.md)

## 02 &nbsp; / &nbsp; Packages, scheduled jobs and disks

A maintenance job works interactively but misses the mounted volume overnight. Check its program, schedule and destination independently.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Package state

Compare the installed and candidate versions. If at is absent, distinguish a missing package from a stopped service.

```sh
apt-cache policy cron at
dpkg-query -W cron at
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%201%20Laboratorio%202)

### 2. Cron and at

Check system time, user and absolute program paths. An empty at queue can be normal after the one-time job runs.

```sh
timedatectl status
systemctl is-active cron
crontab -l
atq
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%202%20Laboratorio%202)

### 3. Mount verification

Match the UUID of a spare virtual disk to the mounted device. A result pointing at the root volume means /mnt may be just a directory.

```sh
lsblk -o NAME,SIZE,FSTYPE,UUID,MOUNTPOINTS
findmnt -T /mnt
df -hT /mnt
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%203%20Laboratorio%202)

### What to record

A scheduled job may write to the directory underneath a missing mount. Verify the source device before trusting a successful exit status.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Boot settings, shell scripts and SSH](../03-boot-settings-shell-scripts-and-ssh/README.md)
