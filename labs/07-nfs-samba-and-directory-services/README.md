**English** &nbsp; / &nbsp; [Español](README.es.md)

## 07 &nbsp; / &nbsp; NFS, Samba and directory services

The same share works on Linux but a Windows client cannot join the domain. Start with identity and name resolution before changing file permissions.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. NFS exports

Compare the server export with the mount on the client. Use a lab file to check its numeric owner on both sides.

```sh
sudo exportfs -v
findmnt -t nfs,nfs4
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%201%20-%20Compartir%20archivos%20entre%20linux%20utilizando%20NFS.txt)

### 2. Windows file sharing

Check the share path and authorized group against the underlying directory. Verify read and write separately from a Windows test profile.

```sh
testparm -s
systemctl is-active smbd
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%202%20-%20Creacion%20de%20fileserver%20compatible%20con%20Windows%20utilizando%20SAMBA.txt)

### 3. Samba domain controller

Run this on the domain controller. Check that Windows uses the lab DNS server, then compare the reported domain and site with the planned join target.

```sh
hostname -f
timedatectl status
sudo samba-tool domain info 127.0.0.1
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%203%20-%20%20Creacion%20de%20controlador%20de%20Dominio%20con%20cliente%20Windows.txt)

### What to record

Collect the client and server clocks. DNS and time drift can break sign-in even when a shared folder is reachable.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Containers and persistent WordPress](../08-containers-and-persistent-wordpress/README.md)
