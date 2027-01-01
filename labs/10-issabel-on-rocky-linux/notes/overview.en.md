<p align="right"><a href="overview.es.md">Español</a></p>

# IP telephony with Issabel

QEMU test with Rocky Linux 8.10, Issabel 5 and Asterisk 20.12.0. The `noapic` parameter let the kernel pass the timer check in this environment. The system booted from disk with SELinux `Enforcing`.

The HTTPS response changed from 500 to 200 and the sign-in form became available. PBX management files were still missing. No extensions were configured on the main service.

On the temporary instance, 2221 and 2220 registered over loopback. The call lasted four seconds after answer and both clients received the other endpoint’s tone. In the repeat test after a restart, one direction delivered 199 of 200 packets and the other 200 of 200.

Provisioning through Issabel and a call between two phones on a trusted network still need testing. Keep local checks separate from those that depend on an external network.

- [Issabel PBX on Rocky Linux](../issabel/README.md)

[Back to the module](../README.md)
