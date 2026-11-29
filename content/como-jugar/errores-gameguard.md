---
title: "Errores de GameGuard"
description: "Qué significan los códigos de error de GameGuard (100 a 1013) y cómo solucionarlos, con detalle de los errores 114 y 1010."
weight: 86
seasons: [archivo]
status: demo
reescrita: true
updated: "2026-11"
tags: [gameguard, errores, error 114, error 1010, soporte, antivirus]
stats:
  - label: Tipo
    value: "Soporte técnico"
  - label: Desbloqueo
    value: "—"
  - label: Recursos
    value: "—"
  - label: Nivel requerido
    value: "—"
related: [instalacion-y-configuracion]
---

## Resumen

**GameGuard** es el antitrampas que usaba MU Online. Algunos programas, antivirus o drivers chocan con él y no dejan arrancar el juego. Esta guía recoge los errores más habituales y cómo solucionarlos.

{{< nota >}}Los artículos de la fuente son de 2011 a 2013 y hablan de Windows XP, Vista y 7. Las soluciones generales siguen valiendo; los enlaces de descarga de drivers de entonces ya no funcionan y no se incluyen.{{< /nota >}}

## Códigos de error

| Error | Qué pasa | Qué hacer |
|---|---|---|
| 100 | El equipo tiene un virus | Actualiza el antivirus y analiza el PC. Si sigue, prueba otro antivirus |
| 110 | GameMon ya se está ejecutando | Cierra los procesos de GameMon o reinicia |
| 112 | Fallo al cargar los módulos antivirus y antitrampas (falta de memoria, virus o spyware) | Analiza el PC y cierra programas |
| 114 | GameMon no se pudo iniciar | Ver más abajo |
| 115 | El juego o GameGuard ya están abiertos | Cierra el juego y vuelve a abrirlo |
| 124, 153 | GameGuard.des no existe, está dañado o modificado | Reinstala GameGuard |
| 150 | Falta el instalador de GameGuard o está dañado | Reinstala GameGuard |
| 155 | Archivos de sistema de Windows dañados | Analiza virus y spyware y reinstala Internet Explorer |
| 170 | Fallo al ejecutar el proceso de GameGuard | Reinstala GameGuard |
| 200 | Se ha detectado un programa ilegal | Cierra los programas innecesarios y reinténtalo |
| 340 | No se pudo descargar la actualización | Revisa la conexión, la configuración de Internet y el firewall |
| 350 | Se canceló la actualización, o fue demasiado lenta | Vuelve a intentarlo y revisa la conexión (FTP o HTTP bloqueados) |
| 360, 361 | La actualización falló o el archivo está dañado | Espera un minuto, revisa el firewall y los programas de seguridad, o reinstala GameGuard |
| 380 | No conecta con el servidor de actualización | Permite GameGuard en el firewall, reinicia o reinstala GameGuard |
| 1010 | Incompatibilidad con drivers de tarjetas gráficas ATI | Ver más abajo |
| 1013 | Se ha detectado un programa de trampas (también lo pueden provocar virus, spyware, proxys o antivirus pirata) | Analiza el PC, reinstala GameGuard y, si sigue, reinstala MU |

## Error 114

Aparece en dos situaciones:

**En un PC normal:**
1. Otro programa abierto choca con GameGuard: ciérralo desde el Administrador de tareas.
2. El antivirus o el firewall lo bloquean: desactiva las funciones que no necesitas (monitor de Internet, de correo o de scripts) o añade GameGuard a las exclusiones.
3. Los servidores de GameGuard están caídos y no se puede actualizar: espera.

También ayuda actualizar los drivers de vídeo y de sonido y revisar que ningún programa esté usando demasiada CPU.

**En una máquina virtual (VirtualBox, VMware):**
1. El procesador no admite virtualización. Por ejemplo, algunos Pentium D, Pentium E y Core 2 Duo antiguos, y los AMD Sempron y algunos Athlon 64. En ese caso no tiene arreglo.
2. La virtualización está desactivada en la BIOS. Entra en la BIOS al arrancar (normalmente con **F2**, **Supr** o **F10**), busca una opción del estilo **Virtualization Technology** o **Intel VT** (suele estar en Advanced, Security o CPU Configuration), cámbiala a **Enabled**, guarda y sal.

## Error 1010

Lo provocaban los drivers más recientes de las tarjetas **ATI serie 4000** de la época.

1. Desinstala el driver de la tarjeta y todos los programas de ATI desde el Panel de control, y reinicia.
2. Instala una versión anterior del driver (la fuente recomendaba Catalyst 9.12, o una anterior si seguía fallando).

Con las tarjetas ATI serie 5000 y 6000, según la fuente, la única solución era usar Windows Vista o 7 de 64 bits con el último driver.

## Fuentes

- [Guía Mu Online · Errores Gameguard](https://www.guiamuonline.com/component/content/article/63-gameguard/345-errores-gameguard-)
- [Guía Mu Online · Error Gameguard 114](https://www.guiamuonline.com/error-gameguard-114)
- [Guía Mu Online · Error Gameguard 1010](https://www.guiamuonline.com/error-gameguard-1010)
