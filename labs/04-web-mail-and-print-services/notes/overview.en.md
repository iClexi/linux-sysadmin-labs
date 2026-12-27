<div align="center">

# Lab 4 - Network Services in Ubuntu Server

### Configuration of Apache, Postfix and CUPS for web, email and printing services.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Web](https://img.shields.io/badge/Web-Apache-D22128?logo=apache&logoColor=white)
![Mail](https://img.shields.io/badge/Mail-Postfix-blue)
![Print](https://img.shields.io/badge/Print-CUPS-green)
![Topic](https://img.shields.io/badge/Topic-Network%20Services-purple)

</div>

---

## Description

This repository documents installation and configuration practices for services in Ubuntu Server. It includes an HTTP server with Apache, email sending with Postfix using relay SMTP and a printing server with CUPS.

## Exercises

| Exercise | Service | Objective |
| --- | --- | --- |
| Exercise 1 | Apache HTTP | Publish a basic web page and configure VirtualHost |
| Exercise 2 | Postfix | Send outgoing email using Gmail as relay SMTP |
| Exercise 3 | CUPS | Create a printing server with virtual PDF printer |

## How-To: use the lab

1. Prepare an Ubuntu Server VM.
2. Install the packages indicated in each practice.
3. Edit the configuration files carefully.
4. Restart or reload the corresponding service.
5. Verify from browser, terminal or remote client according to the lab.

## Requirements

- Ubuntu Server.
- `sudo` access.
- Functional network between server and client.
- For Postfix with Gmail: 2FA active and Google App Password.
- For CUPS: web access to the administration port.

## Key commands

```bash
sudo apt update
sudo apt install apache2 -y
sudo systemctl reload apache2
sudo apt install postfix mailutils libsasl2-modules ca-certificates -y
sudo apt install cups cups-pdf -y
sudo cupsctl --remote-admin --remote-any --share-printers
```

## Original repository layout

```text
Laboratorio-4-Adrian-Alcantara/
├── Practica 1: Servidor HTTP
├── Practica 2: Servidor Postfix
├── Practica 3: Instalar un servidor de Impresion
└── README.md
```

## Expected result

Upon completion, the student must be able to bring up basic network services, test their functionality and recognize the main configuration files of Apache, Postfix and CUPS.
