**English** &nbsp; / &nbsp; [Español](README.es.md)

## 05 &nbsp; / &nbsp; File replication and HTTP failover

Two web nodes serve one address. Find out whether both respond with the same content and whether only one node holds the virtual address.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Rsync preview

Use two disposable directories with a single test file. Read the proposed changes, paying attention to the trailing slash. The dry run leaves the destination untouched.

```sh
rsync -ani ./source/ ./replica/
```

[Video 5.1](https://youtu.be/Kh-dhhee4X4) · [English notes](notes/05-01.en.txt) · [Apuntes en español](notes/05-01.es.txt)

### 2. Heartbeat membership

Compare the peer names on both hosts. Record any disagreement in membership before testing failover.

```sh
systemctl status heartbeat --no-pager
journalctl -u heartbeat -n 12 --no-pager
```

[Video 5.2](https://youtu.be/NeWZ7Mn8Fic) · [English notes](notes/05-02.en.txt) · [Apuntes en español](notes/05-02.es.txt)

### 3. Keepalived and Apache

Inspect both servers. Check for one virtual address owner and compare the two static page digests after confirming successful HTTP responses.

```sh
systemctl is-active keepalived apache2
ip -br addr
curl -fsS http://127.0.0.1/ | sha256sum
```

[Video 5.3](https://youtu.be/yE9frwjjyFg) · [English notes](notes/05-03.en.txt) · [Apuntes en español](notes/05-03.es.txt)

### What to record

A virtual address can move while the content stays stale. Capture both the address owner and the page returned to the client.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · File protection and access controls](../06-file-protection-and-access-controls/README.md)
