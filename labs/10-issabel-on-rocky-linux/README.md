<p align="right"><a href="README.es.md">Español</a></p>

# IP telephony with Issabel

## Issabel PBX on Rocky Linux

Two boots stopped at the timer check. With `noapic` I could open the Issabel 5 installer. In a separate QEMU guest I installed the system, checked the web sign-in form and verified a two-way audio call on a temporary Asterisk instance. Provisioning extensions through Issabel remained unverified on that installation.

### 1. Identify the Q35 boot failure

When I booted the Issabel 5 ISO in QEMU, the kernel stopped before the installer appeared. The console identifies `Q35 + ICH9` and reports `8254 timer not connected to IO-APIC`. I kept that line for comparison with a second boot.

![Identify the Q35 boot failure](issabel/images/q35-timer-panic.png)

### 2. Repeat the boot on a different virtual chipset

I tried the `pc` machine type. The hardware line changed to `i440FX + PIIX`, but the panic still reads `IO-APIC + timer doesn't work!`. Changing the virtual chipset alone did not get past this point.

![Repeat the boot on a different virtual chipset](issabel/images/pc-timer-panic.png)

### 3. Change the boot arguments for one attempt

The panic suggested `noapic`. In the ISO boot menu I edited the selected entry, typed a space followed by `noapic` after `quiet`, and started that entry. The final line shows the temporary argument. This test made no change to an installed bootloader.

![Change the boot arguments for one attempt](issabel/images/one-time-noapic.png)

### 4. Read the installer log

This time Anaconda started and ran its pre-installation scripts. It warned that a network device was already defined in Kickstart. I would check the selected adapter before configuring networking. The warning does not establish the cause of the earlier panic.

![Read the installer log](issabel/images/anaconda-kickstart-warning.png)

### 5. Open the language selector

Anaconda reached `WELCOME TO ISSABEL 5.` and offered a language choice. This is where the graphical test ended. The next two VirtualBox screens illustrate the installer options. Installation on my second virtual disk begins at step 8.

![Open the language selector](issabel/images/issabel-language-selection.png)

[Open the full-size image](issabel/images/issabel-language-selection.png)

### 6. Tell the example disk apart from the lab disk

In the [Issabel installation tutorial](https://www.youtube.com/watch?v=1Rp6VzMY4fw), the presenter selects `ATA VBOX HARDDISK` and `Custom`. The 12.22 GiB disk belongs to the VirtualBox demonstration. Check the target model and capacity before confirming an installation. I used a different, empty disk for my second test.

![Tell the example disk apart from the lab disk](issabel/images/virtualbox-installation-destination.png)

[Open the full-size image](issabel/images/virtualbox-installation-destination.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 7. Identify the version offered by the ISO

The video shows Asterisk 18 selected under `SOFTWARE SELECTION`. My installer offered Asterisk 20. I checked both the package and the executable after booting to find out which version was actually installed.

![Identify the version offered by the ISO](issabel/images/virtualbox-asterisk-selection.png)

[Open the full-size image](issabel/images/virtualbox-asterisk-selection.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 8. Install from local media onto an empty disk

I started a second QEMU guest with two virtual CPUs, 3056 MiB of RAM and a 26 GiB disk. I booted the kernel and initial image from the ISO with `inst.text`, `noapic` and a separate Kickstart file. I restricted installation to the virtual disk `vda`. Anaconda reports `Local media`, connects `ens3` and creates ext4 file systems.

![Install from local media onto an empty disk](issabel/images/isolated-installation-target.png)

[Open the full-size image](issabel/images/isolated-installation-target.png)

### 9. Locate the telephony packages

I selected the `@^issabelast20` environment. The list includes `asterisk20`, `asterisk20-core` and `issabelPBX`. The last line of this screenshot shows package 904 of 1140. Service startup still needed a separate check.

![Locate the telephony packages](issabel/images/asterisk-and-issabel-packages.png)

[Open the full-size image](issabel/images/asterisk-and-issabel-packages.png)

### 10. Wait for package verification to finish

Anaconda verified package 1140 of 1140, installed the bootloader and ran the post-installation scripts. The guest powered off at the end. I detached both the ISO and the Kickstart medium for the next boot.

![Wait for package verification to finish](issabel/images/boot-loader-and-final-checks.png)

[Open the full-size image](issabel/images/boot-loader-and-final-checks.png)

### 11. Resolve an apparent missing package

The installed system booted with `noapic`. The root file system was on `/dev/vda5` and `ens3` was connected. The query `rpm -q asterisk` returned `package asterisk is not installed`. I asked which package owned the executable with `rpm -qf /usr/sbin/asterisk` and found `asterisk20-core`. Then `asterisk -V` confirmed version 20.12.0.

![Resolve an apparent missing package](issabel/images/rocky-linux-package-provider.png)

[Open the full-size image](issabel/images/rocky-linux-package-provider.png) · Typeset excerpt from the local log.

### 12. Identify the account requested by the wizard

Screen 1 of 4 asks for the MariaDB administrative account. This is the database password. I captured the empty field and used a temporary value unique to this test machine.

![Identify the account requested by the wizard](issabel/images/mariadb-first-boot.png)

[Open the full-size image](issabel/images/mariadb-first-boot.png)

### 13. Repeat an interrupted confirmation

When I resumed at the second screen, I entered a different confirmation. The wizard reported `Password and confirmation do not match!`. I acknowledged the message, returned to the first field and entered the same new value on both screens. The wizard advanced to step 3.

![Repeat an interrupted confirmation](issabel/images/mariadb-confirmation-mismatch.png)

[Open the full-size image](issabel/images/mariadb-confirmation-mismatch.png)

### 14. Separate the web and database accounts

On screen 3, I set a different password for the Issabel `admin` account and confirmed it on screen 4. Completing the dialogs only establishes that the wizard accepted the fields. I checked the services next.

![Separate the web and database accounts](issabel/images/issabel-web-admin-setup.png)

[Open the full-size image](issabel/images/issabel-web-admin-setup.png)

### 15. Distinguish the web server from the application

I queried each service with `systemctl is-active`. MariaDB and Apache were active. Asterisk was still `activating` and its console was unavailable. The HTTP request received a 302 redirect and the HTTPS request returned 500. The `issabel-firstboot` unit also reported a failure.

![Distinguish the web server from the application](issabel/images/first-boot-and-web-failure.png)

[Open the full-size image](issabel/images/first-boot-and-web-failure.png) · Typeset excerpt from the local log.

### 16. Check the runtime directory

Comparing `rpm -V asterisk20-core` with `stat /run/asterisk` showed differences in owner, group and mode. I used `systemd-tmpfiles` to recreate the directory with the packaged attributes and `restorecon` to restore its expected label. The check `matchpathcon -V /run/asterisk` now passed, but the unit still returned to `auto-restart`.

![Check the runtime directory](issabel/images/runtime-verified-still-restarting.png)

[Open the full-size image](issabel/images/runtime-verified-still-restarting.png) · Typeset excerpt from the local log.

### 17. Trace the denial to the local database

The audit log showed `map` denials on `astdb.sqlite3-shm` even with the expected label. In this VM, I added a local rule for that operation by `asterisk_t` on files labeled `asterisk_var_lib_t`. The permission applies to that file type. Asterisk stayed `running` with SELinux `Enforcing`. The cumulative restart counter stopped at 204.

![Trace the denial to the local database](issabel/images/asterisk-service-running.png)

[Open the full-size image](issabel/images/asterisk-service-running.png) · Typeset excerpt from the local log.

### 18. Check the form response

PHP-FPM logged write denials for the template directory and the `settings.db` and `acl.db` databases. I adjusted the labels on those paths and their supporting files with `semanage` and `restorecon`. I repeated the local request. The title `Issabel - Login page` and status 200 identify the sign-in page. The query `pjsip show endpoints` still returned `No objects found.`

![Check the form response](issabel/images/web-login-response.png)

[Open the full-size image](issabel/images/web-login-response.png) · Typeset excerpt from the local log.

### 19. Recognize the Issabel sign-in page

This image from the [terminal installation tutorial](https://www.youtube.com/watch?v=5e3jHq2TEPs) shows the empty form. Look for the username and password fields. My previous check inspected the HTML from inside the test guest. This reference image comes from the video.

![Recognize the Issabel sign-in page](issabel/images/issabel-login-reference.png)

[Open the full-size image](issabel/images/issabel-login-reference.png) · Cropped frame from [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 20. Distinguish the PBX language setting

The VirtualBox installation video shows `Select PBX language` with `English` selected. This menu belongs to the PBX. The language selection in step 5 belonged to the operating system installer.

![Distinguish the PBX language setting](issabel/images/pbx-language-reference.png)

[Open the full-size image](issabel/images/pbx-language-reference.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 21. Read the selected SIP channel driver

In the second tutorial, the highlighted row is `chan_sip`, but the selection asterisk is next to `chan_pjsip`. The dialog lists ports 5060 and 5066. My software test used PJSIP and a separate local port to avoid interfering with the main service.

![Read the selected SIP channel driver](issabel/images/sip-driver-reference.png)

[Open the full-size image](issabel/images/sip-driver-reference.png) · Cropped frame from [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 22. Correct a temporary instance startup failure

I tested the installed binary with its own temporary directory and configuration. The requested modules were present, yet startup stopped at `Stasis initialization failed.  ASTERISK EXITING!`. The log also reported missing XML documentation. After I linked the installed `/var/lib/asterisk/documentation` directory into the test data directory, the instance finished starting.

![Correct a temporary instance startup failure](issabel/images/stasis-startup-failure.png)

[Open the full-size image](issabel/images/stasis-startup-failure.png) · Typeset excerpt from the local log.

### 23. Register two software endpoints

I created temporary extensions 2221 and 2220 with separate credentials. Both clients registered over UDP at `127.0.0.1:15060` inside the guest. Each registration received 200. Extension 2221 called 2220 and received `200 OK`. Both channels confirmed `BYE` at hangup.

![Register two software endpoints](issabel/images/sip-registration-and-dialog.png)

[Open the full-size image](issabel/images/sip-registration-and-dialog.png) · Typeset excerpt from the local log.

### 24. Check media in both directions

The call detail record (CDR) shows `ANSWERED` and four seconds after answer. To verify audio, I sent a different tone from each extension. Extension 2221 received all 200 packets carrying 950 Hz. Extension 2220 received all 200 carrying 600 Hz. Each endpoint decoded the PCMU audio and measured the other endpoint’s tone.

![Check media in both directions](issabel/images/rtp-tones-and-call-record.png)

[Open the full-size image](issabel/images/rtp-tones-and-call-record.png) · Typeset excerpt from the local log.

### 25. Wait for a complete boot from disk

I powered down the guest and started it again without the ISO. The service already appeared active while some console queries still returned `No such command`. I waited for `asterisk -rx 'core waitfullybooted'` and checked again. The service reported `NRestarts=0`, the runtime directory label was still correct and HTTPS returned 200 again.

![Wait for a complete boot from disk](issabel/images/asterisk-after-restart.png)

[Open the full-size image](issabel/images/asterisk-after-restart.png) · Typeset excerpt from the local log.

### 26. Compare the call after the restart

I recreated the two temporary endpoints. From 2220 to 2221 I received 199 of 200 packets. In the opposite direction I received 200 of 200. Audio reached both sides and the call record again showed four seconds. The counts alone cannot explain the missing packet. The test instance exited and its temporary configuration was removed.

![Compare the call after the restart](issabel/images/call-after-restart.png)

[Open the full-size image](issabel/images/call-after-restart.png) · Typeset excerpt from the local log.

### 27. Identify the limits of this installation

The main service was still missing PBX management files. The `issabel-firstboot`, `amportal-reload` and `fail2ban` units reported failures. The previous call verifies the telephony engine with two software clients inside one VM. Provisioning through the Issabel interface, traffic between machines and physical phones still require separate tests.

![Identify the limits of this installation](issabel/images/management-still-incomplete.png)

[Open the full-size image](issabel/images/management-still-incomplete.png) · Typeset excerpt from the local log.

The [Asterisk call detail record specification](https://docs.asterisk.org/Configuration/Reporting/Call-Detail-Records-CDR/CDR-Specification/) distinguishes time after answer (`billsec`) from total duration. I consulted [Red Hat’s SELinux troubleshooting guide](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/using_selinux/troubleshooting-problems-related-to-selinux_using-selinux) to interpret denials. The policy changes apply to this VM.

The credited Issabel Unified Communications frames retain their CC BY license. The repository’s MIT license covers the original material.

[Commands, results and remaining phone checks](issabel/commands.en.txt) · [Topic guide](issabel/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#issabel)
