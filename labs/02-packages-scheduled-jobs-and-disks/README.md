**English** &nbsp; / &nbsp; [Español](README.es.md)

## 02 &nbsp; / &nbsp; Packages, scheduled jobs and disks

A maintenance job works interactively but misses the mounted volume overnight. Check its program, schedule and destination independently.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Package state

Compare the installed and candidate versions. If at is absent, distinguish a missing package from a stopped service.

```sh
apt-cache policy cron at
dpkg-query -W cron at
```

[Video 2.1](https://youtu.be/EKsQEwFZpT0) · [English notes](notes/02-01.en.txt) · [Apuntes en español](notes/02-01.es.txt)

### 2. Cron and at

Check system time, user and absolute program paths. An empty at queue can be normal after the one-time job runs.

```sh
timedatectl status
systemctl is-active cron
crontab -l
atq
```

[Video 2.2](https://youtu.be/sO5N1mu0BIA) · [English notes](notes/02-02.en.txt) · [Apuntes en español](notes/02-02.es.txt)

### 3. Mount verification

Match the UUID of a spare virtual disk to the mounted device. A result pointing at the root volume means /mnt may be just a directory.

```sh
lsblk -o NAME,SIZE,FSTYPE,UUID,MOUNTPOINTS
findmnt -T /mnt
df -hT /mnt
```

[Video 2.3](https://youtu.be/UOFuyTB9POw) · [English notes](notes/02-03.en.txt) · [Apuntes en español](notes/02-03.es.txt)

### What to record

A scheduled job may write to the directory underneath a missing mount. Verify the source device before trusting a successful exit status.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Boot settings, shell scripts and SSH](../03-boot-settings-shell-scripts-and-ssh/README.md)
