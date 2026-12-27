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
      example: 'I am happy today.',
      turns: [
        line(
          'Open your birthday gift! Do you like it?',
          'Открой свой подарок на день рождения! Тебе нравится?',
          'Ouvre ton cadeau d’anniversaire ! Il te plaît ?',
          'Mach dein Geburtstagsgeschenk auf! Gefällt es dir?',
          '¡Abre tu regalo de cumpleaños! ¿Te gusta?',
          'Abre o teu presente de anos! Gostas?',
          'Apri il tuo regalo di compleanno! Ti piace?'
        ),
        line(
          'Yes! I’m so [happy]! It’s a new sketchbook.',
          'Да! Я так рад! Это новый альбом для рисования.',
          'Oui ! Je suis tellement heureux ! C’est un nouveau carnet de dessin.',
          'Ja! Ich bin so glücklich! Es ist ein neues Skizzenbuch.',
          '¡Sí! ¡Estoy muy feliz! Es un cuaderno de dibujo nuevo.',
          'Sim! Estou tão feliz! É um caderno de desenho novo.',
          'Sì! Sono così felice! È un album da disegno nuovo.'
        ),
        line(
          'Look inside the box too. There are coloured pencils.',
          'Загляни ещё в коробку. Там цветные карандаши.',
          'Regarde aussi dans la boîte. Il y a des crayons de couleur.',
          'Schau auch in die Schachtel. Da sind Buntstifte drin.',
          'Mira también dentro de la caja. Hay lápices de colores.',
          'Vê também dentro da caixa. Há lápis de cor.',
          'Guarda anche nella scatola. Ci sono le matite colorate.'
        ),
        line(
          'Thank you so much! I’ll draw a picture for you today.',
          'Большое спасибо! Я сегодня нарисую для тебя картинку.',
          'Merci beaucoup ! Je vais te faire un dessin aujourd’hui.',
          'Vielen Dank! Ich male dir heute ein Bild.',
          '¡Muchas gracias! Hoy te haré un dibujo.',
          'Muito obrigado! Hoje vou fazer-te um desenho.',
          'Grazie mille! Oggi ti faccio un disegno.'
        ),
        line(
          'I’m so glad you like it!',
          'Я так рад, что тебе нравится!',
          'Je suis ravi que ça te plaise !',
          'Ich freue mich sehr, dass es dir gefällt!',
          '¡Me alegro muchísimo de que te guste!',
          'Fico tão contente por gostares!',
          'Sono così contento che ti piaccia!'
        ),
      ],
      alternatives: ['sad', 'angry'],
      picture: 'happy',
    },
    {
      title: 'A goodbye',
      term: line('sad', 'грустный', 'triste', 'traurig', 'triste', 'triste', 'triste'),
      example: 'I am sad. I miss my friend.',
      turns: [
        line(
          'Are you OK? Why are you crying?',
          'С тобой всё в порядке? Почему ты плачешь?',
          'Ça va ? Pourquoi tu pleures ?',
          'Alles in Ordnung? Warum weinst du?',
          '¿Estás bien? ¿Por qué lloras?',
          'Estás bem? Porque estás a chorar?',
          'Stai bene? Perché piangi?'
        ),
        line(
          'I’m [sad]. I miss my best friend.',
          'Мне грустно. Я скучаю по лучшей подруге.',
          'Je suis triste. Ma meilleure amie me manque.',
          'Ich bin traurig. Meine beste Freundin fehlt mir.',
          'Estoy triste. Echo de menos a mi mejor amiga.',
          'Estou triste. Tenho saudades da minha melhor amiga.',
          'Sono triste. Mi manca la mia migliore amica.'
        ),
        line(
          'Did she move to another city?',
          'Она переехала в другой город?',
          'Elle a déménagé dans une autre ville ?',
          'Ist sie in eine andere Stadt gezogen?',
          '¿Se mudó a otra ciudad?',
          'Ela mudou-se para outra cidade?',
          'Si è trasferita in un’altra città?'
        ),
        line(
          'Yes, she lives in Spain now.',
          'Да, она теперь живёт в Испании.',
          'Oui, elle habite en Espagne maintenant.',
          'Ja, sie wohnt jetzt in Spanien.',
          'Sí, ahora vive en España.',
          'Sim, agora mora em Espanha.',
          'Sì, adesso abita in Spagna.'
        ),
        line(
          'Let’s call her together and say hello!',
          'Давай позвоним ей вместе и передадим привет!',
          'Appelons-la ensemble pour lui dire bonjour !',
          'Rufen wir sie zusammen an und sagen Hallo!',
          '¡Vamos a llamarla juntos para saludarla!',
          'Vamos ligar-lhe juntos e dizer olá!',
          'Chiamiamola insieme per salutarla!'
        ),
      ],
      alternatives: ['happy', 'hot'],
      picture: 'sad',
    },
    {
      title: 'A broken toy',
      term: line('angry', 'сердитый', 'en colère', 'wütend', 'enfadado', 'zangado', 'arrabbiato'),
      example: 'He is angry about the broken toy.',
      turns: [
        line(
          'What happened? Why are you shouting?',
          'Что случилось? Почему ты кричишь?',
          'Qu’est-ce qui s’est passé ? Pourquoi tu cries ?',
          'Was ist passiert? Warum schreist du?',
          '¿Qué ha pasado? ¿Por qué gritas?',
          'O que aconteceu? Porque estás a gritar?',
          'Cos’è successo? Perché urli?'
        ),
        line(
          'I’m [angry]. He broke my toy car!',
          'Я злюсь. Он сломал мою игрушечную машинку!',
          'Je suis en colère. Il a cassé ma petite voiture !',
          'Ich bin wütend. Er hat mein Spielzeugauto kaputt gemacht!',
          'Estoy enfadado. ¡Ha roto mi coche de juguete!',
          'Estou zangado. Ele partiu o meu carrinho!',
          'Sono arrabbiato. Ha rotto la mia macchinina!'
        ),
        line(
          'Let me see it. Is the wheel broken?',
          'Дай посмотреть. Сломалось колесо?',
          'Fais voir. C’est la roue qui est cassée ?',
          'Lass mich mal sehen. Ist das Rad kaputt?',
          'Déjame ver. ¿Se ha roto la rueda?',
          'Deixa ver. A roda partiu-se?',
          'Fammi vedere. Si è rotta la ruota?'
        ),
        line(
          'Yes, it fell off when he dropped it.',
          'Да, оно отвалилось, когда он её уронил.',
          'Oui, elle s’est détachée quand il l’a fait tomber.',
          'Ja, es ist abgefallen, als er es fallen ließ.',
          'Sí, se salió cuando se le cayó al suelo.',
          'Sim, soltou-se quando ele a deixou cair.',
          'Sì, si è staccata quando gli è caduta.'
        ),
        line(
          'Take a deep breath. We have glue, so let’s fix it together.',
          'Сделай глубокий вдох. У нас есть клей, починим её вместе.',
          'Respire un bon coup. On a de la colle, on va la réparer ensemble.',
          'Atme tief durch. Wir haben Kleber, reparieren wir es zusammen.',
          'Respira hondo. Tenemos pegamento, vamos a arreglarlo juntos.',
          'Respira fundo. Temos cola, vamos arranjá-lo juntos.',
          'Fai un respiro profondo. Abbiamo la colla, aggiustiamola insieme.'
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
      example: 'I am thirsty. I need some water.',
      turns: [
        line(
          'That was a fast run! Do you want some water?',
          'Какая быстрая пробежка! Хочешь воды?',
          'Quelle course rapide ! Tu veux de l’eau ?',
          'Das war ein schneller Lauf! Möchtest du Wasser?',
          '¡Qué carrera tan rápida! ¿Quieres agua?',
          'Que corrida tão rápida! Queres água?',
          'Che corsa veloce! Vuoi dell’acqua?'
        ),
        line(
          'Yes, please. I’m very [thirsty].',
          'Да, пожалуйста. Я очень хочу пить.',
          'Oui, s’il te plaît. J’ai très soif.',
          'Ja, bitte. Ich bin sehr durstig.',
          'Sí, por favor. Tengo mucha sed.',
          'Sim, por favor. Tenho muita sede.',
          'Sì, grazie. Ho molta sete.'
        ),
        line(
          'Here’s a big glass of cold water.',
          'Вот большой стакан холодной воды.',
          'Tiens, un grand verre d’eau fraîche.',
          'Hier ist ein großes Glas kaltes Wasser.',
          'Aquí tienes un vaso grande de agua fría.',
          'Aqui tens um copo grande de água fresca.',
          'Ecco un bel bicchiere d’acqua fresca.'
        ),
        line(
          'Thanks! That feels much better.',
          'Спасибо! Сразу стало намного лучше.',
          'Merci ! Ça fait tellement de bien.',
          'Danke! Das tut viel besser.',
          '¡Gracias! Así mucho mejor.',
          'Obrigado! Já me sinto muito melhor.',
          'Grazie! Ora va molto meglio.'
        ),
        line(
          'Sit down for a minute and rest.',
          'Присядь на минутку и отдохни.',
          'Assieds-toi une minute pour te reposer.',
          'Setz dich eine Minute hin und ruh dich aus.',
          'Siéntate un minuto y descansa.',
          'Senta-te um minuto e descansa.',
          'Siediti un minuto e riposa.'
        ),
      ],
      alternatives: ['bored', 'cold'],
      picture: 'thirsty',
    },
    {
      title: 'In the sun',
      term: line('hot', 'жарко', 'avoir chaud', 'heiß', 'tener calor', 'ter calor', 'avere caldo'),
      example: 'I am hot. It is sunny today.',
      turns: [
        line(
          'Why are you sitting under that tree?',
          'Почему ты сидишь под тем деревом?',
          'Pourquoi tu es assis sous cet arbre ?',
          'Warum sitzt du unter dem Baum da?',
          '¿Por qué estás sentado debajo de ese árbol?',
          'Porque estás sentado debaixo daquela árvore?',
          'Perché sei seduto sotto quell’albero?'
        ),
        line(
          'I’m [hot]. It’s so sunny today.',
          'Мне жарко. Сегодня так солнечно.',
          'J’ai chaud. Il y a tellement de soleil aujourd’hui.',
          'Mir ist heiß. Heute scheint die Sonne so stark.',
          'Tengo calor. Hace muchísimo sol hoy.',
          'Tenho calor. Hoje está tanto sol.',
          'Ho caldo. Oggi c’è tantissimo sole.'
        ),
        line(
          'Is it cooler in the shade?',
          'В тени прохладнее?',
          'Il fait plus frais à l’ombre ?',
          'Ist es im Schatten kühler?',
          '¿Se está más fresco a la sombra?',
          'Está mais fresco à sombra?',
          'All’ombra si sta più freschi?'
        ),
        line(
          'Yes, there’s a nice breeze here.',
          'Да, здесь дует приятный ветерок.',
          'Oui, il y a une petite brise agréable ici.',
          'Ja, hier weht eine angenehme Brise.',
          'Sí, aquí corre una brisa muy agradable.',
          'Sim, corre uma brisa agradável aqui.',
          'Sì, qui c’è una bella brezza.'
        ),
        line(
          'Good idea. Let’s stay in the shade and drink some juice.',
          'Хорошая идея. Давай побудем в тени и попьём сока.',
          'Bonne idée. Restons à l’ombre et buvons du jus.',
          'Gute Idee. Bleiben wir im Schatten und trinken etwas Saft.',
          'Buena idea. Quedémonos a la sombra y tomemos un zumo.',
          'Boa ideia. Vamos ficar à sombra e beber sumo.',
          'Buona idea. Restiamo all’ombra e beviamo un succo.'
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
      example: 'I am hungry. I want a sandwich.',
      turns: [
        line(
          'It’s twelve thirty. Do you want a sandwich?',
          'Уже половина первого. Хочешь бутерброд?',
          'Il est midi et demi. Tu veux un sandwich ?',
          'Es ist halb eins. Möchtest du ein Sandwich?',
          'Son las doce y media. ¿Quieres un bocadillo?',
          'É meio-dia e meia. Queres uma sandes?',
          'È mezzogiorno e mezzo. Vuoi un panino?'
        ),
        line(
          'Yes, I’m [hungry]! I didn’t eat much for breakfast.',
          'Да, я голоден! Я почти ничего не ел на завтрак.',
          'Oui, j’ai faim ! Je n’ai pas beaucoup mangé au petit déjeuner.',
          'Ja, ich bin hungrig! Ich habe wenig gefrühstückt.',
          '¡Sí, tengo hambre! No desayuné mucho.',
          'Sim, tenho fome! Não comi muito ao pequeno-almoço.',
          'Sì, ho fame! Non ho mangiato molto a colazione.'
        ),
        line(
          'Would you like cheese or chicken?',
          'Тебе с сыром или с курицей?',
          'Tu préfères fromage ou poulet ?',
          'Möchtest du Käse oder Hähnchen?',
          '¿Lo prefieres de queso o de pollo?',
          'Queres de queijo ou de frango?',
          'Lo preferisci con il formaggio o con il pollo?'
        ),
        line(
          'Cheese, please. And an apple if we have one.',
          'С сыром, пожалуйста. И яблоко, если есть.',
          'Fromage, s’il te plaît. Et une pomme s’il y en a.',
          'Käse, bitte. Und einen Apfel, wenn wir einen haben.',
          'De queso, por favor. Y una manzana, si tenemos.',
          'De queijo, por favor. E uma maçã, se tivermos.',
          'Con il formaggio, per favore. E una mela, se ce n’è una.'
        ),
        line(
          'Here you are — a cheese sandwich and a red apple.',
          'Вот, держи — бутерброд с сыром и красное яблоко.',
          'Tiens — un sandwich au fromage et une pomme rouge.',
          'Bitte sehr — ein Käsesandwich und ein roter Apfel.',
          'Aquí tienes: un bocadillo de queso y una manzana roja.',
          'Aqui tens: uma sandes de queijo e uma maçã vermelha.',
          'Ecco a te: un panino al formaggio e una mela rossa.'
        ),
      ],
      alternatives: ['thirsty', 'angry'],
      picture: 'hungry',
    },
    {
      title: 'Bedtime',
      term: line('tired', 'уставший', 'fatigué', 'müde', 'cansado', 'cansado', 'stanco'),
      example: 'I am tired. I need sleep.',
      turns: [
        line(
          'It’s only nine o’clock! Why are you in bed already?',
          'Ещё только девять часов! Почему ты уже в постели?',
          'Il n’est que neuf heures ! Pourquoi tu es déjà au lit ?',
          'Es ist erst neun Uhr! Warum liegst du schon im Bett?',
          '¡Solo son las nueve! ¿Por qué estás ya en la cama?',
          'Ainda são só nove horas! Porque já estás na cama?',
          'Sono solo le nove! Perché sei già a letto?'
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
          'Did you have a long day at school?',
          'У тебя был долгий день в школе?',
          'Tu as eu une longue journée à l’école ?',
          'Hattest du einen langen Tag in der Schule?',
          '¿Has tenido un día largo en el colegio?',
          'Tiveste um dia comprido na escola?',
          'Hai avuto una giornata lunga a scuola?'
        ),
        line(
          'Yes, we had sports practice after class.',
          'Да, после уроков у нас была тренировка.',
          'Oui, on a eu entraînement de sport après les cours.',
          'Ja, nach dem Unterricht hatten wir Sporttraining.',
          'Sí, tuvimos entrenamiento deportivo después de clase.',
          'Sim, tivemos treino de desporto depois das aulas.',
          'Sì, dopo le lezioni abbiamo avuto l’allenamento.'
        ),
        line(
          'I’ll turn off the light. Good night!',
          'Я выключу свет. Спокойной ночи!',
          'J’éteins la lumière. Bonne nuit !',
          'Ich mache das Licht aus. Gute Nacht!',
          'Apago la luz. ¡Buenas noches!',
          'Vou apagar a luz. Boa noite!',
          'Spengo la luce. Buonanotte!'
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
      example: 'I am stressed. I have too much work.',
      turns: [
        line(
          'Hey, are you OK? You look worried.',
          'Эй, у тебя всё в порядке? Ты выглядишь взволнованным.',
          'Hé, ça va ? Tu as l’air inquiet.',
          'Hey, alles in Ordnung? Du siehst besorgt aus.',
          'Oye, ¿estás bien? Pareces preocupado.',
          'Ei, estás bem? Pareces preocupado.',
          'Ehi, stai bene? Sembri preoccupato.'
        ),
        line(
          'I’m [stressed]. I have too much work today.',
          'Я на нервах. У меня сегодня слишком много работы.',
          'Je suis stressé. J’ai trop de travail aujourd’hui.',
          'Ich bin gestresst. Ich habe heute zu viel Arbeit.',
          'Estoy estresado. Tengo demasiado trabajo hoy.',
          'Estou sob tensão. Tenho demasiado trabalho hoje.',
          'Sono stressato. Ho troppo lavoro oggi.'
        ),
        line(
          'What do you need to finish first?',
          'Что тебе нужно закончить в первую очередь?',
          'Qu’est-ce que tu dois finir en premier ?',
          'Was musst du als Erstes fertig machen?',
          '¿Qué tienes que terminar primero?',
          'O que precisas de terminar primeiro?',
          'Cosa devi finire per prima cosa?'
        ),
        line(
          'My English homework and a presentation for tomorrow.',
          'Домашнее задание по английскому и презентацию на завтра.',
          'Mes devoirs d’anglais et un exposé pour demain.',
          'Meine Englischhausaufgaben und eine Präsentation für morgen.',
          'Los deberes de inglés y una presentación para mañana.',
          'Os trabalhos de inglês e uma apresentação para amanhã.',
          'I compiti di inglese e una presentazione per domani.'
        ),
        line(
          'Let’s make a short list. I can help you with the homework!',
          'Давай составим короткий список. Я помогу тебе с домашним заданием!',
          'Faisons une petite liste. Je peux t’aider pour les devoirs !',
          'Machen wir eine kurze Liste. Ich kann dir bei den Hausaufgaben helfen!',
          'Hagamos una lista corta. ¡Puedo ayudarte con los deberes!',
          'Vamos fazer uma pequena lista. Posso ajudar-te com os trabalhos!',
          'Facciamo una breve lista. Posso aiutarti con i compiti!'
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
      example: 'I am cold. It is snowing outside.',
      turns: [
        line(
          'Why are you shaking? Come inside!',
          'Почему ты дрожишь? Заходи внутрь!',
          'Pourquoi tu trembles ? Entre vite !',
          'Warum zitterst du? Komm rein!',
          '¿Por qué tiemblas? ¡Entra!',
          'Porque estás a tremer? Entra!',
          'Perché tremi? Entra subito!'
        ),
        line(
          'I’m [cold]. It’s snowing and windy outside.',
          'Мне холодно. На улице снег и ветер.',
          'J’ai froid. Il neige et il y a du vent dehors.',
          'Mir ist kalt. Draußen schneit es und es ist windig.',
          'Tengo frío. Está nevando y hace viento fuera.',
          'Tenho frio. Está a nevar e faz vento lá fora.',
          'Ho freddo. Fuori nevica e c’è vento.'
        ),
        line(
          'Where is your warm coat?',
          'А где твоё тёплое пальто?',
          'Où est ton manteau chaud ?',
          'Wo ist dein warmer Mantel?',
          '¿Dónde está tu abrigo de invierno?',
          'Onde está o teu casaco quente?',
          'Dov’è il tuo cappotto caldo?'
        ),
        line(
          'I left it at home this morning.',
          'Я оставил его утром дома.',
          'Je l’ai laissé à la maison ce matin.',
          'Ich habe ihn heute Morgen zu Hause gelassen.',
          'Me lo dejé en casa esta mañana.',
          'Deixei-o em casa esta manhã.',
          'L’ho lasciato a casa stamattina.'
        ),
        line(
          'Put on this scarf and have some hot tea!',
          'Надень этот шарф и выпей горячего чаю!',
          'Mets cette écharpe et bois du thé chaud !',
          'Zieh diesen Schal an und trink einen heißen Tee!',
          '¡Ponte esta bufanda y toma un té caliente!',
          'Põe este cachecol e bebe um chá quente!',
          'Metti questa sciarpa e bevi un tè caldo!'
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
      example: 'I am bored. There is nothing to do.',
      turns: [
        line(
          'Why do you keep looking at the clock?',
          'Почему ты всё время смотришь на часы?',
          'Pourquoi tu n’arrêtes pas de regarder l’horloge ?',
          'Warum schaust du ständig auf die Uhr?',
          '¿Por qué no paras de mirar el reloj?',
          'Porque não paras de olhar para o relógio?',
          'Perché continui a guardare l’orologio?'
        ),
        line(
          'I’m [bored]. There’s nothing to do here.',
          'Мне скучно. Здесь нечем заняться.',
          'Je m’ennuie. Il n’y a rien à faire ici.',
          'Mir ist langweilig. Hier gibt es nichts zu tun.',
          'Estoy aburrido. Aquí no hay nada que hacer.',
          'Estou aborrecido. Não há nada para fazer aqui.',
          'Mi annoio. Qui non c’è niente da fare.'
        ),
        line(
          'It’s still raining outside, so we can’t go to the park.',
          'На улице всё ещё идёт дождь, так что в парк не пойдёшь.',
          'Il pleut encore dehors, donc on ne peut pas aller au parc.',
          'Draußen regnet es noch, also können wir nicht in den Park.',
          'Todavía llueve fuera, así que no podemos ir al parque.',
          'Ainda está a chover lá fora, por isso não podemos ir ao parque.',
          'Fuori piove ancora, quindi non possiamo andare al parco.'
        ),
        line(
          'What can we do inside?',
          'А чем мы можем заняться дома?',
          'Qu’est-ce qu’on peut faire à l’intérieur ?',
          'Was können wir drinnen machen?',
          '¿Qué podemos hacer dentro?',
          'O que podemos fazer cá dentro?',
          'Cosa possiamo fare in casa?'
        ),
        line(
          'Let’s play a board game or draw together!',
          'Давай поиграем в настольную игру или порисуем вместе!',
          'Faisons un jeu de société ou dessinons ensemble !',
          'Spielen wir ein Brettspiel oder malen wir zusammen!',
          '¡Juguemos a un juego de mesa o dibujemos juntos!',
          'Vamos jogar um jogo de tabuleiro ou desenhar juntos!',
          'Facciamo un gioco da tavolo o disegniamo insieme!'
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
      example: 'I am worried. The bus is late.',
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
          'Ich bin besorgt. Er ist sehr spät dran.',
          'Estoy preocupado. Lleva mucho retraso.',
          'Estou preocupado. Ele está muito atrasado.',
          'Sono preoccupato. È in grande ritardo.'
        ),
        line(
          'Did he answer his phone?',
          'Он ответил на звонок?',
          'Il a répondu au téléphone ?',
          'Ist er ans Telefon gegangen?',
          '¿Ha contestado al teléfono?',
          'Ele atendeu o telemóvel?',
          'Ha risposto al telefono?'
        ),
        line(
          'No, his phone might be off.',
          'Нет, возможно, у него разрядился телефон.',
          'Non, son téléphone est peut-être éteint.',
          'Nein, sein Handy ist vielleicht aus.',
          'No, puede que tenga el móvil apagado.',
          'Não, o telemóvel pode estar desligado.',
          'No, forse ha il telefono spento.'
        ),
        line(
          'Wait — look down the street! He’s getting off that bus right now!',
          'Подожди — посмотри вдоль улицы! Он как раз выходит из того автобуса!',
          'Attends — regarde au bout de la rue ! Il descend de ce bus à l’instant !',
          'Warte — schau die Straße runter! Er steigt gerade aus dem Bus aus!',
          '¡Espera, mira calle abajo! ¡Se está bajando de ese autobús ahora mismo!',
          'Espera — olha lá ao fundo da rua! Ele está a sair daquele autocarro agora!',
          'Aspetta — guarda in fondo alla strada! Sta scendendo da quell’autobus adesso!'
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
      example: 'I am frightened of the big dog.',
      turns: [
        line(
          'Hey, why are you hiding behind the sofa?',
          'Эй, почему ты прячешься за диваном?',
          'Hé, pourquoi tu te caches derrière le canapé ?',
          'Hey, warum versteckst du dich hinter dem Sofa?',
          'Oye, ¿por qué te escondes detrás del sofá?',
          'Ei, porque te estás a esconder atrás do sofá?',
          'Ehi, perché ti nascondi dietro il divano?'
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
          'Did it bark loudly at the gate?',
          'Она громко лаяла у калитки?',
          'Il a aboyé fort au portail ?',
          'Hat er laut am Tor gebellt?',
          '¿Ladró fuerte en la verja?',
          'Ele ladrou alto no portão?',
          'Ha abbaiato forte al cancello?'
        ),
        line(
          'Yes, it jumped up and made a huge noise.',
          'Да, она подпрыгнула и подняла ужасный шум.',
          'Oui, il a sauté et il a fait un bruit énorme.',
          'Ja, er ist hochgesprungen und hat furchtbar laut gebellt.',
          'Sí, dio un salto e hizo muchísimo ruido.',
          'Sim, saltou e fez um barulho enorme.',
          'Sì, è saltato su e ha fatto un rumore enorme.'
        ),
        line(
          'It’s OK now. The dog is outside and the door is closed.',
          'Теперь всё хорошо. Собака на улице, а дверь закрыта.',
          'Tout va bien maintenant. Le chien est dehors et la porte est fermée.',
          'Jetzt ist alles gut. Der Hund ist draußen und die Tür ist zu.',
          'Ya no pasa nada. El perro está fuera y la puerta está cerrada.',
          'Agora está tudo bem. O cão está lá fora e a porta está fechada.',
          'Ora va tutto bene. Il cane è fuori e la porta è chiusa.'
        ),
      ],
      alternatives: ['happy', 'thirsty'],
      picture: 'frightened',
    },
  ]
);
