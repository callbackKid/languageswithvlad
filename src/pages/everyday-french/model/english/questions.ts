import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'questions',
  line(
    'Put am, is or are before the person in a question. Use “Do you have…?” or “Does she have…?” Start with what, who, where, when, why or how to ask for details.',
    'В вопросе ставьте am, is или are перед подлежащим. Чтобы спросить, есть ли у кого-то что-то, используйте «Do you have…?» или «Does she have…?». Чтобы узнать подробности, начните с what, who, where, when, why или how.',
    'Dans une question, placez am, is ou are avant le sujet. Utilisez « Do you have…? » ou « Does she have…? » pour demander si quelqu’un a quelque chose. Pour plus de précisions, commencez par what, who, where, when, why ou how.',
    'Stell am, is oder are in Fragen vor das Subjekt. Frag mit „Do you have…?“ oder „Does she have…?“, ob jemand etwas hat. Für genauere Informationen beginnst du mit what, who, where, when, why oder how.',
    'En las preguntas, pon am, is o are delante del sujeto. Usa «Do you have…?» o «Does she have…?» para preguntar si alguien tiene algo. Para pedir más detalles, empieza con what, who, where, when, why o how.',
    'Nas perguntas, coloque am, is ou are antes do sujeito. Use «Do you have…?» ou «Does she have…?» para perguntar se alguém tem alguma coisa. Para saber mais, comece com what, who, where, when, why ou how.',
    'Nelle domande metti am, is o are prima del soggetto. Usa «Do you have…?» o «Does she have…?» per chiedere se qualcuno ha qualcosa. Per chiedere dettagli, inizia con what, who, where, when, why o how.'
  ),
  [
    {
      title: 'Leaving home',
      term: line(
        'Are you ready?',
        'Вы готовы?',
        'Vous êtes prêt ?',
        'Bist du bereit?',
        '¿Estás listo?',
        'Está pronto?',
        'Sei pronto?'
      ),
      example: 'Are you ready for school?',
      turns: [
        line(
          '[Are] you ready? The bus is in five minutes.',
          'Вы готовы? Автобус через пять минут.',
          'Vous êtes prêt ? Le bus passe dans cinq minutes.',
          'Bist du bereit? Der Bus kommt in fünf Minuten.',
          '¿Estás listo? El autobús sale en cinco minutos.',
          'Está pronto? O autocarro passa daqui a cinco minutos.',
          'Sei pronto? L’autobus passa tra cinque minuti.'
        ),
        line(
          'Almost! Where are my keys?',
          'Почти! Где мои ключи?',
          'Presque ! Où sont mes clés ?',
          'Fast! Wo sind meine Schlüssel?',
          '¡Casi! ¿Dónde están mis llaves?',
          'Quase! Onde estão as minhas chaves?',
          'Quasi! Dove sono le mie chiavi?'
        ),
        line(
          'They’re on the table next to your bag.',
          'Они на столе рядом с вашей сумкой.',
          'Elles sont sur la table, à côté de votre sac.',
          'Sie liegen auf dem Tisch neben deiner Tasche.',
          'Están encima de la mesa, al lado de tu bolso.',
          'Estão em cima da mesa, ao lado da sua mala.',
          'Sono sul tavolo accanto alla tua borsa.'
        ),
        line(
          'Got them! Do I need a coat?',
          'Нашёл! Мне нужно пальто?',
          'Je les ai ! J’ai besoin d’un manteau ?',
          'Hab sie! Brauche ich einen Mantel?',
          '¡Ya las tengo! ¿Necesito abrigo?',
          'Já as tenho! Preciso de casaco?',
          'Trovate! Mi serve il cappotto?'
        ),
        line(
          'Yes, it’s cold today. Let’s go!',
          'Да, сегодня холодно. Пойдёмте!',
          'Oui, il fait froid aujourd’hui. Allons-y !',
          'Ja, heute ist es kalt. Los geht’s!',
          'Sí, hoy hace frío. ¡Vamos!',
          'Sim, hoje está frio. Vamos!',
          'Sì, oggi fa freddo. Andiamo!'
        ),
      ],
      alternatives: ['Is', 'Am'],
    },
    {
      title: 'A visitor',
      term: line(
        'Is she here?',
        'Она здесь?',
        'Elle est là ?',
        'Ist sie hier?',
        '¿Ella está aquí?',
        'Ela está cá?',
        'Lei è qui?'
      ),
      example: 'Is Eva here today?',
      turns: [
        line(
          'Hello! [Is] Eva here?',
          'Здравствуйте! Ева здесь?',
          'Bonjour ! Eva est là ?',
          'Hallo! Ist Eva hier?',
          '¡Hola! ¿Está Eva aquí?',
          'Olá! A Eva está cá?',
          'Ciao! Eva è qui?'
        ),
        line(
          'Yes, she’s upstairs in her room.',
          'Да, она наверху в своей комнате.',
          'Oui, elle est en haut, dans sa chambre.',
          'Ja, sie ist oben in ihrem Zimmer.',
          'Sí, está arriba, en su habitación.',
          'Sim, está lá em cima, no quarto dela.',
          'Sì, è di sopra, in camera sua.'
        ),
        line(
          'Is she busy right now?',
          'Она сейчас занята?',
          'Elle est occupée en ce moment ?',
          'Ist sie gerade beschäftigt?',
          '¿Está ocupada ahora mismo?',
          'Está ocupada agora?',
          'È occupata in questo momento?'
        ),
        line(
          'No, she’s just reading a book.',
          'Нет, она просто читает книгу.',
          'Non, elle lit simplement un livre.',
          'Nein, sie liest nur ein Buch.',
          'No, solo está leyendo un libro.',
          'Não, está só a ler um livro.',
          'No, sta solo leggendo un libro.'
        ),
        line(
          'Can you call her, please? I have her notes.',
          'Можете её позвать, пожалуйста? Я принёс её конспекты.',
          'Vous pouvez l’appeler, s’il vous plaît ? J’ai ses notes.',
          'Kannst du sie bitte rufen? Ich habe ihre Notizen.',
          '¿Puedes llamarla, por favor? Traigo sus apuntes.',
          'Pode chamá-la, por favor? Tenho os apontamentos dela.',
          'Puoi chiamarla, per favore? Ho i suoi appunti.'
        ),
        line(
          'Of course! Eva, Sam is at the door!',
          'Конечно! Ева, к тебе пришёл Сэм!',
          'Bien sûr ! Eva, Sam est à la porte !',
          'Natürlich! Eva, Sam steht vor der Tür!',
          '¡Claro! ¡Eva, Sam está en la puerta!',
          'Claro! Eva, o Sam está à porta!',
          'Certo! Eva, c’è Sam alla porta!'
        ),
      ],
      alternatives: ['Are', 'Do'],
    },
    {
      title: 'Writing',
      term: line(
        'Do you have a pen?',
        'У вас есть ручка?',
        'Vous avez un stylo ?',
        'Hast du einen Stift?',
        '¿Tienes un boli?',
        'Tem uma caneta?',
        'Hai una penna?'
      ),
      example: 'Do you have a blue pen?',
      turns: [
        line(
          'Excuse me. [Do] you have a pen?',
          'Извините, у вас есть ручка?',
          'Excusez-moi, vous avez un stylo ?',
          'Entschuldigung, hast du einen Stift?',
          'Disculpa, ¿tienes un boli?',
          'Desculpe, tem uma caneta?',
          'Scusa, hai una penna?'
        ),
        line(
          'Yes, I have a blue pen and a black one.',
          'Да, у меня есть синяя ручка и чёрная.',
          'Oui, j’ai un stylo bleu et un noir.',
          'Ja, ich habe einen blauen und einen schwarzen Stift.',
          'Sí, tengo un boli azul y uno negro.',
          'Sim, tenho uma caneta azul e uma preta.',
          'Sì, ho una penna blu e una nera.'
        ),
        line(
          'Can I borrow the blue one, please?',
          'Можно одолжить синюю, пожалуйста?',
          'Je peux emprunter le bleu, s’il vous plaît ?',
          'Kann ich mir bitte den blauen ausleihen?',
          '¿Me prestas el azul, por favor?',
          'Posso pedir emprestada a azul, por favor?',
          'Posso prendere in prestito quella blu, per favore?'
        ),
        line(
          'Sure, here you are. Do you need paper too?',
          'Конечно, держите. Вам бумага тоже нужна?',
          'Bien sûr, tenez. Vous avez besoin de papier aussi ?',
          'Klar, bitte sehr. Brauchst du auch Papier?',
          'Claro, toma. ¿Necesitas papel también?',
          'Claro, aqui tem. Também precisa de papel?',
          'Certo, ecco a te. Ti serve anche della carta?'
        ),
        line(
          'No, I have my notebook. Thanks for the pen!',
          'Нет, у меня есть тетрадь. Спасибо за ручку!',
          'Non, j’ai mon cahier. Merci pour le stylo !',
          'Nein, ich habe mein Heft. Danke für den Stift!',
          'No, tengo mi cuaderno. ¡Gracias por el boli!',
          'Não, tenho o meu caderno. Obrigado pela caneta!',
          'No, ho il mio quaderno. Grazie per la penna!'
        ),
      ],
      alternatives: ['Does', 'Are'],
    },
    {
      title: 'A lift',
      term: line(
        'Does he have a car?',
        'У него есть машина?',
        'Il a une voiture ?',
        'Hat er ein Auto?',
        '¿Él tiene coche?',
        'Ele tem carro?',
        'Lui ha la macchina?'
      ),
      example: 'Does Leo have a car?',
      turns: [
        line(
          'It’s raining hard. [Does] Leo have a car?',
          'Идёт сильный дождь. У Лео есть машина?',
          'Il pleut fort. Léo a une voiture ?',
          'Es regnet stark. Hat Leo ein Auto?',
          'Está lloviendo fuerte. ¿Tiene coche Leo?',
          'Está a chover muito. O Leo tem carro?',
          'Piove forte. Leo ha la macchina?'
        ),
        line(
          'Yes, he does. It’s parked outside.',
          'Да, есть. Она припаркована на улице.',
          'Oui, il en a une. Elle est garée dehors.',
          'Ja, hat er. Es parkt draußen.',
          'Sí, tiene. Está aparcado fuera.',
          'Sim, tem. Está estacionado lá fora.',
          'Sì, ce l’ha. È parcheggiata fuori.'
        ),
        line(
          'Is he going home now?',
          'Он сейчас едет домой?',
          'Il rentre chez lui maintenant ?',
          'Fährt er jetzt nach Hause?',
          '¿Se va a casa ahora?',
          'Ele vai para casa agora?',
          'Sta tornando a casa adesso?'
        ),
        line(
          'Yes, in ten minutes.',
          'Да, через десять минут.',
          'Oui, dans dix minutes.',
          'Ja, in zehn Minuten.',
          'Sí, dentro de diez minutos.',
          'Sim, daqui a dez minutos.',
          'Sì, tra dieci minuti.'
        ),
        line(
          'Can he drive us home?',
          'Он может отвезти нас домой?',
          'Il peut nous ramener à la maison ?',
          'Kann er uns nach Hause fahren?',
          '¿Puede llevarnos a casa en coche?',
          'Pode levar-nos a casa de carro?',
          'Può accompagnarci a casa in macchina?'
        ),
        line(
          'Let’s ask him! He lives on our street.',
          'Давайте спросим у него! Он живёт на нашей улице.',
          'Demandons-lui ! Il habite dans notre rue.',
          'Fragen wir ihn! Er wohnt in unserer Straße.',
          '¡Vamos a preguntarle! Vive en nuestra calle.',
          'Vamos perguntar-lhe! Ele mora na nossa rua.',
          'Chiediamoglielo! Abita nella nostra strada.'
        ),
      ],
      alternatives: ['Do', 'Is'],
    },
    {
      title: 'A name',
      term: line('what', 'что', 'que / quoi', 'was', 'qué', 'o que', 'che cosa'),
      example: 'What is your name?',
      turns: [
        line(
          'Hi! [What] is your name?',
          'Привет! Как вас зовут?',
          'Bonjour ! Comment vous appelez-vous ?',
          'Hi! Wie heißt du?',
          '¡Hola! ¿Cómo te llamas?',
          'Olá! Como se chama?',
          'Ciao! Come ti chiami?'
        ),
        line(
          'My name is Jo. And you?',
          'Меня зовут Джо. А вас?',
          'Je m’appelle Jo. Et vous ?',
          'Ich heiße Jo. Und du?',
          'Me llamo Jo. ¿Y tú?',
          'Chamo-me Jo. E você?',
          'Mi chiamo Jo. E tu?'
        ),
        line(
          'I’m Nina. Nice to meet you, Jo.',
          'Я Нина. Приятно познакомиться, Джо.',
          'Je suis Nina. Enchantée, Jo.',
          'Ich bin Nina. Freut mich, Jo.',
          'Soy Nina. Encantada, Jo.',
          'Sou a Nina. Muito prazer, Jo.',
          'Sono Nina. Piacere, Jo.'
        ),
        line(
          'Nice to meet you too, Nina. Are you a student here?',
          'Мне тоже приятно, Нина. Вы здесь учитесь?',
          'Moi aussi, Nina. Vous êtes étudiante ici ?',
          'Freut mich auch, Nina. Bist du hier Schülerin?',
          'Igualmente, Nina. ¿Estudias aquí?',
          'Igualmente, Nina. É estudante aqui?',
          'Piacere mio, Nina. Sei una studentessa qui?'
        ),
        line(
          'Yes, I’m in room four. Let’s go in!',
          'Да, я в четвёртом кабинете. Пойдёмте внутрь!',
          'Oui, je suis en salle quatre. Entrons !',
          'Ja, ich bin in Raum vier. Gehen wir rein!',
          'Sí, estoy en el aula cuatro. ¡Vamos dentro!',
          'Sim, estou na sala quatro. Vamos entrar!',
          'Sì, sono in aula quattro. Entriamo!'
        ),
      ],
      alternatives: ['Where', 'When'],
    },
    {
      title: 'A friend',
      term: line('who', 'кто', 'qui', 'wer', 'quién', 'quem', 'chi'),
      example: 'Who is that girl?',
      turns: [
        line(
          '[Who] is that girl near the window?',
          'Кто эта девочка у окна?',
          'Qui est cette fille près de la fenêtre ?',
          'Wer ist das Mädchen da am Fenster?',
          '¿Quién es esa chica cerca de la ventana?',
          'Quem é aquela rapariga perto da janela?',
          'Chi è quella ragazza vicino alla finestra?'
        ),
        line(
          'She’s my friend Kim.',
          'Это моя подруга Ким.',
          'C’est mon amie Kim.',
          'Das ist meine Freundin Kim.',
          'Es mi amiga Kim.',
          'É a minha amiga Kim.',
          'È la mia amica Kim.'
        ),
        line(
          'Where is Kim from?',
          'Откуда Ким?',
          'D’où vient Kim ?',
          'Woher kommt Kim?',
          '¿De dónde es Kim?',
          'De onde é a Kim?',
          'Da dove viene Kim?'
        ),
        line(
          'She’s from Canada. She speaks English and French.',
          'Она из Канады. Она говорит по-английски и по-французски.',
          'Elle vient du Canada. Elle parle anglais et français.',
          'Sie kommt aus Kanada. Sie spricht Englisch und Französisch.',
          'Es de Canadá. Habla inglés y francés.',
          'É do Canadá. Fala inglês e francês.',
          'Viene dal Canada. Parla inglese e francese.'
        ),
        line(
          'How old is she?',
          'Сколько ей лет?',
          'Quel âge a-t-elle ?',
          'Wie alt ist sie?',
          '¿Cuántos años tiene?',
          'Quantos anos tem ela?',
          'Quanti anni ha?'
        ),
        line(
          'She’s eleven, the same age as me.',
          'Ей одиннадцать, столько же, сколько мне.',
          'Elle a onze ans, le même âge que moi.',
          'Sie ist elf, genauso alt wie ich.',
          'Tiene once años, la misma edad que yo.',
          'Tem onze anos, a mesma idade que eu.',
          'Ha undici anni, la mia stessa età.'
        ),
      ],
      alternatives: ['When', 'Why'],
    },
    {
      title: 'A lost bag',
      term: line('where', 'где', 'où', 'wo', 'dónde', 'onde', 'dove'),
      example: 'Where is my bag?',
      turns: [
        line(
          '[Where] is my bag? I can’t find it.',
          'Где моя сумка? Я не могу её найти.',
          'Où est mon sac ? Je ne le trouve pas.',
          'Wo ist meine Tasche? Ich finde sie nicht.',
          '¿Dónde está mi bolso? No lo encuentro.',
          'Onde está a minha mala? Não a encontro.',
          'Dov’è la mia borsa? Non la trovo.'
        ),
        line(
          'What colour is your bag?',
          'Какого цвета ваша сумка?',
          'De quelle couleur est votre sac ?',
          'Welche Farbe hat deine Tasche?',
          '¿De qué color es tu bolso?',
          'De que cor é a sua mala?',
          'Di che colore è la tua borsa?'
        ),
        line(
          'It’s red, with a yellow pocket.',
          'Она красная, с жёлтым карманом.',
          'Il est rouge, avec une poche jaune.',
          'Sie ist rot, mit einer gelben Tasche vorne.',
          'Es rojo, con un bolsillo amarillo.',
          'É vermelha, com um bolso amarelo.',
          'È rossa, con una tasca gialla.'
        ),
        line(
          'Look! It’s under the chair in the corner.',
          'Смотрите! Она под стулом в углу.',
          'Regardez ! Il est sous la chaise, dans le coin.',
          'Schau! Sie steht unter dem Stuhl in der Ecke.',
          '¡Mira! Está debajo de la silla, en la esquina.',
          'Olhe! Está debaixo da cadeira, ao canto.',
          'Guarda! È sotto la sedia nell’angolo.'
        ),
        line(
          'Oh, there it is! Thank you so much.',
          'А, вот она! Большое спасибо.',
          'Ah, le voilà ! Merci beaucoup.',
          'Ach, da ist sie ja! Vielen Dank.',
          '¡Ah, ahí está! Muchas gracias.',
          'Ah, ali está ela! Muito obrigado.',
          'Ah, eccola! Grazie mille.'
        ),
      ],
      alternatives: ['Who', 'When'],
    },
    {
      title: 'A date',
      term: line('when', 'когда', 'quand', 'wann', 'cuándo', 'quando', 'quando'),
      example: 'When is your birthday?',
      turns: [
        line(
          '[When] is your birthday?',
          'Когда у вас день рождения?',
          'Quand est votre anniversaire ?',
          'Wann hast du Geburtstag?',
          '¿Cuándo es tu cumpleaños?',
          'Quando faz anos?',
          'Quando è il tuo compleanno?'
        ),
        line(
          'It’s in May, on the tenth.',
          'В мае, десятого числа.',
          'C’est en mai, le dix.',
          'Im Mai, am zehnten.',
          'En mayo, el día diez.',
          'Em maio, no dia dez.',
          'A maggio, il dieci.'
        ),
        line(
          'No way! Mine is in May too!',
          'Не может быть! У меня тоже в мае!',
          'Pas possible ! Le mien aussi est en mai !',
          'Echt jetzt? Ich habe auch im Mai Geburtstag!',
          '¡No puede ser! ¡El mío también es en mayo!',
          'A sério? Também faço anos em maio!',
          'Non ci credo! Anche il mio è a maggio!'
        ),
        line(
          'Really? Which day in May?',
          'Правда? Какого числа в мае?',
          'Vraiment ? Quel jour en mai ?',
          'Wirklich? An welchem Tag im Mai?',
          '¿De verdad? ¿Qué día de mayo?',
          'A sério? Em que dia de maio?',
          'Davvero? Che giorno di maggio?'
        ),
        line(
          'On the twelfth! Let’s celebrate together.',
          'Двенадцатого! Давайте отпразднуем вместе.',
          'Le douze ! Fêtons-le ensemble.',
          'Am zwölften! Feiern wir zusammen.',
          '¡El doce! Vamos a celebrarlo juntos.',
          'No dia doze! Vamos festejar juntos.',
          'Il dodici! Festeggiamo insieme.'
        ),
      ],
      alternatives: ['Where', 'Who'],
    },
    {
      title: 'A smile',
      term: line('why', 'почему', 'pourquoi', 'warum', 'por qué', 'porquê', 'perché'),
      example: 'Why are you happy?',
      turns: [
        line(
          'You have a big smile today! [Why] are you so happy?',
          'Вы сегодня так широко улыбаетесь! Почему вы так рады?',
          'Vous avez un grand sourire aujourd’hui ! Pourquoi êtes-vous si content ?',
          'Du lächelst heute so breit! Warum bist du so glücklich?',
          '¡Tienes una gran sonrisa hoy! ¿Por qué estás tan contento?',
          'Está com um grande sorriso hoje! Porque é que está tão contente?',
          'Hai un gran sorriso oggi! Perché sei così felice?'
        ),
        line(
          'Because it’s my birthday today!',
          'Потому что у меня сегодня день рождения!',
          'Parce que c’est mon anniversaire aujourd’hui !',
          'Weil ich heute Geburtstag habe!',
          '¡Porque hoy es mi cumpleaños!',
          'Porque faço anos hoje!',
          'Perché oggi è il mio compleanno!'
        ),
        line(
          'Happy birthday! Do you have plans tonight?',
          'С днём рождения! У вас есть планы на вечер?',
          'Joyeux anniversaire ! Vous avez des plans ce soir ?',
          'Alles Gute zum Geburtstag! Hast du heute Abend Pläne?',
          '¡Feliz cumpleaños! ¿Tienes planes esta noche?',
          'Parabéns! Tem planos para hoje à noite?',
          'Buon compleanno! Hai programmi per stasera?'
        ),
        line(
          'Yes, dinner with my family and a big cake.',
          'Да, ужин с семьёй и большой торт.',
          'Oui, un dîner en famille et un grand gâteau.',
          'Ja, Abendessen mit meiner Familie und ein großer Kuchen.',
          'Sí, cena con mi familia y una tarta grande.',
          'Sim, jantar com a minha família e um bolo grande.',
          'Sì, cena con la mia famiglia e una grande torta.'
        ),
        line(
          'Have a wonderful evening!',
          'Прекрасного вам вечера!',
          'Passez une merveilleuse soirée !',
          'Hab einen wunderschönen Abend!',
          '¡Que pases una noche estupenda!',
          'Tenha uma noite maravilhosa!',
          'Buona serata!'
        ),
      ],
      alternatives: ['Who', 'Where'],
    },
    {
      title: 'Age',
      term: line('how', 'как', 'comment', 'wie', 'cómo', 'como', 'come'),
      example: 'How old are you?',
      turns: [
        line(
          '[How] old are you?',
          'Сколько вам лет?',
          'Quel âge avez-vous ?',
          'Wie alt bist du?',
          '¿Cuántos años tienes?',
          'Quantos anos tem?',
          'Quanti anni hai?'
        ),
        line(
          'I’m nine. And how old are you?',
          'Мне девять. А вам сколько лет?',
          'J’ai neuf ans. Et vous, quel âge avez-vous ?',
          'Ich bin neun. Und wie alt bist du?',
          'Tengo nueve años. ¿Y cuántos años tienes tú?',
          'Tenho nove anos. E quantos anos tem você?',
          'Ho nove anni. E tu quanti anni hai?'
        ),
        line(
          'I’m nine too! Do you have any brothers or sisters?',
          'Мне тоже девять! У вас есть братья или сёстры?',
          'Moi aussi, j’ai neuf ans ! Vous avez des frères ou des sœurs ?',
          'Ich bin auch neun! Hast du Geschwister?',
          '¡Yo también tengo nueve años! ¿Tienes hermanos o hermanas?',
          'Também tenho nove anos! Tem irmãos ou irmãs?',
          'Anch’io ho nove anni! Hai fratelli o sorelle?'
        ),
        line(
          'Yes, I have one little brother.',
          'Да, у меня есть один младший брат.',
          'Oui, j’ai un petit frère.',
          'Ja, ich habe einen kleinen Bruder.',
          'Sí, tengo un hermano pequeño.',
          'Sim, tenho um irmão mais novo.',
          'Sì, ho un fratellino.'
        ),
        line(
          'How old is he?',
          'Сколько ему лет?',
          'Quel âge a-t-il ?',
          'Wie alt ist er?',
          '¿Cuántos años tiene?',
          'Quantos anos tem ele?',
          'Quanti anni ha?'
        ),
        line(
          'He’s five. He starts school next year.',
          'Ему пять. Он пойдёт в школу в следующем году.',
          'Il a cinq ans. Il entre à l’école l’année prochaine.',
          'Er ist fünf. Nächstes Jahr kommt er in die Schule.',
          'Tiene cinco años. Empieza el colegio el año que viene.',
          'Tem cinco anos. Começa a escola no próximo ano.',
          'Ha cinque anni. Inizia la scuola l’anno prossimo.'
        ),
      ],
      alternatives: ['What', 'Who'],
    },
  ]
);
