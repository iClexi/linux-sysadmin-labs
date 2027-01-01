<p align="right"><a href="README.es.md">Español</a></p>

# Two-factor authentication for SSH

Keep a console available. As a precaution, check the configuration with `sudo sshd -t` before restarting the service. The recording does not show this check.

## 1. PAM module for SSH

The PAM stack for SSH includes `pam_google_authenticator.so` above `@include common-auth`. The recorded line still has `nullok`, so behavior can differ for accounts without a configured factor.

![PAM module for SSH](images/pam-module-for-ssh.png)

## 2. Authentication methods in sshd_config

The SSH daemon configuration shows `UsePAM yes` and `AuthenticationMethods password,keyboard-interactive`.

![Authentication methods in sshd_config](images/authentication-methods-in-sshd-config.png)

## 3. Rejected sign-in

An early sign-in attempt returns `Permission denied, please try again`. The message alone does not identify which check failed.

![Rejected sign-in](images/rejected-sign-in.png)

## 4. Restart SSH from the VM console

After the first rejection I revisited `/etc/ssh/sshd_config` and `/etc/pam.d/sshd`, then ran `sudo systemctl restart sshd`. Keep the console open to test a separate login.

![Restart SSH from the VM console](images/restart-sshd-from-console.png)

## 5. Repeated verification prompt

The Windows SSH client now prompts for a verification code, a password and a code again. The repeated prompt is visible here. This attempt does not show a completed session.

![Repeated verification prompt](images/repeated-verification-prompt.png)

[Video](https://youtu.be/b1b7la-8czM) · [Notes and commands](commands.en.txt)

[File protection and access controls](../README.md) · [Collection](../../../README.md#file-protection-and-access-controls)
