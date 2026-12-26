<div align="center">

# Laboratorio 4 - Servicios de Red en Ubuntu Server

### Configuracion de Apache, Postfix y CUPS para servicios web, correo y impresion.

![Platform](https://img.shields.io/badge/Platform-Ubuntu%20Server-E95420?logo=ubuntu&logoColor=white)
![Web](https://img.shields.io/badge/Web-Apache-D22128?logo=apache&logoColor=white)
![Mail](https://img.shields.io/badge/Mail-Postfix-blue)
![Print](https://img.shields.io/badge/Print-CUPS-green)
![Topic](https://img.shields.io/badge/Topic-Network%20Services-purple)

</div>

---

## Descripcion

Este repositorio documenta practicas de instalacion y configuracion de servicios en Ubuntu Server. Incluye un servidor HTTP con Apache, envio de correo con Postfix usando relay SMTP y un servidor de impresion con CUPS.

## Practicas incluidas

| Practica | Servicio | Objetivo |
| --- | --- | --- |
| Practica 1 | Apache HTTP | Publicar una pagina web basica y configurar VirtualHost |
| Practica 2 | Postfix | Enviar correo saliente usando Gmail como relay SMTP |
| Practica 3 | CUPS | Crear un servidor de impresion con impresora PDF virtual |

## How-To: usar el laboratorio

1. Prepara una VM Ubuntu Server.
2. Instala los paquetes indicados en cada practica.
3. Edita los archivos de configuracion con cuidado.
4. Reinicia o recarga el servicio correspondiente.
5. Verifica desde navegador, terminal o cliente remoto segun la practica.

## Requisitos

- Ubuntu Server.
- Acceso `sudo`.
- Red funcional entre servidor y cliente.
- Para Postfix con Gmail: 2FA activo y App Password de Google.
- Para CUPS: acceso web al puerto de administracion.

## Comandos clave

```bash
sudo apt update
sudo apt install apache2 -y
sudo systemctl reload apache2
sudo apt install postfix mailutils libsasl2-modules ca-certificates -y
sudo apt install cups cups-pdf -y
sudo cupsctl --remote-admin --remote-any --share-printers
```

## Estructura del repositorio

```text
Laboratorio-4-Adrian-Alcantara/
├── Practica 1: Servidor HTTP
├── Practica 2: Servidor Postfix
├── Practica 3: Instalar un servidor de Impresion
└── README.md
```

## Resultado esperado

Al terminar, el estudiante debe poder levantar servicios basicos de red, probar su funcionamiento y reconocer los archivos principales de configuracion de Apache, Postfix y CUPS.
