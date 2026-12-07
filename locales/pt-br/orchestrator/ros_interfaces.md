# Catálogo de mensagens e serviços { #message-service-catalog }

O pacote de interfaces gera os tipos ROS a partir das definições do
workspace. Mensagens transportam campos em tópicos. Em um serviço, `---`
separa solicitação e resposta. Este catálogo lista os campos e constantes
declarados. No shell do pacote, consulte a definição instalada e seus
comentários com `ros2 interface show eduexo_interfaces/msg/ExoTelemetry` ou
`ros2 interface show eduexo_interfaces/srv/StartRecording`. A associação aos
endpoints está no [grafo ROS](ros_reference.md).

Em `ExoTelemetry`, o timestamp e a sequência do host são distintos do
uptime do dispositivo. O array legado `available` segue a ordem SHFE, EFE,
REFSHFE, REFEFE, TORQUE, EMG1, EMG2, U, TAU, MODE, TIME. `false` indica
valor indisponível. Encoder e força brutos, atuador e IMU têm sinalizadores
próprios. Zero pode ser um valor válido. `efe_rad` sempre contém o ângulo
convertido em radianos, qualquer que seja a unidade de entrada.

As constantes semânticas de `SystemState` e `device_control_mode`, relatado
pelo firmware, pertencem a domínios distintos. O relatório do dispositivo
mostra estado de protocolo. Movimento físico precisa de verificação
independente.

## Mensagens { #messages }

### `CommandReceipt`

Recibo da ponte no controle legado com ID do comando e motivo da aceitação. A execução física é medida separadamente.

<!-- include: commandreceipt -->

### `ControlCommand`

Comando legado de curta duração para uma origem e sessão específicas.

<!-- include: controlcommand -->

### `ControlReference`

Referência de controle legado com identidade do solicitante, ângulo e duração da autorização.

<!-- include: controlreference -->

### `ExoCalibration`

Contexto de calibração compartilhado com revisão e limites de referência em radianos.

<!-- include: exocalibration -->

### `ExoDeviceState`

Dispositivo efetivo, sessão de aquisição, estado da transição e prontidão do gravador.

<!-- include: exodevicestate -->

### `ExoTelemetry`

Aquisição tipada com identidade de recepção no host, uptime se disponível, ângulo em radianos, valores brutos e flags de disponibilidade.

<!-- include: exotelemetry -->

### `GameEvent`

Evento discreto do Game com identidade da execução e metadados opcionais.

<!-- include: gameevent -->

### `GameSample`

Observação periódica do Game com execução, sequência, tempo do Game e contexto EXO opcional.

<!-- include: gamesample -->

### `JsonTransmissionStatus`

Fase de transmissão, payload, geração de controle bloqueada e observações de confirmação e RTT.

<!-- include: jsontransmissionstatus -->

### `ModeControlState`

Estado, referência e motivo da transição do controlador de modos legado.

<!-- include: modecontrolstate -->

### `NormalizedControlIntent`

Intenção normalizada com prazo, autoridade, origem e sessão, calibração, referência e Gain.

<!-- include: normalizedcontrolintent -->

### `RecordingStatus`

Estado do gravador com identidade do gravador e da sessão, sequência e situação do armazenamento.

<!-- include: recordingstatus -->

### `SystemState`

Observação passiva da conectividade da origem, da sessão e do modo solicitado ou relatado.

<!-- include: systemstate -->

## Serviços { #services }

### `ExportRecording`

Solicita exportação CSV ou TXT de uma sessão finalizada e retorna o caminho relativo.

<!-- include: exportrecording -->

### `ManageExoCalibration`

Solicita operação limitada nos metadados de calibração compartilhada e recebe estado ou resposta.

<!-- include: manageexocalibration -->

### `RecordingCommand`

Executa operação nomeada de metadados ou gravação com carga JSON. Operações aceitas dependem do provedor.

<!-- include: recordingcommand -->

### `RequestMode`

Solicita um modo no experimento legado. A resposta indica aceitação pelo serviço.

<!-- include: requestmode -->

### `SelectExoDevice`

Seleciona IPv4 confirmado usando origem, sessão e revisão esperada.

<!-- include: selectexodevice -->

### `StartRecording`

Solicita gravação com grupos e configuração selecionados. O status recente do gravador confirma o início.

<!-- include: startrecording -->

### `StopRecording`

Solicita o encerramento de uma sessão de gravação específica.

<!-- include: stoprecording -->
