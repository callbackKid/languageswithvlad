import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'introductions',
  line(
    'Say hello, give your name and say where you’re from. Use “Nice to meet you” the first time you meet. Say “Bye” when you leave.',
    'Поздоровайтесь, назовите своё имя и скажите, откуда вы. При знакомстве скажите «Nice to meet you», а на прощание — «Bye».',
    'Saluez la personne, donnez votre prénom et dites d’où vous venez. Dites « Nice to meet you » lors de votre première rencontre et « Bye » en partant.',
    'Begrüße dein Gegenüber, sag deinen Namen und erzähl, woher du kommst. Sag beim Kennenlernen „Nice to meet you“ und zum Abschied „Bye“.',
    'Saluda, di cómo te llamas y de dónde eres. Di «Nice to meet you» al conocer a alguien y «Bye» al despedirte.',
    'Cumprimente a outra pessoa, diga o seu nome e de onde é. Diga «Nice to meet you» quando conhecer alguém e «Bye» ao despedir-se.',
    'Saluta, di’ come ti chiami e da dove vieni. Quando conosci qualcuno, di’ «Nice to meet you». Per congedarti, di’ «Bye».'
  ),
  [
    {
      title: 'A new neighbour',
      term: line('Hello!', 'Привет!', 'Bonjour !', 'Hallo!', '¡Hola!', 'Olá!', 'Ciao!'),
      example: 'Hello! I’m Tom.',
      turns: [
        line(
          '[Hello]! I’m Tom. I just moved in next door.',
          'Привет! Я Том. Я только что переехал в соседнюю квартиру.',
          'Bonjour ! Je m’appelle Tom. Je viens d’emménager juste à côté.',
          'Hallo! Ich bin Tom. Ich bin gerade nebenan eingezogen.',
          '¡Hola! Soy Tom. Acabo de mudarme a la puerta de al lado.',
          'Olá! Sou o Tom. Acabei de me mudar para a porta ao lado.',
          'Ciao! Sono Tom. Mi sono appena trasferito qui accanto.'
        ),
        line(
          'Hi, Tom! I’m Ana. Welcome to the building.',
          'Привет, Том! Я Ана. Добро пожаловать в наш дом.',
          'Salut, Tom ! Moi, c’est Ana. Bienvenue dans l’immeuble.',
          'Hi, Tom! Ich bin Ana. Willkommen im Haus.',
          '¡Hola, Tom! Soy Ana. Bienvenido al edificio.',
          'Olá, Tom! Sou a Ana. Bem-vindo ao prédio.',
          'Ciao, Tom! Sono Ana. Benvenuto nel palazzo.'
        ),
        line(
          'Nice to meet you, Ana. Do you live on this floor too?',
          'Приятно познакомиться, Ана. Ты тоже живёшь на этом этаже?',
          'Enchanté, Ana. Tu habites aussi à cet étage ?',
          'Freut mich, Ana. Wohnst du auch auf dieser Etage?',
          'Encantado, Ana. ¿Tú también vives en esta planta?',
          'Muito prazer, Ana. Também moras neste andar?',
          'Piacere, Ana. Abiti anche tu su questo piano?'
        ),
        line(
          'Yes, flat six, right across the hall.',
          'Да, квартира шесть, прямо напротив.',
          'Oui, appartement six, juste en face.',
          'Ja, Wohnung sechs, direkt gegenüber.',
          'Sí, en el piso seis, justo enfrente.',
          'Sim, apartamento seis, mesmo em frente.',
          'Sì, appartamento sei, proprio di fronte.'
        ),
        line(
          'Great! Let me know if you ever need anything.',
          'Отлично! Если что-то понадобится, обязательно заходи.',
          'Super ! Si tu as besoin de quoi que ce soit, n’hésite pas.',
          'Toll! Sag einfach Bescheid, wenn du etwas brauchst.',
          '¡Genial! Si necesitas algo alguna vez, dímelo.',
          'Ótimo! Se precisares de alguma coisa, diz.',
          'Fantastico! Se hai bisogno di qualcosa, fai un fischio.'
        ),
      ],
      alternatives: ['Goodbye', 'Good night'],
    },
    {
      title: 'First names',
      term: line(
        'My name is…',
        'Меня зовут…',
        'Je m’appelle…',
        'Ich heiße…',
        'Me llamo…',
        'Chamo-me…',
        'Mi chiamo…'
      ),
      example: 'My name is Ben.',
      turns: [
        line(
          'Hi! Is this your first English lesson? What’s your name?',
          'Привет! Это твой первый урок английского? Как тебя зовут?',
          'Salut ! C’est ton premier cours d’anglais ? Comment tu t’appelles ?',
          'Hi! Ist das deine erste Englischstunde? Wie heißt du?',
          '¡Hola! ¿Es tu primera clase de inglés? ¿Cómo te llamas?',
          'Olá! É a tua primeira aula de inglês? Como te chamas?',
          'Ciao! È la tua prima lezione di inglese? Come ti chiami?'
        ),
        line(
          'My [name] is Ben.',
          'Меня зовут Бен.',
          'Je m’appelle Ben.',
          'Ich heiße Ben.',
          'Me llamo Ben.',
          'Chamo-me Ben.',
          'Mi chiamo Ben.'
        ),
        line(
          'Hi, Ben! I’m Sara. How do you spell your last name?',
          'Привет, Бен! Я Сара. Как пишется твоя фамилия?',
          'Salut, Ben ! Moi, c’est Sara. Comment s’écrit ton nom de famille ?',
          'Hallo, Ben! Ich bin Sara. Wie schreibt man deinen Nachnamen?',
          '¡Hola, Ben! Soy Sara. ¿Cómo se escribe tu apellido?',
          'Olá, Ben! Sou a Sara. Como se escreve o teu apelido?',
          'Ciao, Ben! Sono Sara. Come si scrive il tuo cognome?'
        ),
        line(
          'It’s Green — G, R, E, E, N.',
          'Грин — G, R, E, E, N.',
          'C’est Green — G, R, E, E, N.',
          'Es ist Green — G, R, E, E, N.',
          'Es Green: G, R, E, E, N.',
          'É Green — G, R, E, E, N.',
          'È Green — G, R, E, E, N.'
        ),
        line(
          'Easy to remember! Come and sit next to me.',
          'Легко запомнить! Садись рядом со мной.',
          'Facile à retenir ! Viens t’asseoir à côté de moi.',
          'Leicht zu merken! Komm und setz dich neben mich.',
          '¡Fácil de recordar! Ven a sentarte a mi lado.',
          'Fácil de lembrar! Vem sentar-te ao meu lado.',
          'Facile da ricordare! Vieni a sederti vicino a me.'
        ),
      ],
      alternatives: ['age', 'city'],
    },
    {
      title: 'A new friend',
      term: line(
        'Nice to meet you.',
        'Приятно познакомиться.',
        'Enchanté de faire votre connaissance.',
        'Freut mich, dich kennenzulernen.',
        'Mucho gusto.',
        'Muito prazer.',
        'Piacere di conoscerti.'
      ),
      example: 'Nice to meet you, Kim!',
      turns: [
        line(
          'Hey, Leo! This is my friend Kim.',
          'Привет, Лео! Это моя подруга Ким.',
          'Salut, Léo ! Voici mon amie Kim.',
          'Hey, Leo! Das ist meine Freundin Kim.',
          '¡Hola, Leo! Esta es mi amiga Kim.',
          'Olá, Leo! Esta é a minha amiga Kim.',
          'Ehi, Leo! Questa è la mia amica Kim.'
        ),
        line(
          'Nice to [meet] you, Kim!',
          'Приятно познакомиться, Ким!',
          'Ravi de te rencontrer, Kim !',
          'Freut mich, dich kennenzulernen, Kim!',
          '¡Mucho gusto, Kim!',
          'Muito prazer, Kim!',
          'Piacere di conoscerti, Kim!'
        ),
        line(
          'Nice to meet you too, Leo! Are you in the same school?',
          'Мне тоже очень приятно, Лео! Вы учитесь в одной школе?',
          'Moi aussi, Léo ! Vous êtes dans la même école ?',
          'Freut mich auch, Leo! Geht ihr auf dieselbe Schule?',
          '¡Igualmente, Leo! ¿Vais al mismo colegio?',
          'Igualmente, Leo! Andam na mesma escola?',
          'Piacere mio, Leo! Andate nella stessa scuola?'
        ),
        line(
          'Yes, we play football together on Saturdays.',
          'Да, мы вместе играем в футбол по субботам.',
          'Oui, on joue au foot ensemble le samedi.',
          'Ja, wir spielen samstags zusammen Fußball.',
          'Sí, jugamos al fútbol juntos los sábados.',
          'Sim, jogamos futebol juntos aos sábados.',
          'Sì, giochiamo a calcio insieme il sabato.'
        ),
        line(
          'That sounds fun! Can I watch your next match?',
          'Звучит здорово! Можно прийти посмотреть ваш следующий матч?',
          'Ça a l’air chouette ! Je peux venir voir votre prochain match ?',
          'Das klingt toll! Darf ich bei eurem nächsten Spiel zuschauen?',
          '¡Suena genial! ¿Puedo ver vuestro próximo partido?',
          'Parece divertido! Posso ir ver o vosso próximo jogo?',
          'Che bello! Posso venire a vedere la vostra prossima partita?'
        ),
      ],
      alternatives: ['live', 'spell'],
    },
    {
      title: 'Home country',
      term: line(
        'I’m from…',
        'Я из…',
        'Je viens de…',
        'Ich komme aus…',
        'Soy de…',
        'Sou de…',
        'Vengo da…'
      ),
      example: 'I’m from Italy.',
      turns: [
        line(
          'Hi! Where are you from?',
          'Привет! Ты откуда?',
          'Salut ! Tu viens d’où ?',
          'Hi! Woher kommst du?',
          '¡Hola! ¿De dónde eres?',
          'Olá! De onde és?',
          'Ciao! Da dove vieni?'
        ),
        line(
          'I’m [from] Italy.',
          'Я из Италии.',
          'Je viens d’Italie.',
          'Ich komme aus Italien.',
          'Soy de Italia.',
          'Sou de Itália.',
          'Vengo dall’Italia.'
        ),
        line(
          'Oh, wonderful! Which city in Italy?',
          'О, здорово! Из какого города в Италии?',
          'Oh, super ! De quelle ville d’Italie ?',
          'Oh, wunderbar! Aus welcher Stadt in Italien?',
          '¡Qué bien! ¿De qué ciudad de Italia?',
          'Oh, ótimo! De que cidade de Itália?',
          'Oh, fantastico! Di quale città italiana?'
        ),
        line(
          'I’m from Milan, in the north. And where are you from?',
          'Я из Милана, на севере. А ты откуда?',
          'Je viens de Milan, dans le nord. Et toi, tu viens d’où ?',
          'Ich komme aus Mailand, im Norden. Und woher kommst du?',
          'Soy de Milán, en el norte. ¿Y tú de dónde eres?',
          'Sou de Milão, no norte. E tu, de onde és?',
          'Sono di Milano, nel nord. E tu da dove vieni?'
        ),
        line(
          'I’m from Portugal. I’d love to visit Milan one day!',
          'Я из Португалии. Я бы очень хотел однажды побывать в Милане!',
          'Je viens du Portugal. J’aimerais beaucoup visiter Milan un jour !',
          'Ich komme aus Portugal. Ich würde Mailand gern einmal besuchen!',
          'Soy de Portugal. ¡Me encantaría visitar Milán algún día!',
          'Sou de Portugal. Adorava visitar Milão um dia!',
          'Vengo dal Portogallo. Mi piacerebbe molto visitare Milano un giorno!'
        ),
      ],
      alternatives: ['at', 'to'],
    },
    {
      title: 'My town',
      term: line(
        'I live in…',
        'Я живу в…',
        'J’habite à…',
        'Ich wohne in…',
        'Vivo en…',
        'Moro em…',
        'Abito a…'
      ),
      example: 'I live in London.',
      turns: [
        line(
          'Where do you live?',
          'Где ты живёшь?',
          'Tu habites où ?',
          'Wo wohnst du?',
          '¿Dónde vives?',
          'Onde moras?',
          'Dove abiti?'
        ),
        line(
          'I live [in] London.',
          'Я живу в Лондоне.',
          'J’habite à Londres.',
          'Ich wohne in London.',
          'Vivo en Londres.',
          'Moro em Londres.',
          'Abito a Londra.'
        ),
        line(
          'I live in London too! Near the river?',
          'Я тоже живу в Лондоне! Рядом с рекой?',
          'Moi aussi, j’habite à Londres ! Près de la rivière ?',
          'Ich wohne auch in London! In der Nähe vom Fluss?',
          '¡Yo también vivo en Londres! ¿Cerca del río?',
          'Também moro em Londres! Perto do rio?',
          'Anch’io abito a Londra! Vicino al fiume?'
        ),
        line(
          'Yes, five minutes from the park and the station.',
          'Да, в пяти минутах от парка и станции.',
          'Oui, à cinq minutes du parc et de la gare.',
          'Ja, fünf Minuten vom Park und vom Bahnhof.',
          'Sí, a cinco minutos del parque y de la estación.',
          'Sim, a cinco minutos do parque e da estação.',
          'Sì, a cinque minuti dal parco e dalla stazione.'
        ),
        line(
          'What a small world! Maybe we take the same bus.',
          'Как тесен мир! Может быть, мы ездим на одном автобусе.',
          'Comme le monde est petit ! On prend peut-être le même bus.',
          'Wie klein die Welt ist! Vielleicht nehmen wir denselben Bus.',
          '¡Qué pequeño es el mundo! Igual cogemos el mismo autobús.',
          'Que mundo pequeno! Talvez apanhemos o mesmo autocarro.',
          'Com’è piccolo il mondo! Magari prendiamo lo stesso autobus.'
        ),
      ],
      alternatives: ['from', 'under'],
    },
    {
      title: 'A birthday',
      term: line(
        'I’m ten.',
        'Мне десять лет.',
        'J’ai dix ans.',
        'Ich bin zehn Jahre alt.',
        'Tengo diez años.',
        'Tenho dez anos.',
        'Ho dieci anni.'
      ),
      example: 'I’m ten years old.',
      turns: [
        line(
          'Happy birthday! How old are you today?',
          'С днём рождения! Сколько лет тебе сегодня исполнилось?',
          'Joyeux anniversaire ! Tu as quel âge aujourd’hui ?',
          'Alles Gute zum Geburtstag! Wie alt wirst du heute?',
          '¡Feliz cumpleaños! ¿Cuántos años cumples hoy?',
          'Parabéns! Quantos anos fazes hoje?',
          'Buon compleanno! Quanti anni compi oggi?'
        ),
        line(
          'I’m [ten] today!',
          'Мне сегодня десять!',
          'J’ai dix ans aujourd’hui !',
          'Ich werde heute zehn!',
          '¡Hoy cumplo diez años!',
          'Hoje faço dez anos!',
          'Oggi compio dieci anni!'
        ),
        line(
          'Wow! Ten candles on your cake!',
          'Ух ты! Десять свечек на торте!',
          'Waouh ! Dix bougies sur ton gâteau !',
          'Wow! Zehn Kerzen auf deinem Kuchen!',
          '¡Vaya! ¡Diez velas en tu tarta!',
          'Uau! Dez velas no teu bolo!',
          'Wow! Dieci candeline sulla tua torta!'
        ),
        line(
          'Yes, my mum made a strawberry cake.',
          'Да, мама испекла клубничный торт.',
          'Oui, maman a fait un gâteau aux fraises.',
          'Ja, meine Mama hat einen Erdbeerkuchen gebacken.',
          'Sí, mi madre ha hecho una tarta de fresa.',
          'Sim, a minha mãe fez um bolo de morango.',
          'Sì, la mamma ha fatto una torta alle fragole.'
        ),
        line(
          'That’s my favourite! Make a wish and blow out the candles!',
          'Это мой любимый! Загадай желание и задуй свечи!',
          'C’est mon préféré ! Fais un vœu et souffle les bougies !',
          'Das ist mein Lieblingskuchen! Wünsch dir was und puste die Kerzen aus!',
          '¡Es mi favorita! ¡Pide un deseo y sopla las velas!',
          'É o meu favorito! Pede um desejo e sopra as velas!',
          'È la mia preferita! Esprimi un desiderio e soffia sulle candeline!'
        ),
      ],
      alternatives: ['fine', 'here'],
    },
    {
      title: 'Meeting again',
      term: line(
        'I’m fine, thanks.',
        'Хорошо, спасибо.',
        'Ça va bien, merci.',
        'Mir geht’s gut, danke.',
        'Bien, gracias.',
        'Estou bem, obrigado.',
        'Sto bene, grazie.'
      ),
      example: 'I’m fine, thanks. And you?',
      turns: [
        line(
          'Hi, Jo! Good to see you again. How are you?',
          'Привет, Джо! Рад снова тебя видеть. Как дела?',
          'Salut, Jo ! Content de te revoir. Comment ça va ?',
          'Hi, Jo! Schön, dich wiederzusehen. Wie geht’s dir?',
          '¡Hola, Jo! Qué alegría verte de nuevo. ¿Qué tal estás?',
          'Olá, Jo! Que bom voltar a ver-te. Como estás?',
          'Ciao, Jo! Che piacere rivederti. Come stai?'
        ),
        line(
          'I’m [fine], thanks. And you?',
          'Хорошо, спасибо. А у тебя?',
          'Ça va bien, merci. Et toi ?',
          'Mir geht’s gut, danke. Und dir?',
          'Bien, gracias. ¿Y tú?',
          'Estou bem, obrigado. E tu?',
          'Sto bene, grazie. E tu?'
        ),
        line(
          'I’m great, thank you. Are you going to English class now?',
          'Отлично, спасибо. Ты сейчас идёшь на урок английского?',
          'Très bien, merci. Tu vas au cours d’anglais maintenant ?',
          'Mir geht’s super, danke. Gehst du jetzt zum Englischunterricht?',
          'Muy bien, gracias. ¿Vas ahora a la clase de inglés?',
          'Estou ótimo, obrigado. Vais agora para a aula de inglês?',
          'Benissimo, grazie. Vai a lezione di inglese adesso?'
        ),
        line(
          'Yes, it starts in five minutes.',
          'Да, он начинается через пять минут.',
          'Oui, ça commence dans cinq minutes.',
          'Ja, der fängt in fünf Minuten an.',
          'Sí, empieza dentro de cinco minutos.',
          'Sim, começa daqui a cinco minutos.',
          'Sì, inizia tra cinque minuti.'
        ),
        line(
          'Let’s walk there together!',
          'Пойдём туда вместе!',
          'Allons-y ensemble !',
          'Gehen wir zusammen hin!',
          '¡Vamos juntos!',
          'Vamos a pé juntos!',
          'Andiamo insieme!'
        ),
      ],
      alternatives: ['name', 'meet'],
    },
    {
      title: 'Before school',
      term: line(
        'Good morning!',
        'Доброе утро!',
        'Bonjour ! (le matin)',
        'Guten Morgen!',
        '¡Buenos días!',
        'Bom dia!',
        'Buongiorno!'
      ),
      example: 'Good morning, Eva!',
      turns: [
        line(
          'Good [morning], Eva!',
          'Доброе утро, Ева!',
          'Bonjour, Eva !',
          'Guten Morgen, Eva!',
          '¡Buenos días, Eva!',
          'Bom dia, Eva!',
          'Buongiorno, Eva!'
        ),
        line(
          'Morning, Sam! Did you sleep well?',
          'Доброе утро, Сэм! Хорошо выспался?',
          'Bonjour, Sam ! Tu as bien dormi ?',
          'Morgen, Sam! Hast du gut geschlafen?',
          '¡Buenos días, Sam! ¿Has dormido bien?',
          'Bom dia, Sam! Dormiste bem?',
          'Buongiorno, Sam! Hai dormito bene?'
        ),
        line(
          'Yes, thanks! Are you ready for school?',
          'Да, спасибо! Готова идти в школу?',
          'Oui, merci ! Tu es prête pour l’école ?',
          'Ja, danke! Bist du bereit für die Schule?',
          '¡Sí, gracias! ¿Lista para ir al cole?',
          'Sim, obrigado! Estás pronta para ir para a escola?',
          'Sì, grazie! Sei pronta per la scuola?'
        ),
        line(
          'Almost — let me grab my backpack and lunch.',
          'Почти — сейчас возьму рюкзак и обед.',
          'Presque — je prends mon sac à dos et mon déjeuner.',
          'Fast — ich schnappe mir nur noch meinen Rucksack und mein Essen.',
          'Casi, déjame coger la mochila y el almuerzo.',
          'Quase — deixa-me pegar na mochila e no almoço.',
          'Quasi — prendo lo zaino e il pranzo.'
        ),
        line(
          'Great, the bus is coming down the street. Let’s go!',
          'Отлично, автобус уже едет по улице. Пойдём!',
          'Super, le bus arrive au bout de la rue. Allons-y !',
          'Prima, der Bus kommt schon die Straße runter. Los geht’s!',
          'Genial, el autobús ya viene por la calle. ¡Vamos!',
          'Ótimo, o autocarro já vem na rua. Vamos!',
          'Bene, l’autobus sta arrivando. Andiamo!'
        ),
      ],
      alternatives: ['night', 'bye'],
    },
    {
      title: 'After class',
      term: line(
        'See you tomorrow!',
        'До завтра!',
        'À demain !',
        'Bis morgen!',
        '¡Hasta mañana!',
        'Até amanhã!',
        'A domani!'
      ),
      example: 'See you tomorrow at ten!',
      turns: [
        line(
          'That was a great lesson! Is our next class tomorrow?',
          'Отличный был урок! У нас следующее занятие завтра?',
          'C’était un super cours ! Notre prochain cours, c’est demain ?',
          'Das war eine tolle Stunde! Haben wir morgen wieder Unterricht?',
          '¡Qué buena clase! ¿Tenemos la próxima clase mañana?',
          'Foi uma ótima aula! A nossa próxima aula é amanhã?',
          'Che bella lezione! La prossima lezione è domani?'
        ),
        line(
          'Yes, at ten o’clock in room two.',
          'Да, в десять часов во втором кабинете.',
          'Oui, à dix heures en salle deux.',
          'Ja, um zehn Uhr in Raum zwei.',
          'Sí, a las diez en el aula dos.',
          'Sim, às dez horas na sala dois.',
          'Sì, alle dieci in aula due.'
        ),
        line(
          'Don’t forget your workbook for the homework!',
          'Не забудь рабочую тетрадь для домашнего задания!',
          'N’oublie pas ton cahier d’exercices pour les devoirs !',
          'Vergiss dein Arbeitsheft für die Hausaufgaben nicht!',
          '¡No olvides tu cuaderno de ejercicios para los deberes!',
          'Não te esqueças do caderno de exercícios para os trabalhos!',
          'Non dimenticare il quaderno degli esercizi per i compiti!'
        ),
        line(
          'It’s already in my bag. See you [tomorrow]!',
          'Она уже в сумке. До завтра!',
          'Il est déjà dans mon sac. À demain !',
          'Es ist schon in meiner Tasche. Bis morgen!',
          'Ya está en mi bolsa. ¡Hasta mañana!',
          'Já está na minha mala. Até amanhã!',
          'È già nella mia borsa. A domani!'
        ),
        line(
          'See you then! Have a nice evening!',
          'До встречи! Хорошего вечера!',
          'À demain, alors ! Passe une bonne soirée !',
          'Bis dann! Schönen Abend noch!',
          '¡Nos vemos entonces! ¡Que pases buena tarde!',
          'Até lá! Boa tarde!',
          'A domani allora! Buona serata!'
        ),
      ],
      alternatives: ['yesterday', 'name'],
    },
    {
      title: 'Going home',
      term: line(
        'Goodbye!',
        'До свидания!',
        'Au revoir !',
        'Auf Wiedersehen!',
        '¡Adiós!',
        'Adeus!',
        'Arrivederci!'
      ),
      example: 'Goodbye, Lily!',
      turns: [
        line(
          'Look at the time — it’s six o’clock. I must go home.',
          'Посмотри на время — уже шесть часов. Мне пора домой.',
          'Regarde l’heure — il est six heures. Je dois rentrer chez moi.',
          'Schau auf die Uhr — es ist sechs Uhr. Ich muss nach Hause.',
          'Mira qué hora es: son las seis. Tengo que irme a casa.',
          'Olha as horas — são seis horas. Tenho de ir para casa.',
          'Guarda che ore sono: sono le sei. Devo tornare a casa.'
        ),
        line(
          'Thanks for coming over, Lily! I had a great time.',
          'Спасибо, что зашла, Лили! Мы отлично провели время.',
          'Merci d’être passée, Lily ! On a passé un super moment.',
          'Danke, dass du da warst, Lily! Es war richtig schön.',
          '¡Gracias por venir, Lily! Lo he pasado genial.',
          'Obrigado por teres vindo, Lily! Diverti-me muito.',
          'Grazie di essere venuta, Lily! Mi sono divertito tantissimo.'
        ),
        line(
          'Me too! Let’s play again on Sunday.',
          'Я тоже! Давай снова поиграем в воскресенье.',
          'Moi aussi ! On rejoue dimanche ?',
          'Ich auch! Spielen wir am Sonntag wieder.',
          '¡Yo también! Juguemos otra vez el domingo.',
          'Eu também! Vamos voltar a jogar no domingo.',
          'Anch’io! Giochiamo di nuovo domenica.'
        ),
        line(
          '[Goodbye], Lily! Get home safely.',
          'До свидания, Лили! Хорошо добраться до дома.',
          'Au revoir, Lily ! Rentre bien.',
          'Auf Wiedersehen, Lily! Komm gut nach Hause.',
          '¡Adiós, Lily! Llega bien a casa.',
          'Adeus, Lily! Boa viagem até casa.',
          'Arrivederci, Lily! Buon rientro a casa.'
        ),
        line(
          'Bye, Max! See you on Sunday!',
          'Пока, Макс! До воскресенья!',
          'Salut, Max ! À dimanche !',
          'Tschüss, Max! Bis Sonntag!',
          '¡Hasta luego, Max! ¡Nos vemos el domingo!',
          'Até logo, Max! Até domingo!',
          'Ciao, Max! Ci vediamo domenica!'
        ),
      ],
      alternatives: ['Hello', 'Welcome'],
    },
  ]
);
