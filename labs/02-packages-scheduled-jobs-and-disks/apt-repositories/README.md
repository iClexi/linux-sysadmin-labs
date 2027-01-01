<p align="right"><a href="README.es.md">Español</a></p>

# APT repositories and package upgrades

[Back to module 02](../README.md) · [Lab notes](../notes/overview.en.md)

## Read the two APT messages

### 1. Open a root shell

I used a root shell on an Ubuntu Server test VM. Check the machine and account before running commands that change packages or sources.

```bash
sudo su
```

![Open a root shell](images/open-a-root-shell.png)

### 2. Refresh the package indexes

I refreshed the indexes. The Ubuntu mirrors responded for `noble`, `noble-updates`, `noble-backports` and `noble-security`.

```bash
apt update
```

![Refresh the package indexes](images/refresh-the-package-indexes.png)

### 3. Identify the failed URL

The `Err:6` line points to the Bashtop PPA. The request for `noble Release` returned `404 Not Found`.

![Identify the failed URL](images/noble-repository-returns-http-404.png)

### 4. Read why APT disables the source

APT reports that the repository `does not have a Release file`. It disables updates from that source by default. I left verification enabled and looked for the entry.

![Read why APT disables the source](images/read-why-apt-disables-the-source.png)

### 5. Check the proposed upgrade

I ran the upgrade against the available indexes. APT read the package lists and calculated dependencies.

```bash
apt upgrade
```

![Check the proposed upgrade](images/check-the-proposed-upgrade.png)

### 6. Spot the phased rollout

APT deferred eight packages, including `openssh-client`, due to phasing. I kept this count to compare it with the result after removing the PPA.

![Spot the phased rollout](images/spot-the-phased-rollout.png)

## Find the file behind each repository

### 7. Locate the Ubuntu sources file

On this VM, `/etc/apt/sources.list` points to `/etc/apt/sources.list.d/ubuntu.sources`. The Ubuntu entries are in that file.

```bash
cat /etc/apt/sources.list
```

![Locate the Ubuntu sources file](images/locate-the-ubuntu-sources-file.png)

### 8. Recognize a file path error

I tried `cat /etc/apt/sources.list/*` and got `Not a directory`. I had treated the file as a directory and missed the `.d` suffix.

![Recognize a file path error](images/recognize-a-file-path-error.png)

### 9. Match the PPA by URI

I added `.d` and read the files inside the directory. The Launchpad URI, suite `noble` and component `main` identify the Bashtop source that failed.

```bash
cat /etc/apt/sources.list.d/*
```

![Match the PPA by URI](images/match-the-ppa-by-uri.png)

### 10. Read the Ubuntu archive entry

The Ubuntu archive lists `noble`, `noble-updates` and `noble-backports`. Its `Signed-By` field points to the Ubuntu archive keyring.

![Read the Ubuntu archive entry](images/read-the-ubuntu-archive-entry.png)

### 11. Locate the security suite

The `noble-security` entry uses `security.ubuntu.com`. Leave it in place.

![Locate the security suite](images/locate-the-security-suite.png)

### 12. Read the directory error

I then tried `cat /etc/apt/sources.list.d/` without a filename. The shell showed `Is a directory`, so I switched to `ls` to see the filenames.

![Read the directory error](images/read-the-directory-error.png)

### 13. Find the exact PPA filename

The third-party entry is `bashtop-monitor-ubuntu-bashtop-noble.sources`. Ubuntu keeps its own sources separately.

```bash
ls /etc/apt/sources.list.d/
```

![Find the exact PPA filename](images/find-the-exact-ppa-filename.png)

## Remove the package and inspect its source

### 14. Purge the installed copy

On the test VM I purged Bashtop with automatic confirmation. APT reported `Removing bashtop (0.9.25-1)` and estimated that it would free 255 kB. Check the removal list before using `-y` on another machine.

```bash
apt purge bashtop -y
```

![Purge the installed copy](images/purge-the-installed-copy.png)

### 15. Check which file remains

I listed the directory again. The same Bashtop `.sources` file was still there after the purge. The application was gone and the PPA was still configured.

```bash
ls /etc/apt/sources.list.d/
```

![Check which file remains](images/check-which-file-remains.png)

### 16. Try the removed command

The shell reports `Command 'bashtop' not found` and suggests installation options.

```bash
bashtop
```

![Try the removed command](images/try-the-removed-command.png)

### 17. Confirm the package state

I repeated `apt purge bashtop`. APT reported `Package 'bashtop' is not installed, so not removed` and still listed `python3-psutil` as unused.

![Confirm the package state](images/confirm-the-package-state.png)

## Install Bashtop from Ubuntu

### 18. Search the package cache

The search still returned `bashtop`, `bpytop` and `btop`. The cache shows available packages even after local removal. I chose `bashtop` to check its download source.

```bash
apt-cache search bashtop
```

![Search the package cache](images/package-search-after-removal.png)

### 19. Check the download source

The `Get:1` line shows 55.5 kB from `do.archive.ubuntu.com`, section `noble/universe`. Ubuntu supplies version 0.9.25-1.

```bash
apt install bashtop
```

![Check the download source](images/check-the-download-source.png)

### 20. Follow package configuration

APT unpacked and configured Bashtop. The final lines reported that the running kernel was up to date and no services needed a restart.

![Follow package configuration](images/follow-package-configuration.png)

## Read the resource monitor

### 21. Run the installed program

I ran the same command that had failed after the purge. This time the monitor started.

```bash
bashtop
```

![Run the installed program](images/run-the-installed-program.png)

### 22. Watch the monitor initialize

The splash screen shows the creation of the `psutil` coprocess.

![Watch the monitor initialize](images/watch-the-monitor-initialize.png)

### 23. Read CPU load by core

The top panel separates the two virtual cores and shows the load averages beside them.

![Read CPU load by core](images/read-cpu-load-by-core.png)

### 24. Compare memory and storage

Bashtop displays 1.92 GiB of RAM and a root volume of 11.1 GiB. Each disk bar shows used and free space.

![Compare memory and storage](images/compare-memory-and-storage.png)

### 25. Inspect network traffic

On `enp0s3` the download rate was 1.00 KiB/s. The total downloaded was 5.25 MiB. Compare the current rate with the cumulative total.

![Inspect network traffic](images/inspect-network-traffic.png)

### 26. Read the process table

The right panel lists the PID, program, arguments, user and resource use for each process.

![Read the process table](images/read-the-process-table.png)

### 27. Open the Bashtop process

I selected PID 1841 on this VM. The detail pane shows `bash /usr/bin/bashtop`, its parent and elapsed time. The PID may differ on another run.

![Open the Bashtop process](images/open-the-bashtop-process.png)

### 28. Scroll through the process list

I scrolled down to the kernel workers. The detail pane still showed Bashtop, so I could compare it with the other processes.

![Scroll through the process list](images/scroll-through-the-process-list.png)

### 29. Inspect a kernel worker

Selecting PID 427 changes the parent to `kthreadd` and displays that worker's status.

![Inspect a kernel worker](images/inspect-a-kernel-worker.png)

### 30. Check startup progress

The startup screen now shows the tool checks, data collection and screen drawing stages.

![Check startup progress](images/check-startup-progress.png)

### 31. Return to the shell

Close the monitor. The root prompt is available again.

![Return to the shell](images/return-to-the-shell.png)

## Cancel a purge and then confirm it

### 32. Review the proposed purge

Leave off `-y` to see the removal list and the confirmation prompt before proceeding.

```bash
apt purge bashtop
```

![Review the proposed purge](images/review-the-proposed-purge.png)

### 33. Decline the change

Answer `n`. APT prints `Abort.` and leaves the installed package in place.

![Decline the change](images/decline-the-change.png)

### 34. Confirm the purge automatically

After reviewing the list, the second run uses `-y`. The output now includes `Removing bashtop`.

```bash
apt purge bashtop -y
```

![Confirm the purge automatically](images/confirm-the-purge-automatically.png)

### 35. Remove the unused dependency

APT removed `python3-psutil`, the only unused dependency it listed on this VM. Review the list without `-y` before accepting automatic removal elsewhere.

```bash
apt autoremove -y
```

![Remove the unused dependency](images/remove-the-unused-dependency.png)

## Remove the PPA and repeat both checks

### 36. Target the obsolete source

I matched the Launchpad URI and `noble` suite to the original error, then removed the Bashtop PPA by name. This step changes the configured sources.

```bash
add-apt-repository --remove ppa:bashtop-monitor/bashtop -y
```

![Target the obsolete source](images/target-the-obsolete-source.png)

### 37. Verify removal of the PPA entry

The output says `Removing entry from /etc/apt/sources.list.d/bashtop-monitor-ubuntu-bashtop-noble.sources`. The tool then refreshed the remaining indexes.

![Verify removal of the PPA entry](images/removal-of-the-bashtop-ppa.png)

### 38. Repeat the original update

All four Ubuntu entries respond. The Bashtop URL and the missing Release error have disappeared.

```bash
apt update
```

![Repeat the original update](images/repeat-the-original-update.png)

### 39. List the pending versions

Read each candidate version next to the installed version. Eight packages still have newer versions available.

```bash
apt list --upgradable
```

![List the pending versions](images/list-the-pending-versions.png)

### 40. Verify what remains deferred

The result still reads `0 upgraded` and `8 not upgraded`. APT attributes the delay to phasing. Removing the PPA resolved the 404 while the same eight upgrades remained deferred.

```bash
apt upgrade
```

![Verify what remains deferred](images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](commands.en.txt) · [Module 02](../README.md)

[Scheduled jobs with cron and at](../cron-and-at/README.md) · [Partitioning and mounting an ext4 volume](../ext4-storage/README.md)
