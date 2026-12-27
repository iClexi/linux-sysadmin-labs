**English** &nbsp; / &nbsp; [Español](README.es.md)

## 01 &nbsp; / &nbsp; Interfaces, users and file permissions

A new account can sign in but cannot read a shared file. Is the fault in the network, the account or a parent directory?

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1.1 · Install Ubuntu Server in VirtualBox

[![Install Ubuntu Server in VirtualBox](evidence/01-01-0177.png)](evidence/01-01.md)

[View 5 screenshots and timestamps](evidence/01-01.md)

**Additional check · Network baseline**

Identify the active adapter by name and state. Compare the assigned prefix with the subnet used by the default gateway.

```sh
ip -br link
ip -br addr
ip route show
```

**1.1 · Ubuntu Server installation**. The first file combines notes for 1.2 through 1.4. The video covers installation.

[Video 1.1](https://youtu.be/eeVui2rOAEc) · [English notes](notes/01-01.en.txt) · [Apuntes en español](notes/01-01.es.txt)

### 1.2 · Diagnose a Netplan configuration

[![Diagnose a Netplan configuration](evidence/01-02-0301.png)](evidence/01-02.md)

[View 5 screenshots and timestamps](evidence/01-02.md)

**Additional check · Persistent addressing**

Check which interface and source address the kernel would use. In a disposable VM, compare the result before and after a reboot from its console.

```sh
netplan status --all
ip route get 192.0.2.1
```

[Video 1.2](https://youtu.be/d91AZTRsiFU) · [English notes](notes/01-02.en.txt) · [Apuntes en español](notes/01-02.es.txt)

### 1.3 · Check group membership and remove test users

[![Check group membership and remove test users](evidence/01-03-0201.png)](evidence/01-03.md)

[View 3 screenshots and timestamps](evidence/01-03.md)

**Additional check · Local identities**

Compare the current user and effective groups against the expected role. Look for unnecessary membership as well as omissions.

```sh
whoami
id
getent group sudo
```

[Video 1.3](https://youtu.be/iDIosMptXyA) · [English notes](notes/01-03.en.txt) · [Apuntes en español](notes/01-03.es.txt)

### 1.4 · File modes and home-relative paths

[![File modes and home-relative paths](evidence/01-04-0253.png)](evidence/01-04.md)

[View 3 screenshots and timestamps](evidence/01-04.md)

**Additional check · Directory traversal**

Read each directory in order. A user needs search permission on every directory in the path to reach the file.

```sh
namei -l /etc/hosts
stat -c '%A %U:%G %n' /etc/hosts
```

[Video 1.4](https://youtu.be/j5EJpazgL2g) · [English notes](notes/01-04.en.txt) · [Apuntes en español](notes/01-04.es.txt)

### What to record

A shell opened before a group change can retain the old membership. Compare a fresh login with the account database.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Packages, scheduled jobs and disks](../02-packages-scheduled-jobs-and-disks/README.md)
