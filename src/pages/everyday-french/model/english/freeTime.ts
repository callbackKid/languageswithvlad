import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 13 new vocabulary (24 exact new tokens on top of Lessons 1–12):
// play, plays, swimming, running, cycling, tennis, guitar, yoga, walk, take, takes, photos,
// love, hates, cooking, listening, park, pool, weekend, free, for, after, friends, Saturday.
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
        'Use play for ball games and instruments; go + -ing for moving outdoor activities; and do for exercise without a ball.',
        'Используйте play для игр с мячом и музыкальных инструментов; go + -ing для подвижных занятий; do для упражнений без мяча.',
        'Utilisez play pour les jeux de balle et les instruments ; go + -ing pour les activités en mouvement ; do pour les exercices sans ballon.',
        'Verwende play für Ballspiele und Instrumente, go + -ing für Bewegungsaktivitäten und do für Übungen ohne Ball.',
        'Usa play para deportes de pelota e instrumentos; go + -ing para actividades de movimiento; do para ejercicios sin pelota.',
        'Use play para jogos com bola e instrumentos; go + -ing para atividades de movimento; do para exercícios sem bola.',
        'Usa play per sport con la palla e strumenti; go + -ing per attività di movimento; do per esercizi senza palla.'
      ),
      examples: [
        {
          sentence: 'He plays tennis and the guitar.',
          translation: line(
            'His hobbies are tennis and guitar.',
            'Он играет в теннис и на гитаре.',
            'Il joue au tennis et de la guitare.',
            'Er spielt Tennis und Gitarre.',
            'Él juega al tenis y toca la guitarra.',
            'Ele joga ténis e toca guitarra.',
            'Lui gioca a tennis e suona la chitarra.'
          ),
        },
        {
          sentence: 'We go swimming on Saturday.',
          translation: line(
            'Swimming is our Saturday activity.',
            'В субботу мы ходим плавать.',
            'Nous allons nager le samedi.',
            'Am Samstag gehen wir schwimmen.',
            'Vamos a nadar el sábado.',
            'Vamos nadar ao sábado.',
            'Andiamo a nuotare il sabato.'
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
      pattern: 'I love cooking · He hates running',
      explanation: line(
        'To talk about hobbies you enjoy or dislike in general, put verb + -ing after like, love and hate.',
        'Чтобы рассказать, что вам нравится или не нравится делать вообще, ставьте глагол с -ing после like, love и hate.',
        'Pour parler de ce que vous aimez ou n’aimez pas faire en général, utilisez verbe + -ing après like, love et hate.',
        'Um über Vorlieben und Abneigungen im Allgemeinen zu sprechen, folgt nach like, love und hate das Verb mit -ing.',
        'Para hablar de lo que te gusta o no te gusta hacer en general, pon verbo + -ing después de like, love y hate.',
        'Para falar do que gosta ou não gosta de fazer em geral, use verbo + -ing depois de like, love e hate.',
        'Per parlare di ciò che ti piace o non ti piace fare in generale, usa verbo + -ing dopo like, love e hate.'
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
            'Adoro ascoltare musica.'
          ),
        },
        {
          sentence: 'He hates running in the morning.',
          translation: line(
            'Morning runs are not for him.',
            'Он терпеть не может бегать по утрам.',
            'Il déteste courir le matin.',
            'Er hasst es, morgens zu laufen.',
            'Él odia correr por la mañana.',
            'Ele detesta correr de manhã.',
            'Odia correre la mattina.'
          ),
        },
      ],
    },
    {
      title: 'Listen to, go for a walk and meet friends',
      pattern: 'listen to music · go for a walk',
      explanation: line(
        'Remember the prepositions: listen TO music, go FOR a walk, and meet friends (no “with”).',
        'Запомните предлоги: listen TO music, go FOR a walk, но meet friends (без «with»).',
        'Retenez les prépositions : listen TO music, go FOR a walk, mais meet friends (sans « with »).',
        'Merke dir die Präpositionen: listen TO music, go FOR a walk, aber meet friends (ohne „with“).',
        'Recuerda las preposiciones: listen TO music, go FOR a walk, pero meet friends (sin «with»).',
        'Lembre-se das preposições: listen TO music, go FOR a walk, mas meet friends (sem «with»).',
        'Ricorda le preposizioni: listen TO music, go FOR a walk, ma meet friends (senza «with»).'
      ),
      examples: [
        {
          sentence: 'We often go for a walk after dinner.',
          translation: line(
            'Walking after dinner is a habit.',
            'Мы часто ходим на прогулку после ужина.',
            'Nous allons souvent nous promener après le dîner.',
            'Wir gehen nach dem Abendessen oft spazieren.',
            'A menudo salimos a pasear después de cenar.',
            'Vamos muitas vezes dar um passeio depois do jantar.',
            'Andiamo spesso a fare una passeggiata dopo cena.'
          ),
        },
        {
          sentence: 'I meet friends at the weekend.',
          translation: line(
            'I spend weekend time with friends.',
            'На выходных я встречаюсь с друзьями.',
            'Je retrouve des amis le week-end.',
            'Am Wochenende treffe ich Freunde.',
            'Quedo con amigos el fin de semana.',
            'Encontro-me com amigos ao fim de semana.',
            'Incontro gli amici nel fine settimana.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'I go swimming on Sunday.',
      second: 'I play swimming on Sunday.',
      wrong: 'second',
      note: line(
        'Activities ending in -ing (swimming, running, cycling) take go, never play.',
        'Занятия на -ing (swimming, running, cycling) используются с go, а не с play.',
        'Les activités en -ing (swimming, running, cycling) s’emploient avec go, jamais avec play.',
        'Aktivitäten auf -ing (swimming, running, cycling) stehen mit go, nie mit play.',
        'Las actividades en -ing (swimming, running, cycling) llevan go, nunca play.',
        'Atividades terminadas em -ing (swimming, running, cycling) usam go, nunca play.',
        'Le attività in -ing (swimming, running, cycling) vogliono go, mai play.'
      ),
    },
    {
      first: 'We listen to music.',
      second: 'We listen music.',
      wrong: 'second',
      note: line(
        'Always put “to” after listen before an object: “listen to music”.',
        'После listen перед дополнением всегда нужно «to»: «listen to music».',
        'Mettez toujours « to » après listen devant un complément : « listen to music ».',
        'Nach listen steht vor einem Objekt immer „to“: „listen to music“.',
        'Pon siempre «to» después de listen antes de un objeto: «listen to music».',
        'Ponha sempre «to» depois de listen antes de um objeto: «listen to music».',
        'Metti sempre «to» dopo listen davanti a un oggetto: «listen to music».'
      ),
    },
    {
      first: 'He does yoga every morning.',
      second: 'He plays yoga every morning.',
      wrong: 'second',
      note: line(
        'Say do yoga — never “play yoga”.',
        'Говорите do yoga — а не «play yoga».',
        'On dit do yoga — jamais « play yoga ».',
        'Man sagt do yoga — nie „play yoga“.',
        'Se dice do yoga — nunca «play yoga».',
        'Diz-se do yoga — nunca «play yoga».',
        'Si dice do yoga — mai «play yoga».'
      ),
    },
  ],
  words: [
    {
      word: 'go swimming',
      example: 'We go swimming at the pool.',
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
      example: 'He goes running in the park.',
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
      example: 'They go cycling on Saturday.',
      meaning: line(
        'ride a bike for fun',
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
      example: 'Ana plays tennis on Sunday.',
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
      example: 'I play the guitar at home.',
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
        'practise yoga',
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
      example: 'I listen to music at night.',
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
      example: 'We go for a walk in the park.',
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
      example: 'I meet friends on Friday.',
      meaning: line(
        'spend time with friends',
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
      example: 'He takes photos in the city.',
      meaning: line(
        'make pictures',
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
        'At the weekend, I am free.',
        'We often go for a walk in the park.',
        'She goes swimming on Saturday.',
        'They meet friends on Sunday.',
      ],
    },
    {
      title: 'Likes and dislikes',
      phrases: [
        'I love cooking Italian food.',
        'He likes cycling in the park.',
        'I love listening to music.',
        'She hates running in the morning.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'At the pool',
      distractors: ['play', 'do'],
      turns: [
        line(
          'What do you do at the weekend, Sam?',
          'Чем ты занимаешься на выходных, Сэм?',
          'Que fais-tu le week-end, Sam ?',
          'Was machst du am Wochenende, Sam?',
          '¿Qué haces el fin de semana, Sam?',
          'O que fazes ao fim de semana, Sam?',
          'Cosa fai nel fine settimana, Sam?'
        ),
        line(
          'I [go] swimming at the pool on Saturday.',
          'В субботу я хожу плавать в бассейн.',
          'Je vais nager à la piscine le samedi.',
          'Am Samstag gehe ich im Schwimmbad schwimmen.',
          'El sábado voy a nadar a la piscina.',
          'Ao sábado vou nadar na piscina.',
          'Il sabato vado a nuotare in piscina.'
        ),
        line(
          'Do you go early?',
          'Ты ходишь рано?',
          'Y vas-tu tôt ?',
          'Gehst du früh?',
          '¿Vas temprano?',
          'Vais cedo?',
          'Ci vai presto?'
        ),
        line(
          'Yes, at eight o’clock!',
          'Да, в восемь часов!',
          'Oui, à huit heures !',
          'Ja, um acht Uhr!',
          '¡Sí, a las ocho en punto!',
          'Sim, às oito em ponto!',
          'Sì, alle otto in punto!'
        ),
      ],
    },
    {
      title: 'Running in the park',
      distractors: ['plays', 'does'],
      turns: [
        line(
          'Where is Ana?',
          'Где Ана?',
          'Où est Ana ?',
          'Wo ist Ana?',
          '¿Dónde está Ana?',
          'Onde está a Ana?',
          'Dov’è Ana?'
        ),
        line(
          'She [goes] running in the park every morning.',
          'Она ходит на пробежку в парк каждое утро.',
          'Elle va courir au parc chaque matin.',
          'Sie geht jeden Morgen im Park laufen.',
          'Sale a correr por el parque todas las mañanas.',
          'Ela vai correr no parque todas as manhãs.',
          'Va a correre al parco ogni mattina.'
        ),
        line(
          'Does she go running at night?',
          'Она ходит на пробежку вечером?',
          'Va-t-elle courir le soir ?',
          'Geht sie abends laufen?',
          '¿Sale a correr por la noche?',
          'Vai correr à noite?',
          'Va a correre la sera?'
        ),
        line(
          'No, she [hates] running in the dark!',
          'Нет, она терпеть не может бегать в темноте!',
          'Non, elle déteste courir dans le noir !',
          'Nein, sie hasst es, im Dunkeln zu laufen!',
          '¡No, odia correr a oscuras!',
          'Não, ela detesta correr no escuro!',
          'No, odia correre al buio!'
        ),
      ],
    },
    {
      title: 'Playing tennis',
      distractors: ['go', 'do'],
      turns: [
        line(
          'Are you [free] on Saturday?',
          'Ты свободен в субботу?',
          'Es-tu libre samedi ?',
          'Hast du am Samstag Zeit?',
          '¿Estás libre el sábado?',
          'Estás livre ao sábado?',
          'Sei libero sabato?'
        ),
        line(
          'Yes! I [play] tennis in the morning.',
          'Да! Утром я играю в теннис.',
          'Oui ! Je joue au tennis le matin.',
          'Ja! Morgens spiele ich Tennis.',
          '¡Sí! Juego al tenis por la mañana.',
          'Sim! Jogo ténis de manhã.',
          'Sì! Gioco a tennis la mattina.'
        ),
        line(
          'Does your brother play tennis, too?',
          'Твой брат тоже играет в теннис?',
          'Ton frère joue-t-il au tennis aussi ?',
          'Spielt dein Bruder auch Tennis?',
          '¿Tu hermano también juega al tenis?',
          'O teu irmão também joga ténis?',
          'Anche tuo fratello gioca a tennis?'
        ),
        line(
          'Yes, he plays tennis on Sunday.',
          'Да, он играет в теннис в воскресенье.',
          'Oui, il joue au tennis le dimanche.',
          'Ja, er spielt am Sonntag Tennis.',
          'Sí, juega al tenis el domingo.',
          'Sim, ele joga ténis ao domingo.',
          'Sì, gioca a tennis la domenica.'
        ),
      ],
    },
    {
      title: 'Yoga at home',
      distractors: ['plays', 'goes'],
      turns: [
        line(
          'Do you [do] yoga, Ana?',
          'Ты занимаешься йогой, Ана?',
          'Fais-tu du yoga, Ana ?',
          'Machst du Yoga, Ana?',
          '¿Haces yoga, Ana?',
          'Fazes ioga, Ana?',
          'Fai yoga, Ana?'
        ),
        line(
          'Yes, I do yoga twice a week.',
          'Да, я занимаюсь йогой два раза в неделю.',
          'Oui, je fais du yoga deux fois par semaine.',
          'Ja, ich mache zweimal pro Woche Yoga.',
          'Sí, hago yoga dos veces por semana.',
          'Sim, faço ioga duas vezes por semana.',
          'Sì, faccio yoga due volte a settimana.'
        ),
        line(
          'Does your sister do yoga?',
          'Твоя сестра занимается йогой?',
          'Ta sœur fait-elle du yoga ?',
          'Macht deine Schwester Yoga?',
          '¿Tu hermana hace yoga?',
          'A tua irmã faz ioga?',
          'Tua sorella fa yoga?'
        ),
        line(
          'Yes, she [does] yoga at home on Sunday.',
          'Да, по воскресеньям она занимается йогой дома.',
          'Oui, elle fait du yoga à la maison le dimanche.',
          'Ja, sie macht am Sonntag zu Hause Yoga.',
          'Sí, hace yoga en casa el domingo.',
          'Sim, ela faz ioga em casa ao domingo.',
          'Sì, fa yoga a casa la domenica.'
        ),
      ],
    },
    {
      title: 'Walk and music',
      distractors: ['in', 'at'],
      turns: [
        line(
          'What do you do [after] dinner?',
          'Что ты делаешь после ужина?',
          'Que fais-tu après le dîner ?',
          'Was machst du nach dem Abendessen?',
          '¿Qué haces después de cenar?',
          'O que fazes depois do jantar?',
          'Cosa fai dopo cena?'
        ),
        line(
          'I usually go [for] a walk in the park.',
          'Я обычно иду на прогулку в парк.',
          'D’habitude, je vais me promener au parc.',
          'Normalerweise gehe ich im Park spazieren.',
          'Normalmente salgo a pasear por el parque.',
          'Normalmente vou dar um passeio no parque.',
          'Di solito vado a fare una passeggiata al parco.'
        ),
        line(
          'Do you listen to music?',
          'Ты слушаешь музыку?',
          'Écoutes-tu de la musique ?',
          'Hörst du Musik?',
          '¿Escuchas música?',
          'Ouves música?',
          'Ascolti musica?'
        ),
        line(
          'Yes, I love listening to music!',
          'Да, я обожаю слушать музыку!',
          'Oui, j’adore écouter de la musique !',
          'Ja, ich höre sehr gern Musik!',
          '¡Sí, me encanta escuchar música!',
          'Sim, adoro ouvir música!',
          'Sì, adoro ascoltare musica!'
        ),
      ],
    },
    {
      title: 'Playing the guitar',
      distractors: ['does', 'goes'],
      turns: [
        line(
          'Listen! Who [plays] the guitar?',
          'Послушай! Кто играет на гитаре?',
          'Écoute ! Qui joue de la guitare ?',
          'Hör zu! Wer spielt Gitarre?',
          '¡Escucha! ¿Quién toca la guitarra?',
          'Ouve! Quem toca guitarra?',
          'Ascolta! Chi suona la chitarra?'
        ),
        line(
          'My brother! He plays the [guitar] at home.',
          'Мой брат! Он играет на гитаре дома.',
          'Mon frère ! Il joue de la guitare à la maison.',
          'Mein Bruder! Er spielt zu Hause Gitarre.',
          '¡Mi hermano! Toca la guitarra en casa.',
          'O meu irmão! Ele toca guitarra em casa.',
          'Mio fratello! Suona la chitarra a casa.'
        ),
        line(
          'Does he play every day?',
          'Он играет каждый день?',
          'Joue-t-il tous les jours ?',
          'Spielt er jeden Tag?',
          '¿Toca todos los días?',
          'Toca todos os dias?',
          'Suona ogni giorno?'
        ),
        line(
          'Yes, after work!',
          'Да, после работы!',
          'Oui, après le travail !',
          'Ja, nach der Arbeit!',
          '¡Sí, después del trabajo!',
          'Sim, depois do trabalho!',
          'Sì, dopo il lavoro!'
        ),
      ],
    },
    {
      title: 'Cycling together',
      distractors: ['play', 'do'],
      turns: [
        line(
          'Where are their bikes?',
          'Где их велосипеды?',
          'Où sont leurs vélos ?',
          'Wo sind ihre Fahrräder?',
          '¿Dónde están sus bicis?',
          'Onde estão as bicicletas deles?',
          'Dove sono le loro bici?'
        ),
        line(
          'They are in the park! They [go] cycling on Sunday.',
          'Они в парке! По воскресеньям они катаются на велосипедах.',
          'Ils sont au parc ! Ils font du vélo le dimanche.',
          'Sie sind im Park! Sonntags fahren sie Rad.',
          '¡Están en el parque! Montan en bicicleta el domingo.',
          'Estão no parque! Andam de bicicleta ao domingo.',
          'Sono al parco! La domenica vanno in bicicletta.'
        ),
        line(
          'Do you like [cycling], Sam?',
          'Тебе нравится кататься на велосипеде, Сэм?',
          'Aimes-tu faire du vélo, Sam ?',
          'Fährst du gern Rad, Sam?',
          '¿Te gusta montar en bicicleta, Sam?',
          'Gostas de andar de bicicleta, Sam?',
          'Ti piace andare in bicicletta, Sam?'
        ),
        line(
          'Yes, I love cycling in the city!',
          'Да, я люблю кататься по городу!',
          'Oui, j’adore faire du vélo en ville !',
          'Ja, ich fahre gern in der Stadt Rad!',
          '¡Sí, me encanta ir en bici por la ciudad!',
          'Sim, adoro andar de bicicleta na cidade!',
          'Sì, adoro andare in bicicletta in città!'
        ),
      ],
    },
    {
      title: 'Taking photos',
      distractors: ['do', 'play'],
      turns: [
        line(
          'Look at this old photo, Ana!',
          'Посмотри на это старое фото, Ана!',
          'Regarde cette vieille photo, Ana !',
          'Schau dir dieses alte Foto an, Ana!',
          '¡Mira esta foto antigua, Ana!',
          'Olha para esta foto antiga, Ana!',
          'Guarda questa vecchia foto, Ana!'
        ),
        line(
          'Nice! Do you [take] photos often?',
          'Здорово! Ты часто фотографируешь?',
          'Chouette ! Prends-tu souvent des photos ?',
          'Schön! Machst du oft Fotos?',
          '¡Qué bien! ¿Haces fotos a menudo?',
          'Que giro! Tiras fotografias muitas vezes?',
          'Bello! Fai spesso foto?'
        ),
        line(
          'Yes, I take [photos] in the park and the city.',
          'Да, я фотографирую в парке и в городе.',
          'Oui, je prends des photos au parc et en ville.',
          'Ja, ich mache Fotos im Park und in der Stadt.',
          'Sí, hago fotos en el parque y en la ciudad.',
          'Sim, tiro fotografias no parque e na cidade.',
          'Sì, faccio foto al parco e in città.'
        ),
        line(
          'My sister takes good photos, too!',
          'Моя сестра тоже делает хорошие фото!',
          'Ma sœur prend de belles photos aussi !',
          'Meine Schwester macht auch gute Fotos!',
          '¡Mi hermana también hace buenas fotos!',
          'A minha irmã também tira boas fotografias!',
          'Anche mia sorella fa belle foto!'
        ),
      ],
    },
    {
      title: 'Meeting friends',
      distractors: ['takes', 'plays'],
      turns: [
        line(
          'What do you do on Friday night?',
          'Что ты делаешь в пятницу вечером?',
          'Que fais-tu le vendredi soir ?',
          'Was machst du am Freitagabend?',
          '¿Qué haces el viernes por la noche?',
          'O que fazes na sexta à noite?',
          'Cosa fai il venerdì sera?'
        ),
        line(
          'I [meet] friends after work.',
          'После работы я встречаюсь с друзьями.',
          'Je retrouve des amis après le travail.',
          'Nach der Arbeit treffe ich Freunde.',
          'Quedo con amigos después del trabajo.',
          'Encontro-me com amigos depois do trabalho.',
          'Incontro gli amici dopo il lavoro.'
        ),
        line(
          'Do you have dinner at home?',
          'Вы ужинаете дома?',
          'Dînez-vous à la maison ?',
          'Esst ihr zu Hause zu Abend?',
          '¿Cenáis en casa?',
          'Jantam em casa?',
          'Cenate a casa?'
        ),
        line(
          'Yes, we [love] cooking dinner at home!',
          'Да, мы обожаем готовить ужин дома!',
          'Oui, nous adorons préparer le dîner à la maison !',
          'Ja, wir kochen sehr gern zu Hause Abendessen!',
          '¡Sí, nos encanta preparar la cena en casa!',
          'Sim, adoramos fazer o jantar em casa!',
          'Sì, adoriamo cucinare la cena a casa!'
        ),
      ],
    },
    {
      title: 'Love cooking',
      distractors: ['cook', 'swimming'],
      turns: [
        line(
          'Do you like [cooking], Sam?',
          'Тебе нравится готовить, Сэм?',
          'Aimes-tu cuisiner, Sam ?',
          'Kochst du gern, Sam?',
          '¿Te gusta cocinar, Sam?',
          'Gostas de cozinhar, Sam?',
          'Ti piace cucinare, Sam?'
        ),
        line(
          'Yes, I [love] cooking Italian food at the weekend!',
          'Да, я обожаю готовить итальянскую еду на выходных!',
          'Oui, j’adore cuisiner italien le week-end !',
          'Ja, ich koche am Wochenende sehr gern italienisch!',
          '¡Sí, me encanta cocinar comida italiana el fin de semana!',
          'Sim, adoro cozinhar comida italiana ao fim de semana!',
          'Sì, adoro cucinare cibo italiano nel fine settimana!'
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
          'He hates cooking! He goes cycling on Sunday.',
          'Он терпеть не может готовить! По воскресеньям он катается на велосипеде.',
          'Il déteste cuisiner ! Le dimanche, il va faire du vélo.',
          'Er hasst Kochen! Am Sonntag fährt er Rad.',
          '¡Odia cocinar! El domingo sale en bici.',
          'Ele detesta cozinhar! Ao domingo vai andar de bicicleta.',
          'Odia cucinare! La domenica va in bicicletta.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'We ___ swimming on Saturday morning.',
      options: ['play', 'do', 'go'],
      answerIndex: 2,
      completed: 'We go swimming on Saturday morning.',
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
      prompt: 'She ___ yoga at home.',
      options: ['goes', 'does', 'plays'],
      answerIndex: 1,
      completed: 'She does yoga at home.',
      explanation: line(
        'Use do/does with yoga: “She does yoga.”',
        'С yoga используется do/does: «She does yoga.»',
        'On emploie do/does avec yoga : « She does yoga. »',
        'Bei yoga steht do/does: „She does yoga.“',
        'Se usa do/does con yoga: «She does yoga.»',
        'Usa-se do/does com yoga: «She does yoga.»',
        'Con yoga si usa do/does: «She does yoga.»'
      ),
    },
    {
      prompt: 'I love ___ to music at night.',
      options: ['listen', 'listening', 'listens'],
      answerIndex: 1,
      completed: 'I love listening to music at night.',
      explanation: line(
        'After like, love and hate, use verb + -ing: love listening.',
        'После like, love и hate ставится глагол с -ing: love listening.',
        'Après like, love et hate, on utilise verbe + -ing : love listening.',
        'Nach like, love und hate steht Verb + -ing: love listening.',
        'Después de like, love y hate se usa verbo + -ing: love listening.',
        'Depois de like, love e hate usa-se verbo + -ing: love listening.',
        'Dopo like, love e hate si usa verbo + -ing: love listening.'
      ),
    },
    {
      prompt: 'We go ___ a walk in the park.',
      options: ['to', 'for', 'at'],
      answerIndex: 1,
      completed: 'We go for a walk in the park.',
      explanation: line(
        'The fixed English phrase is “go for a walk”.',
        'Устойчивое английское выражение — «go for a walk».',
        'L’expression figée en anglais est « go for a walk ».',
        'Die feste Wendung lautet „go for a walk“.',
        'La expresión fija en inglés es «go for a walk».',
        'A expressão fixa em inglês é «go for a walk».',
        'L’espressione fissa in inglese è «go for a walk».'
      ),
    },
    {
      prompt: 'He ___ tennis on Sunday.',
      options: ['plays', 'goes', 'does'],
      answerIndex: 0,
      completed: 'He plays tennis on Sunday.',
      explanation: line(
        'Ball sports take play: “He plays tennis.”',
        'С играми с мячом используется play: «He plays tennis.»',
        'Les sports de balle utilisent play : « He plays tennis. »',
        'Ballsportarten stehen mit play: „He plays tennis.“',
        'Los deportes de pelota llevan play: «He plays tennis.»',
        'Desportos com bola usam play: «He plays tennis.»',
        'Gli sport con la palla vogliono play: «He plays tennis.»'
      ),
    },
    {
      prompt: 'Ana ___ photos in the park.',
      options: ['does', 'plays', 'takes'],
      answerIndex: 2,
      completed: 'Ana takes photos in the park.',
      explanation: line(
        'In English you take photos: “Ana takes photos.”',
        'По-английски говорят take photos: «Ana takes photos.»',
        'En anglais, on dit take photos : « Ana takes photos. »',
        'Auf Englisch heißt es take photos: „Ana takes photos.“',
        'En inglés se dice take photos: «Ana takes photos.»',
        'Em inglês diz-se take photos: «Ana takes photos.»',
        'In inglese si dice take photos: «Ana takes photos.»'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say swimming on Saturday is your habit (we / go / swimming / on Saturday).',
        'Мы ходим плавать в субботу.',
        'Nous allons nager le samedi.',
        'Am Samstag gehen wir schwimmen.',
        'Vamos a nadar el sábado.',
        'Vamos nadar ao sábado.',
        'Andiamo a nuotare il sabato.'
      ),
      tokens: ['We', 'go', 'swimming', 'on', 'Saturday.'],
      sentence: 'We go swimming on Saturday.',
      explanation: line(
        'Use go swimming + on Saturday.',
        'Для плавания используется go swimming, а с днями недели — предлог on: «We go swimming on Saturday.»',
        'On emploie go swimming pour l’activité en -ing et on devant le jour : « We go swimming on Saturday. »',
        'Für Aktivitäten auf -ing steht go (go swimming) und vor Wochentagen on: „We go swimming on Saturday.“',
        'Usa go swimming para la actividad en -ing y on delante del día: «We go swimming on Saturday.»',
        'Use go swimming para a atividade em -ing e on antes do dia: «We go swimming on Saturday.»',
        'Usa go swimming per l’attività in -ing e on davanti al giorno: «We go swimming on Saturday.»'
      ),
    },
    {
      translation: line(
        'Say she practises yoga two times a week (do / yoga / twice a week).',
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
        'Use does with she for yoga and put twice a week at the end.',
        'С she используется does yoga, а twice a week ставится в конце.',
        'Avec she, utilisez does yoga et placez twice a week à la fin.',
        'Mit she steht does yoga, und twice a week kommt ans Satzende.',
        'Con she se usa does yoga, y twice a week va al final.',
        'Com she usa-se does yoga, e twice a week fica no fim.',
        'Con she si usa does yoga, e twice a week va alla fine.'
      ),
    },
    {
      translation: line(
        'Say music is something you love hearing (I / love / listening to music).',
        'Я обожаю слушать музыку.',
        'J’adore écouter de la musique.',
        'Ich höre sehr gern Musik.',
        'Me encanta escuchar música.',
        'Adoro ouvir música.',
        'Adoro ascoltare musica.'
      ),
      tokens: ['I', 'love', 'listening', 'to', 'music.'],
      sentence: 'I love listening to music.',
      explanation: line(
        'Use love + -ing and keep “to” after listening: “I love listening to music.”',
        'После love ставьте -ing и сохраняйте «to»: «I love listening to music.»',
        'Utilisez love + -ing et gardez « to » : « I love listening to music. »',
        'Nach love steht -ing und nach listening immer „to“: „I love listening to music.“',
        'Usa love + -ing y mantén «to»: «I love listening to music.»',
        'Use love + -ing e mantenha «to»: «I love listening to music.»',
        'Usa love + -ing e mantieni «to»: «I love listening to music.»'
      ),
    },
    {
      translation: line(
        'Say he walks outdoors after dinner (often / go for a walk).',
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
        'Say they spend time with friends on Friday (meet friends).',
        'В пятницу они встречаются с друзьями.',
        'Ils retrouvent des amis le vendredi.',
        'Am Freitag treffen sie Freunde.',
        'Quedan con amigos el viernes.',
        'Encontram-se com amigos à sexta.',
        'Incontrano gli amici il venerdì.'
      ),
      tokens: ['They', 'meet', 'friends', 'on', 'Friday.'],
      sentence: 'They meet friends on Friday.',
      explanation: line(
        'Meet takes the person directly without “with”: “They meet friends.”',
        'После meet предлог «with» не нужен: «They meet friends.»',
        'Meet se construit directement sans « with » : « They meet friends. »',
        'Nach meet steht kein „with“: „They meet friends.“',
        'Meet se usa sin «with»: «They meet friends.»',
        'Meet usa-se sem «with»: «They meet friends.»',
        'Meet si usa senza «with»: «They meet friends.»'
      ),
    },
    {
      translation: line(
        'Say he dislikes running in the morning (hate / running).',
        'Он ненавидит бегать по утрам.',
        'Il déteste courir le matin.',
        'Er hasst es, morgens zu laufen.',
        'Él odia correr por la mañana.',
        'Ele detesta correr de manhã.',
        'Lui odia correre la mattina.'
      ),
      tokens: ['He', 'hates', 'running', 'in', 'the', 'morning.'],
      sentence: 'He hates running in the morning.',
      explanation: line(
        'After hates, use the -ing form: running.',
        'После hates используется форма на -ing: running.',
        'Après hates, on emploie la forme en -ing : running.',
        'Nach hates steht die -ing-Form: running.',
        'Después de hates se usa la forma en -ing: running.',
        'Depois de hates usa-se a forma em -ing: running.',
        'Dopo hates si usa la forma in -ing: running.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'I listen music at night.',
      options: [
        'I listen to music at night.',
        'I listen at music at night.',
        'I listening music at night.',
      ],
      answerIndex: 0,
      explanation: line(
        'Always say listen to + object: “I listen to music.”',
        'Всегда говорите listen to + дополнение: «I listen to music.»',
        'Dites toujours listen to + complément : « I listen to music. »',
        'Sage immer listen to + Objekt: „I listen to music.“',
        'Di siempre listen to + objeto: «I listen to music.»',
        'Diga sempre listen to + objeto: «I listen to music.»',
        'Di’ sempre listen to + oggetto: «I listen to music.»'
      ),
    },
    {
      mistake: 'She plays running in the park.',
      options: [
        'She does running in the park.',
        'She goes running in the park.',
        'She takes running in the park.',
      ],
      answerIndex: 1,
      explanation: line(
        'Use go with -ing activities: “She goes running.”',
        'С занятиями на -ing используется go: «She goes running.»',
        'Les activités en -ing utilisent go : « She goes running. »',
        'Aktivitäten auf -ing stehen mit go: „She goes running.“',
        'Las actividades en -ing usan go: «She goes running.»',
        'As atividades em -ing usam go: «She goes running.»',
        'Le attività in -ing vogliono go: «She goes running.»'
      ),
    },
    {
      mistake: 'He does photos in the city.',
      options: [
        'He plays photos in the city.',
        'He goes photos in the city.',
        'He takes photos in the city.',
      ],
      answerIndex: 2,
      explanation: line(
        'The right expression is take photos: “He takes photos.”',
        'Правильное выражение — take photos: «He takes photos.»',
        'La bonne expression est take photos : « He takes photos. »',
        'Der richtige Ausdruck lautet take photos: „He takes photos.“',
        'La expresión correcta es take photos: «He takes photos.»',
        'A expressão certa é take photos: «He takes photos.»',
        'L’espressione giusta è take photos: «He takes photos.»'
      ),
    },
    {
      mistake: 'We love cook at home.',
      options: ['We love cooking at home.', 'We love cooks at home.', 'We loves cooking at home.'],
      answerIndex: 0,
      explanation: line(
        'After love, use verb + -ing: “We love cooking.”',
        'После love используйте глагол с -ing: «We love cooking.»',
        'Après love, utilisez verbe + -ing : « We love cooking. »',
        'Nach love steht Verb + -ing: „We love cooking.“',
        'Después de love se usa verbo + -ing: «We love cooking.»',
        'Depois de love usa-se verbo + -ing: «We love cooking.»',
        'Dopo love si usa verbo + -ing: «We love cooking.»'
      ),
    },
    {
      mistake: 'They play yoga twice a week.',
      options: [
        'They go yoga twice a week.',
        'They do yoga twice a week.',
        'They take yoga twice a week.',
      ],
      answerIndex: 1,
      explanation: line(
        'Yoga takes do (never play or go): “They do yoga.”',
        'Со словом yoga используется do (не play и не go): «They do yoga.»',
        'Avec yoga, on emploie do (jamais play ni go) : « They do yoga. »',
        'Mit yoga steht do (nie play oder go): „They do yoga.“',
        'Con yoga se usa do (nunca play ni go): «They do yoga.»',
        'Com yoga usa-se do (nunca play nem go): «They do yoga.»',
        'Con yoga si usa do (mai play o go): «They do yoga.»'
      ),
    },
    {
      mistake: 'I go to a walk in the park.',
      options: [
        'I go a walk in the park.',
        'I go on walk in the park.',
        'I go for a walk in the park.',
      ],
      answerIndex: 2,
      explanation: line(
        'Use the fixed expression “go for a walk”.',
        'Используйте устойчивое выражение «go for a walk».',
        'Utilisez l’expression figée « go for a walk ».',
        'Verwende die feste Wendung „go for a walk“.',
        'Usa la expresión fija «go for a walk».',
        'Use a expressão fixa «go for a walk».',
        'Usa l’espressione fissa «go for a walk».'
      ),
    },
  ],
});
