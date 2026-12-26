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
      turns: [
        line(
          '[Hello]! I’m Tom.',
          'Привет! Я Том.',
          'Bonjour ! Je m’appelle Tom.',
          'Hallo! Ich bin Tom.',
          '¡Hola! Soy Tom.',
          'Olá! Sou o Tom.',
          'Ciao! Sono Tom.'
        ),
        line(
          'Hi, Tom. I’m Ana.',
          'Привет, Том. Я Ана.',
          'Salut, Tom. Moi, c’est Ana.',
          'Hi, Tom. Ich bin Ana.',
          'Hola, Tom. Soy Ana.',
          'Olá, Tom. Sou a Ana.',
          'Ciao, Tom. Sono Ana.'
        ),
        line(
          'Nice to meet you, Ana.',
          'Приятно познакомиться, Ана.',
          'Enchanté, Ana.',
          'Freut mich, Ana.',
          'Encantado, Ana.',
          'Muito prazer, Ana.',
          'Piacere, Ana.'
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
      turns: [
        line(
          'What’s your name?',
          'Как тебя зовут?',
          'Comment tu t’appelles ?',
          'Wie heißt du?',
          '¿Cómo te llamas?',
          'Como te chamas?',
          'Come ti chiami?'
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
          'Hi, Ben!',
          'Привет, Бен!',
          'Salut, Ben !',
          'Hallo, Ben!',
          '¡Hola, Ben!',
          'Olá, Ben!',
          'Ciao, Ben!'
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
      turns: [
        line(
          'This is my friend Kim.',
          'Это моя подруга Ким.',
          'Voici mon amie Kim.',
          'Das ist meine Freundin Kim.',
          'Esta es mi amiga Kim.',
          'Esta é a minha amiga Kim.',
          'Questa è la mia amica Kim.'
        ),
        line(
          'Nice to [meet] you, Kim.',
          'Приятно познакомиться, Ким.',
          'Ravi de te rencontrer, Kim.',
          'Freut mich, dich kennenzulernen, Kim.',
          'Mucho gusto, Kim.',
          'Muito prazer, Kim.',
          'Piacere di conoscerti, Kim.'
        ),
        line(
          'Nice to meet you too!',
          'Мне тоже очень приятно!',
          'Moi aussi, je suis ravie !',
          'Freut mich auch!',
          '¡Igualmente!',
          'Igualmente!',
          'Piacere mio!'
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
      turns: [
        line(
          'Where are you from?',
          'Ты откуда?',
          'Tu viens d’où ?',
          'Woher kommst du?',
          '¿De dónde eres?',
          'De onde és?',
          'Da dove vieni?'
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
          'Which city in Italy?',
          'Из какого города в Италии?',
          'De quelle ville d’Italie ?',
          'Aus welcher Stadt in Italien?',
          '¿De qué ciudad de Italia?',
          'De que cidade de Itália?',
          'Di quale città italiana?'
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
          'I live in London too!',
          'Я тоже живу в Лондоне!',
          'Moi aussi, j’habite à Londres !',
          'Ich wohne auch in London!',
          '¡Yo también vivo en Londres!',
          'Também moro em Londres!',
          'Anch’io abito a Londra!'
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
      turns: [
        line(
          'How old are you today?',
          'Сколько лет тебе сегодня исполнилось?',
          'Tu as quel âge aujourd’hui ?',
          'Wie alt wirst du heute?',
          '¿Cuántos años cumples hoy?',
          'Quantos anos fazes hoje?',
          'Quanti anni compi oggi?'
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
          'Wow! Ten candles for you!',
          'Ух ты! Вот тебе десять свечек!',
          'Waouh ! Voilà dix bougies pour toi !',
          'Wow! Hier sind zehn Kerzen für dich!',
          '¡Vaya! ¡Diez velas para ti!',
          'Uau! Dez velas para ti!',
          'Wow! Dieci candeline per te!'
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
      turns: [
        line(
          'How are you, Jo?',
          'Как дела, Джо?',
          'Comment ça va, Jo ?',
          'Wie geht’s dir, Jo?',
          '¿Qué tal, Jo?',
          'Como estás, Jo?',
          'Come stai, Jo?'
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
          'I’m great, thank you.',
          'Отлично, спасибо.',
          'Très bien, merci.',
          'Mir geht’s super, danke.',
          'Muy bien, gracias.',
          'Estou ótimo, obrigado.',
          'Benissimo, grazie.'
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
          'Morning, Sam. Ready for school?',
          'Доброе утро, Сэм. Готов идти в школу?',
          'Bonjour, Sam. Prêt pour l’école ?',
          'Morgen, Sam. Bereit für die Schule?',
          'Buenos días, Sam. ¿Listo para ir al cole?',
          'Bom dia, Sam. Pronto para ir para a escola?',
          'Buongiorno, Sam. Pronto per la scuola?'
        ),
        line(
          'Yes, let’s go.',
          'Да, пойдём.',
          'Oui, allons-y.',
          'Ja, los geht’s.',
          'Sí, vamos.',
          'Sim, vamos.',
          'Sì, andiamo.'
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
      turns: [
        line(
          'Is our next class tomorrow?',
          'У нас следующее занятие завтра?',
          'Notre prochain cours, c’est demain ?',
          'Haben wir morgen wieder Unterricht?',
          '¿Tenemos la próxima clase mañana?',
          'A nossa próxima aula é amanhã?',
          'La prossima lezione è domani?'
        ),
        line(
          'Yes. See you [tomorrow]!',
          'Да. До завтра!',
          'Oui. À demain !',
          'Ja. Bis morgen!',
          'Sí. ¡Hasta mañana!',
          'Sim. Até amanhã!',
          'Sì. A domani!'
        ),
        line(
          'See you then!',
          'Тогда до встречи!',
          'À demain, alors !',
          'Bis dann!',
          '¡Nos vemos entonces!',
          'Até lá!',
          'Allora a domani!'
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
      turns: [
        line(
          'It’s late. I must go.',
          'Уже поздно. Мне пора.',
          'Il est tard. Je dois y aller.',
          'Es ist spät. Ich muss los.',
          'Es tarde. Tengo que irme.',
          'Já é tarde. Tenho de ir.',
          'È tardi. Devo andare.'
        ),
        line(
          '[Goodbye], Lily!',
          'До свидания, Лили!',
          'Au revoir, Lily !',
          'Tschüss, Lily!',
          '¡Adiós, Lily!',
          'Adeus, Lily!',
          'Ciao, Lily!'
        ),
        line(
          'Bye, Max!',
          'Пока, Макс!',
          'Salut, Max !',
          'Tschüss, Max!',
          '¡Hasta luego, Max!',
          'Até logo, Max!',
          'Ciao, Max!'
        ),
      ],
      alternatives: ['Hello', 'Welcome'],
    },
  ]
);
