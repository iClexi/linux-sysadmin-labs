**English** &nbsp; / &nbsp; [Español](README.es.md)

## 09 &nbsp; / &nbsp; Infrastructure as code and mixed fleets

Compare managing one host interactively with applying a repeatable change to a Windows and Linux inventory. Preview scope before any write.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Webmin service

Read its status from the host first. Compare the interface binding with the management network used by the lab.

```sh
systemctl is-active webmin
systemctl status webmin --no-pager
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%201%20Instalacion%20de%20Webmin)

### 2. Terraform on DigitalOcean

Use an initialized copy of the exercise. Compare the declared region, image and size with the intended droplet. Static validation creates no VM.

```sh
terraform fmt -check
terraform validate
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%202%20Desplieque%20de%20una%20VM%20con%20terraform%20en%20digital%20Ocean)

### 3. Ansible inventory

Check group membership without printing host variables. Separate Windows and Linux targets before selecting a module.

```sh
ansible --version
ansible-inventory -i inventory --graph
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%203%20-%20Instalaci%C3%B3n%20de%20Ansible)

### 4. Single checks

Adapt the group names to the lab inventory. Confirm the intended machines and choose the correct connection plugin for each group.

```sh
ansible linux -i inventory --list-hosts
ansible windows -i inventory --list-hosts
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%204%20-%20Comandos%20Ad-Hoc)

### 5. Repeatable playbooks

Replace site.yml with the lab playbook. Review task order and module support for check mode. Compare changes on a second controlled run.

```sh
ansible-playbook -i inventory site.yml --syntax-check
ansible-playbook -i inventory site.yml --list-tasks
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%205%20-%20Playbooks)

### What to record

Keep Terraform state, plans, vault credentials and inventory secrets outside Git. Review cloud costs before creating a VM.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Issabel on Rocky Linux](../10-issabel-on-rocky-linux/README.md)
