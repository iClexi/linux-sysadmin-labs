**English** &nbsp; / &nbsp; [Español](README.es.md)

## 06 &nbsp; / &nbsp; File protection and access controls

Which control protects a file, which controls a connection and which records what happened? Verify one layer at a time.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. GnuPG round trip

In the exercise, protect a synthetic text file with GnuPG and restore it using your own passphrase. Compare the two files byte for byte. A successful cmp is silent.

```sh
gpg --version
cmp original.txt restored.txt
```

[Video 6.1](https://youtu.be/L_KQGVYKEIA) · [English notes](notes/06-01.en.txt) · [Apuntes en español](notes/06-01.es.txt)

### 2. Local filtering

Compare allowed services with actual listeners. Account for the firewall backend before interpreting two listings as independent rulesets.

```sh
sudo ufw status verbose
sudo iptables -S
ss -ltn
```

[Video 6.2](https://youtu.be/rWNp0gQYzog) · [English notes](notes/06-02.en.txt) · [Apuntes en español](notes/06-02.es.txt)

### 3. Snort visibility

Match the sensor version to the configuration in your lab. Use an approved sample capture and compare the event time with the sensor log.

```sh
snort -V
systemctl status snort --no-pager
```

[Video 6.3](https://youtu.be/IR3yOwuf90I) · [English notes](notes/06-03.en.txt) · [Apuntes en español](notes/06-03.es.txt)

### 4. SSH and PAM

Check the effective settings for the test user, including any Match blocks. Verify a fresh login and a rejected second factor with that account.

```sh
sudo sshd -t
sudo sshd -T | grep -E '^(usepam|kbdinteractiveauthentication|authenticationmethods) '
```

[Video 6.4](https://youtu.be/b1b7la-8czM) · [English notes](notes/06-04.en.txt) · [Apuntes en español](notes/06-04.es.txt)

### What to record

Keep a recovery console and test account available before changing authentication. Do not put recovery codes in the evidence folder.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · NFS, Samba and directory services](../07-nfs-samba-and-directory-services/README.md)
