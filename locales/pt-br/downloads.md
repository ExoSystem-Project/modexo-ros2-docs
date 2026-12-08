---
title: Downloads para Linux
releases:
  loading: Buscando instaladores Linux no GitHub…
  empty: Ainda não há instaladores Linux publicados no GitHub Releases.
  unavailable: Não foi possível carregar a lista de releases. Confira a disponibilidade diretamente no GitHub.
  prerelease: Pré-release
  download: Baixar
  notes: Notas da versão no GitHub
  checksums: Checksums SHA-256
  browse: Ver releases no GitHub
installation_tutorial:
  navigation: Etapas da instalação
  progress: "Etapa {current} de {total}"
  previous: Voltar
  next: Avançar
---

# Downloads para Linux { #linux-downloads }

Instale o ExoSystem pelo tutorial guiado ou [consulte todas as releases Linux](#linux-releases).

Os instaladores da v0.3.0-rc.1 distribuem os aplicativos do ExoSystem. O menu do Ubuntu usa os nomes originais com o prefixo ModExo para essa versão.

## Instale o ExoSystem v0.3.0-rc.1 em um PC { #installation-tutorial }

Este tutorial cobre o Orchestrator, o Dashboard e o Game com dados simulados. A instalação e a primeira abertura foram testadas no Ubuntu Desktop 22.04.5 com Docker, imagens correspondentes e pré-requisitos já instalados. A última etapa inclui a recuperação de um erro de encerramento da rc.1 publicada.

### Prepare o computador { #install-prepare .installation-step }

Use **Ubuntu Desktop 22.04 ou 24.04, x86-64**, com acesso à internet, navegador, driver gráfico funcional e uma conta com permissão para usar `sudo`. A imagem do Orchestrator inclui o ROS 2 Jazzy. O instalador do Game inclui o executável Unity.

Se outra versão do ModExo estiver aberta, finalize as gravações e exportações, feche o Game e pare o Dashboard e o Orchestrator pelos respectivos inicializadores. A instalação ativa esta versão e atualiza os atalhos da sua conta.

### Baixe os quatro arquivos { #install-download .installation-step }

Salve os três instaladores e o arquivo de checksums juntos. O download público dispensa conta no GitHub.

- [Instalador do Orchestrator (.run)][rc1-orchestrator]
- [Instalador do Dashboard (.run)][rc1-dashboard]
- [Instalador do Game (.run)][rc1-game]
- [SHA256SUMS][rc1-checksums]

O Orchestrator e o Dashboard baixam as imagens Docker que faltam durante a instalação e reaproveitam as imagens correspondentes já verificadas. As três imagens somam cerca de **750 MiB**, além dos pré-requisitos do sistema.

### Verifique os downloads { #install-checksums .installation-step }

Abra o Terminal e crie uma pasta para os quatro arquivos.

<!-- include: rc1_download_directory -->

Mova os quatro arquivos baixados para essa pasta. Na mesma janela do Terminal, rode a verificação de checksums.

<!-- include: rc1_check_downloads -->

Confira se os três arquivos `.run` aparecem com `OK`. O comando pula arquivos ausentes, então verifique se cada instalador aparece antes de continuar.

### Verifique o conteúdo dos instaladores { #install-payloads .installation-step }

Rode este comando na pasta de downloads para verificar o conteúdo dos três instaladores.

<!-- include: rc1_check_payloads -->

Avance quando a saída confirmar a verificação de cada componente. Se algum falhar, baixe novamente o arquivo afetado e repita a verificação.

### Instale o Orchestrator { #install-orchestrator .installation-step }

Rode o instalador na pasta de downloads com seu usuário normal. Se a instalação de dependências ou o acesso ao Docker exigirem `sudo`, o instalador pedirá sua senha local do Ubuntu.

<!-- include: rc1_install_orchestrator -->

Aguarde a confirmação de que o Orchestrator foi instalado.

### Instale o Dashboard { #install-dashboard .installation-step }

Rode o instalador na mesma pasta. Ele instala o Dashboard e seu ambiente de pós-processamento.

<!-- include: rc1_install_dashboard -->

Aguarde a confirmação de que o Dashboard foi instalado.

### Instale o Game { #install-game .installation-step }

Rode o instalador na mesma pasta. O arquivo inclui o executável Unity.

<!-- include: rc1_install_game -->

Procure **ModExo Orchestrator**, **ModExo Dashboard** e **ModExo Game** no menu de aplicativos do Ubuntu. Se o GNOME pedir autorização para abrir um atalho da área de trabalho, escolha **Permitir iniciar** no menu de contexto do atalho.

### Inicie o Orchestrator com dados simulados { #install-start-orchestrator .installation-step }

1. Abra o **ModExo Orchestrator**. Selecione **`5 Setup`** e depois **`1 synthetic JSON mock`**. Responda **`n`** à opção de acesso por SSH para este teste no mesmo PC.
2. Escolha **`2 Start`**. Em seguida, escolha **`1 Status`** e confira `Orchestrator: RUNNING` e `Configured source: udp_mock`.

A fonte simulada fornece a telemetria de teste. Para operar o exoesqueleto físico, consulte os guias anexados à [pré-release no GitHub][rc1-release].

### Abra o Dashboard e confira a telemetria { #install-open-dashboard .installation-step }

1. Abra o **ModExo Dashboard**, escolha **`1 on this PC`** e mantenha o terminal aberto. O Dashboard abre no navegador em `http://127.0.0.1:18084`.
2. Confira o modo de demonstração, a fonte `udp_mock`, o tópico `/eduexo_mock/telemetry` e a chegada de dados recentes.
3. Para usar as funções opcionais de operador, confirme o pareamento local quando solicitado no setup. Em **Configurações → Operador**, insira o código privado do arquivo indicado no terminal do Dashboard. Mantenha esse código local.

### Abra o Game e confira a entrada simulada { #install-open-game .installation-step }

1. Abra o **ModExo Game** e escolha **`1 on this PC`**. Aguarde a janela do jogo.
2. Para conferir a recepção de dados, escolha **Debug** no menu principal. Procure **Connected**, **SIMULATED**, ângulos variando e **REC OFF**. Em Idle, `ACT NULL` pode ser normal.

### Encerre o teste { #install-finish .installation-step }

1. Feche a janela do Game.
2. Pressione **Ctrl+C** no terminal do Dashboard para encerrar o Dashboard e o serviço de análise.
3. No painel do Orchestrator, selecione **`3 Stop`** e depois **`1 Status`**. O resultado esperado é `Orchestrator: STANDBY`. Use a ação explícita **Stop** para parar a aquisição.

#### Recuperação de erro no encerramento da rc.1 { #install-shutdown-recovery }

A rc.1 publicada pode mostrar `container inspect ... returned non-zero exit status 1` durante o encerramento se o Docker remover um contêiner antes da inspeção final.

Para este teste simulado com **REC OFF**, confira o estado do Orchestrator e repita os comandos de parada dos próprios aplicativos.

<!-- include: rc1_stop_recovery -->

Quando os contêineres já tiverem sido removidos, a saída esperada é `Stopped only this component's verified containers. Persistent data was preserved.` e o Orchestrator deve mostrar `STANDBY`. Se o Docker continuar inacessível, o contêiner pertencer a outra instância ou o estado do REC for incerto, guarde o erro e investigue antes de tentar novamente. Preserve os registros de propriedade e as verificações de segurança dos inicializadores.

## Releases para Linux { #linux-releases }

<!-- include: rc1_download_links -->
