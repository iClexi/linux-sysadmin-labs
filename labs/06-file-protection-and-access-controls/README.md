**English** &nbsp; / &nbsp; [Español](README.es.md)

## 06 &nbsp; / &nbsp; File protection and access controls

Which control protects a file, which controls a connection and which records what happened? Verify one layer at a time.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. GnuPG round trip

In the exercise, protect a synthetic text file with GnuPG and restore it using your own passphrase. Compare the two files byte for byte. A successful cmp is silent.

```sh
gpg --version
cmp original.txt restored.txt
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%201%20-%20Cifrado)

### 2. Local filtering

Compare allowed services with actual listeners. Account for the firewall backend before interpreting two listings as independent rulesets.

```sh
sudo ufw status verbose
sudo iptables -S
ss -ltn
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%202%20-%20IP%20tables%20y%20ufw)

### 3. Snort visibility

Match the sensor version to the configuration in your lab. Use an approved sample capture and compare the event time with the sensor log.

```sh
snort -V
systemctl status snort --no-pager
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%203%20-%20IDS%20Snort)

### 4. SSH and PAM

Check the effective settings for the test user, including any Match blocks. Verify a fresh login and a rejected second factor with that account.

```sh
sudo sshd -t
sudo sshd -T | grep -E '^(usepam|kbdinteractiveauthentication|authenticationmethods) '
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%204%20-%20Configurar%202FA%20con%20google%20authenticator%20Modulo%20PAM%20para%20Acceso%20SSH)

### What to record

Keep a recovery console and test account available before changing authentication. Do not put recovery codes in the evidence folder.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · NFS, Samba and directory services](../07-nfs-samba-and-directory-services/README.md)
