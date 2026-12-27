<p align="right"><a href="README.es.md">Español</a></p>

# File protection and access controls

## File encryption with GnuPG

#### 1. Recipient missing from the keyring

The initial `gpg -e -r michael20250845 secreto.txt` attempt ends with `No public key`. GnuPG cannot select a recipient from that identifier in the local keyring.

![Recipient missing from the keyring](gnupg/images/recipient-missing-from-the-keyring.png)

#### 2. The output option in GnuPG

The terminal first rejects `pgp`. Then `gpg` rejects `-0`, the digit zero. The command that specifies an output file uses a lowercase letter o, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![The output option in GnuPG](gnupg/images/the-output-option-in-gnupg.png)

#### 3. The recovered test file

`ls` shows the input, its encrypted copy and `secretodes.txt`. Running `cat secretodes.txt` displays the recovered test message.

![The recovered test file](gnupg/images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Commands](gnupg/commands.en.txt)

## Linux firewall rules with iptables and UFW

#### 1. Rule numbers after deletion

`sudo iptables -L INPUT -v -n --line-numbers` displays the rule positions. After `sudo iptables -D INPUT 6`, a deletion at position 7 returns `Index of deletion too big`. The next listing shows the updated chain.

![Rule numbers after deletion](iptables-ufw/images/rule-numbers-after-deletion.png)

#### 2. UFW rules for SSH and FTP

`sudo ufw enable` activates the firewall and enables it at boot. The terminal shows `sudo ufw deny 22/tcp` updating the IPv4 and IPv6 rules, followed by `sudo ufw deny 21/tcp`.

![UFW rules for SSH and FTP](iptables-ufw/images/ufw-rules-for-ssh-and-ftp.png)

#### 3. FTP connections from Windows

The Windows client runs `ftp 10.0.0.200` several times. The first connection receives a `220` banner, the next attempt times out and the last reaches vsFTPd again.

![FTP connections from Windows](iptables-ufw/images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Commands](iptables-ufw/commands.en.txt)

## Network alerts with Snort

#### 1. Local protocol rules

The local rules distinguish ICMP from TCP traffic on ports 21, 22 and 80. Each rule has its own identifier so the console output can be matched to a protocol.

![Local protocol rules](snort/images/local-protocol-rules.png)

#### 2. Live ICMP alerts

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` sends alerts to the terminal. The first ICMP entries carry rule ID `1000001`, revision 2.

![Live ICMP alerts](snort/images/live-icmp-alerts.png)

#### 3. HTTP and FTP alerts

The HTTP and FTP tests trigger `1000004` for port 80 and `1000002` for port 21. The messages show which traffic Snort detected.

![HTTP and FTP alerts](snort/images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Commands](snort/commands.en.txt)

## Two-factor authentication for SSH

#### 1. PAM module for SSH

The PAM stack for SSH includes `pam_google_authenticator.so` above `@include common-auth`. The recorded line still has `nullok`, so behavior can differ for accounts without a configured factor.

![PAM module for SSH](ssh-mfa/images/pam-module-for-ssh.png)

#### 2. Authentication methods in sshd_config

The SSH daemon configuration shows `UsePAM yes` and `AuthenticationMethods password,keyboard-interactive`.

![Authentication methods in sshd_config](ssh-mfa/images/authentication-methods-in-sshd-config.png)

#### 3. Rejected sign-in

An early sign-in attempt returns `Permission denied, please try again`. The message alone does not identify which check failed.

![Rejected sign-in](ssh-mfa/images/rejected-sign-in.png)

#### 4. Repeated verification prompt

The Windows SSH client now prompts for a verification code, a password and a code again. The repeated prompt is visible here. This attempt does not show a completed session.

![Repeated verification prompt](ssh-mfa/images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Commands](ssh-mfa/commands.en.txt)
