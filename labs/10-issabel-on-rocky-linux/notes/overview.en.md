<p align="right"><a href="overview.es.md">Español</a></p>

# IP telephony with Issabel

QEMU test with Rocky Linux 8.10, Issabel 5 and Asterisk 20.12.0. The `noapic` parameter let the kernel pass the timer check in this environment. The system booted from disk with SELinux `Enforcing`.

In the second test, HTTPS changed from 500 to 200 and the sign-in form appeared. The main service still lacked management files and extensions.

On the temporary instance, 2221 and 2220 registered over loopback. The call lasted four seconds after answer and both clients received the other endpoint’s tone. In the repeat test after a restart, one direction delivered 199 of 200 packets and the other 200 of 200.

On the third VM I used the Issabel panel to provision 2220 and 2221. Asterisk started with all seven ODBC modules after I corrected the configuration target labels. I adjusted read access to the directory shared with the panel and checked web access. With the original module list restored I restarted the service and repeated the call. Each client received 200 of 200 RTP packets. The local CSV confirmed four seconds after answer.

The last restart was of the Asterisk service. I did not repeat a full machine boot after the final change. `issabel-firstboot` had ended with `HUP`, and `fixfonts.service` still failed because `hyla.conf` was missing. A test with two phones on separate devices remains open. I did not test trunks, fax or external calls.

- [Issabel PBX on Rocky Linux](../issabel/README.md)

[Back to the module](../README.md)
