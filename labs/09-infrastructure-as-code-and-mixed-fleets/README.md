**English** &nbsp; / &nbsp; [Español](README.es.md)

## 09 &nbsp; / &nbsp; Infrastructure as code and mixed fleets

Compare managing one host interactively with applying a repeatable change to a Windows and Linux inventory. Preview scope before any write.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Lab overview](notes/overview.en.md)

The notes follow the original lab sequence. The additional checks in this guide are separate from the recording. Use your own values for credential placeholders in a test VM.

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

Terraform can create billable resources. Review the plan before applying it. The Windows notes record the original lab setup, including a network installer. Verify the source of any installer before running it.

### 1. Webmin service

Read its status from the host first. Compare the interface binding with the management network used by the lab.

```sh
systemctl is-active webmin
systemctl status webmin --no-pager
```

[Video 9.1](https://youtu.be/iwKF5mHQSPQ) · [English notes](notes/09-01.en.txt) · [Apuntes en español](notes/09-01.es.txt)

### 2. Terraform on DigitalOcean

Use an initialized copy of the exercise. Compare the declared region, image and size with the intended droplet. Static validation creates no VM.

```sh
terraform fmt -check
terraform validate
```

[Video 9.2](https://youtu.be/xD0Umh3cSxg) · [English notes](notes/09-02.en.txt) · [Apuntes en español](notes/09-02.es.txt)

### 3. Ansible inventory

Check group membership without printing host variables. Separate Windows and Linux targets before selecting a module.

```sh
ansible --version
ansible-inventory -i inventory --graph
```

[Video 9.3](https://youtu.be/V73lVDKVRG8) · [English notes](notes/09-03.en.txt) · [Apuntes en español](notes/09-03.es.txt)

### 4. Single checks

Adapt the group names to the lab inventory. Confirm the intended machines and choose the correct connection plugin for each group.

```sh
ansible linux -i inventory --list-hosts
ansible windows -i inventory --list-hosts
```

[Video 9.4](https://youtu.be/0vhrG8fQkJ0) · [English notes](notes/09-04.en.txt) · [Apuntes en español](notes/09-04.es.txt)

### 5. Repeatable playbooks

Replace site.yml with the lab playbook. Review task order and module support for check mode. Compare changes on a second controlled run.

```sh
ansible-playbook -i inventory site.yml --syntax-check
ansible-playbook -i inventory site.yml --list-tasks
```

[Video 9.5](https://youtu.be/0zCXljvg0AY) · [English notes](notes/09-05.en.txt) · [Apuntes en español](notes/09-05.es.txt)

### What to record

Keep Terraform state, plans, vault credentials and inventory secrets outside Git. Review cloud costs before creating a VM.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Issabel on Rocky Linux](../10-issabel-on-rocky-linux/README.md)
