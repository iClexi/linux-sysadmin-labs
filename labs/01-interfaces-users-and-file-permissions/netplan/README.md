<p align="right"><a href="README.es.md">Español</a></p>

# Static addressing with Netplan

> Dark bars hide account or contact details in the screenshots.

## 1. Identify the two IPv4 addresses

Run `ip a` in the VM console. The first listing shows `10.0.0.200/24` and the secondary DHCP address `10.0.0.154/24` on `enp0s3`. This is why the configuration needs a closer look.

![Identify the two IPv4 addresses](images/identify-the-two-ipv4-addresses.png)

## 2. Clear the live interface in the VM

The session runs `ip addr flush dev enp0s3` from the VirtualBox console. A new `ip a` shows the link up without an IPv4 address. This step interrupts connections using that interface.

![Clear the live interface in the VM](images/clear-the-live-interface-in-the-vm.png)

## 3. Check the addresses again

In the next listing both IPv4 addresses appear again. The live interface state and the settings stored in Netplan require separate checks.

![Check the addresses again](images/check-the-addresses-again.png)

## 4. Specify the device when removing an address

`ip addr del 10.0.0.200/24` returns `"dev" argument is required`. The full command is `ip addr del 10.0.0.200/24 dev enp0s3`.

![Specify the device when removing an address](images/specify-the-device-when-removing-an-address.png)

## 5. Remove the remaining lease from the test interface

After the first deletion, only the dynamic address remains. The next command is `ip addr del 10.0.0.154/24 dev enp0s3`. The listing below it has no `inet` line for this adapter.

![Remove the remaining lease from the test interface](images/remove-the-remaining-lease-from-the-test-interface.png)

## 6. Inspect the static configuration

Open `nano /etc/netplan/01-netcfg.yaml`. This file supplies `10.0.0.200/24`, gateway `10.0.0.1` and two DNS servers.

![Inspect the static configuration](images/inspect-the-static-configuration.png)

## 7. Locate the cloud-init file

The directory contains a second YAML file. Open it with `nano /etc/netplan/50-cloud-init.yaml` to check whether the same interface is configured twice.

![Locate the cloud-init file](images/locate-the-cloud-init-file.png)

## 8. Find the missing network interface

The draft puts `dhcp4` directly below `ethernets`. The interface name is missing, so the parser cannot associate the setting with `enp0s3`.

![Find the missing network interface](images/find-the-missing-network-interface.png)

## 9. YAML indentation error

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](images/yaml-indentation-error.png)

## 10. Add the interface block

Insert `enp0s3:` under `ethernets:`. Align the interface properties at the same indentation level. Here the DNS line still starts too far to the right.

![Add the interface block](images/add-the-interface-block.png)

## 11. Correct inconsistent indentation

On the second run, `netplan apply` identifies line 7, column 21 with `Invalid YAML: inconsistent indentation`. Align the DNS key with `dhcp4`.

![Correct inconsistent indentation](images/correct-inconsistent-indentation.png)

## 12. A misspelled DNS key

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](images/a-misspelled-dns-key.png)

## 13. Corrected nameserver list

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](images/corrected-nameserver-list.png)

## 14. Check the result with DHCP enabled

The YAML now parses, but `ip a` still lists both addresses. The static settings in one file coexist with `dhcp4: true` in the other.

![Check the result with DHCP enabled](images/check-the-result-with-dhcp-enabled.png)

## 15. Disable DHCP in the second file

Change `dhcp4` to `false` in `50-cloud-init.yaml`, save the file and run `netplan apply` again from the VM console.

![Disable DHCP in the second file](images/disable-dhcp-in-the-second-file.png)

## 16. Verify the single address

The listing now contains just `10.0.0.200/24` on `enp0s3`. The dynamic address no longer appears.

![Verify the single address](images/verify-the-single-address.png)

## 17. Static IP and gateway

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](images/static-ip-and-gateway.png)

## 18. Save the second addressing example

The editor confirms the destination `/etc/netplan/01-netcfg.yaml`. The address in this second example belongs to a different subnet, so its gateway changes as well.

![Save the second addressing example](images/save-the-second-addressing-example.png)

## 19. Review the gateway and DNS list

The saved file contains `192.168.1.100/24`, `192.168.1.1` and the inline DNS list `[8.8.8.8, 8.8.4.4]`.

![Review the gateway and DNS list](images/review-the-gateway-and-dns-list.png)

## 20. Separate the remaining warnings

Netplan warns about permissions on `01-netcfg.yaml` and the deprecated `gateway4` setting. These warnings remain visible after the earlier YAML errors have been fixed.

![Separate the remaining warnings](images/separate-the-remaining-warnings.png)

## 21. Address confirmed on enp0s3

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](commands.en.txt)

[Module guide](../README.md) · [Collection](../../../README.md#interfaces-users-and-file-permissions)
