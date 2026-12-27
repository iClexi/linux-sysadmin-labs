**English** &nbsp; / &nbsp; [Español](README.es.md)

## 07 &nbsp; / &nbsp; NFS, Samba and directory services

The same share works on Linux but a Windows client cannot join the domain. Start with identity and name resolution before changing file permissions.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. NFS exports

Compare the server export with the mount on the client. Use a lab file to check its numeric owner on both sides.

```sh
sudo exportfs -v
findmnt -t nfs,nfs4
```

[Video 7.1](https://youtu.be/EsyWZVW4ZCY) · [English notes](notes/07-01.en.txt) · [Apuntes en español](notes/07-01.es.txt)

### 2. Windows file sharing

Check the share path and authorized group against the underlying directory. Verify read and write separately from a Windows test profile.

```sh
testparm -s
systemctl is-active smbd
```

[Video 7.2](https://youtu.be/TQyzKhZ2USY) · [English notes](notes/07-02.en.txt) · [Apuntes en español](notes/07-02.es.txt)

### 3. Samba domain controller

Run this on the domain controller. Check that Windows uses the lab DNS server, then compare the reported domain and site with the planned join target.

```sh
hostname -f
timedatectl status
sudo samba-tool domain info 127.0.0.1
```

[Video 7.3](https://youtu.be/YQltBDej7a0) · [English notes](notes/07-03.en.txt) · [Apuntes en español](notes/07-03.es.txt)

### What to record

Collect the client and server clocks. DNS and time drift can break sign-in even when a shared folder is reachable.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Containers and persistent WordPress](../08-containers-and-persistent-wordpress/README.md)
