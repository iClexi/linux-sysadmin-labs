<p align="right"><a href="README.es.md">Español</a></p>

# A two-node Heartbeat cluster

Compare the two fixed addresses with the shared address. A reply from the shared address alone cannot tell you which node answered.

## 1. Node names and heartbeat intervals

In `/etc/ha.d/ha.cf`, `keepalive 2` sets a two-second heartbeat interval. The cluster declares a node unavailable after `deadtime 15`. Both nodes use `enp0s3` and automatic failback is off.

![Node names and heartbeat intervals](images/node-names-and-heartbeat-intervals.png)

## 2. Match node names to addresses

The entries in `/etc/hosts` pair `10.0.0.201` with the clone and `10.0.0.200` with the first node. Match the local names to the two `node` entries in Heartbeat. I hid those names in the screenshots.

![Match node names to addresses](images/map-heartbeat-nodes.png)

## 3. Shared IP address

The `haresources` entry assigns `IPaddr2::10.0.0.101/24/enp0s3` to the preferred node.

![Shared IP address](images/shared-ip-address.png)

## 4. Replies resume after an interruption

On Windows, `ping -t 10.0.0.101` shows a run of timeouts followed by replies from the same address. The interruption is visible from the client.

![Replies resume after an interruption](images/replies-resume-after-an-interruption.png)

## 5. An unreachable destination in a second test

In a later test, `10.0.0.92` returns `Destination host unreachable`. That address belongs to the system reporting the error. The shared IP remains `10.0.0.101`.

![An unreachable destination in a second test](images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Notes and commands](commands.en.txt)

[Replication and service availability](../README.md) · [Collection](../../../README.md#file-replication-and-http-failover)
