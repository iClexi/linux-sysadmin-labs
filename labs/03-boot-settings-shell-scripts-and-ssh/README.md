<p align="right"><a href="README.es.md">Español</a></p>

# Boot configuration, Bash and SSH

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

## GRUB boot menu and timeout

### 1. Initial boot settings

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](grub/images/initial-boot-settings.png)

### 2. Kernel detection and the os-prober warning

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](grub/images/kernel-detection-and-the-os-prober-warning.png)

### 3. Check the kernel after startup

After the first restart, the login banner shows Ubuntu 24.04.2 LTS and kernel `6.8.0-60-generic`. Compare that version with the image found by `update-grub`. The menu appears on a later boot.

![Check the kernel after startup](grub/images/confirm-ubuntu-kernel.png)

### 4. A twenty-second timeout

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](grub/images/a-twenty-second-timeout.png)

### 5. Boot menu after restart

The GRUB menu on a later boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Notes and commands](grub/commands.en.txt) · [Topic guide](grub/README.md)

## Bash backups and network reports

The report and the archive are separate outputs. A later directory listing only checks the report.

### 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](shell-scripts/images/script-permissions.png)

### 2. The archive listing fails

The script reports that it created the archive. When I run `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` tries to connect to `bak_11-06-2025` and reports `Cannot connect`. The split occurs at the colon in the filename. The line `tar: Child returned status 128` refers to the child process. Listing failed and the contents still need verification.

![The archive listing fails](shell-scripts/images/the-archive-listing-fails.png)

### 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `reportSo3` and reports a text file on the desktop.

![A network report on the desktop](shell-scripts/images/a-network-report-on-the-desktop.png)

### 4. Find the report in the destination folder

In `~/Desktop`, run `ls`. The listing includes `reportSo3.txt`, the name chosen when the script ran. This checks that the file exists. Open it separately to check the contents.

![Find the report in the destination folder](shell-scripts/images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Notes and commands](shell-scripts/commands.en.txt) · [Topic guide](shell-scripts/README.md)

## Remote administration with OpenSSH

`lab01` stands for the account hidden in the screenshots. Replace it with your VM login.

### 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](openssh/images/openssh-listening-on-port-22.png)

### 2. Check the installed OpenSSH package

Later, `apt install -y openssh-server` reports that `1:9.6p1-3ubuntu13.12` is already current. This answers a different question from `systemctl status ssh`, which showed the running service.

![Check the installed OpenSSH package](openssh/images/check-openssh-package.png)

### 3. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](openssh/images/the-hidden-ssh-directory.png)

### 4. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Identity file in PowerShell](openssh/images/identity-file-in-powershell.png)

### 5. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Notes and commands](openssh/commands.en.txt) · [Topic guide](openssh/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#boot-settings-shell-scripts-and-ssh)
