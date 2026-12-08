---
title: Visão geral
---

# ExoSystem { #modexo-orchestrator }

O ExoSystem é um projeto de conectividade do 6G-life que desenvolve um ecossistema de software para exoesqueletos de membros superiores e inferiores. Esta documentação descreve a arquitetura do ExoSystem, com referência técnica do Orchestrator em ROS 2 e guias para o Dashboard clínico e o Game de reabilitação.

O desenvolvimento e os testes usaram o EduExo e protótipos do ModExo. O hardware ModExo ainda está em desenvolvimento. As interfaces e os resultados de teste se referem às configurações de hardware e software descritas em cada página.

O Orchestrator roda em um computador Linux. Ele recebe telemetria do
exoesqueleto EduExo, publica os dados no ROS 2, disponibiliza o estado para
clientes compatíveis e coordena a gravação e a exportação de sessões.
A ponte de hardware é responsável pela conexão UDP com o dispositivo.
O controlador embarcado mantém o controle local.

[Baixar para Linux](downloads.md){ .md-button .md-button--primary }
[Conhecer os componentes](orchestrator/components.md){ .md-button }
[Verificar uma sessão](orchestrator/operation.md){ .md-button }
[Consultar uma interface ROS](orchestrator/ros_reference.md){ .md-button }

## Fluxo de dados { #how-data-flows }

```mermaid
flowchart TB
    EXO["EduExo"]
    ORCH["Orchestrator · ROS 2 Jazzy"]
    GAME["Game"]
    DASH["Dashboard"]
    EXO <-->|"UDP"| ORCH
    ORCH -->|"ROS-TCP"| GAME
    ORCH -->|"WebSocket via rosbridge"| DASH
```

Um **nó** do ROS tem uma responsabilidade específica. Os nós publicam e
assinam **tópicos** nomeados para trocar fluxos de mensagens. Vários nós
leem a telemetria diretamente do grafo ROS. O observador de estado publica
um resumo que pode ser usado junto com a telemetria original.

O [guia de componentes](orchestrator/components.md#client-and-control-paths)
explica a rota HTTPS do operador e as verificações entre uma solicitação de
controle e o dispositivo. Os endpoints disponíveis dependem do
[perfil](orchestrator/requirements.md#runtime-profiles).

## Versão de referência { #documentation-baseline }

Esta edição documenta o **pacote de código-fonte para Linux de 4 de dezembro
de 2026**, com a revisão ROS `9d5831f1fed668ce5f83269ae59fa08532021a35`.
O contêiner usa **ROS 2 Jazzy no Ubuntu 24.04 Noble**. Comece pelos
[requisitos do host e do contêiner](orchestrator/requirements.md).
O [registro de verificações](orchestrator/operation.md#verification-record)
indica quais resultados se aplicam a esta versão.

Consulte [Downloads](downloads.md) para os instaladores Linux. Os exemplos
operacionais desta edição partem de um pacote de código-fonte já configurado.
