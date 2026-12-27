<p align="right"><a href="README.es.md">Español</a></p>

# Linux firewall rules with iptables and UFW

#### 1. Rule numbers after deletion

`sudo iptables -L INPUT -v -n --line-numbers` displays the rule positions. After `sudo iptables -D INPUT 6`, a deletion at position 7 returns `Index of deletion too big`. The next listing shows the updated chain.

![Rule numbers after deletion](images/rule-numbers-after-deletion.png)

#### 2. UFW rules for SSH and FTP

`sudo ufw enable` activates the firewall and enables it at boot. The terminal shows `sudo ufw deny 22/tcp` updating the IPv4 and IPv6 rules, followed by `sudo ufw deny 21/tcp`.

![UFW rules for SSH and FTP](images/ufw-rules-for-ssh-and-ftp.png)

#### 3. FTP connections from Windows

The Windows client runs `ftp 10.0.0.200` several times. The first connection receives a `220` banner, the next attempt times out and the last reaches vsFTPd again.

![FTP connections from Windows](images/ftp-connections-from-windows.png)

[Video](https://youtu.be/rWNp0gQYzog) · [Commands](commands.en.txt)
