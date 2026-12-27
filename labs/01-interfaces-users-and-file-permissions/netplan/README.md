<p align="right"><a href="README.es.md">Español</a></p>

# Static addressing with Netplan

#### 1. YAML indentation error

`netplan apply` stops at `50-cloud-init.yaml:5:12` with `expected mapping (check indentation)`. The warnings about file permissions and `gateway4` are separate from this parsing error.

![YAML indentation error](images/yaml-indentation-error.png)

#### 2. A misspelled DNS key

After fixing the indentation, a second attempt reports `unknown key 'namerservers'` on line 7.

![A misspelled DNS key](images/a-misspelled-dns-key.png)

#### 3. Corrected nameserver list

The corrected key is `nameservers`. Its `addresses` list now contains `8.8.8.8` and `8.8.4.4`.

![Corrected nameserver list](images/corrected-nameserver-list.png)

#### 4. Static IP and gateway

A separate file, `01-netcfg.yaml`, sets `dhcp4: false` and assigns `192.168.1.100/24` with gateway `192.168.1.1`.

![Static IP and gateway](images/static-ip-and-gateway.png)

#### 5. Address confirmed on enp0s3

`ip a` shows the static address on `enp0s3`. The `gateway4` deprecation warning is still visible. The address alone does not confirm DNS or Internet access.

![Address confirmed on enp0s3](images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Commands](commands.en.txt)
