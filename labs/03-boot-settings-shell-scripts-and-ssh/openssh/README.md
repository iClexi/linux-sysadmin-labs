<p align="right"><a href="README.es.md">Español</a></p>

# Remote administration with OpenSSH

`lab01` stands for the account hidden in the screenshots. Replace it with your VM login.

## 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](images/openssh-listening-on-port-22.png)

## 2. Check the installed OpenSSH package

Later, `apt install -y openssh-server` reports that `1:9.6p1-3ubuntu13.12` is already current. This answers a different question from `systemctl status ssh`, which showed the running service.

![Check the installed OpenSSH package](images/check-openssh-package.png)

## 3. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](images/the-hidden-ssh-directory.png)

## 4. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Identity file in PowerShell](images/identity-file-in-powershell.png)

## 5. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Notes and commands](commands.en.txt)

[Boot configuration, Bash and SSH](../README.md) · [Collection](../../../README.md#boot-settings-shell-scripts-and-ssh)
