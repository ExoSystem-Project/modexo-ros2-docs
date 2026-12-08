---
title: Descargas para Linux
releases:
  loading: Buscando instaladores de Linux en GitHub…
  empty: Todavía no hay instaladores de Linux publicados en GitHub Releases.
  unavailable: No se pudo cargar la lista de versiones. Consulte la disponibilidad en GitHub Releases.
  prerelease: Versión preliminar
  download: Descargar
  notes: Notas de la versión en GitHub
  checksums: Sumas SHA-256
  browse: Ver versiones en GitHub
installation_tutorial:
  navigation: Pasos de instalación
  progress: "Paso {current} de {total}"
  previous: Atrás
  next: Siguiente
---

# Descargas para Linux { #linux-downloads }

Instala ExoSystem con el tutorial guiado o [consulta todas las versiones para Linux](#linux-releases).

Los instaladores v0.3.0-rc.1 distribuyen las aplicaciones de ExoSystem. El menú de Ubuntu usa para esta versión los nombres originales con el prefijo ModExo.

## Instala ExoSystem v0.3.0-rc.1 en un PC { #installation-tutorial }

Este tutorial cubre Orchestrator, Dashboard y Game con datos simulados. La instalación y el primer inicio se probaron en Ubuntu Desktop 22.04.5 con Docker, las imágenes correspondientes y los requisitos de escritorio ya instalados. El último paso explica cómo recuperar el sistema si se produce un error de cierre en la rc.1 publicada.

### Prepara el equipo { #install-prepare .installation-step }

Usa **Ubuntu Desktop 22.04 o 24.04, x86-64**, una conexión a Internet, un navegador, un controlador gráfico funcional y una cuenta con permisos de `sudo`. La imagen de Orchestrator incluye ROS 2 Jazzy. El instalador de Game incluye el ejecutable de Unity.

Si hay otra versión de ModExo en ejecución, finaliza las grabaciones y las exportaciones, cierra Game y detén Dashboard y Orchestrator con sus lanzadores originales. La instalación activa esta versión y actualiza los accesos directos de tu cuenta.

### Descarga los cuatro archivos { #install-download .installation-step }

Guarda juntos los tres instaladores y el archivo de sumas de verificación. Las descargas públicas están disponibles sin una cuenta de GitHub.

- [Instalador de Orchestrator (.run)][rc1-orchestrator]
- [Instalador de Dashboard (.run)][rc1-dashboard]
- [Instalador de Game (.run)][rc1-game]
- [SHA256SUMS][rc1-checksums]

Orchestrator y Dashboard descargan las imágenes de Docker que falten durante la instalación y reutilizan las imágenes correspondientes ya verificadas. Los tres archivos de imagen suman cerca de **750 MiB**, además de los requisitos del sistema.

### Comprueba las descargas { #install-checksums .installation-step }

Abre una terminal y crea una carpeta para los cuatro archivos.

<!-- include: rc1_download_directory -->

Mueve los cuatro archivos descargados a esa carpeta. Ejecuta la comprobación de sumas en la misma terminal.

<!-- include: rc1_check_downloads -->

Comprueba que cada uno de los tres archivos `.run` aparezca con `OK`. El comando omite los archivos que faltan, así que verifica que aparezcan los tres antes de continuar.

### Comprueba el contenido de los instaladores { #install-payloads .installation-step }

Ejecuta este comando en la carpeta de descargas para verificar el contenido de los tres instaladores.

<!-- include: rc1_check_payloads -->

Continúa cuando la salida confirme la verificación de cada componente. Si falla alguna comprobación, descarga de nuevo el archivo correspondiente y repite la verificación.

### Instala Orchestrator { #install-orchestrator .installation-step }

Ejecuta el instalador en la carpeta de descargas con tu cuenta de usuario habitual. Si los requisitos del sistema o el acceso a Docker requieren `sudo`, el instalador te pedirá tu contraseña local de Ubuntu.

<!-- include: rc1_install_orchestrator -->

Espera a que la terminal confirme la instalación de Orchestrator.

### Instala Dashboard { #install-dashboard .installation-step }

Ejecuta el instalador en la misma carpeta. Prepara Dashboard y su entorno de posprocesamiento.

<!-- include: rc1_install_dashboard -->

Espera a que la terminal confirme la instalación de Dashboard.

### Instala Game { #install-game .installation-step }

Ejecuta el instalador en la misma carpeta. Incluye el ejecutable nativo de Unity.

<!-- include: rc1_install_game -->

Busca **ModExo Orchestrator**, **ModExo Dashboard** y **ModExo Game** en el menú de aplicaciones de Ubuntu. Si GNOME pide autorización para abrir un acceso directo del escritorio, elige **Permitir lanzar** en el menú contextual del acceso directo.

### Inicia Orchestrator con datos simulados { #install-start-orchestrator .installation-step }

1. Abre **ModExo Orchestrator**. Elige **`5 Setup`** y después **`1 synthetic JSON mock`**. Responde **`n`** a la pregunta sobre el acceso por SSH.
2. Elige **`2 Start`**, luego **`1 Status`**. Comprueba que aparezcan `Orchestrator: RUNNING` y `Configured source: udp_mock`.

La fuente simulada proporciona telemetría de prueba. Para usar el exoesqueleto físico, consulta las guías adjuntas a la [versión preliminar en GitHub][rc1-release].

### Abre Dashboard y comprueba la telemetría { #install-open-dashboard .installation-step }

1. Abre **ModExo Dashboard**, selecciona **`1 on this PC`** y mantén abierta su terminal. Dashboard se abre en el navegador en `http://127.0.0.1:18084`.
2. Comprueba el modo de demostración, la fuente `udp_mock`, el tema `/eduexo_mock/telemetry` y la llegada de datos recientes.
3. Para usar las funciones opcionales del operador, acepta el emparejamiento local cuando aparezca durante la configuración. En **Settings → Operator**, introduce el código privado del archivo indicado en la terminal de Dashboard. Mantén el código en el equipo.

### Abre Game y comprueba la entrada simulada { #install-open-game .installation-step }

1. Abre **ModExo Game** y selecciona **`1 on this PC`**. Espera a que aparezca la ventana del juego.
2. Para comprobar la recepción, elige **Debug** en el menú principal. Busca **Connected**, **SIMULATED**, ángulos que cambian y **REC OFF**. En Idle, `ACT NULL` puede ser normal.

### Termina la prueba { #install-finish .installation-step }

1. Cierra la ventana de Game.
2. Pulsa **Ctrl+C** en la terminal de Dashboard para detener Dashboard y el servicio de análisis.
3. En el panel de Orchestrator, selecciona **`3 Stop`** y luego **`1 Status`**. El resultado esperado es `Orchestrator: STANDBY`. Usa **Stop** para detener la adquisición.

#### Recuperación de un error al cerrar rc.1 { #install-shutdown-recovery }

La rc.1 publicada puede mostrar `container inspect ... returned non-zero exit status 1` durante el cierre si Docker elimina un contenedor antes de la inspección final.

En esta prueba simulada con **REC OFF**, comprueba el estado de Orchestrator y repite los comandos de parada de las aplicaciones.

<!-- include: rc1_stop_recovery -->

Una vez eliminados los contenedores, espera `Stopped only this component's verified containers. Persistent data was preserved.` y el estado `STANDBY` en Orchestrator. Si Docker sigue inaccesible, el contenedor pertenece a otra instancia o el estado de REC es incierto, guarda el error e investiga antes de reintentar. Conserva los registros de propiedad y las comprobaciones de seguridad de los lanzadores.

## Versiones para Linux { #linux-releases }

<!-- include: rc1_download_links -->
