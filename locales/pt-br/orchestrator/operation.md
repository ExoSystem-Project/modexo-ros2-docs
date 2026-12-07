# Operação e diagnóstico { #operation-troubleshooting }

Execute os exemplos a partir do pacote de código-fonte de 4 de dezembro
de 2026, já extraído e configurado, com a imagem compilada. Identifique
perfil, contêiner e endpoints em [Requisitos e contêineres](requirements.md).

## Comece pelo mock UDP { #start-with-the-udp-mock }

Confirme `MODEXO_MODE=udp_mock` no `.env`. Os padrões são domínio ROS 44,
TCP `127.0.0.1:10011` e UDP loopback 23911/20211. Use dois terminais.

**Terminal 1 — iniciar e acompanhar os logs**

<!-- include: mock_start -->

Use `start` quando ainda não houver contêiner para esse pacote extraído.
Se já estiver em execução, acompanhe os logs. Para trocar de perfil ou
substituir um contêiner parado, use `recreate`, que verifica a REC.

**Terminal 2 — verificar disponibilidade e inspecionar o grafo**

<!-- include: mock_status -->

`health` retorna sucesso quando o serviço da biblioteca está acessível.
`status` lista o grafo e, neste perfil, informa o estado do gateway.
`shell` carrega o Jazzy e o overlay correspondente. Nesse shell, execute
os comandos ROS de leitura.

<!-- include: mock_inspect -->

Na configuração padrão, espere Jazzy, domínio 44 e descoberta em localhost.
Durante a transmissão, as amostras de aquisição e relay mostram
`source: udp_mock` e avançam. A fixture pausa uma vez após cerca de 15 s,
por aproximadamente 1 s, e depois volta a transmitir. Acompanhe a
interrupção e a recuperação nos logs. O código de saída 124 em `hz`
encerra a janela de observação limitada. Em `echo --once` ele indica que
nenhuma mensagem chegou dentro da janela.

O mock solicita `ENC` e `FOR`. Use-o para verificar a interpretação de
UDP e o grafo ROS sem dispositivo físico. Uma amostra válida no relay
verifica o lado ROS da retransmissão. A aceitação do Game depende de
teste com um player compatível.

## Reprodução e biblioteca { #replay-and-library }

Finalize a REC em andamento e pare o runtime pelo diretório original da
extração.

<!-- include: profile_stop -->

No `.env`, defina `MODEXO_MODE` como `replay` ou `library`. Os padrões
documentados são `MODEXO_ROS_DOMAIN_ID=42` e `MODEXO_TCP_PORT=10000`.
Use os comandos de gerenciamento para iniciar o perfil selecionado.

<!-- include: profile_restart -->

No replay, inspecione `/eduexo_replay/telemetry` durante a reprodução.
A fixture é reproduzida uma vez e para de publicar no fim do arquivo.
Depois disso, a última amostra fica obsoleta. A saída do relay para Unity
mantém o nome padrão.

No perfil de biblioteca, execute `bash scripts/manage.sh health` e
abra `bash scripts/manage.sh shell` para listar as sessões.

<!-- include: library_list -->

Uma resposta bem-sucedida contém a lista `sessions`, que pode estar vazia,
e o diretório de gravações no host. Use IDs de sessões concluídas para
inspeção ou exportação. Nesse perfil, apenas exportador e ROS-TCP estão
ativos, e a trava do gravador não se aplica à parada.

## Aquisição de hardware em Idle { #hardware-idle-acquisition }

Use hardware depois de passar pelas verificações de software e confirmar
o perfil de firmware, o IPv4 do dispositivo e a parada local independente.
Finalize a REC e pare o perfil anterior pelo launcher original. Em outro
PC, confirme a mesma revisão e a imagem correspondente. Imagens ou
players já compilados exigem transferência separada com verificação de
integridade.

Use `MODEXO_MODE=hardware`, `MODEXO_ROS_DOMAIN_ID=42`,
`MODEXO_TCP_PORT=10000` e o `MODEXO_REMOTE_IP` confirmado.
Use `MODEXO_WIRE_PROFILE=eduexo_json_6g_v1` apenas com evidência de firmware
compatível e parada local independente. Os dois sinalizadores registram
essas verificações. Um dispositivo legado exige o perfil `legacy`
correspondente e a conversão do encoder verificada. Ambos os perfis de
hardware solicitam os seis grupos.

**Terminal 1 — iniciar a aquisição e manter os logs visíveis**

<!-- include: hardware_start -->

Procure `Type=0 (Idle)`, `Send=63` e os seis grupos solicitados. Type 0
solicita Idle no perfil tipado. O rótulo `Send=63` descreve a política de
aquisição. O log inicial pode informar prontidão enquanto a aquisição
continua em execução.

**Terminal 2 — executar a verificação passiva de aquisição completa**

<!-- include: hardware_check -->

Durante seis segundos, o verificador assina telemetria ROS bruta, relay
para Unity, IMU dedicada, diagnóstico da ponte e `SystemState`. No hardware
tipado, verifica também o estado de transmissão. A verificação usa somente
assinaturas ROS.

Compare as seções **ROS** e **UNITY**. UNITY é o relay ROS que alimenta
o Game. Para cada um dos seis grupos, registre recebimento, disponibilidade
do valor, contagem de amostras e frequência observada. Registre também
idade dos dados, origem e sessão.

| Grupo solicitado por `Send=63` | Bit da máscara | O que verificar |
| --- | ---: | --- |
| `ENC` | 1 | Amostra recebida e válida do encoder do cotovelo. |
| `FOR` | 2 | Amostra recebida e válida do canal de força. |
| `EMG1` | 4 | Grupo recebido e valor disponível no canal 1. |
| `EMG2` | 8 | Grupo recebido e valor disponível no canal 2. |
| `IMU` | 16 | Grupo e valores disponíveis, com uma amostra recente em `/eduexo/imu`. |
| `ACT` | 32 | Grupo recebido. O valor pode ficar indisponível em Idle. |

Espere **6/6 grupos**, `missing=none`, telemetria e relay válidos e recentes,
`SystemState` recente em `OK` com Idle solicitado e `PASS` ao final. O
limite de idade para amostras principais é 0,5 s. A referência Idle do
perfil tipado exige também modo 0 recente relatado pelo dispositivo e
transmissão Type 0 correspondente. EMG ou IMU nulos ou ausentes impedem
a aprovação estrita. Mantenha a máscara e investigue a etapa que falhou.

A aquisição inicia com REC inativa. Antes de gravar, revise os campos
armazenados, inclusive IMU e pacote bruto. Preserve qualquer seleção
personalizada explícita. Depois de gravar, aguarde a finalização e use
`bash scripts/manage.sh stop`. Ctrl+C no acompanhamento dos logs fecha
a visualização. O contêiner continua em execução.

## Diagnóstico { #troubleshooting }

| Sintoma | O que verificar |
| --- | --- |
| Docker indisponível ou sem permissão | Verifique `docker info`, Compose v2 e Buildx. Registre o erro real e a versão do host. |
| Porta ocupada ou outro pacote é dono do projeto | Identifique o responsável, finalize a REC e use o launcher correto para parar. O contêiner usa portas do host. |
| Nós ou tópicos ausentes | Em `manage.sh shell`, confira `ROS_DISTRO`, `ROS_DOMAIN_ID`, descoberta, namespace e overlay. Compare com a [tabela de perfis](requirements.md#runtime-profiles). |
| O tópico existe, mas `echo` não recebe dados | Inspecione os endpoints e QoS com `ros2 topic info <topic> --verbose`. Use best effort no tópico de aquisição e verifique idade, validade e origem. |
| Telemetria atual, mas relay ausente | Verifique `unity_bridge`, namespace de entrada, origem esperada e idade. Inspecione o relay antes de diagnosticar o cliente. |
| Healthcheck passa, mas a aquisição falha | Compare os diagnósticos e as tabelas dos dois terminais. Confira perfil, firmware, unidades, IPv4 e disponibilidade recente nos dois fluxos. |
| Stop ou recreate bloqueado | Identifique o gravador responsável e aguarde `IDLE` ou `COMPLETED` recente. Estados ausentes ou obsoletos também bloqueiam a transição. |

## Registro de verificações { #verification-record }

Em cada execução, registre data, operador, host e arquitetura, versões do
Docker e Compose, ID da imagem, revisão, perfil, taxas e saídas. Registre
teste básico, mock ROS, replay, hardware e clientes separadamente. Ao
publicar os resultados, omita endereços reais, credenciais e gravações.

| Etapa | Evidência desta edição |
| --- | --- |
| Código e pacote | O registro de 4 de dezembro documenta a integridade, o manifesto e a configuração Compose. As revisões de código relacionadas rodaram fixtures offline. São resultados históricos. |
| Jazzy nativo, mock e replay | Não foi fornecida uma nova execução para esta edição. No Linux de destino, o operador pode executar `bash scripts/manage.sh test` no contêiner de testes isolado e anexar a saída junto com as observações de mock e replay. |
| Aquisição física | Pendente de verificação para esta edição. O operador executa e registra o teste Idle em dois terminais na instalação correspondente. |
| Game ou Dashboard remoto | Pendente de verificação para esta edição. Relay ROS e serviços fornecem evidência do Orchestrator. A aceitação do cliente exige um teste com a aplicação correspondente. |

Nesta revisão, o pedido Idle do observador passivo é independente da visão
de controle tipado. Alguns dados do gateway ainda têm verificações
incompletas de origem e atualidade. Use evidência ao vivo da etapa que
está sendo avaliada.
