const chapters = {
  lights: ['Light the station', 'Acenda a estação'],
  signals: ['Send a signal', 'Envie um sinal'],
  memory: ['Keep a message', 'Guarde uma mensagem'],
  machine: ['Wake the computer', 'Acorde o computador'],
  trail: ['Draw the way home', 'Desenhe o caminho de volta']
};

const references = {
  power: ['https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc', 'PhET circuit builder', 'Simulador de circuitos PhET'],
  gates: ['https://www.codehiddenlanguage.com/Chapter06/', 'Petzold’s switches and gates', 'Interruptores e portas lógicas, de Petzold'],
  relay: ['https://www.codehiddenlanguage.com/Chapter08/', 'Petzold’s relays and gates', 'Relés e portas lógicas, de Petzold'],
  bits: ['https://www.csunplugged.org/en/topics/binary-numbers/', 'CS Unplugged binary cards', 'Cartões binários do CS Unplugged'],
  adder: ['https://www.codehiddenlanguage.com/Chapter14/', 'Petzold’s interactive adders', 'Somadores interativos de Petzold'],
  latch: ['https://www.codehiddenlanguage.com/Chapter17/', 'Petzold’s feedback circuits', 'Circuitos de realimentação de Petzold'],
  ram: ['https://www.codehiddenlanguage.com/Chapter19/', 'Petzold’s interactive RAM', 'Memória RAM interativa de Petzold'],
  cpu: ['https://eater.net/8bit', 'Ben Eater’s breadboard computer', 'Computador em protoboard de Ben Eater'],
  route: ['https://www.csunplugged.org/en/topics/kidbots/', 'CS Unplugged Kidbots', 'Atividade Kidbots do CS Unplugged'],
  pixels: ['https://www.nand2tetris.org/project04', 'Nand to Tetris screen example', 'Exemplo de tela do Nand to Tetris'],
  primm: ['https://doi.org/10.1080/08993408.2019.1608781', 'PRIMM teaching routine', 'Método de ensino PRIMM']
};

const dialogue = {
  power: ['Aha, a gap! Think the light is waiting for us on the other side?', 'Opa, achei uma abertura! Será que a luz está só esperando a gente fechar o caminho?'],
  relay: ['Tico, press it again. I want to watch that little arm jump!', 'Tico, aperta de novo. Quero ver aquele bracinho saltar!'],
  gates: ['I’ll go first. Want to bet my key is enough?', 'Eu vou primeiro. Quer apostar que só a minha chave já dá?'],
  either: ['I’ll wait on this side. Will the same bell hear you over there?', 'Eu espero deste lado. Será que a mesma campainha vai ouvir você daí?'],
  invert: ['I’m great at glowing in the dark. Can this lamp learn my trick?', 'Eu adoro brilhar no escuro. Será que a lâmpada aprende meu truque?'],
  rules: ['I’ll check for darkness. You check for visitors. Let’s pass the answers along.', 'Eu confiro se escureceu. Você confere se tem visita. Depois juntamos as respostas.'],
  bits: ['I bet I can flash five without using five lamps!', 'Aposto que consigo piscar o cinco sem usar cinco lâmpadas!'],
  codes: ['You meant “come to the dock”? I counted five!', 'Você quis dizer «venha ao cais»? Eu contei cinco!'],
  adder: ['Two parcels on the floor! Quick, find me a crate.', 'Duas encomendas no chão! Rápido, arranje uma caixa pra mim.'],
  latch: ['I need both paws free. Can the flag stay up without me?', 'Preciso das duas patas livres. A bandeira fica no alto sem mim?'],
  memory: ['Uh-oh. Did I leave it behind door two or door three?', 'Ih! Será que deixei atrás da porta dois ou da três?'],
  storage: ['I want to try a new shape. First I’ll put this one somewhere safe.', 'Quero tentar uma forma nova. Primeiro vou guardar esta num lugar seguro.'],
  clock: ['One tap, one step. Ready? I’ll try not to get ahead of the beat.', 'Uma batida, um passo. Pronto? Vou tentar não me adiantar.'],
  route: ['Show me the whole route first. When you say forward, I go where my nose points.', 'Mostre o caminho inteiro primeiro. Quando você disser «avance», vou pra onde meu nariz aponta.'],
  instructions: ['Four bits fit through this slot. Which ones tell the machine what to do?', 'Quatro bits cabem nesta entrada. Quais dizem à máquina o que fazer?'],
  cpu: ['I work out 2 + 3 in my head before I say the answer out loud. Does the CPU do that too?', 'Eu faço 2 + 3 de cabeça antes de dizer a resposta. Será que a CPU também faz assim?'],
  branch: ['I’m watching for the moment we can skip ahead. Is it zero yet?', 'Estou de olho no momento de pular pra frente. Já chegou a zero?'],
  pixels: ['I have five in the machine. Why is the window still dark?', 'O cinco já está na máquina. Por que a janela ainda está escura?'],
  turtle: ['I know this route! I’ll follow it exactly as you type it.', 'Conheço esse caminho! Vou seguir exatamente o que você digitar.'],
  repeat: ['I’ve written the same turn four times. There has to be a quicker way!', 'Escrevi a mesma curva quatro vezes. Tem que ter um jeito mais rápido!'],
  capstone: ['Pause right there. Did the number move, or did the pixel light up?', 'Pare bem aí. O número mudou ou o pixel acendeu?']
};

// Each language entry follows the same order: trail label, title, mission,
// challenge, hint, then preparation, explanation, and an understanding check.
function lesson(id, chapter, character, reference, en, pt) {
  return {
    id, chapter, character,
    localize(language) {
      const brazil = language === 'pt-BR';
      const [name, title, intro, challenge, hint, prep, teach, check] = brazil ? pt : en;
      const [url, sourceEn, sourcePt] = references[reference];
      return { id, chapter, chapterName: chapters[chapter][Number(brazil)], character,
        name, title, intro, challenge, hint, prep, teach, check, quote: dialogue[id][Number(brazil)], source: [brazil ? sourcePt : sourceEn, url] };
    }
  };
}

export const lessons = [
  lesson('power', 'lights', 'Lumi', 'power', [
    'The dark station', 'Light the station lamp',
    'Lumi the firefly spots a dark signal station. Tico needs its lamp to find the dock. Can you close the path from the battery, through the bulb, and back?',
    'Make the bulb shine. Then take away the battery and see what happens.',
    'The bulb needs a battery and an unbroken loop. Try closing the switch first.',
    'Use the lab or an AA battery holder, a matching low-voltage bulb, wires, and a switch. Use only battery power.',
    'Trace the complete loop together. The moving dots represent conventional current. The battery supplies energy that the bulb turns partly into light.',
    'Ask the child to point to two places where opening the loop would turn the light off.'
  ], [
    'A estação escura', 'Acenda a lâmpada da estação',
    'Lumi, a vaga-lume, avistou uma estação de sinais apagada. Tico precisa da luz para achar o cais. Você consegue fechar o caminho da bateria até a lâmpada e de volta à bateria?',
    'Acenda a lâmpada. Depois desconecte a bateria e veja o que acontece.',
    'A lâmpada precisa de uma bateria e de um caminho sem interrupções. Experimente fechar o interruptor primeiro.',
    'Use o laboratório ou um suporte para pilhas AA, uma lâmpada compatível de baixa tensão, fios e um interruptor. Use apenas pilhas.',
    'Percorram juntos o circuito fechado. Os pontinhos em movimento representam a corrente convencional. A bateria fornece energia, e a lâmpada transforma parte dela em luz.',
    'Peça à criança que aponte dois lugares onde abrir o circuito apagaria a luz.'
  ]),
  lesson('relay', 'lights', 'Nori', 'relay', [
    'A button far away', 'Ring the bell from the dock',
    'Tico has to stay at the dock. His little button can send a signal to the station, where a separate battery powers the bell. See what moves when he presses it.',
    'Send a signal with the bell’s battery disconnected. Did the switch move? Did the bell ring?',
    'Look at the moving arm. The signal can move it even if the bell has no power.',
    'Look at the two circuits separately. Ask the child to follow the control wire first, then the bell wires.',
    'The relay is a switch moved by an electromagnet. Its coil and its switched circuit can have separate supplies. In chips, transistors usually play the role of electrically controlled switches.',
    'Ask which battery supplies the bell’s energy and which button starts the chain.'
  ], [
    'Um botão distante', 'Toque a campainha lá do cais',
    'Tico precisa ficar no cais. O botão dele manda um sinal à estação, onde outra bateria alimenta a campainha. Veja o que se move quando ele aperta o botão.',
    'Mande um sinal com a bateria da campainha desconectada. A chave se moveu? A campainha tocou?',
    'Observe o braço móvel. O sinal consegue movê-lo mesmo quando falta energia para a campainha.',
    'Olhem para os dois circuitos separadamente. Peça à criança que siga primeiro o fio de controle e depois os fios da campainha.',
    'O relé é um interruptor movido por um eletroímã. A bobina e o circuito acionado podem ter fontes de energia separadas. Nos chips, transistores normalmente fazem o papel de interruptores controlados por sinais elétricos.',
    'Pergunte qual bateria fornece energia à campainha e qual botão dá início à sequência.'
  ]),
  lesson('gates', 'lights', 'Lumi', 'gates', [
    'Both crew keys', 'Two keys open the gate',
    'Lumi and Tico have a key each. They agreed to open the dock gate only when both are there. Try the rule with one key, then with two.',
    'Test all four ways the keys can be turned. Find the only one that opens the gate.',
    'With one key turned, the other switch still leaves a gap in the path.',
    'Use two paper keys. Take one each. Before pressing Test, ask whether someone standing at the gate could get through.',
    'Reveal AND after testing the everyday rule. The matching circuit has two switches in series. The gate symbol summarizes what the circuit does with two inputs and one output.',
    'Give the child a case they have not just tried, such as only Tico’s key, and ask for a spoken prediction.'
  ], [
    'As duas chaves', 'Duas chaves abrem o portão',
    'Lumi e Tico têm uma chave cada. Combinaram abrir o portão do cais só quando os dois estiverem lá. Teste a regra primeiro com uma chave, depois com duas.',
    'Teste as quatro combinações de chaves. Descubra qual é a única que abre o portão.',
    'Com uma chave virada, o outro interruptor ainda deixa uma abertura no circuito.',
    'Façam duas chaves de papel. Cada pessoa fica com uma. Antes de tocar em Testar, pergunte se alguém conseguiria passar pelo portão.',
    'Apresente a porta E depois do teste da regra do cotidiano. O circuito equivalente tem dois interruptores em série. O símbolo resume o que o circuito faz com duas entradas e uma saída.',
    'Dê à criança um caso que ela ainda não acabou de testar, como só a chave do Tico, e peça uma previsão em voz alta.'
  ]),
  lesson('either', 'lights', 'Tico', 'gates', [
    'Either bell button', 'Give the bell two ways to ring',
    'There’s a bell button on each side of the dock. A visitor should get an answer from either side. What if two visitors press at once?',
    'Try one visitor, then two. Does the bell still ring when both press?',
    'Either button works by itself. Two pressed buttons also work.',
    'Put a paper button on each side of the room. Have one person represent the bell.',
    'OR includes the case where both inputs are on. In the physical model, switches in parallel make two possible current paths.',
    'Ask the learner how they would explain why both buttons still ring the bell.'
  ], [
    'Um botão de cada lado', 'Toque a campainha de dois jeitos',
    'Há um botão de cada lado do cais. Quem chegar pode tocar de qualquer lado. E se duas pessoas apertarem os botões ao mesmo tempo?',
    'Teste com um visitante, depois com dois. A campainha toca se apertarem juntos?',
    'Cada botão funciona sozinho. Os dois apertados também funcionam.',
    'Coloquem um botão de papel de cada lado do cômodo. Uma pessoa faz o papel da campainha.',
    'A porta OU inclui o caso em que as duas entradas estão ligadas. No circuito físico, interruptores em paralelo criam dois caminhos possíveis para a corrente.',
    'Peça à criança que explique por que apertar os dois botões também funciona.'
  ]),
  lesson('invert', 'lights', 'Lumi', 'relay', [
    'A night light', 'Turn on the night light',
    'The station has a sensor that says “it’s bright.” Lumi wants a lamp that lights up when it’s dark. Cover the sensor like a cloud covering the sun.',
    'Test the light with the sensor covered and uncovered. When does the lamp shine?',
    'The lamp should do the opposite of the sensor signal.',
    'Try the same prediction with a covered and uncovered flashlight, keeping the sensor and lamp separate as two roles.',
    'The control signal means “bright.” NOT produces the opposite bit. A real powered inverter can output high when its input is low. A lit output still needs a power supply.',
    'Ask what the sensor and lamp each show if the sun comes out.'
  ], [
    'Uma luz para a noite', 'Acenda a luz noturna',
    'A estação tem um sensor que diz «está claro». Lumi quer uma lâmpada que acenda quando escurecer. Cubra o sensor, como uma nuvem cobrindo o sol.',
    'Teste com o sensor coberto e descoberto. Quando a lâmpada acende?',
    'A lâmpada deve fazer o contrário do que o sinal do sensor indica.',
    'Façam a mesma previsão com uma lanterna coberta e descoberta. Tratem o sensor e a lâmpada como dois papéis separados.',
    'O sinal de controle quer dizer «está claro». A porta NÃO inverte o bit. Um inversor alimentado pode ter saída alta com entrada baixa. A saída ligada ainda precisa de energia.',
    'Pergunte o que o sensor e a lâmpada mostram quando o sol aparece.'
  ]),
  lesson('rules', 'lights', 'Nori', 'gates', [
    'Two rules together', 'Light the path only for visitors',
    'The night light now has company: a dock button. Tico wants the path lit when it is dark and someone presses the button.',
    'Test darkness with nobody there, then with a visitor. Find the only case that lights the path.',
    'First ask “is it dark?” Then check whether that answer and the button signal are both yes.',
    'Have one child answer “is it dark?” and pass a yes/no card to another child. The second child combines it with the visitor card.',
    'This is a composed rule: the output of NOT feeds AND, alongside the visitor signal. Follow the intermediate wire before interpreting the final output.',
    'Ask the child to explain why darkness by itself is insufficient and where the intermediate answer goes.'
  ], [
    'Duas regras juntas', 'Ilumine o caminho para visitas',
    'A luz noturna agora tem companhia: um botão no cais. Tico quer iluminar o caminho quando estiver escuro e alguém apertar o botão.',
    'Teste no escuro sem ninguém, depois com uma visita. Encontre o único caso que ilumina o caminho.',
    'Primeiro pergunte «está escuro?». Depois veja se essa resposta e o sinal do botão são ambos «sim».',
    'Uma criança responde «está escuro?» e passa um cartão de sim ou não à outra, que combina a resposta com o cartão de visitante.',
    'A saída da porta NÃO alimenta uma entrada da porta E. O botão do visitante alimenta a outra. Sigam o fio intermediário antes de interpretar o resultado final.',
    'Peça à criança que explique por que só escurecer não basta e para onde vai a resposta intermediária.'
  ]),
  lesson('bits', 'signals', 'Lumi', 'bits', [
    'Count in lights', 'Send a number to Tico',
    'Tico is too far away to hear Lumi. Their three lights have values 4, 2, and 1. He adds the values of the lights that are on.',
    'Send five. Then turn on just one more light to send seven.',
    'Five is 4 + 1. Which light is still off?',
    'Make cards with 4, 2, and 1 dots. Turn a card face down to hide its dots.',
    'A bit has two possible values. The place of each bit determines its contribution when the pattern is read as a binary number.',
    'Ask the child to send six and explain why the light worth 1 stays off.'
  ], [
    'Conte com luzes', 'Envie um número para Tico',
    'Tico está longe demais para ouvir Lumi. As três luzes valem 4, 2 e 1. Ele soma o valor das luzes acesas.',
    'Envie cinco. Depois acenda só mais uma luz para enviar sete.',
    'Cinco é 4 + 1. Qual luz ainda está apagada?',
    'Façam cartões com 4, 2 e 1 pontos. Virem um cartão para baixo para esconder seus pontos.',
    'Um bit tem dois valores possíveis. A posição do bit determina quanto ele vale quando o padrão é lido como número binário.',
    'Peça à criança para enviar seis e explicar por que a luz que vale 1 fica apagada.'
  ]),
  lesson('codes', 'signals', 'Tico', 'bits', [
    'A secret codebook', 'Read the same lights two ways',
    'Tico expects a number. Lumi thinks the same lights mean “come to the dock.” They need to agree on what the pattern means before sending it.',
    'Make 101. Read it as a number, then as a station message. Did any light change?',
    'The lights stayed the same. Switching the codebook changed how you read them.',
    'Invent a paper codebook with only a few three-bit station messages. Ask which person needs a copy.',
    'Bits do not tell the receiver how to interpret them. In later lessons the same bit patterns can represent an instruction, a number, or a pixel.',
    'Ask the child to create another codebook entry, then take turns sending and receiving it.'
  ], [
    'Um livro de códigos', 'Leia as mesmas luzes de dois jeitos',
    'Tico está esperando um número. Lumi acha que as mesmas luzes querem dizer «venha ao cais». Eles precisam combinar o significado do padrão antes de enviá-lo.',
    'Monte 101. Leia o padrão como número e depois como mensagem da estação. Alguma luz mudou?',
    'As luzes ficaram iguais. Trocar o livro de códigos mudou a leitura.',
    'Inventem um livro de códigos de papel com poucas mensagens de três bits. Pergunte quem precisa de uma cópia.',
    'Os bits por si só não indicam como devem ser lidos. Nas próximas lições, o mesmo padrão pode representar uma instrução, um número ou um pixel.',
    'Peça à criança que invente mais um código. Revezem-se enviando e recebendo a mensagem.'
  ]),
  lesson('adder', 'signals', 'Lumi', 'adder', [
    'Count the parcels', 'Trade two ones for a two',
    'Lumi and Tico each bring either zero or one parcel. When they have two, the station packs them in a crate. Count loose parcels and crates separately.',
    'Give each character one parcel. Why is there one crate and no loose parcel?',
    'The carry counts crates of two. The sum counts loose parcels.',
    'Use two counters and an empty cup. Put both counters in the cup to make one crate.',
    'The AND gate makes the carry when both inputs are 1. XOR makes the low bit when exactly one is 1. A full adder also accepts a carry from the previous column.',
    'Have the child explain the two columns using parcels before reading the binary 10.'
  ], [
    'Conte as encomendas', 'Troque duas unidades por um par',
    'Lumi e Tico trazem zero ou uma encomenda cada. Quando juntam duas, a estação põe as duas numa caixa. Conte separadamente as encomendas soltas e as caixas.',
    'Dê uma encomenda a cada personagem. Por que sobra uma caixa e nenhuma encomenda solta?',
    'O vai-um conta caixas com duas encomendas. A soma conta as encomendas soltas.',
    'Use duas fichas e um copo vazio. Ponham as duas fichas no copo para formar uma caixa.',
    'A porta E produz o vai-um quando as entradas valem 1. A porta OU exclusivo, ou XOR, produz o bit das unidades quando só uma entrada vale 1. O somador completo também recebe o vai-um da coluna anterior.',
    'Peça à criança que explique as duas colunas usando as encomendas antes de ler o número binário 10.'
  ]),
  lesson('latch', 'memory', 'Nori', 'latch', [
    'The flag stays up', 'Keep a flag up after letting go',
    'Tico wants a flag that stays up after he lets go of the button. He also needs a way to take it down when the delivery is done.',
    'Raise the flag, then release the button. Which control takes it down?',
    'The flag remembers the last raise or lower signal while it has power.',
    'Act out the first part with a paper flag. Tell the learner to keep holding the flag after the “raise” signal ends until they hear “lower.”',
    'Real latch circuitry can hold state through feedback. The output of one inverter feeds the other. The raise and lower controls model additional circuitry that sets that state.',
    'Ask the child to compare letting go with asking the latch to store a different bit.'
  ], [
    'A bandeira fica no alto', 'Deixe a bandeira erguida ao soltar',
    'Tico quer que a bandeira fique no alto mesmo depois que ele solte o botão. Também precisa baixá-la quando a entrega acabar.',
    'Erga a bandeira e solte o botão. Qual controle faz a bandeira baixar?',
    'A bandeira guarda o último comando de subir ou baixar enquanto tem energia.',
    'Encenem a atividade com uma bandeira de papel. A criança mantém a bandeira no alto depois de ouvir «subir», até ouvir «baixar».',
    'Um latch pode manter seu estado por realimentação. A saída de um inversor alimenta o outro. Os controles de subir e baixar representam circuitos extras que definem o estado.',
    'Peça à criança que compare soltar o botão com pedir ao latch para guardar outro bit.'
  ]),
  lesson('memory', 'memory', 'Lumi', 'ram', [
    'Number the lockers', 'Put a bit in the right locker',
    'One flag holds one bit. Lumi has four lockers, each with its own bit and door number. Pick a door before writing.',
    'Put a 1 in locker 2. Check locker 1, then go back. What stayed in locker 2?',
    'The address is the door number. The bit inside can be 0 or 1.',
    'Use four numbered envelopes with one paper bit in each. Ask the child to select an address before every read or write.',
    'The lab models selected writes into an array. Changing the input or selecting a different address does not overwrite any cell.',
    'Ask why locker 2 can store 1 even though its address is 2.'
  ], [
    'Numere os armários', 'Guarde um bit no armário certo',
    'Uma bandeira guarda um bit. Lumi tem quatro armários, cada um com seu bit e um número na porta. Escolha uma porta antes de gravar.',
    'Grave 1 no armário 2. Veja o armário 1 e volte. O que ficou no armário 2?',
    'O endereço é o número da porta. Dentro dela pode estar o bit 0 ou 1.',
    'Usem quatro envelopes numerados, com um bit de papel em cada. Peça à criança que escolha o endereço antes de ler ou gravar.',
    'O laboratório representa gravações em posições selecionadas de uma memória. Alterar a entrada ou selecionar outro endereço não sobrescreve nenhuma posição.',
    'Pergunte por que o armário 2 pode guardar 1 mesmo tendo endereço 2.'
  ]),
  lesson('storage', 'memory', 'Tico', 'ram', [
    'When the lights go out', 'Save the station drawing',
    'A storm is coming. Tico has a drawing on his workbench and a flash copy in the drawer. The station also has startup instructions in ROM.',
    'Edit the drawing, save a copy, then edit it again. Turn the machine off and back on. Before loading the copy, look at RAM, ROM, and flash. What do you see in each one? Now load the saved copy. What changed in RAM?',
    'The workbench is RAM. The drawer is flash. The second edit only reached the workbench.',
    'Use a sheet for RAM, a second sheet for saved flash, and a printed startup card for ROM.',
    'Main RAM typically uses DRAM, which stores charge that needs refreshing. ROM here is fixed and survives power loss. Flash is persistent and rewritable. Modern firmware can live in flash.',
    'Ask the learner to name what survived and whether each surviving thing can be changed.'
  ], [
    'Quando a energia cai', 'Salve o desenho da estação',
    'Uma tempestade está chegando. Tico tem um desenho na bancada e pode guardar uma cópia na memória flash. A estação também tem instruções de partida na ROM.',
    'Edite o desenho, salve uma cópia e edite de novo. Desligue e religue a máquina. Antes de carregar a cópia, olhe a RAM, a ROM e a memória flash. O que aparece em cada uma? Agora carregue a cópia salva. O que mudou na RAM?',
    'A bancada é a RAM. A gaveta é a memória flash. A segunda edição ficou só na bancada.',
    'Use uma folha para a RAM, outra para a cópia salva na memória flash e um cartão impresso com as instruções da ROM.',
    'A memória principal normalmente usa DRAM, que guarda carga elétrica e precisa ser atualizada periodicamente. A ROM desta lição é fixa e retém os dados sem energia. A memória flash também retém dados e pode ser regravada. Firmware moderno pode ficar em flash.',
    'Peça à criança que diga o que sobreviveu e se cada item que ficou pode ser alterado.'
  ]),
  lesson('clock', 'machine', 'Lumi', 'cpu', [
    'A beat for the machine', 'Move one tick at a time',
    'Lumi taps a bell to keep the station crew in time. Each tap tells the counter when to take its next step. A hold button gives the crew time to check a number.',
    'Tap twice. Turn on Hold and tap again. Does the tick happen? Does the counter change?',
    'The tick is the signal to check. Hold tells the counter to keep its current value.',
    'Clap slowly and let the child flip a card on each clap. Use a second person to signal “hold” before a clap.',
    'In this model an active clock edge updates clocked state if the counter is enabled. The clock coordinates when work happens. The counter’s circuitry determines what changes.',
    'Ask what changes when a tick arrives during Hold and when the next enabled tick arrives.'
  ], [
    'O ritmo da máquina', 'Avance ao ritmo do relógio',
    'Lumi toca um sino para coordenar a equipe da estação. Cada toque diz ao contador quando dar o próximo passo. Um botão de pausa dá tempo de conferir o número.',
    'Dê dois pulsos. Ative Segurar e dê outro pulso. O pulso aconteceu? O contador mudou?',
    'O pulso diz quando conferir. Segurar manda o contador manter o valor atual.',
    'Bata palmas devagar e deixe a criança virar um cartão a cada palma. Outra pessoa pode sinalizar «segure» antes de uma palma.',
    'Neste modelo, uma borda ativa do relógio atualiza o estado se o contador estiver habilitado. O relógio coordena quando agir. O circuito do contador determina o que muda.',
    'Pergunte o que acontece quando chega um pulso durante a pausa e quando chega o primeiro pulso com o contador liberado.'
  ]),
  lesson('route', 'machine', 'Tico', 'route', [
    'Give Tico directions', 'Plan a delivery before moving',
    'Tico has to bring a parcel to the marked square. He follows one direction at a time. Write a little route using the buttons, then walk through it with him.',
    'Get Tico to the parcel marker using three moves and one turn. Then change only the turn and walk again. When does his nose point a different way? When is he on a different square?',
    'From the starting square, move forward twice, turn right, then move forward once.',
    'Put a toy on a grid. One person plans the route and the other moves the toy exactly as directed. Keep the planned route visible.',
    'This activity separates planning from execution. Forward moves relative to the turtle’s heading. A turn changes the heading while the position stays the same.',
    'Ask the child to predict which square comes next, then swap roles.'
  ], [
    'Oriente Tico', 'Planeje a entrega antes de sair',
    'Tico precisa levar uma encomenda até o quadrado marcado. Ele segue uma instrução de cada vez. Monte um caminho com os botões e percorra com ele.',
    'Leve Tico até a marca usando três avanços e uma curva. Depois, troque só a curva e percorra de novo. Quando o nariz dele aponta para outro lado? Quando a casa fica diferente?',
    'Da saída, avance duas vezes, vire à direita e avance mais uma vez.',
    'Ponham um brinquedo sobre uma grade. Uma pessoa planeja o caminho e a outra move o brinquedo exatamente como foi pedido. Deixem o plano à vista.',
    'A atividade separa planejamento e execução. Avançar depende da direção do personagem. Virar muda a direção, mantendo a posição.',
    'Peça à criança que preveja a próxima casa. Depois troquem os papéis.'
  ]),
  lesson('instructions', 'machine', 'Nori', 'bits', [
    'A machine’s codebook', 'Send an instruction in bits',
    'The station machine accepts an instruction as two bits followed by two more bits. The first pair says what to do. The second pair can tell it which number to use.',
    'Make a machine word that loads 2. Then make one that adds 1. What changed in the accumulator?',
    'Use 00 for LOAD and 01 for ADD. Put 10 at the end for the number 2.',
    'Make a four-card word with a gap after the first two cards. Read the instruction and its number separately.',
    'This four-bit teaching format splits opcode and operand. OUT and STOP ignore the second pair. The lab decodes the word and runs it on the same machine class as the CPU lessons.',
    'Show the bits 01 10 and ask the learner to say “add two” and predict its effect from a known accumulator value.'
  ], [
    'O código da máquina', 'Envie uma instrução em bits',
    'A máquina da estação recebe uma instrução em dois bits seguidos de mais dois bits. O primeiro par diz o que fazer. O segundo pode dizer qual número usar.',
    'Monte uma instrução que carregue 2. Depois monte outra que some 1. O que mudou no acumulador?',
    'Use 00 para CARREGAR e 01 para SOMAR. Coloque 10 no final para o número 2.',
    'Montem uma palavra de quatro cartões com um espaço depois do segundo. Leiam separadamente a instrução e o número.',
    'O formato didático de quatro bits separa operação e operando. SAÍDA e PARE ignoram o segundo par. O laboratório decodifica a palavra e a roda na mesma classe de máquina das lições de CPU.',
    'Mostre 01 10 e peça à criança que diga «some dois» e preveja o efeito a partir de um valor conhecido no acumulador.'
  ]),
  lesson('cpu', 'machine', 'Tico', 'cpu', [
    'Fetch, read, do', 'Follow the CPU through a program',
    'The CPU fetches an instruction from the list, works out what it means, then carries it out. It keeps the number it is working with in the accumulator.',
    'Tap “Step phase” three times. In which phase does the accumulator change? Then use “Step instruction” until the program stops. Does the output show the answer as soon as the CPU adds?',
    'After the CPU adds, look for the answer in “Accumulator”, “RAM[0]” and “Output” after each step.',
    'Write “take a step” on a card. Ask the child to pick it up, explain the instruction, then take the step. When did their feet move?',
    'The three phases model fetch, decode, execute. This CPU advances the program counter during fetch. LOAD, ADD, STORE, and OUT have distinct effects you can trace.',
    'Ask after ADD where the result lives and what still has to happen for it to appear in RAM and at the output.'
  ], [
    'Busque, entenda, faça', 'Acompanhe a CPU durante um programa',
    'A CPU busca uma instrução na lista, entende o que ela pede e faz a tarefa. O acumulador é onde a CPU guarda o número que está usando.',
    'Toque três vezes em “Passo de fase”. Em qual fase o acumulador muda? Depois, use “Passo de instrução” até o fim. A resposta aparece na saída assim que a CPU soma?',
    'Depois da soma, procure a resposta nos quadros “Acumulador”, “RAM[0]” e “Saída” a cada passo.',
    'Escreva “dê um passo” em um cartão. Peça à criança que pegue o cartão, explique o que ele pede e só então dê o passo. Em que momento os pés saíram do lugar?',
    'As três fases representam busca, decodificação e execução. Neste modelo, o contador de programa avança na busca. CARREGAR, SOMAR, GRAVAR e SAÍDA têm efeitos diferentes que podem ser acompanhados.',
    'Depois de SOMAR, pergunte onde está o resultado e o que ainda falta para aparecer na RAM e na saída.'
  ]),
  lesson('branch', 'machine', 'Lumi', 'cpu', [
    'Skip or go back', 'Let the CPU choose its next line',
    'The station sends a short countdown. It keeps going back to the same instruction until the counter reaches zero. Watch the next address to find the loop.',
    'Start at three. Before executing IF ZERO, look at the accumulator and predict the next address. Find one jump backward and one forward. Try starting at zero.',
    'The backward jump always goes to 1. The forward jump to STOP happens only when the accumulator is zero.',
    'Number cards for the countdown program. Use a token for the next address and counters for the accumulator.',
    'The unconditional jump assigns the program counter. The conditional jump assigns it only when the accumulator is zero. The countdown decrements before returning to the test.',
    'Ask what happens with a starting value of zero. The code should skip straight to STOP on its first test.'
  ], [
    'Pule ou volte', 'Deixe a CPU escolher a próxima linha',
    'A estação envia uma contagem regressiva. A máquina volta à mesma instrução até o contador chegar a zero. Observe o próximo endereço para achar a repetição.',
    'Comece em três. Antes de executar SE ZERO, olhe o acumulador e tente prever o próximo endereço. Encontre um salto para trás e um para a frente. Tente começar em zero.',
    'O salto para trás sempre vai para 1. O salto para PARE só acontece quando o acumulador vale zero.',
    'Numere cartões com o programa da contagem. Use uma ficha para indicar o próximo endereço e contadores para marcar o acumulador.',
    'O salto incondicional altera o contador de programa. O salto condicional faz isso só se o acumulador valer zero. A contagem diminui antes de voltar ao teste.',
    'Pergunte o que acontece se a contagem começar em zero. No primeiro teste, o programa deve saltar direto para PARE.'
  ]),
  lesson('pixels', 'machine', 'Tico', 'pixels', [
    'Draw with bits', 'Send the CPU result to a screen',
    'Tico wants the window to show the station signal. In this display, a 1 lights a square and a 0 leaves it dark. See when the signal appears on the display.',
    'If you see “Use 2 + 3”, click it. Otherwise, click “Reset”. Click “Step instruction” twice and compare the accumulator with the screen. Which of the three rightmost pixels will light up on the next step? Step once more to check. Then click “Use 2 + 4” and make another prediction after two steps.',
    'Five is 101 and six is 110. The display updates at OUT, after ADD.',
    'Lay out eight cards as pixels. Let the child predict the pattern before stepping the output instruction.',
    'The small screen reads an output register. Larger images can be held in display memory. Ordinary programs write values via hardware interfaces rather than switching individual LEDs by hand.',
    'Ask which instruction changes the accumulator and which one changes the display.'
  ], [
    'Desenhe com bits', 'Envie o resultado da CPU à tela',
    'Tico quer mostrar o sinal da estação na janela. Nesta tela, o bit 1 acende um quadrado e o bit 0 o deixa apagado. Veja em que momento o sinal aparece.',
    'Se aparecer “Usar 2 + 3”, clique nele. Caso contrário, clique em “Reiniciar”. Clique duas vezes em “Passo de instrução” e compare o acumulador com a tela. Quais dos três pixels da direita vão acender no próximo passo? Dê mais um passo para conferir. Depois, clique em “Usar 2 + 4” e faça outra previsão após dois passos.',
    'Cinco é 101 e seis é 110. A tela muda no comando SAÍDA, depois de SOMAR.',
    'Coloque oito cartões em linha para representar os pixels. Peça à criança para prever o padrão antes de executar a instrução de saída.',
    'A telinha lê um registrador de saída. Imagens maiores podem ser guardadas na memória de vídeo. Programas escrevem valores por interfaces de hardware em vez de acender LEDs manualmente.',
    'Pergunte qual instrução muda o acumulador e qual muda a tela.'
  ]),
  lesson('turtle', 'trail', 'Tico', 'route', [
    'Type the route', 'Write Tico’s first text program',
    'Remember the route you planned for Tico? Type the directions this time. The machine turns your words into instructions, and the display keeps a trail.',
    'Run the program. Change FORWARD 2 to FORWARD 3. Load it and run it again. Choose “Compare drawings”. Where does Tico turn now?',
    'Load the new text before stepping. A turn changes where Tico looks, but leaves him on his square.',
    'Act out the starter program on paper first. Invite the child to change only one number before trying something new.',
    'The Logo-like language translates text into the tiny CPU’s instructions. Forward plots every entered cell. The grid wraps at its edges.',
    'Ask the child to compare Step command to one move on a paper route.'
  ], [
    'Digite o caminho', 'Escreva o primeiro programa de Tico',
    'Lembra do caminho que você planejou para Tico? Agora digite as ordens. A máquina transforma suas palavras em instruções, e a tela guarda o rastro.',
    'Rode o programa. Troque AVANCE 2 por AVANCE 3. Carregue e rode de novo. Toque em “Comparar desenhos”. Onde Tico vira agora?',
    'Carregue o texto novo antes de avançar. Uma curva muda para onde Tico olha, mas ele fica na mesma casa.',
    'Encenem primeiro o programa inicial no papel. Convide a criança a mudar apenas um número antes de tentar outra coisa.',
    'A linguagem inspirada em Logo traduz o texto para instruções da CPU didática. Avançar marca cada casa visitada. A grade continua do lado oposto nas bordas.',
    'Peça à criança que compare o botão Passo de comando a um movimento no caminho de papel.'
  ]),
  lesson('repeat', 'trail', 'Lumi', 'primm', [
    'Repeat a pattern', 'Draw a square with one rule',
    'Lumi sees the same two commands on all four sides of her map. Tell Tico to repeat those commands so you can change every side at once.',
    'Run the program to draw a square. Change the distance after FORWARD. Load it and run it again. Choose “Compare drawings”. Did all four sides change?',
    'Each side is one forward move and one right turn. Four turns of 90° bring Tico back to his starting direction.',
    'Walk the first side on a grid. Ask the child what two commands would have to happen again on every side.',
    'This language expands a bounded REPEAT while loading the program. The earlier countdown repeats by checking and jumping during execution. Both express repetition at different levels.',
    'Ask the learner what changing the repeat count to three leaves unfinished.'
  ], [
    'Repita um padrão', 'Desenhe um quadrado com uma regra',
    'Lumi vê os mesmos dois comandos nos quatro lados do mapa. Peça a Tico para repeti-los. Assim, uma mudança pode alterar todos os lados de uma vez.',
    'Rode o programa para desenhar um quadrado. Mude a distância depois de AVANCE. Carregue e rode de novo. Toque em “Comparar desenhos”. Os quatro lados mudaram?',
    'Cada lado tem um avanço e uma curva à direita. Quatro curvas de 90° devolvem Tico à direção inicial.',
    'Percorram o primeiro lado da grade. Pergunte quais dois comandos precisam acontecer de novo em cada lado.',
    'Esta linguagem expande REPITA quando carrega o programa. Já a contagem regressiva anterior repete por meio de um teste e de saltos durante a execução. São dois níveis diferentes de representar repetição.',
    'Pergunte o que fica por terminar se o número de repetições cair para três.'
  ]),
  lesson('capstone', 'trail', 'Nori', 'primm', [
    'Open the machine', 'Follow one move to the screen',
    'Tico is ready to reopen the station. Design a trail home, then pick one move and follow it from words to CPU instructions, memory, and pixels.',
    'Load FORWARD 1. Step one CPU instruction at a time. When does Tico’s stored position change? When does the display add a pixel?',
    'STORE changes the position in RAM. PLOT changes the display. They happen at different steps.',
    'Start with one move. Compare Step command and Step instruction from the same starting state.',
    'The same CPU model runs the earlier arithmetic and countdown lessons. Its directional additions and pixel instruction keep the teaching example small.',
    'Ask the child to describe one step from each layer, then design and debug a trail of their own.'
  ], [
    'Abra a máquina', 'Siga um movimento até a tela',
    'Tico está pronto para reabrir a estação. Desenhe um caminho de volta, escolha um movimento e siga-o das palavras até as instruções da CPU, a memória e os pixels.',
    'Carregue AVANCE 1. Execute uma instrução da CPU por vez. Quando muda a posição guardada do Tico? Quando a tela ganha um pixel?',
    'GRAVAR muda a posição na RAM. MARCAR muda a tela. Isso acontece em passos diferentes.',
    'Comecem com um movimento. A partir do mesmo estado inicial, comparem Passo de comando e Passo de instrução.',
    'O mesmo modelo de CPU roda as lições anteriores de aritmética e contagem. As adições de direção e a instrução de pixel deixam o exemplo didático menor.',
    'Peça à criança que descreva um passo de cada camada e depois invente e teste seu próprio caminho.'
  ])
];
