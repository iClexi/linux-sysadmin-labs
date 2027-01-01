<p align="right"><a href="README.es.md">Español</a></p>

# Linux firewall rules with iptables and UFW

Use the VM console. Blocking port 22 can interrupt remote access. Rule numbers below belong only to the captured tables.

## 1. Read the rule numbers before making changes

In the VM console, run `sudo iptables -L INPUT -v -n --line-numbers`. Rule 7 currently drops TCP traffic to port 80. The packet counter is zero. List the rules again after any deletion because their positions change.

![Read the rule numbers before making changes](images/inspect-input-before-deletion.png)

## 2. Rule numbers after deletion

`sudo iptables -L INPUT -v -n --line-numbers` displays the rule positions. After `sudo iptables -D INPUT 6`, a deletion at position 7 returns `Index of deletion too big`. The next listing shows the updated chain.

![Rule numbers after deletion](images/rule-numbers-after-deletion.png)

## 3. UFW rules for SSH and FTP

From the VM console, `sudo ufw enable` activates the firewall and enables it at boot. The terminal shows `sudo ufw deny 22/tcp` updating the IPv4 and IPv6 rules, followed by `sudo ufw deny 21/tcp`.

![UFW rules for SSH and FTP](images/ufw-rules-for-ssh-and-ftp.png)

## 4. FTP connections from Windows

The Windows client runs `ftp 10.0.0.200` several times. The first connection receives a `220` banner, the next attempt times out and the last reaches vsFTPd again.

![FTP connections from Windows](images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Notes and commands](commands.en.txt)

[File protection and access controls](../README.md) · [Collection](../../../README.md#file-protection-and-access-controls)
