# Componentes { #components }

O runtime inicia os componentes do workspace em processos separados.
O ROS 2 os conecta por tópicos para fluxos de dados e **serviços** para
solicitações com resposta. Um **arquivo de launch** inicia os nós e fornece
a configuração. Consulte a [referência ROS](ros_reference.md) para nomes,
tipos e perfis.

## Aquisição e observação { #acquisition-and-observation }

| Componente | Entradas e saídas | Quando faltam dados |
| --- | --- | --- |
| `hardware_bridge` | Gerencia o socket UDP. Filtra o dispositivo configurado, interpreta os pacotes e valida o relógio de origem e a ordem. Publica `ExoTelemetry`, leituras disponíveis de `JointState` e `Imu` e diagnósticos. No perfil de hardware tipado, faz a última verificação dos comandos enviados ao dispositivo. | Amostras malformadas, desatualizadas ou incompatíveis não contam como observações recentes. O relatório mantém visíveis os grupos solicitados e recebidos e a disponibilidade dos valores. |
| `telemetry_monitor` | Inicia junto com a aquisição ou reprodução e informa atualidade, taxas, origem, ordem e disponibilidade dos grupos. | O diagnóstico indica quando aguarda dados e quando eles estão obsoletos ou inválidos. |
| `state_orchestrator` | Assina telemetria e diagnósticos. Publica `/eduexo/system_state` a 10 Hz nominais com origem, sessão e conectividade. | O resumo passivo usa um limite padrão de 0,5 s. Seu campo de modo solicitado descreve a referência Idle do observador. Consulte a visão de controle e o estado de transmissão para verificar o controle tipado. |
| `unity_bridge` | Retransmite a telemetria válida do namespace de aquisição para `/eduexo/unity/telemetry` com entrega confiável e profundidade 1. O endpoint ROS-TCP a disponibiliza ao Game. | Descarta amostras antigas ou inválidas e aguarda a próxima amostra válida. O cliente pode detectar a ausência de dados recentes por timeout. |
| Fixture UDP e `testdata_replay` | O mock simula o dispositivo UDP. O replay lê os dados incluídos e publica amostras diretamente no ROS. | O mock tem uma interrupção programada seguida de recuperação. O replay encerra a publicação ao chegar ao fim do arquivo. |

## Caminhos dos clientes e do controle { #client-and-control-paths }

```mermaid
flowchart TB
    DASH["Backend do Dashboard"]
    GAME["Game"]
    BRIDGE["Ponte de hardware · verificação final"]
    EXO["EduExo · controlador embarcado"]
    ROS["Tópicos e serviços ROS"]
    HTTPS["Gateway HTTPS · identidade pareada"]
    WS["rosbridge · telemetria"]
    TCP["Endpoint ROS-TCP"]
    POLICY["Política de controle normalizado"]
    EXO -->|"Telemetria UDP"| BRIDGE
    BRIDGE --> ROS
    ROS --> WS --> DASH
    ROS <--> TCP <--> GAME
    DASH -->|"Solicitação autorizada"| HTTPS --> POLICY
    ROS -->|"Observações e contexto"| POLICY
    POLICY -->|"Intenção ROS de curta duração"| BRIDGE
    BRIDGE -->|"Solicitação UDP validada"| EXO
```

- **Retransmissão e endpoint TCP do Game** — o Game recebe os dados de sensores
  retransmitidos e pode fornecer observações, amostras e eventos permitidos.
  A conexão TCP do Game e a aquisição UDP do dispositivo são independentes.
- **rosbridge** — oferece WebSocket em loopback nos perfis hardware e mock.
  O adaptador de telemetria do Dashboard usa esse caminho para assinaturas.
  A compatibilidade depende do transporte e da origem selecionados no cliente.
- **Gateway do operador** — usa HTTPS com TLS mútuo, com autenticação por
  certificado nos dois lados. As solicitações exigem a função
  `dashboard-operator`. Pareamento, autorização temporária vigente e contexto
  de controle válido são requisitos distintos. O mock e o perfil legado
  operam sem controle físico tipado de Gain.
- **Coordenador normalizado** — no perfil de hardware tipado, combina presença
  autorizada, calibração e aquisição atual com a referência manual ou a
  observação do Game. Uma aplicação válida gera uma intenção de curta
  duração. Perda de presença, dados obrigatórios obsoletos ou mudança de
  contexto revogam a aplicação e exigem uma nova.
- **Verificação final dos comandos** — a ponte de hardware verifica
  validade da intenção, origem e sessão, encoder, força, limites, IDs
  persistentes e progresso das confirmações. No perfil tipado, Type 0
  solicita Idle. O firmware deve confirmar a ativação antes do envio do
  Gain solicitado. Um relatório do firmware ou `LastID` correspondente
  fornece evidência do protocolo. Movimento e tempo de parada exigem
  verificação independente.

O controlador tipado usa um período nominal de 20 ms. A intenção ROS
periódica vale por 100 ms. O controle embarcado e a parada local independente
continuam responsáveis pela segurança local. `Send=63` designa a política de
aquisição. O JSON tipado aplica essa política sem um campo adicional no
pacote. Uma atualização Type 5 com Gain zero tem semântica distinta de um
pedido de Idle Type 0.

O `mode_orchestrator` anterior coordena um experimento legado opcional de
modos, com solicitações ROS e referências com prazo. Os experimentos de
standby simulado e de acesso à rede M3/WSS também têm caminhos próprios de
launch. Eles aparecem no inventário do código-fonte e ficam fora dos quatro
perfis do pacote documentado.

## Gravação e exportação { #recording-and-export }

O `session_recorder` inicia com a observação e abre um bag após solicitação
explícita de REC. Assina os fluxos de aquisição, estado e contexto opcional
do Game. Grava em rosbag2/SQLite por uma fila de trabalho limitada. A seleção
define quais cópias vão para o armazenamento. Revise as opções de IMU e de
pacote bruto se precisar desses dados. Solicitação de REC, `RECORDING`
confirmado, pausa, finalização e conclusão são estados distintos.

A fila comporta até 1.024 mensagens. Os arquivos são divididos a cada 60 s.
O cliente responsável envia um heartbeat a 2 Hz nominais. Após 2 s sem
heartbeat, a sessão é finalizada como incompleta. Capacidade da fila
excedida e falhas no armazenamento também aparecem no status.
`COMPLETED` indica que o gravador fechou e persistiu os metadados finais.

O `session_exporter` mantém a biblioteca em um processo separado. Lista
sessões concluídas e usa dados temporários durante a exportação, preservando
o bag de origem. O perfil de biblioteca funciona sem um EXO conectado.
O bag desta versão não inclui todo o histórico de intenções normalizadas e
confirmações, por isso oferece apenas parte da evidência de controle.

## Estados a acompanhar durante a operação { #state-to-check-during-operation }

| Pergunta | Evidência |
| --- | --- |
| O serviço está disponível? | Healthcheck do contêiner e disponibilidade de `/eduexo/recording/library`. |
| A telemetria do EXO está atualizada? | Idade dos dados na aquisição e no relay, origem e sessão, disponibilidade dos grupos, diagnósticos e fluxo dedicado de IMU. |
| O dispositivo relata Idle? | Modo recente relatado pelo dispositivo e, no perfil tipado, a fase de transmissão correspondente. |
| Há autorização de controle válida? | Autorização temporária vigente no gateway, contexto de controle, intenção e estado da ponte. |
| A REC está ativa ou concluída? | Uma mensagem recente de `/eduexo/recording/status` do runtime responsável. |

O [guia de operação](operation.md) descreve as verificações de leitura e os
dados a coletar antes de trocar de perfil.
