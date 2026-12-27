<p align="right"><a href="README.es.md">Español</a></p>

# Replication and service availability

## Directory replication with rsync

#### 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](rsync/images/a-set-of-100-files.png)

#### 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `holi@10.0.0.201:/home/holi/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](rsync/images/the-rsync-source-and-destination.png)

#### 3. One synchronization per minute

The entry `* * * * * /home/michael20250845/sync.sh` runs the script every minute.

![One synchronization per minute](rsync/images/one-synchronization-per-minute.png)

#### 4. New file on the replica

A second `ls` on the destination shows `adrianmambru.txt` alongside the numbered files. The file had just been created on the source server.

![New file on the replica](rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Commands](rsync/commands.en.txt)

## A two-node Heartbeat cluster

#### 1. Node names and heartbeat intervals

In `/etc/ha.d/ha.cf`, `keepalive 2` sets a two-second heartbeat interval. The cluster declares a node unavailable after `deadtime 15`. Both nodes use `enp0s3` and automatic failback is off.

![Node names and heartbeat intervals](heartbeat/images/node-names-and-heartbeat-intervals.png)

#### 2. Shared IP address

The `haresources` entry assigns `IPaddr2::10.0.0.101/24/enp0s3` to the preferred node.

![Shared IP address](heartbeat/images/shared-ip-address.png)

#### 3. Replies resume after an interruption

On Windows, `ping -t 10.0.0.101` shows a run of timeouts followed by replies from the same address. The interruption is visible from the client.

![Replies resume after an interruption](heartbeat/images/replies-resume-after-an-interruption.png)

#### 4. An unreachable destination in a second test

In a later test, `10.0.0.92` returns `Destination host unreachable`. That address belongs to the system reporting the error. The shared IP remains `10.0.0.101`.

![An unreachable destination in a second test](heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Commands](heartbeat/commands.en.txt)

## HTTP failover with Keepalived

#### 1. Apache cannot bind its listening socket

`sudo systemctl start apache2` fails. The service log contains `Address already in use` and `no listening sockets available`. The listener conflict must be resolved before HTTP can be tested.

![Apache cannot bind its listening socket](keepalived/images/apache-cannot-bind-its-listening-socket.png)

#### 2. Address on the first host

On the first node, `ip a` lists `10.0.0.200/24` and the secondary address `10.0.0.101/24` on `enp0s3`.

![Address on the first host](keepalived/images/address-on-the-first-host.png)

#### 3. A failed startup condition

The journal records earlier starts skipped because `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf` was not met. That message concerns the configuration file.

![A failed startup condition](keepalived/images/a-failed-startup-condition.png)

#### 4. Virtual IP on the second host

The second node at `10.0.0.201` now lists `10.0.0.101/24`. The two interface listings document the change in address ownership. An HTTP response would be needed to measure the application’s recovery time.

![Virtual IP on the second host](keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Commands](keepalived/commands.en.txt)
