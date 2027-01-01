<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 8 of 8** · [Contents](../../README.md) · [Previous · Commands and playbooks](../09-ansible-automation/README.md)

<a id="issabel"></a>

## IP telephony with Issabel

In QEMU, `noapic` let me get past the timer failure and open the Issabel 5 installer. I first tested audio on a temporary instance. On another installation I added two extensions through Issabel, recovered the PBX after a reboot and verified a call with two-way audio. The test clients ran inside one virtual machine.

### 1. Identify the Q35 boot failure

When I booted the Issabel 5 ISO in QEMU, the kernel stopped before the installer appeared. The console identifies `Q35 + ICH9` and reports `8254 timer not connected to IO-APIC`. I kept that line for comparison with a second boot.

![Identify the Q35 boot failure](../../labs/10-issabel-on-rocky-linux/issabel/images/q35-timer-panic.png)

### 2. Repeat the boot on a different virtual chipset

I tried the `pc` machine type. The hardware line changed to `i440FX + PIIX`, but the panic still reads `IO-APIC + timer doesn't work!`. Changing the virtual chipset alone did not get past this point.

![Repeat the boot on a different virtual chipset](../../labs/10-issabel-on-rocky-linux/issabel/images/pc-timer-panic.png)

### 3. Change the boot arguments for one attempt

The panic suggested `noapic`. In the ISO boot menu I edited the selected entry, typed a space followed by `noapic` after `quiet`, and started that entry. The final line shows the temporary argument. This test made no change to an installed bootloader.

![Change the boot arguments for one attempt](../../labs/10-issabel-on-rocky-linux/issabel/images/one-time-noapic.png)

### 4. Read the installer log

This time Anaconda started and ran its pre-installation scripts. It warned that a network device was already defined in Kickstart. I would check the selected adapter before configuring networking. The warning does not establish the cause of the earlier panic.

![Read the installer log](../../labs/10-issabel-on-rocky-linux/issabel/images/anaconda-kickstart-warning.png)

### 5. Open the language selector

Anaconda reached `WELCOME TO ISSABEL 5.` and offered a language choice. This is where the graphical test ended. The next two VirtualBox screens illustrate the installer options. Installation on my second virtual disk begins at step 8.

![Open the language selector](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

### 6. Tell the example disk apart from the lab disk

In the [Issabel installation tutorial](https://www.youtube.com/watch?v=1Rp6VzMY4fw), the presenter selects `ATA VBOX HARDDISK` and `Custom`. The 12.22 GiB disk belongs to the VirtualBox demonstration. Check the target model and capacity before confirming an installation. I used a different, empty disk for my second test.

![Tell the example disk apart from the lab disk](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 7. Identify the version offered by the ISO

The video shows Asterisk 18 selected under `SOFTWARE SELECTION`. My installer offered Asterisk 20. I checked both the package and the executable after booting to find out which version was actually installed.

![Identify the version offered by the ISO](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 8. Install from local media onto an empty disk

I started a second QEMU guest with two virtual CPUs, 3056 MiB of RAM and a 26 GiB disk. I booted the kernel and initial image from the ISO with `inst.text`, `noapic` and a separate Kickstart file. I restricted installation to the virtual disk `vda`. Anaconda reports `Local media`, connects `ens3` and creates ext4 file systems.

![Install from local media onto an empty disk](../../labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

### 9. Locate the telephony packages

I selected the `@^issabelast20` environment. The list includes `asterisk20`, `asterisk20-core` and `issabelPBX`. The last line of this screenshot shows package 904 of 1140. Service startup still needed a separate check.

![Locate the telephony packages](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

### 10. Wait for package verification to finish

Anaconda verified package 1140 of 1140, installed the bootloader and ran the post-installation scripts. The guest powered off at the end. I detached both the ISO and the Kickstart medium for the next boot.

![Wait for package verification to finish](../../labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

### 11. Resolve an apparent missing package

The installed system booted with `noapic`. The root file system was on `/dev/vda5` and `ens3` was connected. The query `rpm -q asterisk` returned `package asterisk is not installed`. I asked which package owned the executable with `rpm -qf /usr/sbin/asterisk` and found `asterisk20-core`. Then `asterisk -V` confirmed version 20.12.0.

![Resolve an apparent missing package](../../labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png) · Typeset excerpt from the local log.

### 12. Identify the account requested by the wizard

Screen 1 of 4 asks for the MariaDB administrative account. This is the database password. I captured the empty field and used a temporary value unique to this test machine.

![Identify the account requested by the wizard](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

### 13. Repeat an interrupted confirmation

When I resumed at the second screen, I entered a different confirmation. The wizard reported `Password and confirmation do not match!`. I acknowledged the message, returned to the first field and entered the same new value on both screens. The wizard advanced to step 3.

![Repeat an interrupted confirmation](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

### 14. Separate the web and database accounts

On screen 3, I set a different password for the Issabel `admin` account and confirmed it on screen 4. Completing the dialogs only establishes that the wizard accepted the fields. I checked the services next.

![Separate the web and database accounts](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

### 15. Distinguish the web server from the application

I queried each service with `systemctl is-active`. MariaDB and Apache were active. Asterisk was still `activating` and its console was unavailable. The HTTP request received a 302 redirect and the HTTPS request returned 500. The `issabel-firstboot` unit also reported a failure.

![Distinguish the web server from the application](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png) · Typeset excerpt from the local log.

### 16. Check the runtime directory

Comparing `rpm -V asterisk20-core` with `stat /run/asterisk` showed differences in owner, group and mode. I used `systemd-tmpfiles` to recreate the directory with the packaged attributes and `restorecon` to restore its expected label. The check `matchpathcon -V /run/asterisk` now passed, but the unit still returned to `auto-restart`.

![Check the runtime directory](../../labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png) · Typeset excerpt from the local log.

### 17. Trace the denial to the local database

The audit log showed `map` denials on `astdb.sqlite3-shm` even with the expected label. In this VM, I added a local rule for that operation by `asterisk_t` on files labeled `asterisk_var_lib_t`. The permission applies to that file type. Asterisk stayed `running` with SELinux `Enforcing`. The cumulative restart counter stopped at 204.

![Trace the denial to the local database](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png) · Typeset excerpt from the local log.

### 18. Check the form response

PHP-FPM logged write denials for the template directory and the `settings.db` and `acl.db` databases. I adjusted the labels on those paths and their supporting files with `semanage` and `restorecon`. I repeated the local request. The title `Issabel - Login page` and status 200 identify the sign-in page. The query `pjsip show endpoints` still returned `No objects found.`

![Check the form response](../../labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png) · Typeset excerpt from the local log.

### 19. Recognize the Issabel sign-in page

This image from the [terminal installation tutorial](https://www.youtube.com/watch?v=5e3jHq2TEPs) shows the empty form. Look for the username and password fields. My previous check inspected the HTML from inside the test guest. This reference image comes from the video.

![Recognize the Issabel sign-in page](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png) · Cropped frame from [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 20. Distinguish the PBX language setting

The VirtualBox installation video shows `Select PBX language` with `English` selected. This menu belongs to the PBX. The language selection in step 5 belonged to the operating system installer.

![Distinguish the PBX language setting](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png) · Cropped frame from [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 21. Read the selected SIP channel driver

In the second tutorial, the highlighted row is `chan_sip`, but the selection asterisk is next to `chan_pjsip`. The dialog lists ports 5060 and 5066. My software test used PJSIP and a separate local port to avoid interfering with the main service.

![Read the selected SIP channel driver](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png) · Cropped frame from [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 22. Correct a temporary instance startup failure

I tested the installed binary with its own temporary directory and configuration. The requested modules were present, yet startup stopped at `Stasis initialization failed.  ASTERISK EXITING!`. The log also reported missing XML documentation. After I linked the installed `/var/lib/asterisk/documentation` directory into the test data directory, the instance finished starting.

![Correct a temporary instance startup failure](../../labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png) · Typeset excerpt from the local log.

### 23. Register two software endpoints

I created temporary extensions 2221 and 2220 with separate credentials. Both clients registered over UDP at `127.0.0.1:15060` inside the guest. Each registration received 200. Extension 2221 called 2220 and received `200 OK`. Both channels confirmed `BYE` at hangup.

![Register two software endpoints](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png) · Typeset excerpt from the local log.

### 24. Check media in both directions

The call detail record (CDR) shows `ANSWERED` and four seconds after answer. To verify audio, I sent a different tone from each extension. Extension 2221 received all 200 packets carrying 950 Hz. Extension 2220 received all 200 carrying 600 Hz. Each endpoint decoded the PCMU audio and measured the other endpoint’s tone.

![Check media in both directions](../../labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png) · Typeset excerpt from the local log.

### 25. Wait for a complete boot from disk

I powered down the guest and started it again without the ISO. The service already appeared active while some console queries still returned `No such command`. I waited for `asterisk -rx 'core waitfullybooted'` and checked again. The service reported `NRestarts=0`, the runtime directory label was still correct and HTTPS returned 200 again.

![Wait for a complete boot from disk](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png) · Typeset excerpt from the local log.

### 26. Compare the call after the restart

I recreated the two temporary endpoints. From 2220 to 2221 I received 199 of 200 packets. In the opposite direction I received 200 of 200. Audio reached both sides and the call record again showed four seconds. The counts alone cannot explain the missing packet. The test instance exited and its temporary configuration was removed.

![Compare the call after the restart](../../labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png) · Typeset excerpt from the local log.

### 27. Identify the limits of this installation

The main service was still missing PBX management files. The `issabel-firstboot`, `amportal-reload` and `fail2ban` units reported failures. The previous call verifies the telephony engine with two software clients inside one VM. I prepared another installation to test provisioning through Issabel. The next steps cover that machine.

![Identify the limits of this installation](../../labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png) · Typeset excerpt from the local log.

### 28. Separate first boot from the setup wizard

To test the Issabel-managed PBX, I prepared a third isolated VM. I held the wizard behind a local startup condition. Although the service was marked active, `systemctl show asterisk -p NRestarts` showed 1128 restarts. The control socket was missing, the page returned 500 and the installer was still pending.

![Separate first boot from the setup wizard](../../labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png) · Typeset excerpt from the local log.

### 29. Wait for Asterisk to accept queries

I matched the denials to the previous test and applied the local database and application path fixes in the guest. I waited for MariaDB, the confirmation from `asterisk -rx 'core waitfullybooted'` and the sign-in form. With the restart counter steady at 1130, I satisfied the lab condition and started `issabel-firstboot.service`.

![Wait for Asterisk to accept queries](../../labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png) · Typeset excerpt from the local log.

### 30. Recognize the start of the IssabelPBX installation

The guest console showed `Installing IssabelPBX, please wait...`. I let it progress before checking the files. This message confirms that installation started.

![Recognize the start of the IssabelPBX installation](../../labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

### 31. Follow database setup

The wizard moved to `Applying MariaDB script` and named `endpointconfig_install.sql`. I let the installer run its own script. This screen shows the database setup phase.

![Follow database setup](../../labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

### 32. Check which files appeared

I checked for `amportal`, the administration entry point and the Asterisk configuration. This guest had `config.php`, `extensions.conf` and `pjsip.conf`. I checked that both MariaDB directories existed without displaying their contents. Setup was still in progress.

![Check which files appeared](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png) · Typeset excerpt from the local log.

### 33. Choose the PBX language

In `Select PBX language` I selected `Spanish` and confirmed with `OK`. The asterisk indicates the choice on this guest. The earlier VirtualBox example showed the video author’s choice.

![Choose the PBX language](../../labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

### 34. Select the default channel driver

I chose `chan_pjsip`. The dialog lists 5060 as the primary port and 5066 as the secondary port. I checked the actual UDP transport later before configuring the clients.

![Select the default channel driver](../../labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

### 35. Find the log Fail2Ban expects

During setup I ran `systemctl is-active fail2ban` and tested the configuration with `fail2ban-client -t`. The message singles out the Asterisk jail. It lacked a usable log at `/var/log/asterisk/messages`.

![Find the log Fail2Ban expects](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png) · Typeset excerpt from the local log.

### 36. Record how setup ended

The `/installamp` flag was gone, but `journalctl -b -u issabel-firstboot` showed `status=1/HUP`. I kept that result and checked each service separately. There were no PJSIP extensions at this point.

![Record how setup ended](../../labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png) · Typeset excerpt from the local log.

### 37. Follow the configuration links

Using `readlink -e`, I compared the Asterisk paths with their targets. Fifteen links led to configuration files labeled as web content. I corrected those targets in the guest, reloaded logging and used `asterisk -rx 'logger show channels'` to confirm that `messages`, `security` and `full` were enabled.

![Follow the configuration links](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png) · Typeset excerpt from the local log.

### 38. Check Fail2Ban after restoring the log

I repeated `fail2ban-client -t` and started the service. After `fail2ban-client ping` returned `pong`, I checked `fail2ban-client status asterisk` and `fail2ban-client status apache-auth`. Both queries returned the status of the requested jail.

![Check Fail2Ban after restoring the log](../../labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png) · Typeset excerpt from the local log.

### 39. Reach the extension form

The direct address had returned 500. I signed in with a test account, followed **PBX → PBX Configuration → Extensions** and found the generic PJSIP device. I used a local client to submit the panel’s forms on this VM. This log summarizes that navigation. I could not isolate the cause of the earlier 500.

![Reach the extension form](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png) · Typeset excerpt from the local log.

### 40. Detect an extension that was never saved

I selected generic PJSIP, entered `2220` with display name `Lab 2220` and left voicemail off. The form submission finished, but the extension list was still empty on a fresh read. The last line is the test assertion that expected the new number to appear.

![Detect an extension that was never saved](../../labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png) · Typeset excerpt from the local log.

### 41. Check whether the voicemail template can be read

The error pointed to the voicemail module trying to save an empty configuration. The audit log confirmed that PHP could not read `voicemail.conf`. I verified that the template referenced two local files and contained no subscribers. I applied the guest’s read label to that template, preserving its owner, group and mode.

![Check whether the voicemail template can be read](../../labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png) · Typeset excerpt from the local log.

### 42. Save 2220 and 2221 through the panel

I submitted 2220 again. A new visit to the menu confirmed the number even though my first response summary had hit a text encoding error. I added 2221 with a different name and credential. Both numbers appeared after reopening Extensions. Both use the `from-internal` context.

![Save 2220 and 2221 through the panel](../../labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png) · Typeset excerpt from the local log.

### 43. Read the device selector and extension list

The selector on the left shows `Dispositivo PJSIP genérico - Port:5060`. The list on the right shows `2220: Lab 2220` and `2221: Lab 2221`. I captured these two panel fragments after the restart, when the numbers had been saved. To check whether the clients are registered, inspect the contacts.

![Read the device selector and extension list](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png) · Partial view of the guest’s form and menu. I rendered both fragments together with their local styles, omitting submission controls and sign-in details.

### 44. Apply the saved configuration

After checking that there were no active channels, I started `amportal-reload.service`. The unit finished with `ExecMainStatus=0`. I counted four transports in `asterisk -rx 'pjsip show transports'`. The test used UDP port 5060.

![Apply the saved configuration](../../labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png) · Typeset excerpt from the local log.

### 45. Look up both numbers in the dialplan

`pjsip show endpoints` already listed 2220 and 2221. I ran `dialplan show 2220@from-internal` and repeated it for 2221. Neither number had an active dialplan route. The panel had already saved both devices.

![Look up both numbers in the dialplan](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png) · Typeset excerpt from the local log.

### 46. Identify the missing module

`extensions_additional.conf` contained both numbers, but `module show like pbx_config.so` reported `Not Running`. The PJSIP driver and dial application were running. A reload attempt prompted me to load the module first.

![Identify the missing module](../../labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png) · Typeset excerpt from the local log.

### 47. Load the text dialplan

With no calls in progress I ran `asterisk -rx 'module load pbx_config.so'`. The `from-internal` and `ext-local` contexts appeared. The total of 363 extensions counts entries throughout the dialplan, including internal application entries. I created only two test accounts.

![Load the text dialplan](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png) · Typeset excerpt from the local log.

### 48. Place a call through the Issabel-managed PBX

I registered two software clients at `127.0.0.1:5060` and called 2220 from 2221. Both registrations and the invitation received a 200 response. After hangup I checked the PCMU tones. I received 199 of 200 packets carrying the 950 Hz tone and all 200 carrying the 600 Hz tone.

![Place a call through the Issabel-managed PBX](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png) · Typeset excerpt from the local log.

### 49. Boot the installed system again

I shut down the VM and started the same installation without the ISO. The web page returned 200 again, but `systemctl show asterisk -p NRestarts` rose from 2 to 3 during one check and reached 13 before I stopped the service. The lab condition kept the setup wizard out of this boot.

![Boot the installed system again](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png) · Typeset excerpt from the local log.

### 50. Isolate the startup failure

I saved `modules.conf` and separately tested load order, speech recognition, media components and other optional modules. The failure persisted. When I temporarily left out the seven ODBC modules in the lab copy, Asterisk finished starting. This was a diagnostic comparison. I restored the original list later.

![Isolate the startup failure](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png) · Typeset excerpt from the local log.

### 51. Follow the ODBC directory reference

I reopened the panel, found both numbers and repeated the call. The local CSV now contained two answered calls. I followed the `#include odbc/*.conf` directive in `func_odbc.conf`. The directory was a link to a web module directory containing one configuration file.

![Follow the ODBC directory reference](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png) · Typeset excerpt from the local log.

### 52. Restore the PBX modules

The audit log recorded a directory read denial for Asterisk. I checked the target using `readlink -e` and its labels with `matchpathcon`. I adjusted the directory and its single file in this guest. With no active channels, I restored `modules.conf` and compared it byte for byte with the original.

![Restore the PBX modules](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png) · Typeset excerpt from the local log.

### 53. Check for a regression in web access

Asterisk started with the original configuration and the ODBC modules, but the web form returned 500 again. The `index.php` trace pointed to directory listing. The audit log confirmed that PHP was now unable to read the directory.

![Check for a regression in web access](../../labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png) · Typeset excerpt from the local log.

### 54. Verify access from both services

I applied a dedicated label to that directory in the VM so both services could read it. I added no write rules. The included file retained its Asterisk label. The web check returned 200 and the restart counter stayed at zero with SELinux still `Enforcing`.

![Verify access from both services](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png) · Typeset excerpt from the local log.

### 55. Restart Asterisk with its original configuration

I checked for active calls and restarted the service with `systemctl restart asterisk`. I waited for `core waitfullybooted`. All seven ODBC modules and `pbx_config.so` returned. I separately verified HTTPS and `fail2ban-client ping`. No clients were registered at this point.

![Restart Asterisk with its original configuration](../../labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png) · Typeset excerpt from the local log.

### 56. Recheck the routes for 2220 and 2221

I signed back in and confirmed that the panel had retained both extensions. I looked up each number in `from-internal` and `ext-local`. All four queries returned routes. The total of three PJSIP objects includes an additional PBX object. The test used 2220 and 2221.

![Recheck the routes for 2220 and 2221](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png) · Typeset excerpt from the local log.

### 57. Measure audio after restoring the modules

I registered both clients again and repeated the call. Both sides confirmed hangup. Each side received 200 of 200 RTP packets carrying the tone generated by its peer. This measurement covers the VM loopback interface. A call between separate devices can take a different network path.

![Measure audio after restoring the modules](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png) · Typeset excerpt from the local log.

### 58. Cross-check duration and final status

I filtered the local CSV by source 2221, destination 2220 and `ANSWERED` status. I found three calls on this installation. The last recorded four seconds after answer. The active channel count returned to zero. I checked audio using tones and packets, and duration using the call record.

![Cross-check duration and final status](../../labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png)

[Open the full-size image](../../labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png) · Typeset excerpt from the local log.

The last restart was of the Asterisk service. I did not repeat a full machine boot after the final change. `issabel-firstboot` had ended with `HUP`, and `fixfonts.service` still failed because `hyla.conf` was missing. A test with two phones on separate devices remains open. I did not test trunks, fax or external calls.

I used the [Issabel extension guide](https://ccmanual.issabel.com/en/pbx-setup/extensions-creation.html) to interpret the form. To check startup I consulted the Asterisk documentation on the [module loader](https://docs.asterisk.org/Configuration/Core-Configuration/Configuring-the-Asterisk-Module-Loader/) and [ODBC connectivity](https://docs.asterisk.org/Configuration/Interfaces/Back-end-Database-and-Realtime-Connectivity/ODBC/Configuring-res_odbc/).

The [Asterisk call detail record specification](https://docs.asterisk.org/Configuration/Reporting/Call-Detail-Records-CDR/CDR-Specification/) distinguishes time after answer (`billsec`) from total duration. I consulted [Red Hat’s SELinux troubleshooting guide](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/using_selinux/troubleshooting-problems-related-to-selinux_using-selinux) to interpret denials. The policy changes apply to this VM.

The credited Issabel Unified Communications frames retain their CC BY license. The repository’s MIT license covers the original material.

[Commands, results and remaining phone checks](../../labs/10-issabel-on-rocky-linux/issabel/commands.en.txt) · [Topic guide](../../labs/10-issabel-on-rocky-linux/issabel/README.md)

[Module guide](../../labs/10-issabel-on-rocky-linux/README.md)

---

Michael Robles · [MIT License](../../LICENSE)

---

[Previous · Commands and playbooks](../09-ansible-automation/README.md) · [Contents](../../README.md)
