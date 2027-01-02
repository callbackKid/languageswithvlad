import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 13 core vocabulary; the pilot also introduces a few useful conversational chunks:
// play, plays, swimming, running, cycling, tennis, guitar, yoga, walk, take, takes, photos,
// love, hates, cooking, listening, park, pool, weekend, free, for, after, friends, Saturday.
export default buildRichLesson({
  id: 'freeTime',
  intro: line(
    'Talk about what you enjoy at the weekend and learn which hobbies take play, go or do — plus like / love / hate + -ing.',
    'Рассказывайте, чем вы любите заниматься на выходных, и запомните, с какими хобби используются play, go и do, а также like / love / hate + -ing.',
    'Parlez de vos loisirs du week-end et apprenez quelles activités utilisent play, go ou do, ainsi que like / love / hate + -ing.',
    'Sprich über deine Wochenendhobbys und lerne, welche Aktivitäten mit play, go oder do stehen — sowie like / love / hate + -ing.',
    'Habla de lo que te gusta hacer el fin de semana y aprende qué aficiones llevan play, go o do, además de like / love / hate + -ing.',
    'Fale do que gosta de fazer ao fim de semana e aprenda que passatempos usam play, go ou do, além de like / love / hate + -ing.',
    'Parla di quello che ti piace fare nel fine settimana e impara quali hobby usano play, go o do, oltre a like / love / hate + -ing.'
  ),
  grammarRules: [
    {
      title: 'Play, go or do?',
      pattern: 'play tennis · go swimming · do yoga',
      explanation: line(
        'Learn common combinations: play tennis, play the guitar, go swimming, go running, do yoga. These are useful combinations, not rules for every activity.',
        'Запомните сочетания: play tennis, play the guitar, go swimming, go running, do yoga. Это полезные сочетания, а не правила для всех занятий.',
        'Apprenez des associations courantes : play tennis, play the guitar, go swimming, go running, do yoga. Ce sont des expressions utiles, pas des règles valables pour toutes les activités.',
        'Lerne häufige Verbindungen: play tennis, play the guitar, go swimming, go running, do yoga. Das sind nützliche Wendungen und keine Regeln für jede Aktivität.',
        'Aprende combinaciones frecuentes: play tennis, play the guitar, go swimming, go running, do yoga. Son expresiones útiles, no reglas para todas las actividades.',
        'Aprenda combinações frequentes: play tennis, play the guitar, go swimming, go running, do yoga. São expressões úteis, não regras para todas as atividades.',
        'Impara le combinazioni più comuni: play tennis, play the guitar, go swimming, go running, do yoga. Sono espressioni utili, non regole valide per ogni attività.'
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
            'По субботам мы ходим плавать.',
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
        'The -ing form is common for hobbies after like, love and hate. These verbs can also be followed by to + verb.',
        'После like, love и hate для описания увлечений часто используется форма с -ing. Возможна и конструкция to + глагол.',
        'La forme en -ing est courante après like, love et hate pour parler des loisirs. Ces verbes peuvent aussi être suivis de to + verbe.',
        'Bei Hobbys steht nach like, love und hate häufig die -ing-Form. Nach diesen Verben ist auch to + Verb möglich.',
        'La forma en -ing es habitual después de like, love y hate al hablar de aficiones. Estos verbos también admiten to + verbo.',
        'A forma em -ing é habitual após like, love e hate ao falar de passatempos. Estes verbos também admitem to + verbo.',
        'La forma in -ing è comune dopo like, love e hate quando si parla di hobby. Questi verbi possono essere seguiti anche da to + verbo.'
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
        'Learn these everyday expressions: listen TO music, go FOR a walk and meet friends. The phrase meet friends needs no preposition.',
        'Запомните сочетания: listen TO music, go FOR a walk и meet friends. В сочетании meet friends предлог не нужен.',
        'Mémorisez ces expressions : listen TO music, go FOR a walk et meet friends. L’expression meet friends n’a pas besoin de préposition.',
        'Merke dir diese Alltagsausdrücke: listen TO music, go FOR a walk und meet friends. Bei meet friends ist keine Präposition nötig.',
        'Memoriza estas expresiones: listen TO music, go FOR a walk y meet friends. La expresión meet friends no necesita preposición.',
        'Memorize estas expressões: listen TO music, go FOR a walk e meet friends. A expressão meet friends não requer preposição.',
        'Memorizza queste espressioni: listen TO music, go FOR a walk e meet friends. L’espressione meet friends non richiede una preposizione.'
      ),
      examples: [
        {
          sentence: 'We often go for a walk after dinner.',
          translation: line(
            'Walking after dinner is a habit.',
            'Мы часто ходим гулять после ужина.',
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
        'Use go with these activities: go swimming, go running, go cycling.',
        'С этими занятиями используется go: go swimming, go running, go cycling.',
        'Utilisez go avec ces activités : go swimming, go running, go cycling.',
        'Bei diesen Aktivitäten verwendet man go: go swimming, go running, go cycling.',
        'Usa go con estas actividades: go swimming, go running, go cycling.',
        'Use go com estas atividades: go swimming, go running, go cycling.',
        'Usa go con queste attività: go swimming, go running, go cycling.'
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
        'выходить на пробежку',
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
        'Rad fahren',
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
        'ходить гулять',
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
      title: 'Find a shared hobby',
      context: line(
        'Two colleagues discover a hobby they can do together.',
        'Двое коллег ищут занятие, которым можно заниматься вместе.',
        'Deux collègues cherchent un loisir à pratiquer ensemble.',
        'Zwei Kollegen suchen ein gemeinsames Hobby.',
        'Dos compañeros de trabajo buscan una afición que puedan compartir.',
        'Dois colegas procuram uma atividade que possam fazer juntos.',
        'Due colleghi cercano un hobby da fare insieme.'
      ),
      task: line(
        'Find one activity you both like and agree on a time.',
        'Найдите одно общее занятие и договоритесь о времени.',
        'Trouvez une activité que vous aimez tous les deux et convenez d’une heure.',
        'Findet eine Aktivität, die ihr beide mögt, und vereinbart eine Uhrzeit.',
        'Encontrad una actividad que os guste a los dos y acordad una hora.',
        'Encontrem uma atividade de que ambos gostem e combinem uma hora.',
        'Trovate un’attività che piace a entrambi e accordatevi sull’orario.'
      ),
      distractors: ['do', 'plays'],
      turns: [
        line(
          'What do you do at the weekend?',
          'Чем ты занимаешься на выходных?',
          'Que fais-tu le week-end ?',
          'Was machst du am Wochenende?',
          '¿Qué haces los fines de semana?',
          'O que fazes ao fim de semana?',
          'Cosa fai nel fine settimana?'
        ),
        line(
          'I usually [go] swimming. What about you?',
          'Обычно я хожу плавать. А ты?',
          'Je vais généralement nager. Et toi ?',
          'Ich gehe normalerweise schwimmen. Und du?',
          'Normalmente voy a nadar. ¿Y tú?',
          'Normalmente vou nadar. E tu?',
          'Di solito vado a nuotare. E tu?'
        ),
        line(
          'I [play] tennis on Saturday mornings.',
          'По субботам утром я играю в теннис.',
          'Je joue au tennis le samedi matin.',
          'Ich spiele samstags morgens Tennis.',
          'Juego al tenis los sábados por la mañana.',
          'Jogo ténis aos sábados de manhã.',
          'Gioco a tennis il sabato mattina.'
        ),
        line(
          'Oh, I like tennis, too!',
          'О, я тоже люблю теннис!',
          'Oh, j’aime aussi le tennis !',
          'Oh, ich mag auch Tennis!',
          '¡Ah, a mí también me gusta el tenis!',
          'Ah, também gosto de ténis!',
          'Ah, piace anche a me il tennis!'
        ),
        line(
          'Are you free on Saturday?',
          'Ты свободен в субботу?',
          'Tu es libre samedi ?',
          'Hast du am Samstag Zeit?',
          '¿Estás libre el sábado?',
          'Estás livre no sábado?',
          'Sei libero sabato?'
        ),
        line(
          'Yes, in the morning.',
          'Да, утром.',
          'Oui, le matin.',
          'Ja, am Morgen.',
          'Sí, por la mañana.',
          'Sim, de manhã.',
          'Sì, di mattina.'
        ),
        line(
          'Great! See you at ten.',
          'Отлично! Увидимся в десять.',
          'Super ! À dix heures.',
          'Super! Bis zehn Uhr.',
          '¡Genial! Nos vemos a las diez.',
          'Ótimo! Até às dez.',
          'Ottimo! Ci vediamo alle dieci.'
        ),
      ],
    },
    {
      title: 'An evening at home',
      context: line(
        'Two friends choose what to do after work.',
        'Двое друзей решают, чем заняться после работы.',
        'Deux amis choisissent quoi faire après le travail.',
        'Zwei Freunde entscheiden, was sie nach der Arbeit machen.',
        'Dos amigos deciden qué hacer después del trabajo.',
        'Dois amigos decidem o que fazer depois do trabalho.',
        'Due amici decidono cosa fare dopo il lavoro.'
      ),
      task: line(
        'Suggest an activity; if your partner dislikes it, find another one.',
        'Предложите занятие; если собеседнику оно не нравится, найдите другое.',
        'Proposez une activité ; si votre partenaire ne l’aime pas, trouvez-en une autre.',
        'Schlag etwas vor; wenn dein Partner es nicht mag, findet etwas anderes.',
        'Propón una actividad; si no le gusta a tu compañero, buscad otra.',
        'Sugere uma atividade; se o teu colega não gostar, encontrem outra.',
        'Proponi un’attività; se al tuo compagno non piace, trovatene un’altra.'
      ),
      distractors: ['plays', 'does'],
      turns: [
        line(
          'Are you free after work?',
          'Ты свободен после работы?',
          'Tu es libre après le travail ?',
          'Hast du nach der Arbeit Zeit?',
          '¿Estás libre después del trabajo?',
          'Estás livre depois do trabalho?',
          'Sei libero dopo il lavoro?'
        ),
        line(
          'Yes, but I’m tired.',
          'Да, но я устал.',
          'Oui, mais je suis fatigué.',
          'Ja, aber ich bin müde.',
          'Sí, pero estoy cansado.',
          'Sim, mas estou cansado.',
          'Sì, ma sono stanco.'
        ),
        line(
          'Do you want to [go] for a walk?',
          'Хочешь пойти прогуляться?',
          'Tu veux aller te promener ?',
          'Willst du spazieren gehen?',
          '¿Quieres dar un paseo?',
          'Queres dar um passeio?',
          'Vuoi fare una passeggiata?'
        ),
        line(
          'No, thanks. I want to stay at home.',
          'Нет, спасибо. Я хочу остаться дома.',
          'Non, merci. Je veux rester à la maison.',
          'Nein, danke. Ich möchte zu Hause bleiben.',
          'No, gracias. Quiero quedarme en casa.',
          'Não, obrigado. Quero ficar em casa.',
          'No, grazie. Voglio restare a casa.'
        ),
        line(
          'We can [cook] dinner and listen to music.',
          'Мы можем приготовить ужин и послушать музыку.',
          'On peut préparer le dîner et écouter de la musique.',
          'Wir können Abendessen kochen und Musik hören.',
          'Podemos preparar la cena y escuchar música.',
          'Podemos fazer o jantar e ouvir música.',
          'Possiamo preparare la cena e ascoltare musica.'
        ),
        line(
          'Good idea!',
          'Хорошая идея!',
          'Bonne idée !',
          'Gute Idee!',
          '¡Buena idea!',
          'Boa ideia!',
          'Buona idea!'
        ),
      ],
    },
    {
      title: 'A photo from the park',
      context: line(
        'A friend shows a photo and talks about a weekend hobby.',
        'Друг показывает фотографию и рассказывает о своём увлечении.',
        'Un ami montre une photo et parle de son loisir du week-end.',
        'Ein Freund zeigt ein Foto und erzählt von seinem Wochenendhobby.',
        'Un amigo enseña una foto y habla de su afición de fin de semana.',
        'Um amigo mostra uma fotografia e fala do seu passatempo de fim de semana.',
        'Un amico mostra una foto e parla del suo passatempo del fine settimana.'
      ),
      task: line(
        'Show a picture of your own hobby and ask your partner how often they do it.',
        'Покажите фото своего увлечения и спросите, как часто собеседник этим занимается.',
        'Montrez une photo de votre loisir et demandez à votre partenaire à quelle fréquence il le pratique.',
        'Zeige ein Bild von deinem Hobby und frage, wie oft dein Partner es macht.',
        'Muestra una foto de tu afición y pregunta a tu compañero con qué frecuencia la practica.',
        'Mostra uma fotografia do teu passatempo e pergunta ao teu colega com que frequência o pratica.',
        'Mostra una foto del tuo hobby e chiedi al tuo compagno quanto spesso lo pratica.'
      ),
      distractors: ['go', 'does'],
      turns: [
        line(
          'Look at this photo of the park.',
          'Посмотри на это фото парка.',
          'Regarde cette photo du parc.',
          'Schau dir dieses Foto vom Park an.',
          'Mira esta foto del parque.',
          'Olha para esta fotografia do parque.',
          'Guarda questa foto del parco.'
        ),
        line(
          'Nice photo! Do you [take] photos often?',
          'Красивое фото! Ты часто фотографируешь?',
          'Belle photo ! Tu prends souvent des photos ?',
          'Schönes Foto! Machst du oft Fotos?',
          '¡Qué foto tan bonita! ¿Haces fotos a menudo?',
          'Bela fotografia! Tiras fotografias muitas vezes?',
          'Bella foto! Fai spesso foto?'
        ),
        line(
          'Yes, I go to the park every Sunday.',
          'Да, я хожу в парк каждое воскресенье.',
          'Oui, je vais au parc tous les dimanches.',
          'Ja, ich gehe jeden Sonntag in den Park.',
          'Sí, voy al parque todos los domingos.',
          'Sim, vou ao parque todos os domingos.',
          'Sì, vado al parco ogni domenica.'
        ),
        line(
          'Do you go there with your sister?',
          'Ты ходишь туда с сестрой?',
          'Tu y vas avec ta sœur ?',
          'Gehst du mit deiner Schwester dorthin?',
          '¿Vas allí con tu hermana?',
          'Vais lá com a tua irmã?',
          'Ci vai con tua sorella?'
        ),
        line(
          'Yes, she [loves] cycling there.',
          'Да, она обожает там кататься на велосипеде.',
          'Oui, elle adore y faire du vélo.',
          'Ja, sie fährt dort sehr gerne Rad.',
          'Sí, le encanta montar en bici allí.',
          'Sim, ela adora andar lá de bicicleta.',
          'Sì, adora andarci in bicicletta.'
        ),
        line(
          'I love cycling, too!',
          'Я тоже люблю кататься на велосипеде!',
          'Moi aussi, j’adore faire du vélo !',
          'Ich fahre auch sehr gern Rad!',
          '¡A mí también me encanta montar en bici!',
          'Também adoro andar de bicicleta!',
          'Anch’io adoro andare in bicicletta!'
        ),
      ],
    },
    {
      title: 'Making time for hobbies',
      context: line(
        'Two friends compare how they fit hobbies into a busy week.',
        'Двое друзей сравнивают, как находят время на увлечения в занятую неделю.',
        'Deux amis comparent la façon dont ils trouvent du temps pour leurs loisirs dans une semaine chargée.',
        'Zwei Freunde vergleichen, wie sie in einer vollen Woche Zeit für ihre Hobbys finden.',
        'Dos amigos comparan cómo encuentran tiempo para sus aficiones en una semana ajetreada.',
        'Dois amigos comparam como arranjam tempo para os passatempos numa semana ocupada.',
        'Due amici confrontano come trovano tempo per gli hobby in una settimana impegnata.'
      ),
      task: line(
        'Ask about your partner’s hobbies and frequency, then describe your own week.',
        'Спросите о занятиях собеседника и их частоте, затем расскажите о своей неделе.',
        'Interrogez votre partenaire sur ses loisirs et leur fréquence, puis décrivez votre semaine.',
        'Frage nach den Hobbys deines Partners und ihrer Häufigkeit und beschreibe dann deine Woche.',
        'Pregunta por las aficiones de tu compañero y su frecuencia y describe tu propia semana.',
        'Pergunta pelos passatempos do teu colega e pela frequência e descreve a tua semana.',
        'Chiedi quali sono gli hobby del tuo compagno e con quale frequenza li pratica, poi descrivi la tua settimana.'
      ),
      distractors: ['goes', 'takes'],
      turns: [
        line(
          'Do you [do] yoga every day?',
          'Ты занимаешься йогой каждый день?',
          'Tu fais du yoga tous les jours ?',
          'Machst du jeden Tag Yoga?',
          '¿Haces yoga todos los días?',
          'Fazes ioga todos os dias?',
          'Fai yoga tutti i giorni?'
        ),
        line(
          'No, twice a week, on Monday and Friday.',
          'Нет, два раза в неделю, по понедельникам и пятницам.',
          'Non, deux fois par semaine, le lundi et le vendredi.',
          'Nein, zweimal pro Woche, montags und freitags.',
          'No, dos veces por semana, los lunes y los viernes.',
          'Não, duas vezes por semana, à segunda e à sexta.',
          'No, due volte alla settimana, il lunedì e il venerdì.'
        ),
        line(
          'What about the weekend?',
          'А на выходных?',
          'Et le week-end ?',
          'Und am Wochenende?',
          '¿Y el fin de semana?',
          'E ao fim de semana?',
          'E nel fine settimana?'
        ),
        line(
          'I meet friends on Saturday and go running on Sunday. And you?',
          'Я встречаюсь с друзьями в субботу и бегаю в воскресенье. А ты?',
          'Je vois des amis le samedi et je vais courir le dimanche. Et toi ?',
          'Samstags treffe ich Freunde und sonntags gehe ich laufen. Und du?',
          'Quedo con amigos el sábado y salgo a correr el domingo. ¿Y tú?',
          'Encontro-me com amigos ao sábado e vou correr ao domingo. E tu?',
          'Incontro gli amici il sabato e vado a correre la domenica. E tu?'
        ),
        line(
          'I [play] the guitar every evening.',
          'Я играю на гитаре каждый вечер.',
          'Je joue de la guitare tous les soirs.',
          'Ich spiele jeden Abend Gitarre.',
          'Toco la guitarra todas las tardes.',
          'Toco guitarra todas as noites.',
          'Suono la chitarra ogni sera.'
        ),
        line(
          'Nice! I love listening to music.',
          'Здорово! Я обожаю слушать музыку.',
          'Super ! J’adore écouter de la musique.',
          'Schön! Ich höre sehr gern Musik.',
          '¡Genial! Me encanta escuchar música.',
          'Que bom! Adoro ouvir música.',
          'Bello! Adoro ascoltare la musica.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: '“Do you want to go for a walk?” You’re tired and want to stay home.',
      options: [
        'Yes, at the park.',
        'No, thanks. I want to stay at home.',
        'I play tennis on Saturday.',
      ],
      answerIndex: 1,
      completed: 'No, thanks. I want to stay at home.',
      explanation: line(
        'Decline the suggestion politely and explain your preference.',
        'Вежливо откажитесь от предложения и объясните, чего вы хотите.',
        'Refusez poliment la proposition et expliquez votre préférence.',
        'Lehne den Vorschlag höflich ab und erkläre deinen Wunsch.',
        'Rechaza la propuesta con educación y explica tu preferencia.',
        'Recusa a proposta com educação e explica a tua preferência.',
        'Rifiuta gentilmente la proposta e spiega la tua preferenza.'
      ),
    },
    {
      prompt: '“How often do you do yoga?”',
      options: ['At home.', 'I like cycling.', 'Twice a week.'],
      answerIndex: 2,
      completed: 'Twice a week.',
      explanation: line(
        '“How often” asks about frequency, not place or preference.',
        '«How often» спрашивает о частоте, а не о месте или предпочтении.',
        '« How often » demande la fréquence, pas le lieu ni la préférence.',
        '„How often“ fragt nach der Häufigkeit, nicht nach dem Ort oder einer Vorliebe.',
        '«How often» pregunta por la frecuencia, no por el lugar ni la preferencia.',
        '«How often» pergunta pela frequência, não pelo lugar ou preferência.',
        '«How often» chiede la frequenza, non il luogo o la preferenza.'
      ),
    },
    {
      prompt: '“I like tennis.” You like the same sport. What do you say?',
      options: ['I like tennis, too.', 'I hate tennis.', 'I don’t play tennis.'],
      answerIndex: 0,
      completed: 'I like tennis, too.',
      explanation: line(
        'Use “too” to show that you share someone’s preference.',
        'Используйте «too», чтобы показать, что вам нравится то же самое.',
        'Utilisez « too » pour montrer que vous partagez la préférence.',
        'Nutze „too“, um zu zeigen, dass du dieselbe Vorliebe hast.',
        'Usa «too» para indicar que compartes esa preferencia.',
        'Usa «too» para indicar que partilhas a preferência.',
        'Usa «too» per indicare che condividi la preferenza.'
      ),
    },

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
        'По субботам мы ходим плавать.',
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
        'Он часто ходит гулять после ужина.',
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
        'По пятницам они встречаются с друзьями.',
        'Ils retrouvent des amis le vendredi.',
        'Am Freitag treffen sie Freunde.',
        'Quedan con amigos el viernes.',
        'Encontram-se com amigos à sexta.',
        'Incontrano gli amici il venerdì.'
      ),
      tokens: ['They', 'meet', 'friends', 'on', 'Friday.'],
      sentence: 'They meet friends on Friday.',
      explanation: line(
        'Meet can take a person directly, without a preposition: They meet friends.',
        'После meet можно указать человека без предлога: They meet friends.',
        'Meet peut être suivi directement d’une personne, sans préposition : They meet friends.',
        'Meet kann direkt mit einer Person stehen, ohne Präposition: They meet friends.',
        'Meet puede llevar una persona directamente, sin preposición: They meet friends.',
        'Meet pode levar uma pessoa diretamente, sem preposição: They meet friends.',
        'Meet può essere seguito direttamente da una persona, senza preposizione: They meet friends.'
      ),
    },
    {
      translation: line(
        'Say he dislikes running in the morning (hate / running).',
        'Он терпеть не может бегать по утрам.',
        'Il déteste courir le matin.',
        'Er hasst es, morgens zu laufen.',
        'Él odia correr por la mañana.',
        'Ele detesta correr de manhã.',
        'Lui odia correre la mattina.'
      ),
      tokens: ['He', 'hates', 'running', 'in', 'the', 'morning.'],
      sentence: 'He hates running in the morning.',
      explanation: line(
        'The -ing form running is natural here after hates.',
        'Здесь после hates естественна форма с -ing: running.',
        'Ici, la forme en -ing running est naturelle après hates.',
        'Hier ist nach hates die -ing-Form running natürlich.',
        'Aquí es natural usar la forma en -ing running después de hates.',
        'Aqui é natural usar a forma em -ing running após hates.',
        'Qui dopo hates è naturale la forma in -ing running.'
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
