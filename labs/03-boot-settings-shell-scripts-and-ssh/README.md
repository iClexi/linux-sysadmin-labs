<p align="right"><a href="README.es.md">Español</a></p>

# Boot configuration, Bash and SSH

## GRUB boot menu and timeout

#### 1. Initial boot settings

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](grub/images/initial-boot-settings.png)

#### 2. Kernel detection and the os-prober warning

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. A twenty-second timeout

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](grub/images/a-twenty-second-timeout.png)

#### 4. Boot menu after restart

The GRUB menu on the next boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Commands](grub/commands.en.txt)

## Bash backups and network reports

#### 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](shell-scripts/images/script-permissions.png)

#### 2. The archive listing fails

The backup script reports a file, but `tar -tzvf bak_11-06-2025:19:09.tar.gz` fails with `Cannot connect` and status 128. The colon in the name coincides with the point where tar splits the string. This attempt does not verify the archive.

![The archive listing fails](shell-scripts/images/the-archive-listing-fails.png)

#### 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `AdrianSo3` and reports a text file on the desktop.

![A network report on the desktop](shell-scripts/images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Commands](shell-scripts/commands.en.txt)

## Remote administration with OpenSSH

#### 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](openssh/images/openssh-listening-on-port-22.png)

#### 2. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](openssh/images/the-hidden-ssh-directory.png)

#### 3. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" michael20250845@10.0.0.154`.

![Identity file in PowerShell](openssh/images/identity-file-in-powershell.png)

#### 4. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Commands](openssh/commands.en.txt)
