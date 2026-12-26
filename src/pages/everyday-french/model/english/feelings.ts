import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'feelings',
  line(
    'Use “I am” or “I’m” to say how you feel. Ask “How are you?” or “Are you OK?” Look at the faces and choose a feeling.',
    'Чтобы сказать, как вы себя чувствуете, начните с «I am» или «I’m». Спросите «How are you?» или «Are you OK?». Посмотрите на лица и выберите, что чувствует человек.',
    'Pour dire comment vous vous sentez, utilisez « I am » ou « I’m ». Demandez « How are you? » ou « Are you OK? ». Observez les visages et choisissez le mot qui convient.',
    'Sag mit „I am“ oder „I’m“, wie du dich fühlst. Frag „How are you?“ oder „Are you OK?“. Schau dir die Gesichter an und wähle das passende Gefühl.',
    'Usa «I am» o «I’m» para decir cómo te sientes. Pregunta «How are you?» o «Are you OK?». Mira las caras y elige la palabra que mejor describa cada una.',
    'Use «I am» ou «I’m» para dizer como se sente. Pergunte «How are you?» ou «Are you OK?». Observe as caras e escolha a palavra que melhor descreve cada uma.',
    'Usa «I am» o «I’m» per dire come ti senti. Chiedi «How are you?» o «Are you OK?». Guarda i volti e scegli la parola che descrive come si sente ciascuna persona.'
  ),
  [
    {
      title: 'A present',
      term: line('happy', 'счастливый', 'heureux', 'glücklich', 'feliz', 'feliz', 'felice'),
      turns: [
        line(
          'Do you like your gift?',
          'Тебе нравится подарок?',
          'Ton cadeau te plaît ?',
          'Gefällt dir dein Geschenk?',
          '¿Te gusta tu regalo?',
          'Gostas do teu presente?',
          'Ti piace il regalo?'
        ),
        line(
          'Yes! I’m so [happy]!',
          'Да! Я так рад!',
          'Oui ! Je suis tellement heureux !',
          'Ja! Ich bin so glücklich!',
          '¡Sí! ¡Estoy muy feliz!',
          'Sim! Estou tão feliz!',
          'Sì! Sono così felice!'
        ),
        line(
          'I’m glad you like it.',
          'Как хорошо, что тебе нравится.',
          'Ça me fait plaisir que ça te plaise.',
          'Schön, dass es dir gefällt.',
          'Me alegro de que te guste.',
          'Ainda bem que gostas.',
          'Mi fa piacere che ti piaccia.'
        ),
      ],
      alternatives: ['sad', 'angry'],
      picture: 'happy',
    },
    {
      title: 'A goodbye',
      term: line('sad', 'грустный', 'triste', 'traurig', 'triste', 'triste', 'triste'),
      turns: [
        line(
          'Why are you crying?',
          'Почему ты плачешь?',
          'Pourquoi tu pleures ?',
          'Warum weinst du?',
          '¿Por qué lloras?',
          'Porque estás a chorar?',
          'Perché piangi?'
        ),
        line(
          'I’m [sad]. I miss my friend.',
          'Мне грустно. Я скучаю по подруге.',
          'Je suis triste. Mon amie me manque.',
          'Ich bin traurig. Meine Freundin fehlt mir.',
          'Estoy triste. Echo de menos a mi amiga.',
          'Estou triste. Tenho saudades da minha amiga.',
          'Sono triste. Mi manca la mia amica.'
        ),
        line(
          'Let’s call her.',
          'Давай ей позвоним.',
          'On l’appelle ?',
          'Rufen wir sie an.',
          'Vamos a llamarla.',
          'Vamos ligar-lhe.',
          'Chiamiamola.'
        ),
      ],
      alternatives: ['happy', 'hot'],
      picture: 'sad',
    },
    {
      title: 'A broken toy',
      term: line('angry', 'сердитый', 'en colère', 'wütend', 'enfadado', 'zangado', 'arrabbiato'),
      turns: [
        line(
          'Why are you shouting?',
          'Почему ты кричишь?',
          'Pourquoi tu cries ?',
          'Warum schreist du?',
          '¿Por qué gritas?',
          'Porque estás a gritar?',
          'Perché urli?'
        ),
        line(
          'I’m [angry]. He broke my toy!',
          'Я злюсь. Он сломал мою игрушку!',
          'Je suis en colère. Il a cassé mon jouet !',
          'Ich bin wütend. Er hat mein Spielzeug kaputt gemacht!',
          'Estoy enfadado. ¡Ha roto mi juguete!',
          'Estou zangado. Ele partiu o meu brinquedo!',
          'Sono arrabbiato. Ha rotto il mio giocattolo!'
        ),
        line(
          'Let’s fix it together.',
          'Давай починим её вместе.',
          'On va le réparer ensemble.',
          'Lass es uns zusammen reparieren.',
          'Vamos a arreglarlo juntos.',
          'Vamos arranjá-lo juntos.',
          'Aggiustiamolo insieme.'
        ),
      ],
      alternatives: ['cold', 'hungry'],
      picture: 'angry',
    },
    {
      title: 'After a run',
      term: line(
        'thirsty',
        'хочется пить',
        'avoir soif',
        'durstig',
        'tener sed',
        'ter sede',
        'avere sete'
      ),
      turns: [
        line(
          'Do you want some water?',
          'Хочешь воды?',
          'Tu veux de l’eau ?',
          'Möchtest du Wasser?',
          '¿Quieres agua?',
          'Queres água?',
          'Vuoi dell’acqua?'
        ),
        line(
          'Yes, I’m [thirsty].',
          'Да, я хочу пить.',
          'Oui, j’ai soif.',
          'Ja, ich habe Durst.',
          'Sí, tengo sed.',
          'Sim, tenho sede.',
          'Sì, ho sete.'
        ),
        line(
          'Here’s a glass of water.',
          'Вот стакан воды.',
          'Tiens, un verre d’eau.',
          'Hier ist ein Glas Wasser.',
          'Aquí tienes un vaso de agua.',
          'Aqui tens um copo de água.',
          'Ecco un bicchiere d’acqua.'
        ),
      ],
      alternatives: ['bored', 'cold'],
      picture: 'thirsty',
    },
    {
      title: 'In the sun',
      term: line('hot', 'жарко', 'avoir chaud', 'heiß', 'tener calor', 'ter calor', 'avere caldo'),
      turns: [
        line(
          'Why are you in the shade?',
          'Почему ты в тени?',
          'Pourquoi tu es à l’ombre ?',
          'Warum bist du im Schatten?',
          '¿Por qué estás a la sombra?',
          'Porque estás à sombra?',
          'Perché sei all’ombra?'
        ),
        line(
          'I’m [hot]. It’s sunny today.',
          'Мне жарко. Сегодня солнечно.',
          'J’ai chaud. Il y a du soleil aujourd’hui.',
          'Mir ist heiß. Heute scheint die Sonne.',
          'Tengo calor. Hoy hace sol.',
          'Tenho calor. Hoje está sol.',
          'Ho caldo. Oggi c’è il sole.'
        ),
        line(
          'Let’s stay in the shade.',
          'Давай останемся в тени.',
          'Restons à l’ombre.',
          'Bleiben wir im Schatten.',
          'Quedémonos a la sombra.',
          'Vamos ficar à sombra.',
          'Restiamo all’ombra.'
        ),
      ],
      alternatives: ['cold', 'sad'],
      picture: 'hot',
    },
    {
      title: 'Before lunch',
      term: line(
        'hungry',
        'голодный',
        'avoir faim',
        'hungrig',
        'tener hambre',
        'ter fome',
        'avere fame'
      ),
      turns: [
        line(
          'Do you want a sandwich?',
          'Хочешь бутерброд?',
          'Tu veux un sandwich ?',
          'Möchtest du ein Sandwich?',
          '¿Quieres un bocadillo?',
          'Queres uma sandes?',
          'Vuoi un panino?'
        ),
        line(
          'Yes, I’m [hungry].',
          'Да, я голоден.',
          'Oui, j’ai faim.',
          'Ja, ich habe Hunger.',
          'Sí, tengo hambre.',
          'Sim, tenho fome.',
          'Sì, ho fame.'
        ),
        line(
          'Here’s a cheese sandwich.',
          'Вот бутерброд с сыром.',
          'Tiens, un sandwich au fromage.',
          'Hier ist ein Käsesandwich.',
          'Aquí tienes un bocadillo de queso.',
          'Aqui tens uma sandes de queijo.',
          'Ecco un panino al formaggio.'
        ),
      ],
      alternatives: ['thirsty', 'angry'],
      picture: 'hungry',
    },
    {
      title: 'Bedtime',
      term: line('tired', 'уставший', 'fatigué', 'müde', 'cansado', 'cansado', 'stanco'),
      turns: [
        line(
          'Why are you in bed?',
          'Почему ты в постели?',
          'Pourquoi tu es au lit ?',
          'Warum liegst du im Bett?',
          '¿Por qué estás en la cama?',
          'Porque estás na cama?',
          'Perché sei a letto?'
        ),
        line(
          'I’m [tired]. I need sleep.',
          'Я устал. Мне нужно поспать.',
          'Je suis fatigué. J’ai besoin de dormir.',
          'Ich bin müde. Ich muss schlafen.',
          'Estoy cansado. Necesito dormir.',
          'Estou cansado. Preciso de dormir.',
          'Sono stanco. Ho bisogno di dormire.'
        ),
        line(
          'Good night, then!',
          'Тогда спокойной ночи!',
          'Alors, bonne nuit !',
          'Dann gute Nacht!',
          '¡Pues buenas noches!',
          'Então, boa noite!',
          'Allora buonanotte!'
        ),
      ],
      alternatives: ['angry', 'hungry'],
      picture: 'tired',
    },
    {
      title: 'A busy day',
      term: line(
        'stressed',
        'в состоянии стресса',
        'stressé',
        'gestresst',
        'estresado',
        'sob tensão',
        'stressato'
      ),
      turns: [
        line(
          'Are you OK?',
          'У тебя всё в порядке?',
          'Ça va ?',
          'Alles in Ordnung bei dir?',
          '¿Estás bien?',
          'Estás bem?',
          'Stai bene?'
        ),
        line(
          'I’m [stressed]. I have too much work.',
          'Я на нервах. У меня слишком много работы.',
          'Je suis stressé. J’ai trop de travail.',
          'Ich bin gestresst. Ich habe zu viel Arbeit.',
          'Estoy estresado. Tengo demasiado trabajo.',
          'Estou sob tensão. Tenho demasiado trabalho.',
          'Sono stressato. Ho troppo lavoro.'
        ),
        line(
          'I can help you with it.',
          'Я могу тебе помочь.',
          'Je peux t’aider.',
          'Ich kann dir dabei helfen.',
          'Puedo ayudarte con eso.',
          'Posso ajudar-te com isso.',
          'Posso darti una mano.'
        ),
      ],
      alternatives: ['cold', 'bored'],
      picture: 'stressed',
    },
    {
      title: 'In winter',
      term: line(
        'cold',
        'холодно',
        'avoir froid',
        'kalt',
        'tener frío',
        'ter frio',
        'avere freddo'
      ),
      turns: [
        line(
          'Why are you shaking?',
          'Почему ты дрожишь?',
          'Pourquoi tu trembles ?',
          'Warum zitterst du?',
          '¿Por qué tiemblas?',
          'Porque estás a tremer?',
          'Perché tremi?'
        ),
        line(
          'I’m [cold]. It’s snowing.',
          'Мне холодно. Идёт снег.',
          'J’ai froid. Il neige.',
          'Mir ist kalt. Es schneit.',
          'Tengo frío. Está nevando.',
          'Tenho frio. Está a nevar.',
          'Ho freddo. Nevica.'
        ),
        line(
          'Here’s a warm coat.',
          'Вот тёплое пальто.',
          'Tiens, un manteau bien chaud.',
          'Hier ist ein warmer Mantel.',
          'Aquí tienes un abrigo calentito.',
          'Aqui tens um casaco quentinho.',
          'Ecco un cappotto caldo.'
        ),
      ],
      alternatives: ['hot', 'bored'],
      picture: 'cold',
    },
    {
      title: 'A long wait',
      term: line(
        'bored',
        'скучно',
        's’ennuyer',
        'gelangweilt',
        'aburrido',
        'aborrecido',
        'annoiato'
      ),
      turns: [
        line(
          'Why are you looking at the clock?',
          'Почему ты смотришь на часы?',
          'Pourquoi tu regardes l’horloge ?',
          'Warum schaust du auf die Uhr?',
          '¿Por qué miras el reloj?',
          'Porque estás a olhar para o relógio?',
          'Perché guardi l’orologio?'
        ),
        line(
          'I’m [bored]. There’s nothing to do.',
          'Мне скучно. Делать нечего.',
          'Je m’ennuie. Il n’y a rien à faire.',
          'Mir ist langweilig. Es gibt nichts zu tun.',
          'Estoy aburrido. No hay nada que hacer.',
          'Estou aborrecido. Não há nada para fazer.',
          'Mi annoio. Non c’è niente da fare.'
        ),
        line(
          'Let’s play a game.',
          'Давай поиграем.',
          'On fait un jeu ?',
          'Lass uns ein Spiel spielen.',
          'Vamos a jugar a algo.',
          'Vamos jogar a um jogo.',
          'Facciamo un gioco.'
        ),
      ],
      alternatives: ['thirsty', 'hungry'],
      picture: 'bored',
    },
    {
      title: 'A late bus',
      term: line(
        'worried',
        'обеспокоенный',
        'inquiet',
        'besorgt',
        'preocupado',
        'preocupado',
        'preoccupato'
      ),
      turns: [
        line(
          'Why do you keep calling Ben?',
          'Почему ты всё время звонишь Бену?',
          'Pourquoi tu n’arrêtes pas d’appeler Ben ?',
          'Warum rufst du Ben ständig an?',
          '¿Por qué no paras de llamar a Ben?',
          'Porque estás sempre a ligar ao Ben?',
          'Perché continui a chiamare Ben?'
        ),
        line(
          'I’m [worried]. He’s very late.',
          'Я волнуюсь. Он сильно опаздывает.',
          'Je suis inquiet. Il est très en retard.',
          'Ich mache mir Sorgen. Er ist sehr spät dran.',
          'Estoy preocupado. Lleva mucho retraso.',
          'Estou preocupado. Ele está muito atrasado.',
          'Sono preoccupato. È in grande ritardo.'
        ),
        line(
          'Look! He’s on that bus.',
          'Смотри! Он в том автобусе.',
          'Regarde ! Il est dans ce bus.',
          'Schau! Er sitzt in dem Bus da.',
          '¡Mira! Está en ese autobús.',
          'Olha! Ele está naquele autocarro.',
          'Guarda! È su quell’autobus.'
        ),
      ],
      alternatives: ['bored', 'hungry'],
      picture: 'worried',
    },
    {
      title: 'A loud noise',
      term: line(
        'frightened',
        'испуганный',
        'effrayé',
        'verängstigt',
        'asustado',
        'assustado',
        'spaventato'
      ),
      turns: [
        line(
          'Why are you hiding?',
          'Почему ты прячешься?',
          'Pourquoi tu te caches ?',
          'Warum versteckst du dich?',
          '¿Por qué te escondes?',
          'Porque te escondes?',
          'Perché ti nascondi?'
        ),
        line(
          'I’m [frightened] of the big dog.',
          'Я боюсь большой собаки.',
          'J’ai peur du gros chien.',
          'Ich habe Angst vor dem großen Hund.',
          'Me da miedo el perro grande.',
          'Tenho medo do cão grande.',
          'Ho paura del cane grande.'
        ),
        line(
          'It’s OK. The dog is outside.',
          'Всё хорошо. Собака на улице.',
          'Tout va bien. Le chien est dehors.',
          'Alles gut. Der Hund ist draußen.',
          'No pasa nada. El perro está fuera.',
          'Está tudo bem. O cão está lá fora.',
          'Va tutto bene. Il cane è fuori.'
        ),
      ],
      alternatives: ['happy', 'thirsty'],
      picture: 'frightened',
    },
  ]
);
