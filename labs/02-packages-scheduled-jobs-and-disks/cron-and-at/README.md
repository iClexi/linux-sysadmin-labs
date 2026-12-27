<p align="right"><a href="README.es.md">Español</a></p>

# Scheduled jobs with cron and at

#### 1. Daily maintenance at 23:00

The crontab entry `0 23 * * * apt update && apt upgrade -y` schedules the update for 23:00 every day. The second command depends on the first succeeding.

![Daily maintenance at 23:00](images/daily-maintenance-at-23-00.png)

#### 2. Crontab saved and at installed

The terminal confirms that the new crontab was installed. `apt install at -y` reports that the latest available version of `at` was already present.

![Crontab saved and at installed](images/crontab-saved-and-at-installed.png)

#### 3. One-time job and execution time

`at now + 1 minute` accepts job 3 and warns that it will use `/bin/sh`. The recording then compares `date` with the scheduled time and runs `ls /tmp`. The cleanup in this VM removes temporary files. Do not replay it on a shared machine.

![One-time job and execution time](images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](commands.en.txt)
