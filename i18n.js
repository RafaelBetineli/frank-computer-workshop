const translations = new Map(`
Computer Workshop|Oficina do Computador
Skip to lesson|Pular para a lição
Language|Idioma
Grown-up guide|Guia para adultos
Teacher & parent notes|Para famílias e educadores
Close guide|Fechar guia
The signal station|A estação de sinais
Bring the station back to life.|Coloque a estação de volta em funcionamento.
Help Lumi, Tico, and Nori fix a dark station. Start with a battery and finish with a program that draws the way home.|Ajude Lumi, Tico e Nori a consertar uma estação apagada. Comece com uma bateria e termine com um programa que desenha o caminho de volta.
Start experimenting|Começar a explorar
Course lessons|Lições do curso
Your lesson trail|Sua trilha de lições
{done} of {total} lessons complete|{done} de {total} lições concluídas
complete|concluída
Lesson {now} / {total}|Lição {now} / {total}
Before you start|Antes de começar
What to explain|O que explicar
Check for understanding|Como saber se a criança entendeu
How to teach the course|Como conduzir o curso
Try 20–30 minutes for ages 8–11. For younger learners, try shorter visits and help with typing. Let children point, draw, act out the steps, or explain aloud.|Experimente sessões de 20 a 30 minutos para crianças de 8 a 11 anos. Com as menores, faça sessões mais curtas e ajude na digitação. Deixe que apontem, desenhem, encenem os passos ou expliquem em voz alta.
Start with the story problem. Ask the child to predict what happens, try a case, and explain the result in their own words. Open the circuit view together once they can describe the rule.|Comece pelo problema da história. Peça à criança que faça uma previsão, teste um caso e explique o resultado com as próprias palavras. Abram juntos a visão do circuito quando ela já conseguir descrever a regra.
Research on predicting and tracing code|Pesquisa sobre previsão e acompanhamento de código
Adjacent lessons|Lições vizinhas
Previous|Anterior
Next lesson|Próxima lição
Lesson complete|Lição concluída
Mark complete|Marcar como concluída
Lesson challenge|Desafio da lição
Try this|Experimente
Show a hint|Ver uma dica
Turn on JavaScript to run the interactive labs.|Ative o JavaScript para usar os laboratórios interativos.
Lumi the firefly|Lumi, a vaga-lume
Tico the turtle|Tico, o jabuti
Nori the otter|Nori, a lontra
Circuit playground|Laboratório de circuitos
Relay bell|Campainha com relé
Dock gate|Portão do cais
Dock bell|Campainha do cais
Night light|Luz noturna
Path light|Luz do caminho
Binary light board|Painel de luzes binárias
Signal codebook|Livro de códigos
Parcel counter|Contador de encomendas
Flag controller|Controle da bandeira
Memory lockers|Armários da memória
Power-cycle test bench|Bancada de energia e memória
Counter clock|Relógio do contador
Delivery route|Caminho da entrega
Instruction decoder|Decodificador de instruções
Single-step computer|Computador passo a passo
Countdown loop|Contagem regressiva
Pixel output machine|Máquina de pixels
Text programming desk|Mesa de programação
Turtle and CPU inspector|Inspetor do Tico e da CPU
Close switch|Fechar interruptor
Open switch|Abrir interruptor
Disconnect battery|Desconectar bateria
Connect battery|Conectar bateria
The loop is complete. The bulb is lit!|O caminho está fechado. A lâmpada acendeu!
Switch open. The bulb is dark.|Interruptor aberto. A lâmpada está apagada.
Battery disconnected. The bulb is dark.|Bateria desconectada. A lâmpada está apagada.
Circuit status: switch {switchState}, battery {batteryState}, bulb {bulbState}.|Estado do circuito: interruptor {switchState}, bateria {batteryState}, lâmpada {bulbState}.
closed|fechado
open|aberto
connected|conectada
disconnected|desconectada
lit|acesa
dark|apagada
SWITCH|INTERRUPTOR
BULB|LÂMPADA
BATTERY|BATERIA
AND|E
OR|OU
NOT|NÃO
OUTPUT|SAÍDA
Gate {gate}. A is {a}. Output is {result}.|Porta {gate}. A vale {a}. A saída vale {result}.
Powered latch feedback. Q is {bit}, and the opposite signal is {opposite}.|Realimentação do latch energizado. Q vale {bit}, e o sinal oposto vale {opposite}.
NOT Q|NÃO Q
Turtle at column {x}, row {y}, facing {heading}. Marked cells: {cells}.|Tico na coluna {x}, linha {y}, de frente para {heading}. Casas marcadas: {cells}.
Current square is painted.|A casa atual está pintada.
Current square is not painted.|A casa atual não está pintada.
Current square is marked.|A casa atual está marcada.
Current square is not marked.|A casa atual não está marcada.
East|Leste
South|Sul
West|Oeste
North|Norte
Half-adder. A is {a}, B is {b}, carry is {carry}, and sum is {sum}.|Meio somador. A vale {a}, B vale {b}, o vai-um vale {carry} e a soma vale {sum}.
CARRY|VAI-UM
SUM|SOMA
Teaching CPU signal map. {message}|Mapa didático de sinais da CPU. {message}
PROGRAM|PROGRAMA
CONTROL|CONTROLE
REGISTER|REGISTRADOR
ADDER / ALU|SOMADOR / ULA
DISPLAY|TELA
{weight} light|Luz que vale {weight}
Number|Número
Station message|Mensagem da estação
One pattern, two ways to read it|Um padrão, dois jeitos de ler
Number from the lit places|Número formado pelas luzes acesas
{weight}s place|Vale {weight}
{bits} in binary = {number} in decimal|{bits} em binário = {number} em decimal
Pattern {bits}. The lit places add up to {number}.|Padrão {bits}. Os valores acesos somam {number}.
Meet at the dock|Venha ao cais
Wait at the station|Espere na estação
Bring a lantern|Traga uma lanterna
Dock is clear|O cais está livre
No message in this codebook|Este código não tem mensagem
Signal {bits}: {message}.|Sinal {bits}: {message}.
Tap Lumi or Tico.|Toque em Lumi ou Tico.
{name} has one loose parcel.|{name} tem uma encomenda solta.
Both parcels are in one crate!|Duas encomendas na mesma caixa!
Crates|Caixas
Loose parcels|Encomendas soltas
Peek at the adder|Veja o somador por dentro
{a} + {b} = {total} → {bits} in binary|{a} + {b} = {total} → {bits} em binário
Raise flag|Erguer bandeira
Release button|Soltar botão
Lower flag|Baixar bandeira
Flag up|Bandeira no alto
Flag down|Bandeira abaixada
Peek at the feedback circuit|Veja o circuito com realimentação
Button released. The flag still holds its state.|Botão solto. A bandeira mantém a posição.
The flag is {state}. Let go or choose the other signal.|A bandeira está {state}. Solte o botão ou escolha o outro sinal.
raised|erguida
lowered|abaixada
Address {address}|Endereço {address}
Input: {bit}|Entrada: {bit}
Write bit|Gravar bit
RAM cells|Posições da RAM
Reading address {address}. Stored bit: {bit}.|Lendo o endereço {address}. Bit guardado: {bit}.
Input changed to {input}. Address {address} still stores {bit}.|A entrada mudou para {input}. O endereço {address} ainda guarda {bit}.
Wrote {bit} to address {address}.|Gravou {bit} no endereço {address}.
Edit drawing|Editar desenho
Save copy|Salvar cópia
Load saved copy|Carregar cópia salva
Switch off|Desligar
Switch on|Ligar
Power is on|Energia ligada
Power is off|Energia desligada
Working RAM|RAM de trabalho
Startup ROM|ROM de partida
Saved flash|Cópia em flash
Empty|Vazia
START|INICIAR
You drew {drawing} in working RAM.|Você desenhou {drawing} na RAM de trabalho.
Saved {drawing} to flash.|Salvou {drawing} na memória flash.
Loaded {drawing} from flash into working RAM.|Carregou {drawing} da flash para a RAM de trabalho.
The machine read START from ROM. Working RAM is empty.|A máquina leu INICIAR da ROM. A RAM de trabalho está vazia.
Power is off. The working drawing is gone.|A energia está desligada. O desenho da bancada sumiu.
Edit a drawing, then decide whether to save it.|Edite um desenho e decida se quer salvá-lo.
8 output pixels|8 pixels de saída
Output bit pattern {bits}|Padrão de bits da saída: {bits}
Program memory|Memória de programa
Next address|Próximo endereço
Accumulator|Acumulador
Inside the CPU|Dentro da CPU
Output|Saída
RAM[2] · Heading|RAM[2] · Direção
Accumulator bits: {bits}|Bits do acumulador: {bits}
Step instruction|Passo de instrução
Step phase|Passo de fase
Reset|Reiniciar
Use 2 + 4|Usar 2 + 4
Use 2 + 3|Usar 2 + 3
Next phase: {phase}|Próxima fase: {phase}
Fetch|Busca
Decode|Decodificação
Execute|Execução
Stopped|Parou
Your program|Seu programa
Load program|Carregar programa
Compare drawings|Comparar desenhos
Before|Antes
Now|Agora
Previous drawing: {cells} marked cells, {shared} in common.|Desenho anterior: {cells} casas marcadas, {shared} em comum.
Loaded source|Código carregado
Step command|Passo de comando
Run|Rodar
Pause|Pausar
Forward|Avançar
Right turn|Virar à direita
Left turn|Virar à esquerda
FORWARD 1–30 · RIGHT or LEFT 90|AVANCE 1–30 · DIREITA ou ESQUERDA 90
FORWARD 1–30 · RIGHT or LEFT 90 · REPEAT 4 [ … ]|AVANCE 1–30 · DIREITA ou ESQUERDA 90 · REPITA 4 [ … ]
Column|Coluna
Stored position|Posição na RAM
Painted cells|Casas pintadas
Column {x}, row {y}|Coluna {x}, linha {y}
This cell was already painted.|Esta casa já estava pintada.
The CPU reads Tico’s column from RAM[0]. He’s in column {n}.|A CPU lê a coluna de Tico na RAM[0]. Ele está na coluna {n}.
The CPU reads Tico’s row from RAM[1]. He’s in row {n}.|A CPU lê a linha de Tico na RAM[1]. Ele está na linha {n}.
The CPU worked out the next column, {n}. Tico is still in column {old}.|A CPU calculou que a próxima coluna é a {n}. Tico ainda está na coluna {old}.
The CPU worked out the next row, {n}. Tico is still in row {old}.|A CPU calculou que a próxima linha é a {n}. Tico ainda está na linha {old}.
Tico is moving up or down, so the column stays at {n}.|O passo é na vertical. A coluna continua sendo a {n}.
Tico is moving sideways, so the row stays at {n}.|O passo é para o lado. A linha continua sendo a {n}.
The CPU saved {n} in RAM[0]. Tico moved from column {old} to column {n}. Is his new square painted yet?|A CPU guardou {n} na RAM[0]. Tico passou da coluna {old} para a {n}. A nova casa já está pintada?
The CPU saved {n} in RAM[1]. Tico moved from row {old} to row {n}. Is his new square painted yet?|A CPU guardou {n} na RAM[1]. Tico passou da linha {old} para a {n}. A nova casa já está pintada?
The CPU saved {n} in RAM[0] again. Tico stayed in the same column.|A CPU guardou {n} de novo na RAM[0]. Tico ficou na mesma coluna.
The CPU saved {n} in RAM[1] again. Tico stayed in the same row.|A CPU guardou {n} de novo na RAM[1]. Tico ficou na mesma linha.
The screen painted Tico’s square. He stayed in column {x}, row {y}.|A tela pintou a casa de Tico. Ele continuou na coluna {x}, linha {y}.
Tico is facing {heading}.|Tico está olhando para o {heading}.
Tico turned to face {heading} without changing squares.|Tico virou para o {heading} sem sair da casa.
Row|Linha
Facing|Direção
Program edited. Press Load program to use your changes.|Programa editado. Use Carregar programa para aplicar as mudanças.
Restore loaded text|Voltar ao texto carregado
The loaded text is restored.|O texto carregado foi restaurado.
Program loaded. Choose Step command or Run.|Programa carregado. Escolha Passo de comando ou Rodar.
Program loaded. Try Step instruction.|Programa carregado. Experimente Passo de instrução.
The previous program is still loaded.|O programa anterior continua carregado.
Paused.|Em pausa.
Ready to fetch the first instruction.|Pronto para buscar a primeira instrução.
The accumulator starts at {acc}. Watch it as you step.|O acumulador começa em {acc}. Acompanhe esse número a cada toque.
The CPU read the instruction on line {line}. The accumulator still holds {acc}.|A CPU leu a instrução da linha {line}. O acumulador continua em {acc}.
The CPU will put {value} in the accumulator.|A CPU vai colocar o número {value} no acumulador.
The accumulator changed from {previous} to {acc}.|O acumulador passou de {previous} para {acc}.
The CPU will add {acc} and {value}.|A CPU vai somar {acc} e {value}.
{previous} + {value} = {acc}. The accumulator holds {acc} and the output still shows {out}.|{previous} + {value} = {acc}. O acumulador já guarda {acc} e a saída ainda mostra {out}.
The CPU will copy {acc} to slot {value} in RAM.|A CPU vai copiar o número {acc} para a posição {value} da RAM.
Both the accumulator and RAM[{value}] now hold {acc}.|Agora o número {acc} está no acumulador e na RAM[{value}].
The CPU will send {acc} to the output.|A CPU vai enviar o número {acc} para a saída.
The output now shows {out}.|A saída agora mostra {out}.
This instruction tells the CPU to stop.|Esta instrução pede que a CPU pare.
The program is over. The CPU worked out the answer before it showed {out} on the output.|O programa terminou. A CPU fez a conta e só depois mostrou {out} na saída.
Fetched {instruction} from program memory.|Buscou {instruction} na memória de programa.
Decoded {instruction}. Ready to execute.|Decodificou {instruction}. Pronto para executar.
Loaded {value} into the accumulator.|Carregou {value} no acumulador.
Accumulator now holds {value}.|O acumulador agora guarda {value}.
Copied RAM[{address}] into the accumulator.|Copiou RAM[{address}] para o acumulador.
Copied {value} into RAM[{address}].|Copiou {value} para RAM[{address}].
Added {delta} to the coordinate, wrapping at the grid edge.|Somou {delta} à coordenada. Na borda, a grade continua do outro lado.
Wrapped the heading to {heading}.|Ajustou a direção para {heading}.
Copied {value} into the output register.|Copiou {value} para o registrador de saída.
Wrote a 1 at display pixel ({x}, {y}).|Gravou 1 no pixel ({x}, {y}) da tela.
Program finished.|O programa terminou.
Jumped to address {address}.|Saltou para o endereço {address}.
The accumulator is not zero. Continue to the next address.|O acumulador não vale zero. Siga para o próximo endereço.
LOAD|CARREGAR
ADD|SOMAR
STORE|GRAVAR
READ|LER
OUT|SAÍDA
STOP|PARE
PLOT|MARCAR
JUMP|SALTE
IF ZERO, JUMP|SE ZERO, SALTE
WRAP|AJUSTAR
Keep the program under 4,000 characters.|Use menos de 4.000 caracteres no programa.
Type a command, such as {example}.|Digite um comando, como {example}.
Line {line} needs a whole number from 0 to {max}.|A linha {line} precisa de um número inteiro de 0 a {max}.
Line {line} needs a turn in multiples of 90 degrees.|A linha {line} precisa de uma curva em múltiplos de 90 graus.
Use at most six nested repeat commands.|Use no máximo seis comandos de repetição um dentro do outro.
Add [ after the repeat count on line {line}.|Coloque [ depois da quantidade de repetições na linha {line}.
Unknown command on line {line}. Try {commands}.|Comando desconhecido na linha {line}. Tente {commands}.
Add ] to finish the repeat command.|Coloque ] para terminar o comando de repetição.
This program is too long after repeating. Try fewer steps or repeats.|O programa ficou comprido demais após repetir. Tente menos passos ou repetições.
Dock button|Botão no cais
Toggle bell battery|Alternar bateria da campainha
Press dock button|Apertar botão no cais
Release dock button|Soltar botão no cais
Switch moved. The bell rings!|A chave se moveu. A campainha toca!
Switch moved. The bell has no battery.|A chave se moveu. A campainha está sem bateria.
The control signal is off. The bell switch is open.|O sinal de controle está desligado. A chave da campainha está aberta.
Control circuit|Circuito de controle
Bell circuit|Circuito da campainha
Magnet|Eletroímã
Lumi’s key|Chave da Lumi
Tico’s key|Chave do Tico
Left button|Botão da esquerda
Right button|Botão da direita
Bright sensor|Sensor de claridade
Visitor button|Botão da visita
Turn Lumi’s key|Virar chave da Lumi
Turn Tico’s key|Virar chave do Tico
Cover sensor|Cobrir sensor
Uncover sensor|Descobrir sensor
Test this case|Testar este caso
Make a prediction, then test your case.|Faça uma previsão e teste este caso.
The dock gate opens.|O portão do cais abriu.
The dock gate stays shut.|O portão do cais ficou fechado.
The bell rings!|A campainha tocou!
The bell stays quiet.|A campainha ficou em silêncio.
The light shines.|A luz acendeu.
The light stays dark.|A luz ficou apagada.
Awaiting test|À espera do teste
Cases you tested|Casos que você testou
{tested} of {total} cases tested|{tested} de {total} casos testados
On|Ligado
Off|Desligado
Yes|Sim
No|Não
Look inside the circuit|Veja o circuito por dentro
Both keys complete the same path. Engineers call this AND.|As duas chaves fecham o mesmo caminho. Essa é a regra da porta E.
Either switch completes its own path. Engineers call this OR.|Cada interruptor pode fechar seu caminho. Essa é a regra da porta OU.
The lamp does the opposite of the bright signal. Engineers call this NOT.|A lâmpada faz o contrário do sinal de claridade. Essa é a regra da porta NÃO.
First NOT turns bright into dark. Then AND checks for darkness and the visitor.|Primeiro a porta NÃO inverte o sinal de claridade. Depois a porta E verifica se está escuro e se há uma visita.
Dark signal|Sinal de escuro
Gate open|Portão aberto
Gate shut|Portão fechado
Ring|Toca
Quiet|Em silêncio
Tap the bell|Dar um pulso
Hold counter|Segurar contador
Clock ticks|Pulsos do relógio
Counter|Contador
The tick arrived, but Hold kept the number at {number}.|O pulso chegou, mas Segurar manteve o número em {number}.
Hold is on. The next tick will not change the counter.|Contador segurado. O próximo pulso não muda o número.
Hold is off. The next tick will count again.|Contador solto. O próximo pulso volta a contar.
One tick moved the counter to {number}.|Um pulso mudou o contador para {number}.
Tap the bell to send one clock tick.|Dê um pulso para enviar uma batida do relógio.
Plan a few moves first, then walk the route.|Planeje alguns movimentos e depois percorra o caminho.
Forward one|Avançar uma casa
Walk next step|Executar próximo passo
Start route again|Recomeçar caminho
Clear route|Limpar caminho
Remove last move|Remover último movimento
Counter bits|Bits do contador
Your route|Seu caminho
Parcel marker at column {x}, row {y}.|Marca da entrega na coluna {x}, linha {y}.
The delivery arrived at the marked square!|A entrega chegou à casa marcada!
Route added. Can you predict where Tico will end up?|Instrução adicionada. Você consegue prever onde Tico vai parar?
Choose a move to change.|Escolha um movimento para trocar.
Change step {number}: {move}|Trocar passo {number}: {move}
Change only step {number}|Troque só o passo {number}
Changed move|Movimento trocado
Choose a different move for step {number}.|Escolha outro movimento para o passo {number}.
Keep this move|Manter este movimento
The route stayed the same.|O caminho continuou igual.
Only one move changed. Walk the route again and compare each step.|Só um movimento mudou. Percorra o caminho de novo e compare cada passo.
Walk the route again and compare each step.|Percorra o caminho de novo e compare cada passo.
Compare step {number}|Compare o passo {number}
Tico reached different squares.|Tico chegou a casas diferentes.
Same move, different squares.|Mesmo movimento, casas diferentes.
Same square, different direction.|Mesma casa, direção diferente.
Same square, same direction.|Mesma casa, mesma direção.
Tico is at column {x}, row {y}. Facing {heading}.|Tico está na coluna {x}, linha {y}. Olhando para {heading}.
Tico missed the marker. Change a move or start again.|Tico não chegou à marca. Troque um movimento ou recomece.
Bit {number}|Bit {number}
Send to the machine|Enviar para a máquina
Operation|Operação
Operand|Operando
Ignored|Ignorado
Instruction word|Palavra de instrução
Turn the bits to choose an instruction and its number.|Mude os bits para escolher a instrução e o número.
Reset the machine before sending another word.|Reinicie a máquina antes de enviar outra palavra.
Starting count: {value}|Contagem inicial: {value}
From|De
To|Para
{from} → {to}. JUMP always goes back to the test. The accumulator is {acc}.|{from} → {to}. SALTE sempre volta ao teste. O acumulador vale {acc}.
{from} → {to}. The accumulator is {acc}, not zero. No jump.|{from} → {to}. O acumulador vale {acc}, não é zero. Não saltou.
{from} → {to}. The accumulator is zero. Jump to STOP without writing to the output, which still shows {out}.|{from} → {to}. O acumulador vale zero. Salta para PARE sem gravar na saída, que ainda mostra {out}.
Station gate test: {state}.|Teste do portão da estação: {state}.
Dock bell test: {state}.|Teste da campainha do cais: {state}.
Lamp test: {state}.|Teste da lâmpada: {state}.
Two switches in one path.|Dois interruptores no mesmo caminho.
Two paths, one switch on each path.|Dois caminhos, com um interruptor em cada.
Workbench|Bancada
Build your signal machine.|Monte sua máquina de sinais.
Lumi, Tico, and Nori have an empty workbench. Fit a lamp, add switches and memory, then program the machine you built.|Lumi, Tico e Nori têm uma bancada vazia. Encaixe uma lâmpada, acrescente interruptores e memória e programe a máquina que você montou.
Open your workbench|Abrir sua bancada
Skip to activity|Pular para a atividade
Part {part} of {total}|Peça {part} de {total}
{built} of {total} parts fitted|{built} de {total} peças encaixadas
Battery & lamp|Bateria e lâmpada
Switch board|Painel de interruptores
Memory drawer|Gaveta de memória
Clock & CPU|Relógio e CPU
Drawing screen|Tela de desenho
Fit the battery and lamp. Turn on the power, then close the lamp switch to see the loop working.|Encaixe a bateria e a lâmpada. Ligue a energia e feche o interruptor para ver o circuito funcionar.
Fit the switch board where the lamp switch used to decide. Try a rule and find one input that turns the lamp on and one that keeps it off.|Encaixe o painel no controle da lâmpada. Experimente uma regra e encontre uma combinação que acenda a lâmpada e outra que a deixe apagada.
Fit the memory drawer. Capture the current signal, then change the switches. Watch the number in RAM stay put.|Encaixe a gaveta de memória. Capture o sinal atual e mude os interruptores. Veja o número na RAM ficar no lugar.
Fit the CPU. Load the number from RAM and tap the clock until the CPU reads it, adds one, and sends it to the display.|Encaixe a CPU. Pegue o número da RAM e dê pulsos no relógio até a CPU ler o número, somar um e mandar o resultado à tela.
Light the way for the ferry. Run the starter program twice with different signals. Where does Tico turn each time? How far does he go after the turn?|Ilumine o caminho da balsa. Rode o programa inicial com dois sinais diferentes. Onde o Tico vira em cada desenho? Quantas casas ele anda depois de virar?
Our lamp can shine! What else could decide when to light it?|Nossa lâmpada acendeu! O que mais poderia decidir quando acendê-la?
I can make the lamp obey a rule. Can we keep a copy of the signal before I touch another switch?|Posso fazer a lâmpada seguir uma regra. Dá para guardar uma cópia do sinal antes que eu mexa em outro interruptor?
The number stayed put when the switches moved. Now we can give that number to the CPU.|O número ficou no lugar quando os interruptores mudaram. Agora podemos entregar esse número à CPU.
The CPU changed the number. I want to use the result to tell Tico how far to walk.|A CPU mudou o número. Quero usar o resultado para dizer ao Tico até onde ele deve andar.
This is the machine we built! What changes in the drawing if you start with a different signal?|É a máquina que a gente montou! O que muda no desenho se você começar com outro sinal?
Fit {part}|Encaixar peça: {part}
Move the part onto its socket, or tap to fit.|Arraste a peça até o encaixe ou toque para encaixar.
Try it on the board|Teste na placa
Part fitted|Peça encaixada
Part tested|Peça testada
Unplug latest part|Desconectar última peça
Reconnect part|Reconectar a peça
Latest part unplugged for comparison.|Última peça desconectada para comparar.
Next part|Próxima peça
Machine built!|Máquina montada!
Before this part|Antes desta peça
You could turn the lamp on by closing one switch.|Você podia acender a lâmpada fechando um interruptor.
You could choose a signal with switches and make the lamp follow a rule.|Você podia escolher um sinal nos interruptores e fazer a lâmpada seguir uma regra.
You could keep a number even after the switches changed.|Você podia guardar um número mesmo depois que os interruptores mudassem.
You could put a number on the display by stepping the CPU.|Você podia colocar um número na tela executando a CPU passo a passo.
What you can do now|O que você pode fazer agora
Light a lamp with a powered loop.|Acender uma lâmpada fechando um circuito com energia.
Make the same lamp obey a rule and send a three-bit signal.|Fazer a mesma lâmpada seguir uma regra e enviar um sinal de três bits.
Hold a signal in RAM while the switches change. Try saving it to flash before cutting the power.|Guardar um sinal na RAM enquanto os interruptores mudam. Experimente salvá-lo na memória flash antes de desligar.
Use instructions to change a number held in RAM.|Usar instruções para transformar um número guardado na RAM.
Use the CPU’s number to draw a trail. Change the switches, capture a new number, run the CPU, and draw again.|Usar o número da CPU para desenhar um caminho. Mude os interruptores, capture outro número, execute a CPU e desenhe de novo.
Socket empty|Encaixe vazio
Lamp is lit|Lâmpada acesa
Lamp is dark|Lâmpada apagada
Lamp switch|Interruptor da lâmpada
Turn power on|Ligar a energia
Turn power off|Desligar a energia
Close lamp switch|Fechar interruptor da lâmpada
Open lamp switch|Abrir interruptor da lâmpada
Live signal|Sinal atual
Switch worth {weight}|Interruptor que vale {weight}
Lamp rule|Regra da lâmpada
Both A and B|A e B juntos
A or B, or both|A ou B, ou ambos
When A is off|Quando A está desligado
A and B control the lamp. All three switches make the signal.|A e B controlam a lâmpada. Os três interruptores formam o sinal.
Only A controls the lamp. All three switches make the signal.|Só A controla a lâmpada. Os três interruptores formam o sinal.
Capture signal in RAM|Capturar sinal na RAM
Save RAM to flash|Salvar RAM na memória flash
Restore flash into RAM|Restaurar da flash para a RAM
Previous saved signal|Sinal salvo
RAM keeps this number when the switches move.|A RAM mantém esse número quando os interruptores mudam.
Load number from RAM|Pegar número da RAM
Tap clock once|Dar um pulso no relógio
CPU input|Entrada da CPU
CPU output|Saída da CPU
Next instruction|Próxima instrução
The CPU adds one to the captured number and sends the result.|A CPU soma um ao número capturado e envia o resultado.
Load from CPU output|Carregar com a saída da CPU
Step a drawing command|Executar um comando de desenho
Step a drawing instruction|Executar uma instrução de desenho
Signal in drawing RAM|Sinal na RAM do desenho
Waiting for a CPU output|À espera de um resultado da CPU
A command can use the signal as its distance.|Um comando pode usar o sinal como distância.
Draft saved. Load it to try it with the current CPU output.|Rascunho salvo. Carregue-o para testar com a saída atual da CPU.
Practice this part|Explore esta peça
Explore the other practice labs|Explore os outros laboratórios
Back to your machine|De volta à sua máquina
A lab to help with your build|Um laboratório para ajudar na montagem
The workbench keeps the same machine as the learner adds each part. The practice labs give close-up views of individual ideas.|A bancada mantém a mesma máquina enquanto a criança acrescenta cada peça. Os laboratórios mostram de perto como cada ideia funciona.
Let the learner predict what changes after a part is fitted. Use the unplug control to compare with the previous version. The lamp, bits, memory, and CPU output are linked on the board.|Peça à criança que preveja o que muda ao encaixar uma peça. Desconecte a última peça para comparar com a versão anterior. A lâmpada, os bits, a memória e a saída da CPU estão ligados na placa.
In this teaching model, the drawing screen receives the arithmetic result in its signal cell when you load a program. The clock button advances one CPU instruction at a time.|Neste modelo didático, a tela de desenho recebe o resultado da conta na posição do sinal quando você carrega um programa. O botão do relógio avança uma instrução da CPU por vez.
Machine state is saved on this browser. Switching off the simulated power clears RAM, the CPU output, and the screen. Parts, saved flash, and the typed program stay.|A máquina fica salva neste navegador. Desligar a energia simulada limpa a RAM, a saída da CPU e a tela. As peças, a cópia em flash e o programa digitado ficam.
Your Glowbox|Sua Caixa-Luz
Catch the first spark|Capture a primeira faísca
Teach the Glowbox a spell|Ensine um feitiço à Caixa-Luz
Bottle a signal|Guarde um sinal no frasco
Wake the clockwork|Acorde a engrenagem
Draw a trail of starlight|Desenhe um rastro de estrelas
Move the turn|Mude a curva de lugar
I turned sooner!|Virei mais cedo!
I turned later!|Virei mais tarde!
☆ Before|☆ Antes
★ Now|★ Agora
Steps before the turn: {signal}. Steps after: 2.|Casas antes da curva: {signal}. Casas depois: 2.
My signal is {signal}. Count the stars from the green circle to my turn!|Recebi o sinal {signal}. Vou sair do círculo verde. Conte as estrelas até a curva!
The first command used my signal. Tap “Send Tico” to turn right.|O primeiro comando usou o sinal. Toque em “Mande o Tico” para eu virar à direita.
I turned without moving forward. Look at the 2 in the last command and tap “Send Tico”.|Virei sem sair do lugar. Veja o 2 no último comando e toque em “Mande o Tico”.
Can you make me turn in a different spot? Change the signal and keep the same program.|Consegue me fazer virar em outro lugar? Troque o sinal sem mexer no programa.
The outlines show my old path. With {now} instead of {old}, will I turn sooner or later?|As estrelas vazadas mostram meu caminho anterior. Com o sinal {now} no lugar do {old}, vou virar antes ou depois?
Here’s my new corner! Tap “Send Tico” to turn right.|Minha curva agora é aqui! Toque em “Mande o Tico” para eu virar à direita.
Look at the last command. How many steps will I take after the turn?|Olhe o último comando. Quantas casas vou andar depois da curva?
Now compare the trails. Did the part after the turn change too?|Compare os rastros. O trecho depois da curva também mudou de tamanho?
The first command uses the signal. The last one says 2, so I took 2 steps both times!|O primeiro comando usa o sinal. No último está escrito 2. Por isso andei 2 casas nas duas vezes!
Tico’s program|Programa do Tico
Edit|Editar
Up next|A seguir
Just ran|Feito
In progress|Em curso
Instruction just run: {instruction}|Instrução executada agora: {instruction}
The last ferry|A última balsa
Glowbox|Caixa-Luz
Next chapter|Próximo capítulo
The ferry is home!|A balsa chegou em casa!
Open the Glowbox|Abra a Caixa-Luz
Field guide|Guia de campo
Wake the sparkstone|Acenda a pedra de faísca
Open the lever|Abra a alavanca
Pull the lever|Puxe a alavanca
Catch the signal|Capture o sinal
Jar|Frasco
Clockwork|Engrenagem
Tap the gear|Toque na engrenagem
Feed the clockwork|Alimente a engrenagem
Read|Ler
Add one|Somar um
Send|Enviar
Signal received by Tico|Sinal recebido por Tico
Available signal|Sinal disponível
Try another signal|Experimentar outro sinal
I’m still drawing! Tap “Send Tico” to finish my trail.|Ainda estou desenhando! Toque em “Mande o Tico” para completar meu rastro.
Leave guide|Sair da orientação
End comparison|Encerrar comparação
☆ Previous signal|☆ Sinal anterior
★ Signal received by Tico|★ Sinal recebido por Tico
Compare trails|Comparar rastros
Last time we used {before}. Flip a key to make a different number.|Da outra vez usamos {before}. Mude uma chave para formar outro número.
Last time we used {before}. Tap the jar to catch {now}, or try another key.|Antes usamos {before}. Toque no frasco para guardar o {now} ou mude outra chave.
The jar holds {ram}. Feed the clockwork.|O frasco guardou o {ram}. Agora alimente a engrenagem.
Tap the gear to read the number in the jar.|Toque na engrenagem para ler o número do frasco.
What is {ram} plus one? Tap the gear to find out.|Quanto é {ram} mais um? Toque na engrenagem para conferir.
We got {sum}! Tap the gear to send it.|Deu {sum}! Toque na engrenagem para enviar.
I still have {old}. Load the trail to give me {now}.|Ainda estou com o {old}. Carregue o rastro para me passar o {now}.
Last time I got {old}. Now I got {now}. Will I go farther this time?|Antes recebi {old}. Agora recebi {now}. Será que vou andar mais ou menos casas?
Time to turn! Watch where I point when you tap Send Tico.|Hora de virar! Toque em “Mande o Tico” e veja para onde vou apontar.
I turned! Will the new signal change this stretch too?|Virei! Será que o novo sinal muda este trecho também?
I got {signal}! Tap Send Tico to try the first command.|Recebi o {signal}! Toque em “Mande o Tico” para testar o primeiro comando.
I got {signal}, but this program does not use it. Tap Send Tico to see.|Recebi o {signal}, mas este programa não usa o sinal. Toque em “Mande o Tico” para ver.
What will my next command do? Tap Send Tico to find out.|O que será que vou fazer agora? Toque em “Mande o Tico” para descobrir.
Ready! Tap Compare trails to see my previous drawing too.|Pronto! Toque em “Comparar rastros” para ver meu desenho anterior também.
Compare the two trails. What changed? What stayed the same?|Compare os dois rastros. O que mudou? O que ficou igual?
Send Tico|Mande o Tico
Load the trail|Carregue o rastro
Edit Tico’s program|Edite o programa do Tico
The lighthouse went out. The last ferry is still out there! Can you plug in our sparkstone?|O farol apagou. A última balsa ainda está lá fora! Você consegue encaixar nossa pedra de faísca?
There! One little light. Let’s teach it when to shine.|Pronto! Uma luzinha. Vamos ensinar a ela quando brilhar.
I found three keys! Which ones control the lamp?|Achei três chaves! Quais controlam a lâmpada?
I brought a moon jar. Catch the signal, then wiggle a key. Will the number stay inside?|Trouxe um frasco lunar. Capture o sinal e mexa numa chave. Será que o número fica lá dentro?
It stayed! Now the machine can use that number even if we touch the keys.|Ficou! Agora a máquina pode usar esse número mesmo se mexermos nas chaves.
I’ve wound the clockwork. Give it the number from the jar and tap the gear, one beat at a time.|Dei corda na engrenagem. Dê a ela o número do frasco e toque uma vez de cada vez.
The clockwork sent a new number. Tico can use it to lay a trail!|A engrenagem enviou um número novo. Tico pode usá-lo para traçar um caminho!
The ferry needs a path of stars. Fit the screen so I can draw it!|A balsa precisa de um caminho de estrelas. Encaixe a tela para eu desenhar!
Look! The ferry can see our stars. What if you send me a different number?|Olha! A balsa já consegue ver nossas estrelas. E se você me mandar um número diferente?
I pulled out the last part. See what our machine can still do?|Tirei a última peça. Veja o que nossa máquina ainda consegue fazer.
Sparkstone’s in! Press it to wake the machine.|A pedra de faísca entrou! Aperte para acordar a máquina.
Now pull the little lever. Can you bring the lighthouse back?|Agora puxe a alavanquinha. Você consegue reacender o farol?
Try A and B. Is one enough to light the lamp?|Experimente A e B. Uma só já acende a lâmpada?
{key} is on. What if you turn on {other} too?|A chave {key} está ligada. E se você ligar {other} também?
Can you light the lamp with just A or just B?|Dá para acender a lâmpada só com A ou só com B?
Turn off both A and B. What happens to the light?|Desligue A e B. O que acontece com a luz?
What happens if you turn A off?|O que acontece se você desligar A?
The lamp is on. Try turning A on.|A luz está acesa. Experimente ligar A.
The lamp is on! Try C. What changes?|A luz está acesa! Mexa em C. O que muda?
The number changed, but the light stayed on! Shall we save the signal?|O número mudou e a luz continuou acesa! Vamos guardar o sinal?
Tap the jar to catch the number you see.|Toque no frasco para capturar o número que você está vendo.
Now try a different key. The number in the jar should stay put.|Agora mexa em outra chave. O número dentro do frasco deve ficar onde está.
We need a number in the jar first. Catch one with the keys.|Primeiro precisamos de um número no frasco. Capture um com as chaves.
Tap the gear. Watch the number as it gets read, changed, and sent.|Toque na engrenagem. Veja o número ser lido, alterado e enviado.
Copy the number from the jar into the clockwork.|Copie o número do frasco para a engrenagem.
Our lights went out! Fill the jar, then run the clockwork again.|Nossas luzes apagaram! Encha o frasco e ligue a engrenagem de novo.
Send Tico forward. Count the stars behind him!|Mande Tico avançar. Conte as estrelas atrás dele!
Let’s light the way for the ferry! Load the trail to give me the number {signal} from the clockwork.|Vamos iluminar o caminho da balsa! Carregue o rastro para eu receber o número {signal} da engrenagem.
Start a fresh adventure|Começar outra aventura
Start over? This clears the Glowbox, its program, lesson drafts, and completed lessons on this device.|Recomeçar? Isso apaga a Caixa-Luz, seu programa, os rascunhos e as lições concluídas neste dispositivo.
Close the Glowbox|Fechar a Caixa-Luz
Inside the Glowbox|Dentro da Caixa-Luz
`.trim().split('\n').map(line => line.split('|')));

const commands = {
  en: { forward: 'FORWARD', right: 'RIGHT', left: 'LEFT', repeat: 'REPEAT', signal: 'SIGNAL' },
  'pt-BR': { forward: 'AVANCE', right: 'DIREITA', left: 'ESQUERDA', repeat: 'REPITA', signal: 'SINAL' }
};

let currentLanguage = 'en';

export const getLanguage = () => currentLanguage;
export const words = (language = currentLanguage) => commands[language];

export function setLanguage(language) {
  currentLanguage = language === 'pt-BR' ? 'pt-BR' : 'en';
}

export function t(message, values = {}) {
  const text = currentLanguage === 'pt-BR' ? translations.get(message) ?? message : message;
  return text.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
}
