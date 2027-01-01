<p align="right"><a href="README.es.md">Español</a></p>

# Network alerts with Snort

## 1. Check that Snort initializes

The startup output reaches `Initialization Complete` and identifies Snort `2.9.20 GRE (Build 82)`. Next, compare the identifiers in the local rules with the console alerts.

![Check that Snort initializes](images/snort-initialization.png)

## 2. Local protocol rules

The local rules distinguish ICMP from TCP traffic on ports 21, 22 and 80. Each rule has its own identifier so the console output can be matched to a protocol.

![Local protocol rules](images/local-protocol-rules.png)

## 3. Live ICMP alerts

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` sends alerts to the terminal. The first ICMP entries carry rule ID `1000001`, revision 2.

![Live ICMP alerts](images/live-icmp-alerts.png)

## 4. HTTP and FTP alerts

The HTTP and FTP tests trigger `1000004` for port 80 and `1000002` for port 21. The messages show which traffic Snort detected.

![HTTP and FTP alerts](images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Notes and commands](commands.en.txt)

[File protection and access controls](../README.md) · [Collection](../../../README.md#file-protection-and-access-controls)
