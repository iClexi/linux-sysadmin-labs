<p align="right"><a href="README.es.md">Español</a></p>

# Local users and group membership

#### 1. Two accounts with different groups

After canceling an unfinished command, `usermod -aG sudo michael` and `id michael` show the new group membership. The next commands are `groupadd guest` and `adduser --ingroup guest adrian`.

![Two accounts with different groups](images/two-accounts-with-different-groups.png)

#### 2. A transposed username and an invalid option

`id adrian` shows `guest` as the primary group. The first cleanup attempt spells the account `adrina`. The corrected name works. Then `--remove-hombre` produces `Unknown option`.

![A transposed username and an invalid option](images/a-transposed-username-and-an-invalid-option.png)

#### 3. Removing the temporary account

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](commands.en.txt)
