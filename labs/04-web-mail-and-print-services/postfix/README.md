<p align="right"><a href="README.es.md">Español</a></p>

# Outgoing mail with Postfix and Gmail

I kept the credentials out of the recording excerpts. The final SMTP response confirms acceptance by the relay. Delivery to the recipient would require a separate check.

## 1. Review the initial Postfix configuration

The installer highlights `Internet Site`. That screen describes direct SMTP delivery. The later relay setup uses separate settings in `main.cf`, including the SASL lookup table.

![Review the initial Postfix configuration](images/postfix-configuration-type.png)

## 2. SASL password table error

Postfix stops because it cannot find the SASL password table. The log names the parameter it expects, `smtp_sasl_password_maps`.

![SASL password table error](images/sasl-password-table-error.png)

## 3. An extra letter in the parameter name

In `main.cf`, `smtp_sasl_passwords_maps` has an extra `s` after `password`. Postfix ignores that setting.

![An extra letter in the parameter name](images/an-extra-letter-in-the-parameter-name.png)

## 4. Corrected Postfix map

The corrected setting is `smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd`.

![Corrected Postfix map](images/corrected-postfix-map.png)

## 5. Relay acceptance

The relay accepts the message. Postfix records `dsn=2.0.0`, `status=sent` and an SMTP `250` response.

![Relay acceptance](images/relay-acceptance.png)

[Open the full-size screenshot](images/relay-acceptance.png)

[Video](https://youtu.be/3D6ZiT-LnDs) · [Notes and commands](commands.en.txt)

[Web, mail and print services](../README.md) · [Collection](../../../README.md#web-mail-and-print-services)
