**English** &nbsp; / &nbsp; [Español](README.es.md)

## 01 &nbsp; / &nbsp; Interfaces, users and file permissions

A new account can sign in but cannot read a shared file. Is the fault in the network, the account or a parent directory?

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Network baseline

Identify the active adapter by name and state. Compare the assigned prefix with the subnet used by the default gateway.

```sh
ip -br link
ip -br addr
ip route show
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Laboratorio%201%20Modulo%201.txt)

### 2. Persistent addressing

Check which interface and source address the kernel would use. In a disposable VM, compare the result before and after a reboot from its console.

```sh
netplan status --all
ip route get 192.0.2.1
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%202%20-%20Configuraci%C3%B3n%20de%20parametros%20de%20red.txt)

### 3. Local identities

Compare the current user and effective groups against the expected role. Look for unnecessary membership as well as omissions.

```sh
whoami
id
getent group sudo
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%203%20-%20Gestion%20de%20usuarios)

### 4. Directory traversal

Read each directory in order. A user needs search permission on every directory in the path to reach the file.

```sh
namei -l /etc/hosts
stat -c '%A %U:%G %n' /etc/hosts
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%204%20-%20Gestion%20de%20Permisos%20de%20archivos)

### What to record

A shell opened before a group change can retain the old membership. Compare a fresh login with the account database.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Packages, scheduled jobs and disks](../02-packages-scheduled-jobs-and-disks/README.md)
