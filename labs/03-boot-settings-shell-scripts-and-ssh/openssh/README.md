<p align="right"><a href="README.es.md">Español</a></p>

# Remote administration with OpenSSH

#### 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](images/openssh-listening-on-port-22.png)

#### 2. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](images/the-hidden-ssh-directory.png)

#### 3. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Identity file in PowerShell](images/identity-file-in-powershell.png)

#### 4. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Commands](commands.en.txt)
