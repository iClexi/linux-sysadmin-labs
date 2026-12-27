<p align="right"><a href="README.es.md">Español</a></p>

# Local users and group membership

#### 1. Create a local test account

From the administrator shell, run `adduser michael`. Ubuntu creates group `michael`, assigns UID 1001 and prepares `/home/michael` from `/etc/skel`.

![Create a local test account](images/create-a-local-test-account.png)

#### 2. Complete the account profile

Enter the new password twice, review the optional profile fields and confirm with `y`. Ubuntu adds the new account to the supplementary group `users`.

![Complete the account profile](images/complete-the-account-profile.png)

#### 3. Add the user to sudo and check membership

A trailing backslash leaves the shell waiting for another line. After Ctrl+C, `usermod -aG sudo michael` completes. `id michael` lists `27(sudo)` alongside the original groups.

![Add the user to sudo and check membership](images/add-the-user-to-sudo-and-check-membership.png)

#### 4. Create a group and set it as the primary group

Run `groupadd guest` followed by `adduser --ingroup guest adrian`. The account gets UID 1002, primary group `guest` and home directory `/home/adrian`.

![Create a group and set it as the primary group](images/create-a-group-and-set-it-as-the-primary-group.png)

#### 5. Confirm the second account

The second profile follows the same password and confirmation sequence. Ubuntu adds `adrian` to the supplementary group `users` as well.

![Confirm the second account](images/confirm-the-second-account.png)

#### 6. Inspect the guest account

`id adrian` returns `gid=1002(guest)` and `100(users)`. This account does not appear in the `sudo` group.

![Inspect the guest account](images/inspect-the-guest-account.png)

#### 7. Correct a misspelled username

During cleanup, `deluser --remove-home adrina` fails because the username is misspelled. The corrected `deluser --remove-home adrian` removes only the temporary account and its home directory.

![Correct a misspelled username](images/correct-a-misspelled-username.png)

#### 8. Remove the group and correct the option

After `groupdel guest`, the next command contains `--remove-hombre`. The terminal replies `Unknown option` and lists `--remove-home` as the valid option.

![Remove the group and correct the option](images/remove-the-group-and-correct-the-option.png)

#### 9. Removing the temporary account

The last command is `deluser --remove-home michael`. The terminal confirms removal of the test account, its files and its crontab.

![Removing the temporary account](images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Commands](commands.en.txt)
