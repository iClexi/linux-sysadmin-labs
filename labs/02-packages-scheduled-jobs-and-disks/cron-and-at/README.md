<p align="right"><a href="README.es.md">Español</a></p>

# Scheduled jobs with cron and at

[Back to module 02](../README.md) · [Lab notes](../notes/overview.en.md)

## Build a daily package update

### 1. Check the active account

I opened a root shell on a disposable Ubuntu VM. The crontab belongs to the account that edits it, so these jobs would run with administrative privileges.

```bash
sudo su
```

![Check the active account](images/check-the-active-account.png)

### 2. Open the crontab editor

Use the edit option. This machine opens GNU nano 7.2.

```bash
crontab -e
```

![Open the crontab editor](images/open-the-crontab-editor.png)

### 3. Inspect the existing entries

GNU nano 7.2 opened a crontab that already contained both schedules. I rewrote them one at a time for this test. Preserve unrelated entries when editing your own file.

![Inspect the existing entries](images/inspect-the-existing-entries.png)

### 4. Identify the five time fields

Read left to right for minute, hour, day of month, month and day of week. A star accepts every value for its field.

![Identify the five time fields](images/identify-the-five-time-fields.png)

### 5. Draft the command chain

The operator `&&` runs the upgrade only if the index refresh succeeds. Five stars would run it every minute, so change the time before saving.

![Draft the command chain](images/draft-the-command-chain.png)

### 6. Set the minute and hour

I entered `0 23` for minute and hour. The line was still incomplete. Three `*` fields must follow the hour to run every day.

![Set the minute and hour](images/set-the-minute-and-hour.png)

### 7. Check the complete daily entry

I checked the five fields and the space before `apt`. This entry schedules an update every day at 23:00 on the server clock. The `-y` option accepts the upgrade automatically.

```cron
0 23 * * * apt update && apt upgrade -y
```

![Check the complete daily entry](images/daily-maintenance-at-23-00.png)

### 8. Save the temporary file

In nano, press Ctrl+X, confirm the changes and accept the proposed temporary filename with Enter. I checked the saved line by reopening the editor.

![Save the temporary file](images/save-the-temporary-file.png)

## Add a weekly restart

### 9. Reopen the same crontab

Open the editor again under the same account so the weekly entry goes below the daily one.

```bash
crontab -e
```

![Reopen the same crontab](images/reopen-the-same-crontab.png)

### 10. Verify that the update persisted

The daily line is still there. Move to the next line to add the second schedule.

![Verify that the update persisted](images/verify-that-the-update-persisted.png)

### 11. Choose an early restart time

I entered `0 3` for 03:00. A reboot interrupts active sessions and services. Keep this example on a disposable VM and reserve a maintenance window before any real reboot.

![Choose an early restart time](images/choose-an-early-restart-time.png)

### 12. Limit the restart to Sunday

Use stars for the day of the month and month. The last `0` selects Sunday.

![Limit the restart to Sunday](images/limit-the-restart-to-sunday.png)

### 13. Spot the extra letter

The draft ends in `/sbin/rebootg`. The extra `g` changes the executable name.

![Spot the extra letter](images/spot-the-extra-letter.png)

### 14. Correct the executable path

I deleted the extra `g` before saving. With `/sbin/reboot`, the second entry schedules a restart every Sunday at 03:00.

```cron
0 3 * * 0 /sbin/reboot
```

![Correct the executable path](images/correct-the-executable-path.png)

### 15. Save both schedules

Confirm the filename again. Nano uses a different temporary file for this edit.

![Save both schedules](images/save-both-schedules.png)

## Check the saved schedules and prepare at

### 16. Read the installation confirmation

The message `crontab: installing new crontab` confirms installation. The recording shows neither the nightly upgrade nor the Sunday restart running.

![Read the installation confirmation](images/read-the-installation-confirmation.png)

### 17. Check whether at is installed

APT reports that `at` is already at version 3.2.5-2.1ubuntu3. There is no new package to install.

```bash
apt install at -y
```

![Check whether at is installed](images/crontab-saved-and-at-installed.png)

### 18. Enable and start atd

I requested startup at boot and an immediate start with `--now`. The output shows systemd synchronizing `atd.service` with the startup script.

```bash
systemctl enable --now atd
```

![Enable and start atd](images/enable-and-start-atd.png)

### 19. Inspect the temporary directory first

Before scheduling the job I listed `/tmp`. It contained `snap-private-tmp` and several `systemd-private-` directories. Deleting temporary files can interrupt running services.

```bash
ls /tmp
```

![Inspect the temporary directory first](images/inspect-the-temporary-directory-first.png)

## Check a one-time job against the clock

### 20. Submit a one-time job

**Disposable VM only. Do not repeat this cleanup.** I sent a deletion command to `at now + 1 minute`. The shell expanded the unquoted `/tmp/*` wildcard when I submitted it. The example below the final check writes the time to a test file instead.

![Submit a one-time job](images/submit-a-one-time-job.png)

### 21. Read the job number and shell

The warning identifies `/bin/sh` as the shell. The next line reads `job 3 at Thu Jun  5 21:51:00 2025`. This confirms that `at` accepted the request.

![Read the job number and shell](images/one-time-job-and-execution-time.png)

### 22. Compare the system clock

I checked the server clock. It read `09:51:15 PM AST`, fifteen seconds after the scheduled time of 21:51:00.

```bash
date
```

![Compare the system clock](images/compare-the-system-clock.png)

### 23. Read the second directory listing

The next `ls /tmp` returned straight to the prompt. The visible entries had disappeared, consistent with the scheduled cleanup. Plain `ls` omits hidden files and the recording shows no job exit status.

```bash
ls /tmp
```

![Read the second directory listing](images/read-the-second-directory-listing.png)

## Optional test with the date command

This example is separate from the recording. Use a regular test account and a new filename. Submit the job and check the queue with `atq`.

```bash
echo 'date > "$HOME/at-demo.txt"' | at now + 1 minute
atq
```

After the scheduled time, run `cat "$HOME/at-demo.txt"`. A date in the file shows that the command ran.

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](commands.en.txt) · [Module 02](../README.md)

[APT repositories and package upgrades](../apt-repositories/README.md) · [Partitioning and mounting an ext4 volume](../ext4-storage/README.md)
