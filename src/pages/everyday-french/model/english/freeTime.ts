import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

export default buildRichLesson({
  id: 'freeTime',
  intro: line(
    'Talk about what you enjoy at the weekend and learn which hobbies take play, go or do — plus like / love / hate + -ing.',
    'Рассказывайте, чем вы любите заниматься на выходных, и запомните, с какими хобби используются play, go и do, а также like / love / hate + -ing.',
    'Parlez de vos loisirs du week-end et apprenez quelles activités utilisent play, go ou do, ainsi que like / love / hate + -ing.',
    'Sprich über deine Wochenendhobbys und lerne, welche Aktivitäten mit play, go oder do stehen — sowie like / love / hate + -ing.',
    'Habla de lo que disfrutas el fin de semana y aprende qué aficiones llevan play, go o do, además de like / love / hate + -ing.',
    'Fale do que gosta de fazer ao fim de semana e aprenda que passatempos usam play, go ou do, além de like / love / hate + -ing.',
    'Parla di quello che ti piace fare nel fine settimana e impara quali hobby usano play, go o do, oltre a like / love / hate + -ing.'
  ),
  grammarRules: [
    {
      title: 'Play, go or do?',
      pattern: 'play tennis · go swimming · do yoga',
      explanation: line(
        'Use play for ball games, board games and instruments; go + -ing for outdoor/moving activities; and do for exercise and solo training without a ball.',
        'Используйте play для игр с мячом, настольных игр и музыкальных инструментов; go + -ing для подвижных занятий на свежем воздухе; do для упражнений и тренировок без мяча.',
        'Utilisez play pour les sports de balle, les jeux de société et les instruments ; go + -ing pour les activités en plein air ou en mouvement ; do pour les exercices sans ballon.',
        'Verwende play für Ballspiele, Brettspiele und Instrumente, go + -ing für Bewegungsaktivitäten und do für Übungen ohne Ball.',
        'Usa play para deportes de pelota, juegos de mesa e instrumentos; go + -ing para actividades de movimiento; do para ejercicios sin pelota.',
        'Use play para jogos com bola, jogos de tabuleiro e instrumentos; go + -ing para atividades de movimento; do para exercícios sem bola.',
        'Usa play per sport con la palla, giochi da tavolo e strumenti; go + -ing per attività di movimento; do per esercizi senza palla.'
      ),
      examples: [
        {
          sentence: 'He plays football and the guitar.',
          translation: line(
            'His hobbies are football and guitar.',
            'Он играет в футбол и на гитаре.',
            'Il joue au football et de la guitare.',
            'Er spielt Fußball und Gitarre.',
            'Él juega al fútbol y toca la guitarra.',
            'Ele joga futebol e toca guitarra.',
            'Lui gioca a calcio e suona la chitarra.'
          ),
        },
        {
          sentence: 'We go swimming on Saturday mornings.',
          translation: line(
            'Swimming is our Saturday morning activity.',
            'Мы ходим плавать по субботам утром.',
            'Nous allons nager le samedi matin.',
            'Wir gehen samstagmorgens schwimmen.',
            'Vamos a nadar los sábados por la mañana.',
            'Vamos nadar aos sábados de manhã.',
            'Andiamo a nuotare il sabato mattina.'
          ),
        },
        {
          sentence: 'She does yoga twice a week.',
          translation: line(
            'She practises yoga two times a week.',
            'Она занимается йогой два раза в неделю.',
            'Elle fait du yoga deux fois par semaine.',
            'Sie macht zweimal pro Woche Yoga.',
            'Ella hace yoga dos veces por semana.',
            'Ela faz ioga duas vezes por semana.',
            'Lei fa yoga due volte a settimana.'
          ),
        },
      ],
    },
    {
      title: 'Like, love and hate + -ing',
      pattern: 'I love cooking · She hates running',
      explanation: line(
        'To talk about hobbies you enjoy or dislike in general, put verb + -ing after like, love, enjoy and hate.',
        'Чтобы рассказать, что вам нравится или не нравится делать вообще, ставьте глагол с -ing после like, love, enjoy и hate.',
        'Pour parler de ce que vous aimez ou n’aimez pas faire en général, utilisez verbe + -ing après like, love, enjoy et hate.',
        'Um über Vorlieben und Abneigungen im Allgemeinen zu sprechen, folgt nach like, love, enjoy und hate das Verb mit -ing.',
        'Para hablar de lo que te gusta o no te gusta hacer en general, pon verbo + -ing después de like, love, enjoy y hate.',
        'Para falar do que gosta ou não gosta de fazer em geral, use verbo + -ing depois de like, love, enjoy e hate.',
        'Per parlare di ciò che ti piace o non ti piace fare in generale, usa verbo + -ing dopo like, love, enjoy e hate.'
      ),
      examples: [
        {
          sentence: 'I love listening to music.',
          translation: line(
            'Music is one of my favourite hobbies.',
            'Я обожаю слушать музыку.',
            'J’adore écouter de la musique.',
            'Ich höre sehr gern Musik.',
            'Me encanta escuchar música.',
            'Adoro ouvir música.',
            'Adoro ascoltare la musica.'
          ),
        },
        {
          sentence: 'They enjoy cycling in the hills.',
          translation: line(
            'Riding bikes in the hills makes them happy.',
            'Им нравится кататься на велосипеде по холмам.',
            'Ils aiment faire du vélo dans les collines.',
            'Sie fahren gern in den Hügeln Fahrrad.',
            'Disfrutan montando en bici por las colinas.',
            'Eles gostam de andar de bicicleta nas colinas.',
            'Si divertono ad andare in bicicletta sulle colline.'
          ),
        },
      ],
    },
    {
      title: 'Listen to and meet friends',
      pattern: 'listen to music · go for a walk',
      explanation: line(
        'Remember the small words: listen TO music, go FOR a walk, go TO the cinema, and meet friends (no “with”).',
        'Запомните предлоги: listen TO music, go FOR a walk, go TO the cinema, но meet friends (без «with»).',
        'Retenez les prépositions : listen TO music, go FOR a walk, go TO the cinema, mais meet friends (sans « with »).',
        'Merke dir die Präpositionen: listen TO music, go FOR a walk, go TO the cinema, aber meet friends (ohne „with“).',
        'Recuerda estas preposiciones: listen TO music, go FOR a walk, go TO the cinema, pero meet friends (sin «with»).',
        'Lembre-se das preposições: listen TO music, go FOR a walk, go TO the cinema, mas meet friends (sem «with»).',
        'Ricorda le preposizioni: listen TO music, go FOR a walk, go TO the cinema, ma meet friends (senza «with»).'
      ),
      examples: [
        {
          sentence: 'We often go for a walk after dinner.',
          translation: line(
            'Walking after dinner is a regular habit.',
            'Мы часто ходим на прогулку после ужина.',
            'Nous allons souvent nous promener après le dîner.',
            'Wir gehen nach dem Abendessen oft spazieren.',
            'A menudo salimos a pasear después de cenar.',
            'Vamos muitas vezes dar um passeio depois do jantar.',
            'Andiamo spesso a fare una passeggiata dopo cena.'
          ),
        },
        {
          sentence: 'I meet my friends on Saturday evenings.',
          translation: line(
            'I spend Saturday evenings with friends.',
            'По субботам вечером я встречаюсь с друзьями.',
            'Je retrouve mes amis le samedi soir.',
            'Samstagabends treffe ich meine Freunde.',
            'Quedo con mis amigos los sábados por la noche.',
            'Encontro-me com os meus amigos aos sábados à noite.',
            'Incontro i miei amici il sabato sera.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'I go swimming on Sundays.',
      second: 'I play swimming on Sundays.',
      wrong: 'second',
      note: line(
        'Activities ending in -ing (swimming, running, cycling, shopping) take go, never play.',
        'Занятия на -ing (swimming, running, cycling, shopping) используются с go, а не с play.',
        'Les activités en -ing (swimming, running, cycling) s’emploient avec go, jamais avec play.',
        'Aktivitäten auf -ing (swimming, running, cycling) stehen mit go, nie mit play.',
        'Las actividades en -ing (swimming, running, cycling) llevan go, nunca play.',
        'Atividades terminadas em -ing (swimming, running, cycling) usam go, nunca play.',
        'Le attività in -ing (swimming, running, cycling) vogliono go, mai play.'
      ),
    },
    {
      first: 'She listens to podcasts.',
      second: 'She listens podcasts.',
      wrong: 'second',
      note: line(
        'Always put “to” after listen before an object: listen to music, listen to podcasts.',
        'После listen перед дополнением всегда нужно «to»: listen to music, listen to podcasts.',
        'Mettez toujours « to » après listen devant un complément : listen to podcasts.',
        'Nach listen steht vor einem Objekt immer „to“: listen to podcasts.',
        'Pon siempre «to» después de listen antes de un objeto: listen to podcasts.',
        'Ponha sempre «to» depois de listen antes de um objeto: listen to podcasts.',
        'Metti sempre «to» dopo listen davanti a un oggetto: listen to podcasts.'
      ),
    },
    {
      first: 'He does yoga every morning.',
      second: 'He makes yoga every morning.',
      wrong: 'second',
      note: line(
        'Say do yoga, do sport and do exercise — never “make yoga”.',
        'Говорите do yoga, do sport и do exercise — не «make yoga».',
        'On dit do yoga, do sport et do exercise — jamais « make yoga ».',
        'Man sagt do yoga, do sport und do exercise — nie „make yoga“.',
        'Se dice do yoga, do sport y do exercise — nunca «make yoga».',
        'Diz-se do yoga, do sport e do exercise — nunca «make yoga».',
        'Si dice do yoga, do sport e do exercise — mai «make yoga».'
      ),
    },
  ],
  words: [
    {
      word: 'go swimming',
      example: 'We go swimming at the local pool.',
      meaning: line(
        'swim for sport or fun',
        'ходить плавать',
        'aller nager',
        'schwimmen gehen',
        'ir a nadar',
        'ir nadar',
        'andare a nuotare'
      ),
    },
    {
      word: 'go running',
      example: 'He goes running before breakfast.',
      meaning: line(
        'run outdoors for exercise',
        'ходить на пробежку',
        'aller courir',
        'laufen gehen',
        'salir a correr',
        'ir correr',
        'andare a correre'
      ),
    },
    {
      word: 'go cycling',
      example: 'They go cycling in the park.',
      meaning: line(
        'ride a bicycle for fun',
        'кататься на велосипеде',
        'faire du vélo',
        'Rad fahren gehen',
        'montar en bicicleta',
        'andar de bicicleta',
        'andare in bicicletta'
      ),
    },
    {
      word: 'play tennis',
      example: 'Sara plays tennis with her brother.',
      meaning: line(
        'do the racket sport tennis',
        'играть в теннис',
        'jouer au tennis',
        'Tennis spielen',
        'jugar al tenis',
        'jogar ténis',
        'giocare a tennis'
      ),
    },
    {
      word: 'play the guitar',
      example: 'I play the guitar in the evening.',
      meaning: line(
        'make music on a guitar',
        'играть на гитаре',
        'jouer de la guitare',
        'Gitarre spielen',
        'tocar la guitarra',
        'tocar guitarra',
        'suonare la chitarra'
      ),
    },
    {
      word: 'do yoga',
      example: 'She does yoga twice a week.',
      meaning: line(
        'practise stretching and breathing',
        'заниматься йогой',
        'faire du yoga',
        'Yoga machen',
        'hacer yoga',
        'fazer ioga',
        'fare yoga'
      ),
    },
    {
      word: 'listen to music',
      example: 'I listen to music on the train.',
      meaning: line(
        'hear songs with attention',
        'слушать музыку',
        'écouter de la musique',
        'Musik hören',
        'escuchar música',
        'ouvir música',
        'ascoltare musica'
      ),
    },
    {
      word: 'go for a walk',
      example: 'Let’s go for a walk by the river.',
      meaning: line(
        'walk outside to relax',
        'ходить на прогулку',
        'aller se promener',
        'spazieren gehen',
        'salir a pasear',
        'ir dar um passeio',
        'fare una passeggiata'
      ),
    },
    {
      word: 'meet friends',
      example: 'We meet friends at a café on Friday.',
      meaning: line(
        'spend time with people you know',
        'встречаться с друзьями',
        'retrouver des amis',
        'Freunde treffen',
        'quedar con amigos',
        'encontrar-se com amigos',
        'incontrare gli amici'
      ),
    },
    {
      word: 'take photos',
      example: 'He loves taking photos of old buildings.',
      meaning: line(
        'make pictures with a camera',
        'фотографировать',
        'prendre des photos',
        'Fotos machen',
        'hacer fotos',
        'tirar fotografias',
        'fare foto'
      ),
    },
  ],
  phrases: [
    {
      title: 'Weekend plans',
      phrases: [
        'At the weekend, I like relaxing at home.',
        'We often go for a walk in the park.',
        'She goes swimming every Saturday.',
        'They meet friends for coffee on Sunday.',
      ],
    },
    {
      title: 'Likes and dislikes',
      phrases: [
        'I love cooking Italian food.',
        'He really enjoys taking photos.',
        'I don’t like running in the rain.',
        'She hates waking up early on Sundays.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Weekend hobbies',
      distractors: ['play', 'make'],
      turns: [
        line(
          'What do you like doing in your free time, Alex?',
          'Чем ты любишь заниматься в свободное время, Алекс?',
          'Qu’est-ce que tu aimes faire pendant ton temps libre, Alex ?',
          'Was machst du gern in deiner Freizeit, Alex?',
          '¿Qué te gusta hacer en tu tiempo libre, Alex?',
          'O que gostas de fazer nos tempos livres, Alex?',
          'Cosa ti piace fare nel tempo libero, Alex?'
        ),
        line(
          'I love sports. I [go] running three times a week.',
          'Я люблю спорт. Я хожу на пробежку три раза в неделю.',
          'J’adore le sport. Je vais courir trois fois par semaine.',
          'Ich liebe Sport. Ich gehe dreimal pro Woche laufen.',
          'Me encanta el deporte. Salgo a correr tres veces por semana.',
          'Adoro desporto. Vou correr três vezes por semana.',
          'Adoro lo sport. Vado a correre tre volte a settimana.'
        ),
        line(
          'Nice! Do you [do] yoga as well?',
          'Здорово! Ты йогой тоже занимаешься?',
          'Chouette ! Tu fais du yoga aussi ?',
          'Toll! Machst du auch Yoga?',
          '¡Qué bien! ¿También haces yoga?',
          'Que bom! Também fazes ioga?',
          'Bello! Fai anche yoga?'
        ),
        line(
          'Sometimes, on Sunday mornings. It helps me relax.',
          'Иногда, по воскресеньям утром. Это помогает мне расслабиться.',
          'Parfois, le dimanche matin. Ça m’aide à me détendre.',
          'Manchmal am Sonntagmorgen. Es hilft mir beim Entspannen.',
          'A veces, los domingos por la mañana. Me ayuda a relajarme.',
          'Às vezes, aos domingos de manhã. Ajuda-me a relaxar.',
          'A volte, la domenica mattina. Mi aiuta a rilassarmi.'
        ),
      ],
    },
    {
      title: 'Music and walks',
      distractors: ['in', 'with'],
      turns: [
        line(
          'How do you relax after a busy day?',
          'Как ты отдыхаешь после насыщенного дня?',
          'Comment te détends-tu après une journée chargée ?',
          'Wie entspannst du dich nach einem stressigen Tag?',
          '¿Cómo te relajas después de un día ajetreado?',
          'Como relaxas depois de um dia agitado?',
          'Come ti rilassi dopo una giornata intensa?'
        ),
        line(
          'I usually go [for] a walk and listen [to] music.',
          'Я обычно иду на прогулку и слушаю музыку.',
          'D’habitude, je vais me promener et j’écoute de la musique.',
          'Normalerweise gehe ich spazieren und höre Musik.',
          'Normalmente salgo a pasear y escucho música.',
          'Normalmente vou dar um passeio e ouço música.',
          'Di solito vado a fare una passeggiata e ascolto musica.'
        ),
        line(
          'Do you play an instrument?',
          'Ты играешь на каком-нибудь инструменте?',
          'Tu joues d’un instrument ?',
          'Spielst du ein Instrument?',
          '¿Tocas algún instrumento?',
          'Tocas algum instrumento?',
          'Suoni qualche strumento?'
        ),
        line(
          'Yes, I play the guitar, though only at home!',
          'Да, я играю на гитаре, правда только дома!',
          'Oui, je joue de la guitare, mais seulement à la maison !',
          'Ja, ich spiele Gitarre, allerdings nur zu Hause!',
          'Sí, toco la guitarra, ¡aunque solo en casa!',
          'Sim, toco guitarra, mas só em casa!',
          'Sì, suono la chitarra, anche se solo a casa!'
        ),
      ],
    },
    {
      title: 'Saturday plans',
      distractors: ['do', 'go'],
      turns: [
        line(
          'Are you free on Saturday afternoon?',
          'Ты свободен в субботу днём?',
          'Tu es libre samedi après-midi ?',
          'Hast du am Samstagnachmittag Zeit?',
          '¿Estás libre el sábado por la tarde?',
          'Estás livre no sábado à tarde?',
          'Sei libero sabato pomeriggio?'
        ),
        line(
          'In the morning I [play] tennis, then I’m free after two.',
          'Утром я играю в теннис, а после двух свободен.',
          'Le matin je joue au tennis, puis je suis libre après quatorze heures.',
          'Vormittags spiele ich Tennis, ab zwei habe ich Zeit.',
          'Por la mañana juego al tenis, y después de las dos estoy libre.',
          'De manhã jogo ténis, depois das duas estou livre.',
          'La mattina gioco a tennis, poi dopo le due sono libero.'
        ),
        line(
          'Let’s [meet] our friends at the park café!',
          'Давай встретимся с друзьями в кафе в парке!',
          'Retrouvons nos amis au café du parc !',
          'Lass uns unsere Freunde im Parkcafé treffen!',
          '¡Quedemos con nuestros amigos en el café del parque!',
          'Vamos encontrar-nos com os amigos no café do parque!',
          'Incontriamo i nostri amici al bar del parco!'
        ),
        line(
          'Sounds great. I’ll bring my camera and take some photos.',
          'Звучит отлично. Я возьму камеру и сделаю несколько фото.',
          'Super idée. J’apporte mon appareil pour prendre des photos.',
          'Klingt super. Ich bringe meine Kamera mit und mache ein paar Fotos.',
          'Suena genial. Llevaré mi cámara y haré algunas fotos.',
          'Parece-me ótimo. Levo a máquina e tiro algumas fotografias.',
          'Ottima idea. Porto la macchina fotografica e faccio qualche foto.'
        ),
      ],
    },
    {
      title: 'Different tastes',
      distractors: ['cook', 'run'],
      turns: [
        line(
          'Do you enjoy [cooking] on Sundays?',
          'Тебе нравится готовить по воскресеньям?',
          'Aimes-tu cuisiner le dimanche ?',
          'Kochst du sonntags gern?',
          '¿Disfrutas cocinando los domingos?',
          'Gostas de cozinhar aos domingos?',
          'Ti piace cucinare la domenica?'
        ),
        line(
          'Yes, I love making soup and fresh bread.',
          'Да, я люблю варить суп и печь свежий хлеб.',
          'Oui, j’adore préparer de la soupe et du pain frais.',
          'Ja, ich mache sehr gern Suppe und frisches Brot.',
          'Sí, me encanta hacer sopa y pan recién hecho.',
          'Sim, adoro fazer sopa e pão fresco.',
          'Sì, adoro fare la zuppa e il pane fresco.'
        ),
        line(
          'And your brother?',
          'А твой брат?',
          'Et ton frère ?',
          'Und dein Bruder?',
          '¿Y tu hermano?',
          'E o teu irmão?',
          'E tuo fratello?'
        ),
        line(
          'He hates cooking, so he prefers [going] cycling instead.',
          'Он терпеть не может готовить, поэтому вместо этого предпочитает кататься на велосипеде.',
          'Il déteste cuisiner, donc il préfère aller faire du vélo.',
          'Er hasst Kochen, deshalb fährt er lieber Fahrrad.',
          'Odia cocinar, así que prefiere salir en bici.',
          'Ele detesta cozinhar, por isso prefere andar de bicicleta.',
          'Odia cucinare, quindi preferisce andare in bicicletta.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'We ___ swimming every Saturday morning.',
      options: ['play', 'do', 'go'],
      answerIndex: 2,
      completed: 'We go swimming every Saturday morning.',
      explanation: line(
        'Use go with -ing activities like swimming, running and cycling.',
        'С занятиями на -ing (swimming, running, cycling) используется go.',
        'Utilisez go avec les activités en -ing : swimming, running, cycling.',
        'Nutze go bei Aktivitäten auf -ing: swimming, running, cycling.',
        'Usa go con actividades en -ing como swimming, running y cycling.',
        'Use go com atividades em -ing como swimming, running e cycling.',
        'Usa go con le attività in -ing come swimming, running e cycling.'
      ),
    },
    {
      prompt: 'She ___ yoga in the living room.',
      options: ['makes', 'does', 'plays'],
      answerIndex: 1,
      completed: 'She does yoga in the living room.',
      explanation: line(
        'Use do/does with yoga, exercise and individual training.',
        'С yoga, exercise и тренировками используется do/does.',
        'On emploie do/does avec yoga et les exercices physiques.',
        'Bei yoga und Übungen ohne Ball steht do/does.',
        'Se usa do/does con yoga, ejercicio y entrenamiento individual.',
        'Usa-se do/does com yoga e exercício físico.',
        'Con yoga ed esercizi fisici si usa do/does.'
      ),
    },
    {
      prompt: 'I love ___ to music on the train.',
      options: ['listen', 'listening', 'listens'],
      answerIndex: 1,
      completed: 'I love listening to music on the train.',
      explanation: line(
        'After like, love, enjoy and hate, use verb + -ing: love listening.',
        'После like, love, enjoy и hate ставится глагол с -ing: love listening.',
        'Après like, love, enjoy et hate, on utilise verbe + -ing : love listening.',
        'Nach like, love, enjoy und hate steht Verb + -ing: love listening.',
        'Después de like, love, enjoy y hate se usa verbo + -ing: love listening.',
        'Depois de like, love, enjoy e hate usa-se verbo + -ing: love listening.',
        'Dopo like, love, enjoy e hate si usa verbo + -ing: love listening.'
      ),
    },
    {
      prompt: 'Let’s go ___ a walk by the river.',
      options: ['to', 'for', 'at'],
      answerIndex: 1,
      completed: 'Let’s go for a walk by the river.',
      explanation: line(
        'The fixed English phrase is go for a walk.',
        'Устойчивое английское выражение — go for a walk.',
        'L’expression figée en anglais est go for a walk.',
        'Die feste Wendung lautet go for a walk.',
        'La expresión fija en inglés es go for a walk.',
        'A expressão fixa em inglês é go for a walk.',
        'L’espressione fissa in inglese è go for a walk.'
      ),
    },
    {
      prompt: 'He ___ tennis with his sister on Sundays.',
      options: ['plays', 'goes', 'does'],
      answerIndex: 0,
      completed: 'He plays tennis with his sister on Sundays.',
      explanation: line(
        'Ball and racket sports take play: plays tennis.',
        'С играми с мячом и ракеткой используется play: plays tennis.',
        'Les sports de balle ou de raquette utilisent play : plays tennis.',
        'Ball- und Schlägersportarten stehen mit play: plays tennis.',
        'Los deportes de pelota o raqueta llevan play: plays tennis.',
        'Desportos com bola ou raquete usam play: plays tennis.',
        'Gli sport con la palla o la racchetta vogliono play: plays tennis.'
      ),
    },
    {
      prompt: 'Anna enjoys ___ photos of birds in the park.',
      options: ['making', 'doing', 'taking'],
      answerIndex: 2,
      completed: 'Anna enjoys taking photos of birds in the park.',
      explanation: line(
        'In English you take photos (never “make” or “do” photos).',
        'По-английски говорят take photos (не «make» и не «do»).',
        'En anglais, on dit take photos (et non « make photos »).',
        'Auf Englisch heißt es take photos (nicht „make photos“).',
        'En inglés se dice take photos (no «make photos»).',
        'Em inglês diz-se take photos (não «make photos»).',
        'In inglese si dice take photos (non «make photos»).'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say swimming on Saturdays is your habit (we / go / swimming / on Saturdays).',
        'Мы ходим плавать по субботам.',
        'Nous allons nager le samedi.',
        'Wir gehen samstags schwimmen.',
        'Vamos a nadar los sábados.',
        'Vamos nadar aos sábados.',
        'Andiamo a nuotare il sabato.'
      ),
      tokens: ['We', 'go', 'swimming', 'on', 'Saturdays.'],
      sentence: 'We go swimming on Saturdays.',
      explanation: line(
        'Use go swimming + on Saturdays.',
        'Для плавания используется go swimming, а с днями недели — предлог on: «We go swimming on Saturdays.»',
        'On emploie go swimming pour l’activité en -ing et on devant le jour : « We go swimming on Saturdays. »',
        'Für Aktivitäten auf -ing steht go (go swimming) und vor Wochentagen on: „We go swimming on Saturdays.“',
        'Usa go swimming para la actividad en -ing y on delante del día: «We go swimming on Saturdays.»',
        'Use go swimming para a atividade em -ing e on antes do dia: «We go swimming on Saturdays.»',
        'Usa go swimming per l’attività in -ing e on davanti al giorno: «We go swimming on Saturdays.»'
      ),
    },
    {
      translation: line(
        'Say she practises yoga two times a week (do / yoga).',
        'Она занимается йогой два раза в неделю.',
        'Elle fait du yoga deux fois par semaine.',
        'Sie macht zweimal pro Woche Yoga.',
        'Ella hace yoga dos veces por semana.',
        'Ela faz ioga duas vezes por semana.',
        'Lei fa yoga due volte a settimana.'
      ),
      tokens: ['She', 'does', 'yoga', 'twice', 'a', 'week.'],
      sentence: 'She does yoga twice a week.',
      explanation: line(
        'Use does with she for yoga and put twice a week at the end: “She does yoga twice a week.”',
        'С yoga используется глагол do (с she — does yoga), а выражение частоты twice a week ставится в конце: «She does yoga twice a week.»',
        'Avec yoga, on emploie do (does avec she), et l’expression twice a week se place à la fin : « She does yoga twice a week. »',
        'Mit yoga verwendet man do (bei she: does yoga), und twice a week steht am Satzende: „She does yoga twice a week.“',
        'Con yoga se usa do (con she, does yoga) y twice a week va al final de la frase: «She does yoga twice a week.»',
        'Com yoga usa-se do (com she, does yoga) e twice a week fica no fim da frase: «She does yoga twice a week.»',
        'Con yoga si usa do (con she, does yoga) e twice a week va alla fine della frase: «She does yoga twice a week.»'
      ),
    },
    {
      translation: line(
        'Say music is something you love hearing (I / love / listen to music).',
        'Я обожаю слушать музыку.',
        'J’adore écouter de la musique.',
        'Ich höre sehr gern Musik.',
        'Me encanta escuchar música.',
        'Adoro ouvir música.',
        'Adoro ascoltare la musica.'
      ),
      tokens: ['I', 'love', 'listening', 'to', 'music.'],
      sentence: 'I love listening to music.',
      explanation: line(
        'Use love + -ing and keep “to” after listening: love listening to music.',
        'После love ставьте -ing и сохраняйте «to»: love listening to music.',
        'Utilisez love + -ing et gardez « to » : love listening to music.',
        'Nach love steht -ing und nach listening immer „to“: love listening to music.',
        'Usa love + -ing y mantén «to»: love listening to music.',
        'Use love + -ing e mantenha «to»: love listening to music.',
        'Usa love + -ing e mantieni «to»: love listening to music.'
      ),
    },
    {
      translation: line(
        'Say he walks outdoors after eating dinner (go for a walk).',
        'Он часто ходит на прогулку после ужина.',
        'Il va souvent se promener après le dîner.',
        'Er geht nach dem Abendessen oft spazieren.',
        'Él a menudo sale a pasear después de cenar.',
        'Ele vai muitas vezes dar um passeio depois do jantar.',
        'Lui va spesso a fare una passeggiata dopo cena.'
      ),
      tokens: ['He', 'often', 'goes', 'for', 'a', 'walk', 'after', 'dinner.'],
      sentence: 'He often goes for a walk after dinner.',
      explanation: line(
        'Put often before goes, and use the fixed phrase go for a walk.',
        'Ставьте often перед goes и используйте выражение go for a walk.',
        'Placez often avant goes et utilisez l’expression go for a walk.',
        'Setze often vor goes und nutze die Wendung go for a walk.',
        'Coloca often antes de goes y usa la expresión go for a walk.',
        'Coloque often antes de goes e use a expressão go for a walk.',
        'Metti often prima di goes e usa l’espressione go for a walk.'
      ),
    },
    {
      translation: line(
        'Say they spend time with friends on Fridays (meet friends).',
        'По пятницам они встречаются с друзьями.',
        'Ils retrouvent des amis le vendredi.',
        'Freitags treffen sie Freunde.',
        'Quedan con amigos los viernes.',
        'Eles encontram-se com amigos às sextas.',
        'Incontrano gli amici il venerdì.'
      ),
      tokens: ['They', 'meet', 'friends', 'on', 'Fridays.'],
      sentence: 'They meet friends on Fridays.',
      explanation: line(
        'Meet takes the person directly without “with”: meet friends.',
        'После meet предлог «with» не нужен: meet friends.',
        'Meet se construit directement sans « with » : meet friends.',
        'Nach meet steht kein „with“: meet friends.',
        'Meet se usa sin «with»: meet friends.',
        'Meet usa-se sem «with»: meet friends.',
        'Meet si usa senza «with»: meet friends.'
      ),
    },
    {
      translation: line(
        'Say he dislikes getting up early (hate / wake up / early).',
        'Он ненавидит просыпаться рано.',
        'Il déteste se réveiller tôt.',
        'Er hasst es, früh aufzuwachen.',
        'Él odia despertarse temprano.',
        'Ele detesta acordar cedo.',
        'Lui odia svegliarsi presto.'
      ),
      tokens: ['He', 'hates', 'waking', 'up', 'early.'],
      sentence: 'He hates waking up early.',
      explanation: line(
        'After hates, use the -ing form: waking up.',
        'После hates используется форма на -ing: waking up.',
        'Après hates, on emploie la forme en -ing : waking up.',
        'Nach hates steht die -ing-Form: waking up.',
        'Después de hates se usa la forma en -ing: waking up.',
        'Depois de hates usa-se a forma em -ing: waking up.',
        'Dopo hates si usa la forma in -ing: waking up.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'I listen music every evening.',
      options: [
        'I listen to music every evening.',
        'I listen at music every evening.',
        'I listening music every evening.',
      ],
      answerIndex: 0,
      explanation: line(
        'Always say listen to + thing: listen to music.',
        'Всегда говорите listen to + дополнение: listen to music.',
        'Dites toujours listen to + objet : listen to music.',
        'Sage immer listen to + Objekt: listen to music.',
        'Di siempre listen to + objeto: listen to music.',
        'Diga sempre listen to + objeto: listen to music.',
        'Di’ sempre listen to + oggetto: listen to music.'
      ),
    },
    {
      mistake: 'She plays running in the park.',
      options: [
        'She does running in the park.',
        'She goes running in the park.',
        'She makes running in the park.',
      ],
      answerIndex: 1,
      explanation: line(
        'Use go with -ing sports: She goes running.',
        'С видами спорта на -ing используется go: She goes running.',
        'Les sports en -ing utilisent go : She goes running.',
        'Sportarten auf -ing stehen mit go: She goes running.',
        'Los deportes en -ing usan go: She goes running.',
        'Os desportos em -ing usam go: She goes running.',
        'Gli sport in -ing vogliono go: She goes running.'
      ),
    },
    {
      mistake: 'He makes photos of the city.',
      options: [
        'He does photos of the city.',
        'He plays photos of the city.',
        'He takes photos of the city.',
      ],
      answerIndex: 2,
      explanation: line(
        'The right collocation is take photos: He takes photos.',
        'Правильное сочетание — take photos: He takes photos.',
        'La bonne expression est take photos : He takes photos.',
        'Die richtige Verbindung lautet take photos: He takes photos.',
        'La combinación correcta es take photos: He takes photos.',
        'A combinação certa é take photos: He takes photos.',
        'La combinazione giusta è take photos: He takes photos.'
      ),
    },
    {
      mistake: 'We like cook pasta on Sundays.',
      options: [
        'We like cooking pasta on Sundays.',
        'We like cooks pasta on Sundays.',
        'We liking cook pasta on Sundays.',
      ],
      answerIndex: 0,
      explanation: line(
        'After like, use verb + -ing (or to + verb): We like cooking.',
        'После like используйте глагол с -ing (или to + глагол): We like cooking.',
        'Après like, utilisez verbe + -ing (ou to + verbe) : We like cooking.',
        'Nach like steht Verb + -ing (oder to + Verb): We like cooking.',
        'Después de like se usa verbo + -ing (o to + verbo): We like cooking.',
        'Depois de like usa-se verbo + -ing (ou to + verbo): We like cooking.',
        'Dopo like si usa verbo + -ing (o to + verbo): We like cooking.'
      ),
    },
    {
      mistake: 'They make yoga twice a week.',
      options: [
        'They play yoga twice a week.',
        'They do yoga twice a week.',
        'They go yoga twice a week.',
      ],
      answerIndex: 1,
      explanation: line(
        'Yoga takes do (never make or play): They do yoga.',
        'Со словом yoga используется do (не make и не play): They do yoga.',
        'Avec yoga, on emploie do (jamais make ni play) : They do yoga.',
        'Mit yoga steht do (nie make oder play): They do yoga.',
        'Con yoga se usa do (nunca make ni play): They do yoga.',
        'Com yoga usa-se do (nunca make nem play): They do yoga.',
        'Con yoga si usa do (mai make o play): They do yoga.'
      ),
    },
    {
      mistake: 'I play guitar in my free time, and I go to a walk.',
      options: [
        'I play the guitar in my free time, and I go a walk.',
        'I play the guitar in my free time, and I go on walk.',
        'I play the guitar in my free time, and I go for a walk.',
      ],
      answerIndex: 2,
      explanation: line(
        'Use play the guitar and go for a walk.',
        'Говорите play the guitar и go for a walk.',
        'Utilisez play the guitar et go for a walk.',
        'Man sagt play the guitar und go for a walk.',
        'Usa play the guitar y go for a walk.',
        'Use play the guitar e go for a walk.',
        'Usa play the guitar e go for a walk.'
      ),
    },
  ],
});
