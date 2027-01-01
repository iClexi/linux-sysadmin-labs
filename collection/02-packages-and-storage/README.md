<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 3 of 8** · [Contents](../../README.md) · [Next · Services and containers](../03-services-and-containers/README.md)

<a id="packages-scheduled-jobs-and-disks"></a>

## Package management, scheduling and storage

[Open module 02](../../labs/02-packages-scheduled-jobs-and-disks/README.md) · [Lab notes](../../labs/02-packages-scheduled-jobs-and-disks/notes/overview.en.md)

### APT repositories and package upgrades

#### Read the two APT messages

##### 1. Open a root shell

I used a root shell on an Ubuntu Server test VM. Check the machine and account before running commands that change packages or sources.

```bash
sudo su
```

![Open a root shell](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-a-root-shell.png)

##### 2. Refresh the package indexes

I refreshed the indexes. The Ubuntu mirrors responded for `noble`, `noble-updates`, `noble-backports` and `noble-security`.

```bash
apt update
```

![Refresh the package indexes](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/refresh-the-package-indexes.png)

##### 3. Identify the failed URL

The `Err:6` line points to the Bashtop PPA. The request for `noble Release` returned `404 Not Found`.

![Identify the failed URL](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/noble-repository-returns-http-404.png)

##### 4. Read why APT disables the source

APT reports that the repository `does not have a Release file`. It disables updates from that source by default. I left verification enabled and looked for the entry.

![Read why APT disables the source](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-why-apt-disables-the-source.png)

##### 5. Check the proposed upgrade

I ran the upgrade against the available indexes. APT read the package lists and calculated dependencies.

```bash
apt upgrade
```

![Check the proposed upgrade](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-proposed-upgrade.png)

##### 6. Spot the phased rollout

APT deferred eight packages, including `openssh-client`, due to phasing. I kept this count to compare it with the result after removing the PPA.

![Spot the phased rollout](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/spot-the-phased-rollout.png)

#### Find the file behind each repository

##### 7. Locate the Ubuntu sources file

On this VM, `/etc/apt/sources.list` points to `/etc/apt/sources.list.d/ubuntu.sources`. The Ubuntu entries are in that file.

```bash
cat /etc/apt/sources.list
```

![Locate the Ubuntu sources file](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-ubuntu-sources-file.png)

##### 8. Recognize a file path error

I tried `cat /etc/apt/sources.list/*` and got `Not a directory`. I had treated the file as a directory and missed the `.d` suffix.

![Recognize a file path error](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/recognize-a-file-path-error.png)

##### 9. Match the PPA by URI

I added `.d` and read the files inside the directory. The Launchpad URI, suite `noble` and component `main` identify the Bashtop source that failed.

```bash
cat /etc/apt/sources.list.d/*
```

![Match the PPA by URI](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/match-the-ppa-by-uri.png)

##### 10. Read the Ubuntu archive entry

The Ubuntu archive lists `noble`, `noble-updates` and `noble-backports`. Its `Signed-By` field points to the Ubuntu archive keyring.

![Read the Ubuntu archive entry](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-ubuntu-archive-entry.png)

##### 11. Locate the security suite

The `noble-security` entry uses `security.ubuntu.com`. Leave it in place.

![Locate the security suite](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/locate-the-security-suite.png)

##### 12. Read the directory error

I then tried `cat /etc/apt/sources.list.d/` without a filename. The shell showed `Is a directory`, so I switched to `ls` to see the filenames.

![Read the directory error](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-directory-error.png)

##### 13. Find the exact PPA filename

The third-party entry is `bashtop-monitor-ubuntu-bashtop-noble.sources`. Ubuntu keeps its own sources separately.

```bash
ls /etc/apt/sources.list.d/
```

![Find the exact PPA filename](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/find-the-exact-ppa-filename.png)

#### Remove the package and inspect its source

##### 14. Purge the installed copy

On the test VM I purged Bashtop with automatic confirmation. APT reported `Removing bashtop (0.9.25-1)` and estimated that it would free 255 kB. Check the removal list before using `-y` on another machine.

```bash
apt purge bashtop -y
```

![Purge the installed copy](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/purge-the-installed-copy.png)

##### 15. Check which file remains

I listed the directory again. The same Bashtop `.sources` file was still there after the purge. The application was gone and the PPA was still configured.

```bash
ls /etc/apt/sources.list.d/
```

![Check which file remains](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-which-file-remains.png)

##### 16. Try the removed command

The shell reports `Command 'bashtop' not found` and suggests installation options.

```bash
bashtop
```

![Try the removed command](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/try-the-removed-command.png)

##### 17. Confirm the package state

I repeated `apt purge bashtop`. APT reported `Package 'bashtop' is not installed, so not removed` and still listed `python3-psutil` as unused.

![Confirm the package state](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-package-state.png)

#### Install Bashtop from Ubuntu

##### 18. Search the package cache

The search still returned `bashtop`, `bpytop` and `btop`. The cache shows available packages even after local removal. I chose `bashtop` to check its download source.

```bash
apt-cache search bashtop
```

![Search the package cache](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/package-search-after-removal.png)

##### 19. Check the download source

The `Get:1` line shows 55.5 kB from `do.archive.ubuntu.com`, section `noble/universe`. Ubuntu supplies version 0.9.25-1.

```bash
apt install bashtop
```

![Check the download source](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-the-download-source.png)

##### 20. Follow package configuration

APT unpacked and configured Bashtop. The final lines reported that the running kernel was up to date and no services needed a restart.

![Follow package configuration](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/follow-package-configuration.png)

#### Read the resource monitor

##### 21. Run the installed program

I ran the same command that had failed after the purge. This time the monitor started.

```bash
bashtop
```

![Run the installed program](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/run-the-installed-program.png)

##### 22. Watch the monitor initialize

The splash screen shows the creation of the `psutil` coprocess.

![Watch the monitor initialize](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/watch-the-monitor-initialize.png)

##### 23. Read CPU load by core

The top panel separates the two virtual cores and shows the load averages beside them.

![Read CPU load by core](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-cpu-load-by-core.png)

##### 24. Compare memory and storage

Bashtop displays 1.92 GiB of RAM and a root volume of 11.1 GiB. Each disk bar shows used and free space.

![Compare memory and storage](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/compare-memory-and-storage.png)

##### 25. Inspect network traffic

On `enp0s3` the download rate was 1.00 KiB/s. The total downloaded was 5.25 MiB. Compare the current rate with the cumulative total.

![Inspect network traffic](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-network-traffic.png)

##### 26. Read the process table

The right panel lists the PID, program, arguments, user and resource use for each process.

![Read the process table](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/read-the-process-table.png)

##### 27. Open the Bashtop process

I selected PID 1841 on this VM. The detail pane shows `bash /usr/bin/bashtop`, its parent and elapsed time. The PID may differ on another run.

![Open the Bashtop process](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/open-the-bashtop-process.png)

##### 28. Scroll through the process list

I scrolled down to the kernel workers. The detail pane still showed Bashtop, so I could compare it with the other processes.

![Scroll through the process list](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/scroll-through-the-process-list.png)

##### 29. Inspect a kernel worker

Selecting PID 427 changes the parent to `kthreadd` and displays that worker's status.

![Inspect a kernel worker](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/inspect-a-kernel-worker.png)

##### 30. Check startup progress

The startup screen now shows the tool checks, data collection and screen drawing stages.

![Check startup progress](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/check-startup-progress.png)

##### 31. Return to the shell

Close the monitor. The root prompt is available again.

![Return to the shell](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/return-to-the-shell.png)

#### Cancel a purge and then confirm it

##### 32. Review the proposed purge

Leave off `-y` to see the removal list and the confirmation prompt before proceeding.

```bash
apt purge bashtop
```

![Review the proposed purge](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/review-the-proposed-purge.png)

##### 33. Decline the change

Answer `n`. APT prints `Abort.` and leaves the installed package in place.

![Decline the change](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/decline-the-change.png)

##### 34. Confirm the purge automatically

After reviewing the list, the second run uses `-y`. The output now includes `Removing bashtop`.

```bash
apt purge bashtop -y
```

![Confirm the purge automatically](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/confirm-the-purge-automatically.png)

##### 35. Remove the unused dependency

APT removed `python3-psutil`, the only unused dependency it listed on this VM. Review the list without `-y` before accepting automatic removal elsewhere.

```bash
apt autoremove -y
```

![Remove the unused dependency](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/remove-the-unused-dependency.png)

#### Remove the PPA and repeat both checks

##### 36. Target the obsolete source

I matched the Launchpad URI and `noble` suite to the original error, then removed the Bashtop PPA by name. This step changes the configured sources.

```bash
add-apt-repository --remove ppa:bashtop-monitor/bashtop -y
```

![Target the obsolete source](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/target-the-obsolete-source.png)

##### 37. Verify removal of the PPA entry

The output says `Removing entry from /etc/apt/sources.list.d/bashtop-monitor-ubuntu-bashtop-noble.sources`. The tool then refreshed the remaining indexes.

![Verify removal of the PPA entry](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/removal-of-the-bashtop-ppa.png)

##### 38. Repeat the original update

All four Ubuntu entries respond. The Bashtop URL and the missing Release error have disappeared.

```bash
apt update
```

![Repeat the original update](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/repeat-the-original-update.png)

##### 39. List the pending versions

Read each candidate version next to the installed version. Eight packages still have newer versions available.

```bash
apt list --upgradable
```

![List the pending versions](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/list-the-pending-versions.png)

##### 40. Verify what remains deferred

The result still reads `0 upgraded` and `8 not upgraded`. APT attributes the delay to phasing. Removing the PPA resolved the 404 while the same eight upgrades remained deferred.

```bash
apt upgrade
```

![Verify what remains deferred](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/commands.en.txt) · [Open this topic](../../labs/02-packages-scheduled-jobs-and-disks/apt-repositories/README.md)

### Scheduled jobs with cron and at

#### Build a daily package update

##### 1. Check the active account

I opened a root shell on a disposable Ubuntu VM. The crontab belongs to the account that edits it, so these jobs would run with administrative privileges.

```bash
sudo su
```

![Check the active account](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/check-the-active-account.png)

##### 2. Open the crontab editor

Use the edit option. This machine opens GNU nano 7.2.

```bash
crontab -e
```

![Open the crontab editor](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/open-the-crontab-editor.png)

##### 3. Inspect the existing entries

GNU nano 7.2 opened a crontab that already contained both schedules. I rewrote them one at a time for this test. Preserve unrelated entries when editing your own file.

![Inspect the existing entries](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-existing-entries.png)

##### 4. Identify the five time fields

Read left to right for minute, hour, day of month, month and day of week. A star accepts every value for its field.

![Identify the five time fields](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/identify-the-five-time-fields.png)

##### 5. Draft the command chain

The operator `&&` runs the upgrade only if the index refresh succeeds. Five stars would run it every minute, so change the time before saving.

![Draft the command chain](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/draft-the-command-chain.png)

##### 6. Set the minute and hour

I entered `0 23` for minute and hour. The line was still incomplete. Three `*` fields must follow the hour to run every day.

![Set the minute and hour](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/set-the-minute-and-hour.png)

##### 7. Check the complete daily entry

I checked the five fields and the space before `apt`. This entry schedules an update every day at 23:00 on the server clock. The `-y` option accepts the upgrade automatically.

```cron
0 23 * * * apt update && apt upgrade -y
```

![Check the complete daily entry](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/daily-maintenance-at-23-00.png)

##### 8. Save the temporary file

In nano, press Ctrl+X, confirm the changes and accept the proposed temporary filename with Enter. I checked the saved line by reopening the editor.

![Save the temporary file](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-the-temporary-file.png)

#### Add a weekly restart

##### 9. Reopen the same crontab

Open the editor again under the same account so the weekly entry goes below the daily one.

```bash
crontab -e
```

![Reopen the same crontab](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/reopen-the-same-crontab.png)

##### 10. Verify that the update persisted

The daily line is still there. Move to the next line to add the second schedule.

![Verify that the update persisted](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/verify-that-the-update-persisted.png)

##### 11. Choose an early restart time

I entered `0 3` for 03:00. A reboot interrupts active sessions and services. Keep this example on a disposable VM and reserve a maintenance window before any real reboot.

![Choose an early restart time](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/choose-an-early-restart-time.png)

##### 12. Limit the restart to Sunday

Use stars for the day of the month and month. The last `0` selects Sunday.

![Limit the restart to Sunday](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/limit-the-restart-to-sunday.png)

##### 13. Spot the extra letter

The draft ends in `/sbin/rebootg`. The extra `g` changes the executable name.

![Spot the extra letter](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/spot-the-extra-letter.png)

##### 14. Correct the executable path

I deleted the extra `g` before saving. With `/sbin/reboot`, the second entry schedules a restart every Sunday at 03:00.

```cron
0 3 * * 0 /sbin/reboot
```

![Correct the executable path](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/correct-the-executable-path.png)

##### 15. Save both schedules

Confirm the filename again. Nano uses a different temporary file for this edit.

![Save both schedules](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/save-both-schedules.png)

#### Check the saved schedules and prepare at

##### 16. Read the installation confirmation

The message `crontab: installing new crontab` confirms installation. The recording shows neither the nightly upgrade nor the Sunday restart running.

![Read the installation confirmation](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-installation-confirmation.png)

##### 17. Check whether at is installed

APT reports that `at` is already at version 3.2.5-2.1ubuntu3. There is no new package to install.

```bash
apt install at -y
```

![Check whether at is installed](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/crontab-saved-and-at-installed.png)

##### 18. Enable and start atd

I requested startup at boot and an immediate start with `--now`. The output shows systemd synchronizing `atd.service` with the startup script.

```bash
systemctl enable --now atd
```

![Enable and start atd](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/enable-and-start-atd.png)

##### 19. Inspect the temporary directory first

Before scheduling the job I listed `/tmp`. It contained `snap-private-tmp` and several `systemd-private-` directories. Deleting temporary files can interrupt running services.

```bash
ls /tmp
```

![Inspect the temporary directory first](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/inspect-the-temporary-directory-first.png)

#### Check a one-time job against the clock

##### 20. Submit a one-time job

**Disposable VM only. Do not repeat this cleanup.** I sent a deletion command to `at now + 1 minute`. The shell expanded the unquoted `/tmp/*` wildcard when I submitted it. The example below the final check writes the time to a test file instead.

![Submit a one-time job](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/submit-a-one-time-job.png)

##### 21. Read the job number and shell

The warning identifies `/bin/sh` as the shell. The next line reads `job 3 at Thu Jun  5 21:51:00 2025`. This confirms that `at` accepted the request.

![Read the job number and shell](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/one-time-job-and-execution-time.png)

##### 22. Compare the system clock

I checked the server clock. It read `09:51:15 PM AST`, fifteen seconds after the scheduled time of 21:51:00.

```bash
date
```

![Compare the system clock](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/compare-the-system-clock.png)

##### 23. Read the second directory listing

The next `ls /tmp` returned straight to the prompt. The visible entries had disappeared, consistent with the scheduled cleanup. Plain `ls` omits hidden files and the recording shows no job exit status.

```bash
ls /tmp
```

![Read the second directory listing](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/images/read-the-second-directory-listing.png)

#### Optional test with the date command

This example is separate from the recording. Use a regular test account and a new filename. Submit the job and check the queue with `atq`.

```bash
echo 'date > "$HOME/at-demo.txt"' | at now + 1 minute
atq
```

After the scheduled time, run `cat "$HOME/at-demo.txt"`. A date in the file shows that the command ran.

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/commands.en.txt) · [Open this topic](../../labs/02-packages-scheduled-jobs-and-disks/cron-and-at/README.md)

### Partitioning and mounting an ext4 volume

#### Create an empty virtual disk

##### 1. Identify the system disk

I used a powered-off VirtualBox VM. The Ubuntu system disk occupied SATA port 0 and had a capacity of 25 GB. Leave it untouched and use a separate, empty disk for this exercise.

![Identify the system disk](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-system-disk.png)

##### 2. Open the VM settings

Open **Settings** for the VM and select **Storage** in the left column. This VM uses the expert view.

![Open the VM settings](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-vm-settings.png)

##### 3. Find the storage controllers

The IDE controller holds the optical image. The existing Ubuntu VDI is on SATA.

![Find the storage controllers](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-storage-controllers.png)

##### 4. Choose Hard Disk

I selected SATA and opened the attachment menu. Choose **Hard Disk** to reach the disk selector.

![Choose Hard Disk](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-hard-disk.png)

##### 5. Start the disk wizard

In the Hard Disk Selector use Create to make a new image. Add would register an existing one.

![Start the disk wizard](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/start-the-disk-wizard.png)

##### 6. Inspect the proposed file and size

The wizard initially suggests 25 GB. Open the folder picker to name the new disk separately.

![Inspect the proposed file and size](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-file-and-size.png)

##### 7. Name the new VDI

I saved the new file as `DATA LAB 2.vdi`. Its name distinguishes it from the system image and the older `DATA.vdi` visible in the selector.

![Name the new VDI](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/name-the-new-vdi.png)

##### 8. Set a 20 GB virtual capacity

Choose VDI and leave Pre-allocate Full Size unchecked. Finish creates a dynamically allocated image.

![Set a 20 GB virtual capacity](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/set-a-20-gb-virtual-capacity.png)

##### 9. Verify the new medium

Under Not Attached, the new entry shows a 20 GB virtual size and just 2 MB of space used on the host.

![Verify the new medium](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-new-medium.png)

#### Attach the VDI to the right controller

##### 10. Check whether the disk is attached

Back in Storage only the Ubuntu image appears under SATA. Creating a VDI alone has not connected it to the VM.

![Check whether the disk is attached](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-whether-the-disk-is-attached.png)

##### 11. Notice the first attachment under IDE

My first attachment put `DATA LAB 2.vdi` under IDE, above the optical image. The system disk was still on SATA. I corrected the attachment before booting.

![Notice the first attachment under IDE](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/notice-the-first-attachment-under-ide.png)

##### 12. Confirm the selected device

The attributes show IDE Primary Device 0 and a 20 GB VDI. Check these details before detaching anything.

![Confirm the selected device](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-the-selected-device.png)

##### 13. Detach the new image

I used **Remove Attachment** on the 20 GB VDI. This disconnected it from IDE and left the image available for reuse.

![Detach the new image](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/detach-the-new-image.png)

##### 14. Add a disk under SATA

Select SATA first, then choose Hard Disk from its attachment menu.

![Add a disk under SATA](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/add-a-disk-under-sata.png)

##### 15. Select the intended image

Two images had the same 20 GB capacity. I selected `DATA LAB 2.vdi` by name, then clicked **Choose**.

![Select the intended image](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/select-the-intended-image.png)

##### 16. Save the two-disk layout

Both VDIs now appear under SATA. Confirm with OK to apply the change.

![Save the two-disk layout](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/save-the-two-disk-layout.png)

##### 17. Verify both port assignments

The summary now shows Ubuntu on SATA port 0 and the new 20 GB disk on SATA port 1. The optical drive remains on IDE.

![Verify both port assignments](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-both-port-assignments.png)

#### Identify the new device in Ubuntu

##### 18. Boot the machine

Start the VM after verifying the disk order. VirtualBox begins loading the existing system.

![Boot the machine](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/boot-the-machine.png)

##### 19. Sign in to Ubuntu Server

I signed in to the existing installation. The console identified Ubuntu 24.04.2 LTS and kernel `6.8.0-60-generic`.

![Sign in to Ubuntu Server](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/sign-in-to-ubuntu-server.png)

##### 20. Open the administrator shell

I switched to `root`. In this shell `~` expands to `/root`, so `~/DiscoLab` will be under the administrator’s home directory.

```bash
sudo su
```

![Open the administrator shell](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-administrator-shell.png)

##### 21. Compare sda and sdb

The 25G `sda` disk contains `/boot` and the volume mounted at `/`. The new 20G `sdb` has no partitions listed. **Check the device, size and mount points on your own VM before writing.** Device names can change.

```bash
lsblk
```

![Compare sda and sdb](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/compare-sda-and-sdb.png)

##### 22. Open the empty disk in fdisk

I opened the whole test disk, `/dev/sdb`. The initial message says that changes remain in memory until I write the partition table.

```bash
fdisk /dev/sdb
```

![Open the empty disk in fdisk](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/open-the-empty-disk-in-fdisk.png)

#### Partition the 20 GiB disk

##### 23. Inspect the proposed disk label

This disk has no recognizable partition table. Here fdisk prepares a DOS partition table using MBR.

![Inspect the proposed disk label](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/inspect-the-proposed-disk-label.png)

##### 24. Request a new partition

Enter `n` at the command prompt. The partition type menu offers primary and extended partitions.

![Request a new partition](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/request-a-new-partition.png)

##### 25. Choose a primary partition

Enter `p` and accept partition number 1 with Enter. The new device will be `/dev/sdb1`.

![Choose a primary partition](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/choose-a-primary-partition.png)

##### 26. Accept the first sector

Press Enter to use the default starting sector, 2048.

![Accept the first sector](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/accept-the-first-sector.png)

##### 27. Correct the last-sector entry

I entered `w` at `Last sector` too early. The same question appeared again. I pressed Enter to accept the default last sector, `41943039`, leaving the write command for the main prompt.

![Correct the last-sector entry](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/correct-the-last-sector-entry.png)

##### 28. Check the partition size

The new Linux partition spans 20 GiB. Verify this before committing the table.

![Check the partition size](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/check-the-partition-size.png)

##### 29. Write the table

After checking the disk and size, I entered `w` at `Command (m for help)`. The response was `The partition table has been altered.`

![Write the table](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/write-the-table.png)

##### 30. Wait for the kernel to reread the table

The terminal reports the table reread and disk synchronization before returning control.

![Wait for the kernel to reread the table](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/wait-for-the-kernel-to-reread-the-table.png)

#### Create the ext4 filesystem

##### 31. Format the new partition

**Formatting destroys existing data on the selected partition.** I formatted the new partition `/dev/sdb1` on the empty test disk. Check the final `1` before proceeding. The output includes the filesystem UUID.

```bash
mkfs.ext4 /dev/sdb1
```

![Format the new partition](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/partition-table-and-ext4-filesystem.png)

##### 32. Locate backup superblocks

The formatter lists the blocks that hold backup copies of the ext4 superblock.

![Locate backup superblocks](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/locate-backup-superblocks.png)

##### 33. Confirm that formatting completed

The group tables, inode tables, journal and filesystem metadata must finish writing. Each line here ends in `done`.

![Confirm that formatting completed](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/confirm-that-formatting-completed.png)

#### Mount the partition and write a file

##### 34. Create the mount point

Create `DiscoLab` under root's home directory. Use the same capitalization in each command.

```bash
mkdir ~/DiscoLab
```

![Create the mount point](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/create-the-mount-point.png)

##### 35. Attach the filesystem

Specify the partition first and the existing directory second.

```bash
mount /dev/sdb1 ~/DiscoLab
```

![Attach the filesystem](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/attach-the-filesystem.png)

##### 36. Enter the mounted directory

Change into the directory before creating the test file.

```bash
cd ~/DiscoLab
```

![Enter the mounted directory](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/enter-the-mounted-directory.png)

##### 37. Create an empty test file

The prompt now shows `~/DiscoLab`. Create `volume-test.txt` there.

```bash
touch volume-test.txt
```

![Create an empty test file](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/a-file-written-to-the-mounted-volume.png)

##### 38. Identify the file beside lost+found

The listing showed `volume-test.txt` and `lost+found`, the recovery directory created by ext4. I used those two names for the later comparison.

```bash
ls
```

![Identify the file beside lost+found](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/identify-the-file-beside-lost-found.png)

#### Move the mount point and check persistence

##### 39. Leave the mounted directory

After repeating `cd ~/DiscoLab`, I ran `cd ~` to leave the volume. This keeps the current directory of the shell from blocking the unmount.

```bash
cd ~/DiscoLab
cd ~
```

![Leave the mounted directory](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/leave-the-mounted-directory.png)

##### 40. Find the typo in unmount

I tried `unmount ~/DiscoLab`. Ubuntu returned `Command 'unmount' not found` and suggested `umount`.

![Find the typo in unmount](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/find-the-typo-in-unmount.png)

##### 41. Unmount with the corrected spelling

I used `umount` without the first `n`. The command returned to the shell without reporting an error.

```bash
umount ~/DiscoLab
```

![Unmount with the corrected spelling](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/the-correct-unmount-command.png)

##### 42. Mount the partition at a second path

I mounted the same `/dev/sdb1` partition at `/mnt` without formatting again. Check that `/mnt` is free before using it.

```bash
mount /dev/sdb1 /mnt
```

![Mount the partition at a second path](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/mount-the-partition-at-a-second-path.png)

##### 43. Verify the file after remounting

The listing at `/mnt` showed `volume-test.txt` and `lost+found` again. The test file survived the change of mount point. I checked its presence by name.

```bash
ls /mnt
```

![Verify the file after remounting](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/verify-the-file-after-remounting.png)

##### 44. Review the recorded command order

The history shows the failed `unmount` and the corrected `umount`. Both mount commands target `/dev/sdb1`. The preceding `ls /mnt` output confirms the result.

```bash
history
```

![Review the recorded command order](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/images/review-the-recorded-command-order.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/commands.en.txt) · [Open this topic](../../labs/02-packages-scheduled-jobs-and-disks/ext4-storage/README.md)

---

[Previous · Server and accounts](../01-ubuntu-server/README.md) · [Contents](../../README.md) · [Next · Services and containers](../03-services-and-containers/README.md)
