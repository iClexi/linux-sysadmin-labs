<p align="right"><a href="README.es.md">Español</a></p>

# Replication and service availability

## Directory replication with rsync

The two Ubuntu hosts use `rsync` over SSH. The source directory contains 100 test files. The `--delete` option also propagates deletions to the destination.

[Video](https://youtu.be/Kh-dhhee4X4) · [Commands](rsync/commands.en.txt)

## A two-node Heartbeat cluster

Heartbeat tracks the availability of two nodes. The node names in the cluster configuration determine which system can take over the shared address.

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Commands](heartbeat/commands.en.txt)

## HTTP failover with Keepalived

Keepalived gives clients one address for the HTTP service. The two hosts have separate addresses and different VRRP priorities.

[Video](https://youtu.be/yE9frwjjyFg) · [Commands](keepalived/commands.en.txt)
