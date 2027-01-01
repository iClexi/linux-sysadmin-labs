<p align="right"><a href="README.es.md">Español</a></p>

# Replication and service availability

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

## Directory replication with rsync

`lab01` and `lab02` stand for the two lab accounts. Use disposable folders. Preview any mirror operation with `--dry-run` and check the direction before using `--delete`.

### 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](rsync/images/a-set-of-100-files.png)

### 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `lab02@10.0.0.201:/home/lab02/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](rsync/images/the-rsync-source-and-destination.png)

### 3. Choose an editor for the synchronization account

The first edit opens an empty crontab for the account that will run rsync. The prompt `Choose 1-4 [1]` offers `/bin/nano` as option 1. Check the account name before saving the schedule.

![Choose an editor for the synchronization account](rsync/images/choose-crontab-editor.png)

### 4. One synchronization per minute

The entry `* * * * * /home/lab01/sync.sh` schedules the script once per minute. The entry alone cannot confirm execution.

![One synchronization per minute](rsync/images/one-synchronization-per-minute.png)

### 5. Check the replica contents

On the destination, `ls` shows numbered files and a partially hidden filename. A single listing cannot establish when the file arrived or whether the cron job copied it. To check replication, save a destination listing, create a test file such as `replica-test.txt` on the source and compare the listing after the next scheduled run. Check the time against the job log.

![Check the replica contents](rsync/images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Notes and commands](rsync/commands.en.txt) · [Topic guide](rsync/README.md)

## A two-node Heartbeat cluster

Compare the two fixed addresses with the shared address. A reply from the shared address alone cannot tell you which node answered.

### 1. Node names and heartbeat intervals

In `/etc/ha.d/ha.cf`, `keepalive 2` sets a two-second heartbeat interval. The cluster declares a node unavailable after `deadtime 15`. Both nodes use `enp0s3` and automatic failback is off.

![Node names and heartbeat intervals](heartbeat/images/node-names-and-heartbeat-intervals.png)

### 2. Match node names to addresses

The entries in `/etc/hosts` pair `10.0.0.201` with the clone and `10.0.0.200` with the first node. Match the local names to the two `node` entries in Heartbeat. I hid those names in the screenshots.

![Match node names to addresses](heartbeat/images/map-heartbeat-nodes.png)

### 3. Shared IP address

The `haresources` entry assigns `IPaddr2::10.0.0.101/24/enp0s3` to the preferred node.

![Shared IP address](heartbeat/images/shared-ip-address.png)

### 4. Replies resume after an interruption

On Windows, `ping -t 10.0.0.101` shows a run of timeouts followed by replies from the same address. The interruption is visible from the client.

![Replies resume after an interruption](heartbeat/images/replies-resume-after-an-interruption.png)

### 5. An unreachable destination in a second test

In a later test, `10.0.0.92` returns `Destination host unreachable`. That address belongs to the system reporting the error. The shared IP remains `10.0.0.101`.

![An unreachable destination in a second test](heartbeat/images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Notes and commands](heartbeat/commands.en.txt) · [Topic guide](heartbeat/README.md)

## HTTP failover with Keepalived

### 1. Check both packages on the node

Run `sudo apt install -y apache2 keepalived`. Both packages are already current on the VM. If the web server still fails to start, inspect the service log before reinstalling it.

![Check both packages on the node](keepalived/images/check-apache-keepalived.png)

### 2. Apache cannot bind its listening socket

`sudo systemctl start apache2` fails. The service log contains `Address already in use` and `no listening sockets available`. The listener conflict must be resolved before HTTP can be tested.

![Apache cannot bind its listening socket](keepalived/images/apache-cannot-bind-its-listening-socket.png)

### 3. Address on the first host

On the first node, `ip a` lists `10.0.0.200/24` and the secondary address `10.0.0.101/24` on `enp0s3`.

![Address on the first host](keepalived/images/address-on-the-first-host.png)

### 4. A failed startup condition

The journal records earlier starts skipped because `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf` was not met. That message concerns the configuration file.

![A failed startup condition](keepalived/images/a-failed-startup-condition.png)

[Open the full-size screenshot](keepalived/images/a-failed-startup-condition.png)

### 5. Virtual IP on the second host

The second node at `10.0.0.201` now lists `10.0.0.101/24`. The two interface listings document the change in address ownership. An HTTP response would be needed to measure the application’s recovery time.

![Virtual IP on the second host](keepalived/images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Notes and commands](keepalived/commands.en.txt) · [Topic guide](keepalived/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#file-replication-and-http-failover)
