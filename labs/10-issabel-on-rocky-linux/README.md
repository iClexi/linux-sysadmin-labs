**English** &nbsp; / &nbsp; [Español](README.es.md)

## 10 &nbsp; / &nbsp; Issabel on Rocky Linux

Both extensions ring, but one side is silent. Separate SIP registration and signaling from the RTP audio path.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

This module is based on the lab notes. No matching recording has been identified. Use your own values for placeholders.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. PBX and softphones

Register two softphones on the private PBX. Call in both directions and note ringing, answer, audio on each side and clean hangup. Compare active channels during and after the call.

```sh
cat /etc/os-release
systemctl is-active asterisk
sudo asterisk -rx 'core show channels'
```

[English notes](notes/10-01.en.txt) · [Apuntes en español](notes/10-01.es.txt)

### What to record

Use two lab extensions without external dialing. Keep recordings and real phone numbers out of the report.

[Lab report template](../../REPORT.md)
