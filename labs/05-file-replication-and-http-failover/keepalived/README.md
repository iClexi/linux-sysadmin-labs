<p align="right"><a href="README.es.md">Español</a></p>

# HTTP failover with Keepalived

#### 1. Apache cannot bind its listening socket

`sudo systemctl start apache2` fails. The service log contains `Address already in use` and `no listening sockets available`. The listener conflict must be resolved before HTTP can be tested.

![Apache cannot bind its listening socket](images/apache-cannot-bind-its-listening-socket.png)

#### 2. Address on the first host

On the first node, `ip a` lists `10.0.0.200/24` and the secondary address `10.0.0.101/24` on `enp0s3`.

![Address on the first host](images/address-on-the-first-host.png)

#### 3. A failed startup condition

The journal records earlier starts skipped because `ConditionFileNotEmpty=/etc/keepalived/keepalived.conf` was not met. That message concerns the configuration file.

![A failed startup condition](images/a-failed-startup-condition.png)

#### 4. Virtual IP on the second host

The second node at `10.0.0.201` now lists `10.0.0.101/24`. The two interface listings document the change in address ownership. An HTTP response would be needed to measure the application’s recovery time.

![Virtual IP on the second host](images/virtual-ip-on-the-second-host.png)

[Video](https://youtu.be/yE9frwjjyFg) · [Commands](commands.en.txt)
