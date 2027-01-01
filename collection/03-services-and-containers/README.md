<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 4 of 8** · [Contents](../../README.md) · [Next · Webmin and Terraform](../09-webmin-terraform/README.md)

- [Boot configuration, Bash and SSH](#boot-settings-shell-scripts-and-ssh)
- [Web, mail and print services](#web-mail-and-print-services)
- [Replication and service availability](#file-replication-and-http-failover)
- [File protection and access controls](#file-protection-and-access-controls)
- [File sharing and directory services](#nfs-samba-and-directory-services)
- [Containers and persistent storage](#containers-and-persistent-wordpress)

<a id="boot-settings-shell-scripts-and-ssh"></a>

## Boot configuration, Bash and SSH

### GRUB boot menu and timeout

#### 1. Initial boot settings

The starting file `/etc/default/grub` shows `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` and `GRUB_TIMEOUT=0`.

![Initial boot settings](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/initial-boot-settings.png)

#### 2. Kernel detection and the os-prober warning

`update-grub` locates the kernel and initrd. It warns that `os-prober` will not search for other operating systems. Configuration generation still reaches `done`.

![Kernel detection and the os-prober warning](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/kernel-detection-and-the-os-prober-warning.png)

#### 3. Check the kernel after startup

After the first restart, the login banner shows Ubuntu 24.04.2 LTS and kernel `6.8.0-60-generic`. Compare that version with the image found by `update-grub`. The menu appears on a later boot.

![Check the kernel after startup](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/confirm-ubuntu-kernel.png)

#### 4. A twenty-second timeout

The file now shows a timeout of 20 seconds. The timeout value and the menu visibility setting are different fields.

![A twenty-second timeout](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/a-twenty-second-timeout.png)

#### 5. Boot menu after restart

The GRUB menu on a later boot lists the standard kernel entry and the recovery entry for comparison.

![Boot menu after restart](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Notes and commands](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/commands.en.txt) · [Topic guide](../../labs/03-boot-settings-shell-scripts-and-ssh/grub/README.md)

### Bash backups and network reports

The report and the archive are separate outputs. A later directory listing only checks the report.

#### 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/script-permissions.png)

#### 2. The archive listing fails

The script reports that it created the archive. When I run `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` tries to connect to `bak_11-06-2025` and reports `Cannot connect`. The split occurs at the colon in the filename. The line `tar: Child returned status 128` refers to the child process. Listing failed and the contents still need verification.

![The archive listing fails](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/the-archive-listing-fails.png)

#### 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `reportSo3` and reports a text file on the desktop.

![A network report on the desktop](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/a-network-report-on-the-desktop.png)

#### 4. Find the report in the destination folder

In `~/Desktop`, run `ls`. The listing includes `reportSo3.txt`, the name chosen when the script ran. This checks that the file exists. Open it separately to check the contents.

![Find the report in the destination folder](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Notes and commands](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/commands.en.txt) · [Topic guide](../../labs/03-boot-settings-shell-scripts-and-ssh/shell-scripts/README.md)

### Remote administration with OpenSSH

`lab01` stands for the account hidden in the screenshots. Replace it with your VM login.

#### 1. OpenSSH listening on port 22

`systemctl enable ssh`, `systemctl start ssh` and `systemctl status ssh` show the difference between enabling a service and starting it. The status reports `active (running)` and port 22.

![OpenSSH listening on port 22](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/openssh-listening-on-port-22.png)

#### 2. Check the installed OpenSSH package

Later, `apt install -y openssh-server` reports that `1:9.6p1-3ubuntu13.12` is already current. This answers a different question from `systemctl status ssh`, which showed the running service.

![Check the installed OpenSSH package](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/check-openssh-package.png)

#### 3. The hidden .ssh directory

`chmod` cannot find `~/ssh/authorized_keys`. The missing dot matters. The next attempt targets `~/.ssh/authorized_keys` and sets modes 700 for the directory and 600 for the file.

![The hidden .ssh directory](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/the-hidden-ssh-directory.png)

#### 4. Identity file in PowerShell

The Windows client selects the lab identity explicitly with `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Identity file in PowerShell](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/identity-file-in-powershell.png)

#### 5. Firewall rule and administrator privileges

In the remote session, `ufw allow ssh` first reports `You need to be root to run this script`. After `sudo su`, the same command returns `Rules updated` for IPv4 and IPv6.

![Firewall rule and administrator privileges](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Notes and commands](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/commands.en.txt) · [Topic guide](../../labs/03-boot-settings-shell-scripts-and-ssh/openssh/README.md)

[Module guide](../../labs/03-boot-settings-shell-scripts-and-ssh/README.md)

<a id="web-mail-and-print-services"></a>

## Web, mail and print services

### Apache and NGINX on the same server

I checked syntax, the listening port and the response from a second machine in that order. A successful syntax check can still leave the site offline.

#### 1. Apache virtual host

In this example, `a2ensite sitio-lab.conf` enables the Apache virtual host. The change takes effect after `systemctl reload apache2`.

![Apache virtual host](../../labs/04-web-mail-and-print-services/apache-nginx/images/apache-virtual-host.png)

#### 2. Missing semicolon in the NGINX server block

`nginx -t` points to line 9 in `/etc/nginx/sites-enabled/misitio`. The `root` directive is missing its final semicolon.

![Missing semicolon in the NGINX server block](../../labs/04-web-mail-and-print-services/apache-nginx/images/missing-semicolon-in-the-nginx-server-block.png)

#### 3. Port 80 already in use

The syntax check now passes. A reload still fails because NGINX is inactive. `systemctl status nginx` identifies the next problem with `bind() to 0.0.0.0:80 failed (98: Address already in use)`.

![Port 80 already in use](../../labs/04-web-mail-and-print-services/apache-nginx/images/port-80-already-in-use.png)

#### 4. Check the second port in the NGINX log

After changing the listener, the log still reports `Address already in use`, this time for `0.0.0.0:8080`. Check the port in each error before testing the site from Windows. These lines do not identify the process that held it.

![Check the second port in the NGINX log](../../labs/04-web-mail-and-print-services/apache-nginx/images/check-the-second-port.png)

#### 5. HTTP response in the Windows terminal

Windows does not recognize `telnet`. From the same terminal, `curl http://10.0.0.200:8080` returns the HTML from the NGINX site.

![HTTP response in the Windows terminal](../../labs/04-web-mail-and-print-services/apache-nginx/images/http-response-in-the-windows-terminal.png)

#### 6. The NGINX site in the browser

The browser renders the page served on port 8080.

![The NGINX site in the browser](../../labs/04-web-mail-and-print-services/apache-nginx/images/the-nginx-site-in-the-browser.png)

[Video](https://youtu.be/WX8tEPQS_rg) · [Notes and commands](../../labs/04-web-mail-and-print-services/apache-nginx/commands.en.txt) · [Topic guide](../../labs/04-web-mail-and-print-services/apache-nginx/README.md)

### Outgoing mail with Postfix and Gmail

I kept the credentials out of the recording excerpts. The final SMTP response confirms acceptance by the relay. Delivery to the recipient would require a separate check.

#### 1. Review the initial Postfix configuration

The installer highlights `Internet Site`. That screen describes direct SMTP delivery. The later relay setup uses separate settings in `main.cf`, including the SASL lookup table.

![Review the initial Postfix configuration](../../labs/04-web-mail-and-print-services/postfix/images/postfix-configuration-type.png)

#### 2. SASL password table error

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](../../labs/04-web-mail-and-print-services/postfix/images/sasl-password-table-error.png)

#### 3. An extra letter in the parameter name

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](../../labs/04-web-mail-and-print-services/postfix/images/an-extra-letter-in-the-parameter-name.png)

#### 4. Corrected Postfix map

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](../../labs/04-web-mail-and-print-services/postfix/images/corrected-postfix-map.png)

#### 5. Relay acceptance

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](../../labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Open the full-size screenshot](../../labs/04-web-mail-and-print-services/postfix/images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Notes and commands](../../labs/04-web-mail-and-print-services/postfix/commands.en.txt) · [Topic guide](../../labs/04-web-mail-and-print-services/postfix/README.md)

### Printing to PDF from Windows with CUPS

#### 1. Identify the PDF printer driver

Run `apt install cups cups-pdf -y`. APT selects `printer-driver-cups-pdf` for `cups-pdf`. Use the selected name when checking the installed packages.

![Identify the PDF printer driver](../../labs/04-web-mail-and-print-services/cups/images/resolve-cups-pdf-driver.png)

#### 2. Virtual printer connection

The `PDFlol` queue points to `cups-pdf:/`, a virtual PDF printer on Ubuntu.

![Virtual printer connection](../../labs/04-web-mail-and-print-services/cups/images/virtual-printer-connection.png)

#### 3. Two queues ready to print

CUPS lists two queues, `PDF` and `PDFlol`, both in the `Idle` state.

![Two queues ready to print](../../labs/04-web-mail-and-print-services/cups/images/two-queues-ready-to-print.png)

#### 4. PDF output on the server

`ls -l /var/spool/cups-pdf/ANONYMOUS` lists `Microsoft_Word_-_HOLA.docx.pdf` at 4,257 bytes. The exercise called for printing from Windows. The listing confirms the file on the server. Identifying the client that submitted the job would require checking the queue log.

![PDF output on the server](../../labs/04-web-mail-and-print-services/cups/images/pdf-output-on-the-server.png)

[Video](https://youtu.be/5o1l3VROgRs) · [Notes and commands](../../labs/04-web-mail-and-print-services/cups/commands.en.txt) · [Topic guide](../../labs/04-web-mail-and-print-services/cups/README.md)

[Module guide](../../labs/04-web-mail-and-print-services/README.md)

<a id="file-replication-and-http-failover"></a>

## Replication and service availability

### Directory replication with rsync

`lab01` and `lab02` stand for the two lab accounts. Use disposable folders. Preview any mirror operation with `--dry-run` and check the direction before using `--delete`.

#### 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](../../labs/05-file-replication-and-http-failover/rsync/images/a-set-of-100-files.png)

#### 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `lab02@10.0.0.201:/home/lab02/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](../../labs/05-file-replication-and-http-failover/rsync/images/the-rsync-source-and-destination.png)

#### 3. Choose an editor for the synchronization account

The first edit opens an empty crontab for the account that will run rsync. The prompt `Choose 1-4 [1]` offers `/bin/nano` as option 1. Check the account name before saving the schedule.

![Choose an editor for the synchronization account](../../labs/05-file-replication-and-http-failover/rsync/images/choose-crontab-editor.png)

#### 4. One synchronization per minute

The entry `* * * * * /home/lab01/sync.sh` schedules the script once per minute. The entry alone cannot confirm execution.

![One synchronization per minute](../../labs/05-file-replication-and-http-failover/rsync/images/one-synchronization-per-minute.png)

#### 5. Check the replica contents

On the destination, `ls` shows numbered files and a partially hidden filename. A single listing cannot establish when the file arrived or whether the cron job copied it. To check replication, save a destination listing, create a test file such as `replica-test.txt` on the source and compare the listing after the next scheduled run. Check the time against the job log.

![Check the replica contents](../../labs/05-file-replication-and-http-failover/rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Notes and commands](../../labs/05-file-replication-and-http-failover/rsync/commands.en.txt) · [Topic guide](../../labs/05-file-replication-and-http-failover/rsync/README.md)

### A two-node Heartbeat cluster

Compare the two fixed addresses with the shared address. A reply from the shared address alone cannot tell you which node answered.

#### 1. Node names and heartbeat intervals

In `/etc/ha.d/ha.cf`, `keepalive 2` sets a two-second heartbeat interval. The cluster declares a node unavailable after `deadtime 15`. Both nodes use `enp0s3` and automatic failback is off.

![Node names and heartbeat intervals](../../labs/05-file-replication-and-http-failover/heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Match node names to addresses

The entries in `/etc/hosts` pair `10.0.0.201` with the clone and `10.0.0.200` with the first node. Match the local names to the two `node` entries in Heartbeat. I hid those names in the screenshots.

![Match node names to addresses](../../labs/05-file-replication-and-http-failover/heartbeat/images/map-heartbeat-nodes.png)

#### 3. Shared IP address

The `haresources` entry assigns `IPaddr2::10.0.0.101/24/enp0s3` to the preferred node.

![Shared IP address](../../labs/05-file-replication-and-http-failover/heartbeat/images/shared-ip-address.png)

#### 4. Replies resume after an interruption

On Windows, `ping -t 10.0.0.101` shows a run of timeouts followed by replies from the same address. The interruption is visible from the client.

![Replies resume after an interruption](../../labs/05-file-replication-and-http-failover/heartbeat/images/replies-resume-after-an-interruption.png)

#### 5. An unreachable destination in a second test

In a later test, `10.0.0.92` returns `Destination host unreachable`. That address belongs to the system reporting the error. The shared IP remains `10.0.0.101`.

![An unreachable destination in a second test](../../labs/05-file-replication-and-http-failover/heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Notes and commands](../../labs/05-file-replication-and-http-failover/heartbeat/commands.en.txt) · [Topic guide](../../labs/05-file-replication-and-http-failover/heartbeat/README.md)

### HTTP failover with Keepalived

#### 1. Check both packages on the node

Run `sudo apt install -y apache2 keepalived`. Both packages are already current on the VM. If the web server still fails to start, inspect the service log before reinstalling it.

![Check both packages on the node](../../labs/05-file-replication-and-http-failover/keepalived/images/check-apache-keepalived.png)

#### 2. Apache cannot bind its listening socket

`sudo systemctl start apache2` fails. The service log contains `Address already in use` and `no listening sockets available`. The listener conflict must be resolved before HTTP can be tested.

![Apache cannot bind its listening socket](../../labs/05-file-replication-and-http-failover/keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 3. Address on the first host

On the first node, `ip a` lists `10.0.0.200/24` and the secondary address `10.0.0.101/24` on `enp0s3`.

![Address on the first host](../../labs/05-file-replication-and-http-failover/keepalived/images/address-on-the-first-host.png)

#### 4. A failed startup condition

The journal records earlier starts skipped because `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf` was not met. That message concerns the configuration file.

![A failed startup condition](../../labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

[Open the full-size screenshot](../../labs/05-file-replication-and-http-failover/keepalived/images/a-failed-startup-condition.png)

#### 5. Virtual IP on the second host

The second node at `10.0.0.201` now lists `10.0.0.101/24`. The two interface listings document the change in address ownership. An HTTP response would be needed to measure the application’s recovery time.

![Virtual IP on the second host](../../labs/05-file-replication-and-http-failover/keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Notes and commands](../../labs/05-file-replication-and-http-failover/keepalived/commands.en.txt) · [Topic guide](../../labs/05-file-replication-and-http-failover/keepalived/README.md)

[Module guide](../../labs/05-file-replication-and-http-failover/README.md)

<a id="file-protection-and-access-controls"></a>

## File protection and access controls

### File encryption with GnuPG

I used a test file. `lab01` replaces the local recipient identifier in the command below.

#### 1. Install the GnuPG tools

Run `sudo apt install gnupg2 -y`. APT selects the package and reaches `Setting up gnupg2`. The next check concerns the recipient key in the current account's keyring.

![Install the GnuPG tools](../../labs/06-file-protection-and-access-controls/gnupg/images/install-gnupg-tools.png)

#### 2. Recipient missing from the keyring

The initial `gpg -e -r lab01 secreto.txt` attempt ends with `No public key`. GnuPG cannot select a recipient from that identifier in the local keyring.

![Recipient missing from the keyring](../../labs/06-file-protection-and-access-controls/gnupg/images/recipient-missing-from-the-keyring.png)

#### 3. The output option in GnuPG

The terminal first rejects `pgp`. Then `gpg` rejects `-0`, the digit zero. The command that specifies an output file uses a lowercase letter o, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![The output option in GnuPG](../../labs/06-file-protection-and-access-controls/gnupg/images/the-output-option-in-gnupg.png)

#### 4. The recovered test file

`ls` shows the input, its encrypted copy and `secretodes.txt`. Running `cat secretodes.txt` displays the recovered test message.

![The recovered test file](../../labs/06-file-protection-and-access-controls/gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Notes and commands](../../labs/06-file-protection-and-access-controls/gnupg/commands.en.txt) · [Topic guide](../../labs/06-file-protection-and-access-controls/gnupg/README.md)

### Linux firewall rules with iptables and UFW

Use the VM console. Blocking port 22 can interrupt remote access. Rule numbers below belong only to the captured tables.

#### 1. Read the rule numbers before making changes

In the VM console, run `sudo iptables -L INPUT -v -n --line-numbers`. Rule 7 currently drops TCP traffic to port 80. The packet counter is zero. List the rules again after any deletion because their positions change.

![Read the rule numbers before making changes](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/inspect-input-before-deletion.png)

#### 2. Rule numbers after deletion

`sudo iptables -L INPUT -v -n --line-numbers` displays the rule positions. After `sudo iptables -D INPUT 6`, a deletion at position 7 returns `Index of deletion too big`. The next listing shows the updated chain.

![Rule numbers after deletion](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/rule-numbers-after-deletion.png)

#### 3. UFW rules for SSH and FTP

From the VM console, `sudo ufw enable` activates the firewall and enables it at boot. The terminal shows `sudo ufw deny 22/tcp` updating the IPv4 and IPv6 rules, followed by `sudo ufw deny 21/tcp`.

![UFW rules for SSH and FTP](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 4. FTP connections from Windows

The Windows client runs `ftp 10.0.0.200` several times. The first connection receives a `220` banner, the next attempt times out and the last reaches vsFTPd again.

![FTP connections from Windows](../../labs/06-file-protection-and-access-controls/iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Notes and commands](../../labs/06-file-protection-and-access-controls/iptables-ufw/commands.en.txt) · [Topic guide](../../labs/06-file-protection-and-access-controls/iptables-ufw/README.md)

### Network alerts with Snort

#### 1. Check that Snort initializes

The startup output reaches `Initialization Complete` and identifies Snort `2.9.20 GRE (Build 82)`. Next, compare the identifiers in the local rules with the console alerts.

![Check that Snort initializes](../../labs/06-file-protection-and-access-controls/snort/images/snort-initialization.png)

#### 2. Local protocol rules

The local rules distinguish ICMP from TCP traffic on ports 21, 22 and 80. Each rule has its own identifier so the console output can be matched to a protocol.

![Local protocol rules](../../labs/06-file-protection-and-access-controls/snort/images/local-protocol-rules.png)

#### 3. Live ICMP alerts

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` sends alerts to the terminal. The first ICMP entries carry rule ID `1000001`, revision 2.

![Live ICMP alerts](../../labs/06-file-protection-and-access-controls/snort/images/live-icmp-alerts.png)

#### 4. HTTP and FTP alerts

The HTTP and FTP tests trigger `1000004` for port 80 and `1000002` for port 21. The messages show which traffic Snort detected.

![HTTP and FTP alerts](../../labs/06-file-protection-and-access-controls/snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Notes and commands](../../labs/06-file-protection-and-access-controls/snort/commands.en.txt) · [Topic guide](../../labs/06-file-protection-and-access-controls/snort/README.md)

### Two-factor authentication for SSH

Keep a console available. As a precaution, check the configuration with `sudo sshd -t` before restarting the service. The recording does not show this check.

#### 1. PAM module for SSH

The PAM stack for SSH includes `pam_google_authenticator.so` above `@include common-auth`. The recorded line still has `nullok`, so behavior can differ for accounts without a configured factor.

![PAM module for SSH](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Authentication methods in sshd_config

The SSH daemon configuration shows `UsePAM yes` and `AuthenticationMethods password,keyboard-interactive`.

![Authentication methods in sshd_config](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Rejected sign-in

An early sign-in attempt returns `Permission denied, please try again`. The message alone does not identify which check failed.

![Rejected sign-in](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/rejected-sign-in.png)

#### 4. Restart SSH from the VM console

After the first rejection I revisited `/etc/ssh/sshd_config` and `/etc/pam.d/sshd`, then ran `sudo systemctl restart sshd`. Keep the console open to test a separate login.

![Restart SSH from the VM console](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/restart-sshd-from-console.png)

#### 5. Repeated verification prompt

The Windows SSH client now prompts for a verification code, a password and a code again. The repeated prompt is visible here. This attempt does not show a completed session.

![Repeated verification prompt](../../labs/06-file-protection-and-access-controls/ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Notes and commands](../../labs/06-file-protection-and-access-controls/ssh-mfa/commands.en.txt) · [Topic guide](../../labs/06-file-protection-and-access-controls/ssh-mfa/README.md)

[Module guide](../../labs/06-file-protection-and-access-controls/README.md)

<a id="nfs-samba-and-directory-services"></a>

## File sharing and directory services

### NFS file sharing between Linux systems

The video uses home directories. `lab01` and `lab02` replace the server and client account names. The alternative example in the notes uses `/srv/nfs/OS3`. Keep the same export path throughout each test.

#### 1. Brace expansion for test filenames

Escaping the braces treats `sample{1..100}.txt` as one literal filename. After `No such file or directory`, `touch sample{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](../../labs/07-nfs-samba-and-directory-services/nfs/images/brace-expansion-for-test-filenames.png)

#### 2. NFS export restricted to one client

The server exports `/home/lab01/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](../../labs/07-nfs-samba-and-directory-services/nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Apply the NFS export with the correct command

`sudo exports -a` returns `command not found`. The file is named `exports`, but the command is `sudo exportfs -a`. After `sudo systemctl restart nfs-kernel-server`, `sudo systemctl status nfs-kernel-server` shows `active (exited)` with `status=0/SUCCESS`. Verify the mount from the client next.

![Apply the NFS export with the correct command](../../labs/07-nfs-samba-and-directory-services/nfs/images/correct-exportfs.png)

#### 4. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Mounting the share](../../labs/07-nfs-samba-and-directory-services/nfs/images/mounting-the-share.png)

#### 5. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](../../labs/07-nfs-samba-and-directory-services/nfs/images/persistent-mount-entry.png)

#### 6. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](../../labs/07-nfs-samba-and-directory-services/nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Notes and commands](../../labs/07-nfs-samba-and-directory-services/nfs/commands.en.txt) · [Topic guide](../../labs/07-nfs-samba-and-directory-services/nfs/README.md)

### Samba file server for Windows clients

I checked the `OS3` share. `lab01` replaces the local account. The notes also give an example using a different share name.

#### 1. Enable the Samba services at boot

Run `sudo systemctl enable smbd nmbd`. The two messages show systemd synchronizing the startup settings for each service. Check access from Windows after configuring the share.

![Enable the Samba services at boot](../../labs/07-nfs-samba-and-directory-services/samba/images/enable-samba-services.png)

#### 2. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](../../labs/07-nfs-samba-and-directory-services/samba/images/access-rules-for-os3.png)

#### 3. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](../../labs/07-nfs-samba-and-directory-services/samba/images/windows-network-error.png)

#### 4. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `sample81.txt` through `sample87.txt`.

![The shared folder in File Explorer](../../labs/07-nfs-samba-and-directory-services/samba/images/the-shared-folder-in-file-explorer.png)

#### 5. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U lab01` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](../../labs/07-nfs-samba-and-directory-services/samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Notes and commands](../../labs/07-nfs-samba-and-directory-services/samba/commands.en.txt) · [Topic guide](../../labs/07-nfs-samba-and-directory-services/samba/README.md)

### A Samba domain controller for Windows

#### 1. Enable the domain controller service

On the dedicated domain controller, run `sudo systemctl unmask samba-ad-dc`, then `sudo systemctl enable --now samba-ad-dc`. The output shows the startup configuration. The following checks identify the provisioned domain and the server role.

![Enable the domain controller service](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/enable-samba-ad-dc.png)

#### 2. Domain identity

Samba reports the server role as `active directory domain controller`, hostname `dc`, NetBIOS domain `SO3` and DNS domain `so3.inet`.

![Domain identity](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-identity.png)

#### 3. Samba configuration check

`testparm` loads `/etc/samba/smb.conf` successfully and returns `ROLE_ACTIVE_DIRECTORY_DC`. The same output flags legacy cryptography in the compatibility settings.

![Samba configuration check](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/samba-configuration-check.png)

#### 4. Account selection in Windows

The Windows domain setup dialog shows the account field and the local account type selection.

![Account selection in Windows](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/account-selection-in-windows.png)

#### 5. Domain session after restart

After restart, `whoami` returns a name prefixed with `so3\`. The prefix identifies the domain of the Windows session.

![Domain session after restart](../../labs/07-nfs-samba-and-directory-services/domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Notes and commands](../../labs/07-nfs-samba-and-directory-services/domain-controller/commands.en.txt) · [Topic guide](../../labs/07-nfs-samba-and-directory-services/domain-controller/README.md)

[Module guide](../../labs/07-nfs-samba-and-directory-services/README.md)

<a id="containers-and-persistent-wordpress"></a>

## Containers and persistent storage

### Docker Engine on Ubuntu

#### 1. Docker service on Ubuntu

`sudo systemctl enable --now docker` starts the daemon and enables it at boot. `sudo systemctl status docker` reports `active (running)`.

![Docker service on Ubuntu](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/docker-service-on-ubuntu.png)

#### 2. Client and server versions

`sudo docker version` reports Docker Engine Community `28.3.2` and API `1.51` on both the client and server.

![Client and server versions](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/client-and-server-versions.png)

#### 3. Download the NGINX image

Run `sudo docker pull nginx:latest`. The message `Downloaded newer image for nginx:latest` identifies the image Docker fetched. The next step publishes the web port when creating the container.

![Download the NGINX image](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/download-nginx-image.png)

#### 4. NGINX on host port 8888

The `mi-nginx` container uses `nginx:latest` with `-p 8888:80`. The host directory `/home/website` is mounted read-only at `/usr/share/nginx/html`. `sudo docker ps` confirms the running container and port mapping.

![NGINX on host port 8888](../../labs/08-containers-and-persistent-wordpress/docker-engine/images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Notes and commands](../../labs/08-containers-and-persistent-wordpress/docker-engine/commands.en.txt) · [Topic guide](../../labs/08-containers-and-persistent-wordpress/docker-engine/README.md)

### Container management with Portainer

Before starting the container, check which host ports it publishes. The mapping `8000:8000` matters in the WordPress exercise.

#### 1. Identify the Portainer image

Check the final line of the download. Docker resolves `portainer/portainer-ce:latest` to `docker.io/portainer/portainer-ce:latest`. The next command creates a separate volume for the application data.

![Identify the Portainer image](../../labs/08-containers-and-persistent-wordpress/portainer/images/download-portainer-image.png)

#### 2. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](../../labs/08-containers-and-persistent-wordpress/portainer/images/persistent-portainer-data.png)

#### 3. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](../../labs/08-containers-and-persistent-wordpress/portainer/images/local-docker-connection.png)

#### 4. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](../../labs/08-containers-and-persistent-wordpress/portainer/images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Notes and commands](../../labs/08-containers-and-persistent-wordpress/portainer/commands.en.txt) · [Topic guide](../../labs/08-containers-and-persistent-wordpress/portainer/README.md)

### WordPress with Docker Compose

The database and the web application have separate startup checks. On a shared host, choose a free port for WordPress before interrupting another service.

#### 1. Permission denied by the Docker API

Compose cannot read the Docker API version and reports `PermissionError(13, 'Permission denied')`.

![Permission denied by the Docker API](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

[Open the full-size screenshot](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/permission-denied-by-the-docker-api.png)

#### 2. Port conflict on 8000

After `sudo docker-compose up`, the database container `wp_db` is current. WordPress fails to start because `0.0.0.0:8000` is already allocated.

![Port conflict on 8000](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/port-conflict-on-8000.png)

#### 3. Process ID and container ID

`sudo lsof -i TCP:8000` returns process ID `39202`. Docker rejects `sudo docker stop 39202` with `No such container`. Filtering `docker ps` by `publish=8000` identifies Portainer. The next command, `sudo docker stop a8fa0e30b007`, uses its container ID.

![Process ID and container ID](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/process-id-and-container-id.png)

#### 4. Check the database before opening WordPress

In the next Compose log, `wp_db` reports `mysqld: ready for connections.` This is the database check. I then opened WordPress in the browser to check the web service.

![Check the database before opening WordPress](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/check-mysql-readiness.png)

#### 5. WordPress installation in the browser

The web server now responds with the WordPress language selector.

![WordPress installation in the browser](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/wordpress-installation-in-the-browser.png)

#### 6. The WordPress dashboard

I opened the dashboard and saw `Welcome to WordPress!`. The `Learn more about the 6.8.2 version.` link points to information about that release. Check the Updates screen in the dashboard to confirm the installed version.

![The WordPress dashboard](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/images/the-wordpress-dashboard.png)

[Video](https://youtu.be/eQ6FjgvSb0M) · [Notes and commands](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/commands.en.txt) · [Topic guide](../../labs/08-containers-and-persistent-wordpress/wordpress-compose/README.md)

[Module guide](../../labs/08-containers-and-persistent-wordpress/README.md)

---

[Previous · Packages and disks](../02-packages-and-storage/README.md) · [Contents](../../README.md) · [Next · Webmin and Terraform](../09-webmin-terraform/README.md)
