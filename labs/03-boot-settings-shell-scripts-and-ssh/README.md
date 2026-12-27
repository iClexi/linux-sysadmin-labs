**English** &nbsp; / &nbsp; [Español](README.es.md)

## 03 &nbsp; / &nbsp; Boot settings, shell scripts and SSH

Recover access to a test VM without confusing a boot problem with a shell or SSH problem.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. GRUB defaults

Compare the requested kernel options with the current boot. Keep a copy of the previous configuration before testing a menu change.

```sh
grep '^GRUB_' /etc/default/grub
cat /proc/cmdline
```

[Video 3.1](https://youtu.be/GGjDnubMXc8) · [English notes](notes/03-01.en.txt) · [Apuntes en español](notes/03-01.es.txt)

### 2. Shell syntax

A zero result here means Bash parsed the input. It says nothing about runtime permissions, environment variables or missing programs.

```sh
printf '%s\n' 'echo "Lab ready"' | bash -n
echo "$?"
```

[Video 3.2](https://youtu.be/fGu3YiPTCR0) · [English notes](notes/03-02.en.txt) · [Apuntes en español](notes/03-02.es.txt)

### 3. SSH service

Check the syntax before any reload. Compare the configured listening port with the actual socket, then test a separate session from an approved client.

```sh
systemctl is-active ssh
sudo sshd -t
ss -ltn
```

[Video 3.3](https://youtu.be/AWlR5x99_SU) · [English notes](notes/03-03.en.txt) · [Apuntes en español](notes/03-03.es.txt)

### What to record

Keep the VM console available. An SSH session that stayed open does not prove that a new session will succeed.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Web, mail and print services](../04-web-mail-and-print-services/README.md)
