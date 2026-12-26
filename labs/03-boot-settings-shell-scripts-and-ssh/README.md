**English** &nbsp; / &nbsp; [Español](README.es.md)

## 03 &nbsp; / &nbsp; Boot settings, shell scripts and SSH

Recover access to a test VM without confusing a boot problem with a shell or SSH problem.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. GRUB defaults

Compare the requested kernel options with the current boot. Keep a copy of the previous configuration before testing a menu change.

```sh
grep '^GRUB_' /etc/default/grub
cat /proc/cmdline
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%201%20-%20Editando%20GRUB)

### 2. Shell syntax

A zero result here means Bash parsed the input. It says nothing about runtime permissions, environment variables or missing programs.

```sh
printf '%s\\n' 'echo "Lab ready"' | bash -n
echo "$?"
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%202%20-%20Shell%20Scripting%20en%20Ubuntu%20Server)

### 3. SSH service

Check the syntax before any reload. Compare the configured listening port with the actual socket, then test a separate session from an approved client.

```sh
systemctl is-active ssh
sudo sshd -t
ss -ltn
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%203%20-%20Configuracion%20de%20SSH)

### What to record

Keep the VM console available. An SSH session that stayed open does not prove that a new session will succeed.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Web, mail and print services](../04-web-mail-and-print-services/README.md)
