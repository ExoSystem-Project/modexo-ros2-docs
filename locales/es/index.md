---
title: Descripción general
---

# ModExo Orchestrator { #modexo-orchestrator }

Documentación pública de un proyecto de conectividad de 6G-life que utiliza
ModExo y EduExo y abarca el Orchestrator de ROS 2, el Dashboard, el Game y
el hardware del exoesqueleto. Esta edición comienza con el Orchestrator.

El Orchestrator se ejecuta en un equipo Linux. Recibe telemetría del
exoesqueleto EduExo, la publica en ROS 2, facilita el estado a los clientes
compatibles y coordina la grabación y la exportación de sesiones. El puente
de hardware gestiona la conexión UDP con el dispositivo. El controlador
embebido conserva el control local.

[Descargar para Linux](downloads.md){ .md-button .md-button--primary }
[Consultar los componentes](orchestrator/components.md){ .md-button }
[Verificar una sesión](orchestrator/operation.md){ .md-button }
[Consultar una interfaz ROS](orchestrator/ros_reference.md){ .md-button }

## Flujo de datos { #how-data-flows }

```mermaid
flowchart TB
    EXO["EduExo"]
    ORCH["Orchestrator · ROS 2 Jazzy"]
    GAME["Game"]
    DASH["Dashboard"]
    EXO <-->|"UDP"| ORCH
    ORCH -->|"ROS-TCP"| GAME
    ORCH -->|"WebSocket mediante rosbridge"| DASH
```

Un **nodo** ROS tiene una función específica. Los nodos publican y se
suscriben a **tópicos** con nombre para intercambiar flujos de mensajes.
Varios nodos leen la telemetría directamente del grafo ROS. El observador
de estado publica un resumen que complementa la telemetría original.

La [guía de componentes](orchestrator/components.md#client-and-control-paths)
explica la ruta HTTPS del operador y las comprobaciones entre una solicitud
de control y el dispositivo. Los puntos de conexión dependen del
[perfil](orchestrator/requirements.md#runtime-profiles).

## Versión de referencia { #documentation-baseline }

Esta edición cubre el **paquete de código fuente para Linux del 4 de diciembre
de 2026**, con la revisión ROS `9d5831f1fed668ce5f83269ae59fa08532021a35`.
El contenedor utiliza **ROS 2 Jazzy en Ubuntu 24.04 Noble**. Consulte los
[requisitos del equipo y del contenedor](orchestrator/requirements.md).
El [registro de verificación](orchestrator/operation.md#verification-record)
indica qué resultados corresponden a esta versión.

Consulte [Descargas](downloads.md) para los instaladores de Linux. Los
ejemplos de esta edición parten de un paquete de código fuente ya configurado.
