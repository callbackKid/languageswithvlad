import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 10 new vocabulary (≤ 25 exact new tokens on top of Lessons 1–9):
// work, works, live, lives, study, studies, read, reads, drink, drinks, cook, cooks,
// watch, watches, eat, eats, like, likes, don’t, doesn’t, tea, coffee, food, music, every.
export default buildRichLesson({
  id: 'presentSimple',
  intro: line(
    'Use the Present Simple for daily habits and facts. Add -s or -es with he, she and it, and use don’t or doesn’t for negatives.',
    'Используйте Present Simple для повседневных привычек и фактов. С he, she и it добавляйте -s или -es, а в отрицаниях ставьте don’t или doesn’t.',
    'Utilisez le Present Simple pour les habitudes quotidiennes et les faits. Ajoutez -s ou -es avec he, she et it, et employez don’t ou doesn’t à la forme négative.',
    'Verwende das Present Simple für tägliche Gewohnheiten und Fakten. Hänge bei he, she und it -s oder -es an und verneine mit don’t oder doesn’t.',
    'Usa el Present Simple para hábitos diarios y hechos. Añade -s o -es con he, she e it, y usa don’t o doesn’t para negar.',
    'Use o Present Simple para hábitos diários e factos. Acrescente -s ou -es com he, she e it, e use don’t ou doesn’t na negativa.',
    'Usa il Present Simple per abitudini quotidiane e fatti. Aggiungi -s o -es con he, she e it, e usa don’t o doesn’t per negare.'
  ),
  grammarRules: [
    {
      title: 'I / you / we / they + base verb',
      pattern: 'I work · We live',
      explanation: line(
        'With I, you, we and they, use the base form of ordinary verbs. The forms of be (am, are) are different.',
        'С I, you, we и they смысловые глаголы употребляются в начальной форме. У be другие формы: am, are.',
        'Avec I, you, we et they, utilisez la base des verbes ordinaires. Les formes de be (am, are) sont différentes.',
        'Bei I, you, we und they steht die Grundform gewöhnlicher Verben. Be hat andere Formen (am, are).',
        'Con I, you, we y they, usa la forma base de los verbos ordinarios. Las formas de be (am, are) son distintas.',
        'Com I, you, we e they, use a forma base dos verbos comuns. As formas de be (am, are) são diferentes.',
        'Con I, you, we e they usa la forma base dei verbi comuni. Be ha forme diverse (am, are).'
      ),
      examples: [
        {
          sentence: 'I work at home.',
          translation: line(
            'My workplace is at home.',
            'Я работаю дома.',
            'Je travaille à la maison.',
            'Ich arbeite zu Hause.',
            'Trabajo en casa.',
            'Trabalho em casa.',
            'Lavoro da casa.'
          ),
        },
        {
          sentence: 'They live in a big city.',
          translation: line(
            'Their home is in a big city.',
            'Они живут в большом городе.',
            'Ils habitent dans une grande ville.',
            'Sie wohnen in einer großen Stadt.',
            'Viven en una ciudad grande.',
            'Eles vivem numa cidade grande.',
            'Abitano in una grande città.'
          ),
        },
        {
          sentence: 'We drink coffee every morning.',
          translation: line(
            'Coffee is part of our morning.',
            'Мы пьём кофе каждое утро.',
            'Nous buvons du café chaque matin.',
            'Wir trinken jeden Morgen Kaffee.',
            'Tomamos café todas las mañanas.',
            'Bebemos café todas as manhãs.',
            'Beviamo caffè ogni mattina.'
          ),
        },
      ],
    },
    {
      title: 'he / she / it + -s, -es or -ies',
      pattern: 'works · watches · studies',
      explanation: line(
        'Add -s to most verbs. Add -es after -ch, -sh, -ss, -x and -z (watches); do → does, go → goes. Change consonant + y to -ies (studies). Have becomes has; be becomes is.',
        'К большинству глаголов добавляйте -s. После -ch, -sh, -ss, -x и -z добавляйте -es (watches); do → does, go → goes. После согласной y меняется на -ies (studies). Have → has, be → is.',
        'Ajoutez -s à la plupart des verbes, -es après -ch, -sh, -ss, -x et -z (watches) ; do → does, go → goes. Après une consonne, y devient -ies (studies). Have → has, be → is.',
        'Hänge meist -s an, nach -ch, -sh, -ss, -x und -z kommt -es (watches); do → does, go → goes. Nach Konsonant wird y zu -ies (studies). Have → has, be → is.',
        'Añade -s a la mayoría de los verbos, -es tras -ch, -sh, -ss, -x y -z (watches); do → does, go → goes. Cambia y por -ies tras consonante (studies). Have → has, be → is.',
        'Acrescente -s à maioria dos verbos, -es após -ch, -sh, -ss, -x e -z (watches); do → does, go → goes. Mude y para -ies após consoante (studies). Have → has, be → is.',
        'Aggiungi -s alla maggior parte dei verbi, -es dopo -ch, -sh, -ss, -x e -z (watches); do → does, go → goes. Dopo consonante, y diventa -ies (studies). Have → has, be → is.'
      ),
      examples: [
        {
          sentence: 'She works in Canada.',
          translation: line(
            'Her job is in Canada.',
            'Она работает в Канаде.',
            'Elle travaille au Canada.',
            'Sie arbeitet in Kanada.',
            'Ella trabaja en Canadá.',
            'Ela trabalha no Canadá.',
            'Lei lavora in Canada.'
          ),
        },
        {
          sentence: 'He watches his cat.',
          translation: line(
            'He looks at his cat.',
            'Он наблюдает за своим котом.',
            'Il regarde son chat.',
            'Er beobachtet seine Katze.',
            'Él mira a su gato.',
            'Ele observa o seu gato.',
            'Lui guarda il suo gatto.'
          ),
        },
        {
          sentence: 'Ana studies French every day.',
          translation: line(
            'Ana practises French daily.',
            'Ана учит французский каждый день.',
            'Ana étudie le français tous les jours.',
            'Ana lernt jeden Tag Französisch.',
            'Ana estudia francés todos los días.',
            'A Ana estuda francês todos os dias.',
            'Ana studia francese ogni giorno.'
          ),
        },
      ],
    },
    {
      title: 'Negatives: don’t and doesn’t',
      pattern: 'don’t / doesn’t + base verb',
      explanation: line(
        'With ordinary verbs, use don’t with I, you, we, they and doesn’t with he, she, it. Put the main verb in its base form. Be makes its own negative (I’m not, she isn’t, they aren’t).',
        'Со смысловыми глаголами используйте don’t с I, you, we, they и doesn’t с he, she, it. Смысловой глагол стоит в начальной форме. У be свои отрицательные формы (I’m not, she isn’t, they aren’t).',
        'Avec un verbe ordinaire, utilisez don’t avec I, you, we, they et doesn’t avec he, she, it. Employez la base verbale. Be possède ses propres formes négatives (I’m not, she isn’t, they aren’t).',
        'Bei gewöhnlichen Verben steht don’t mit I, you, we, they und doesn’t mit he, she, it. Das Hauptverb steht in der Grundform. Be hat eigene negative Formen (I’m not, she isn’t, they aren’t).',
        'Con verbos ordinarios, usa don’t con I, you, we, they y doesn’t con he, she, it. Usa el verbo principal en forma base. Be tiene sus propias formas negativas (I’m not, she isn’t, they aren’t).',
        'Com verbos comuns, use don’t com I, you, we, they e doesn’t com he, she, it. O verbo principal fica na forma base. Be tem as suas próprias formas negativas (I’m not, she isn’t, they aren’t).',
        'Con i verbi comuni usa don’t con I, you, we, they e doesn’t con he, she, it. Usa la forma base del verbo principale. Be ha forme negative proprie (I’m not, she isn’t, they aren’t).'
      ),
      examples: [
        {
          sentence: 'I don’t drink coffee at night.',
          translation: line(
            'No coffee for me at night.',
            'Я не пью кофе на ночь.',
            'Je ne bois pas de café le soir.',
            'Ich trinke abends keinen Kaffee.',
            'No tomo café por la noche.',
            'Não bebo café à noite.',
            'Non bevo caffè la sera.'
          ),
        },
        {
          sentence: 'He doesn’t like cold tea.',
          translation: line(
            'Cold tea is not for him.',
            'Он не любит холодный чай.',
            'Il n’aime pas le thé froid.',
            'Er mag keinen kalten Tee.',
            'A él no le gusta el té frío.',
            'Ele não gosta de chá frio.',
            'A lui non piace il tè freddo.'
          ),
        },
        {
          sentence: 'She doesn’t cook every day.',
          translation: line(
            'She cooks only on some days.',
            'Она не готовит каждый день.',
            'Elle ne cuisine pas tous les jours.',
            'Sie kocht nicht jeden Tag.',
            'Ella no cocina todos los días.',
            'Ela não cozinha todos os dias.',
            'Lei non cucina ogni giorno.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'She works in France.',
      second: 'She work in France.',
      wrong: 'second',
      note: line(
        'In affirmative Present Simple sentences, most ordinary verbs take -s with he, she or it. Remember exceptions such as has and is.',
        'В утвердительных предложениях Present Simple большинство смысловых глаголов с he, she или it получают -s. Запомните особые формы has и is.',
        'À l’affirmatif au Present Simple, la plupart des verbes ordinaires prennent -s avec he, she ou it. Retenez les formes particulières has et is.',
        'Im bejahten Present Simple bekommen die meisten gewöhnlichen Verben bei he, she oder it ein -s. Merke dir die Sonderformen has und is.',
        'En afirmativa en Present Simple, la mayoría de los verbos ordinarios llevan -s con he, she o it. Recuerda las formas especiales has e is.',
        'Na afirmativa do Present Simple, a maioria dos verbos comuns leva -s com he, she ou it. Lembre-se das formas especiais has e is.',
        'Nelle frasi affermative al Present Simple, la maggior parte dei verbi comuni prende -s con he, she o it. Ricorda le forme speciali has e is.'
      ),
    },
    {
      first: 'He doesn’t like tea.',
      second: 'He doesn’t likes tea.',
      wrong: 'second',
      note: line(
        'The -s already lives in doesn’t, so the main verb stays in its base form: like.',
        'Окончание -s уже есть в doesn’t, поэтому основной глагол остаётся без -s: like.',
        'Le -s est déjà porté par doesn’t : le verbe principal reste donc à la base verbale (like).',
        'Das -s steckt schon in doesn’t, deshalb bleibt das Hauptverb in der Grundform: like.',
        'La -s ya está en doesn’t, así que el verbo principal va en forma base: like.',
        'O -s já está em doesn’t, por isso o verbo principal fica na forma base: like.',
        'La -s è già in doesn’t, quindi il verbo principale resta alla forma base: like.'
      ),
    },
    {
      first: 'Sam doesn’t live here.',
      second: 'Sam don’t live here.',
      wrong: 'second',
      note: line(
        'Sam is a third-person singular subject, like he, she or it. Use doesn’t with an ordinary main verb.',
        'Sam — подлежащее в третьем лице единственного числа, как he, she или it. Со смысловым глаголом используйте doesn’t.',
        'Sam est un sujet à la troisième personne du singulier, comme he, she ou it. Utilisez doesn’t avec un verbe ordinaire.',
        'Sam ist ein Subjekt in der dritten Person Singular, wie he, she oder it. Verwende doesn’t mit gewöhnlichen Verben.',
        'Sam es un sujeto de tercera persona del singular, como he, she o it. Usa doesn’t con verbos ordinarios.',
        'Sam é um sujeito da terceira pessoa do singular, como he, she ou it. Use doesn’t com verbos comuns.',
        'Sam è un soggetto della terza persona singolare, come he, she o it. Usa doesn’t con i verbi comuni.'
      ),
    },
  ],
  words: [
    {
      word: 'work',
      example: 'She works at home.',
      meaning: line(
        'do a job',
        'работать',
        'travailler',
        'arbeiten',
        'trabajar',
        'trabalhar',
        'lavorare'
      ),
    },
    {
      word: 'live',
      example: 'We live in a big city.',
      meaning: line(
        'have your home in a place',
        'жить',
        'habiter',
        'wohnen',
        'vivir',
        'viver / morar',
        'abitare'
      ),
    },
    {
      word: 'study',
      example: 'Ana studies French every day.',
      meaning: line(
        'learn a subject',
        'учиться / изучать',
        'étudier',
        'lernen',
        'estudiar',
        'estudar',
        'studiare'
      ),
    },
    {
      word: 'read',
      example: 'He reads a short story.',
      meaning: line('look at written words', 'читать', 'lire', 'lesen', 'leer', 'ler', 'leggere'),
    },
    {
      word: 'drink',
      example: 'I drink hot tea.',
      meaning: line('take in a liquid', 'пить', 'boire', 'trinken', 'beber', 'beber', 'bere'),
    },
    {
      word: 'eat',
      example: 'They eat good food.',
      meaning: line('have food', 'есть', 'manger', 'essen', 'comer', 'comer', 'mangiare'),
    },
    {
      word: 'cook',
      example: 'Sam cooks at home.',
      meaning: line(
        'prepare food for a meal',
        'готовить еду',
        'cuisiner',
        'kochen',
        'cocinar',
        'cozinhar',
        'cucinare'
      ),
    },
    {
      word: 'watch',
      example: 'She watches the cat.',
      meaning: line(
        'look at something for a period of time',
        'смотреть / наблюдать',
        'regarder',
        'anschauen',
        'mirar / ver',
        'ver / observar',
        'guardare'
      ),
    },
    {
      word: 'like',
      example: 'I like this music.',
      meaning: line(
        'enjoy something',
        'любить / нравиться',
        'aimer',
        'mögen',
        'gustar',
        'gostar',
        'piacere'
      ),
    },
    {
      word: 'every day',
      example: 'We read every day.',
      meaning: line(
        'on all days',
        'каждый день',
        'tous les jours',
        'jeden Tag',
        'todos los días',
        'todos os dias',
        'ogni giorno'
      ),
    },
  ],
  phrases: [
    {
      title: 'Habits and facts',
      phrases: [
        'I live in Spain.',
        'She works at home.',
        'He studies every morning.',
        'We cook good food at home.',
      ],
    },
    {
      title: 'Saying what you don’t do',
      phrases: [
        'I don’t drink coffee at night.',
        'We don’t live in a big city.',
        'She doesn’t like cold tea.',
        'He doesn’t cook every day.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'New neighbours',
      context: line(
        'Two neighbours find out about each other’s jobs.',
        'Новые соседи узнают о работе друг друга.',
        'Deux voisins parlent de leur travail.',
        'Zwei Nachbarn sprechen über ihre Arbeit.',
        'Dos vecinos hablan de su trabajo.',
        'Dois vizinhos falam do seu trabalho.',
        'Due vicini parlano del loro lavoro.'
      ),
      task: line(
        'Explain where you and someone in your family work.',
        'Расскажите, где работаете вы и кто-то из семьи.',
        'Expliquez où vous travaillez et où travaille un membre de votre famille.',
        'Erkläre, wo du und ein Familienmitglied arbeiten.',
        'Explica dónde trabajáis tú y un familiar.',
        'Explica onde trabalham tu e um familiar.',
        'Spiega dove lavorate tu e un familiare.'
      ),
      distractors: ['work', 'working'],
      turns: [
        line(
          'I live here. And you?',
          'Я живу здесь. А ты?',
          'J’habite ici. Et toi ?',
          'Ich wohne hier. Und du?',
          'Vivo aquí. ¿Y tú?',
          'Vivo aqui. E tu?',
          'Abito qui. E tu?'
        ),
        line(
          'I live here, too. I work at home.',
          'Я тоже здесь живу. Работаю дома.',
          'J’habite ici aussi. Je travaille à la maison.',
          'Ich wohne auch hier. Ich arbeite zu Hause.',
          'Yo también vivo aquí. Trabajo en casa.',
          'Também vivo aqui. Trabalho em casa.',
          'Abito qui anch’io. Lavoro da casa.'
        ),
        line(
          'My sister [works] at home, too. Do you study English?',
          'Моя сестра тоже работает дома. Ты учишь английский?',
          'Ma sœur travaille aussi à la maison. Tu étudies l’anglais ?',
          'Meine Schwester arbeitet auch zu Hause. Lernst du Englisch?',
          'Mi hermana también trabaja en casa. ¿Estudias inglés?',
          'A minha irmã também trabalha em casa. Estudas inglês?',
          'Anche mia sorella lavora da casa. Studi l’inglese?'
        ),
        line(
          'Yes, I study in the morning. And you?',
          'Да, я учусь по утрам. А ты?',
          'Oui, j’étudie le matin. Et toi ?',
          'Ja, ich lerne morgens. Und du?',
          'Sí, estudio por la mañana. ¿Y tú?',
          'Sim, estudo de manhã. E tu?',
          'Sì, studio la mattina. E tu?'
        ),
        line(
          'I study in the evening.',
          'Я учусь по вечерам.',
          'J’étudie le soir.',
          'Ich lerne abends.',
          'Estudio por la noche.',
          'Estudo à noite.',
          'Studio la sera.'
        ),
        line(
          'Nice to meet you!',
          'Приятно познакомиться!',
          'Enchanté !',
          'Freut mich!',
          '¡Mucho gusto!',
          'Muito prazer!',
          'Piacere!'
        ),
      ],
    },
    {
      title: 'Something to drink',
      context: line(
        'A host offers a guest a drink.',
        'Хозяин предлагает гостю напиток.',
        'Un hôte propose une boisson à son invité.',
        'Ein Gastgeber bietet einem Gast ein Getränk an.',
        'Un anfitrión ofrece una bebida a su invitado.',
        'Um anfitrião oferece uma bebida a um convidado.',
        'Un padrone di casa offre da bere a un ospite.'
      ),
      task: line(
        'Offer drinks and explain your preferences.',
        'Предложите напитки и объясните свои предпочтения.',
        'Proposez des boissons et expliquez vos préférences.',
        'Biete Getränke an und erkläre deine Vorlieben.',
        'Ofrece bebidas y explica tus preferencias.',
        'Oferece bebidas e explica as tuas preferências.',
        'Offri da bere e spiega le tue preferenze.'
      ),
      distractors: ['doesn’t', 'not'],
      turns: [
        line(
          'Coffee or tea?',
          'Кофе или чай?',
          'Café ou thé ?',
          'Kaffee oder Tee?',
          '¿Café o té?',
          'Café ou chá?',
          'Caffè o tè?'
        ),
        line(
          'Tea, please. I [don’t] drink coffee.',
          'Чай, пожалуйста. Я не пью кофе.',
          'Du thé, s’il vous plaît. Je ne bois pas de café.',
          'Tee, bitte. Ich trinke keinen Kaffee.',
          'Té, por favor. No tomo café.',
          'Chá, por favor. Não bebo café.',
          'Tè, per favore. Non bevo caffè.'
        ),
        line('And Ana?', 'А Ана?', 'Et Ana ?', 'Und Ana?', '¿Y Ana?', 'E a Ana?', 'E Ana?'),
        line(
          'She drinks coffee.',
          'Она пьёт кофе.',
          'Elle boit du café.',
          'Sie trinkt Kaffee.',
          'Ella toma café.',
          'Ela bebe café.',
          'Lei beve caffè.'
        ),
        line(
          'OK, one tea and one coffee.',
          'Хорошо, один чай и один кофе.',
          'D’accord, un thé et un café.',
          'Okay, einen Tee und einen Kaffee.',
          'Vale, un té y un café.',
          'Está bem, um chá e um café.',
          'Va bene, un tè e un caffè.'
        ),
        line('Thank you!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
      ],
    },
    {
      title: 'A language partner',
      context: line(
        'Two students compare their language habits.',
        'Два ученика сравнивают свои языковые привычки.',
        'Deux élèves parlent de leurs habitudes d’apprentissage.',
        'Zwei Schüler vergleichen ihre Lerngewohnheiten.',
        'Dos alumnos comparan sus hábitos de estudio.',
        'Dois alunos comparam os seus hábitos de estudo.',
        'Due studenti confrontano le abitudini di studio.'
      ),
      task: line(
        'Describe what you study and what a friend studies.',
        'Расскажите, что изучаете вы и ваш друг.',
        'Dites ce que vous étudiez et ce qu’un ami étudie.',
        'Sage, was du und ein Freund lernen.',
        'Di qué estudias tú y qué estudia un amigo.',
        'Diz o que estudam tu e um amigo.',
        'Di’ cosa studi tu e cosa studia un amico.'
      ),
      distractors: ['study', 'studying'],
      turns: [
        line(
          'I study English every day.',
          'Я учу английский каждый день.',
          'J’étudie l’anglais tous les jours.',
          'Ich lerne jeden Tag Englisch.',
          'Estudio inglés todos los días.',
          'Estudo inglês todos os dias.',
          'Studio inglese ogni giorno.'
        ),
        line(
          'Ana [studies] French.',
          'Ана учит французский.',
          'Ana étudie le français.',
          'Ana lernt Französisch.',
          'Ana estudia francés.',
          'A Ana estuda francês.',
          'Ana studia francese.'
        ),
        line(
          'I read short English stories.',
          'Я читаю короткие рассказы на английском.',
          'Je lis de courtes histoires en anglais.',
          'Ich lese kurze englische Geschichten.',
          'Leo cuentos cortos en inglés.',
          'Leio histórias curtas em inglês.',
          'Leggo racconti brevi in inglese.'
        ),
        line(
          'She reads in French, too.',
          'Она тоже читает на французском.',
          'Elle lit aussi en français.',
          'Sie liest auch auf Französisch.',
          'También lee en francés.',
          'Também lê em francês.',
          'Legge anche in francese.'
        ),
        line(
          'That’s good. I like English.',
          'Здорово. Мне нравится английский.',
          'C’est bien. J’aime l’anglais.',
          'Das ist gut. Ich mag Englisch.',
          'Qué bien. Me gusta el inglés.',
          'Que bom. Gosto de inglês.',
          'Bene. Mi piace l’inglese.'
        ),
        line(
          'I like it, too.',
          'Мне тоже.',
          'Moi aussi.',
          'Ich auch.',
          'A mí también.',
          'Eu também.',
          'Anche a me.'
        ),
      ],
    },
    {
      title: 'Dinner at home',
      context: line(
        'Two friends talk about who cooks at the weekend.',
        'Друзья обсуждают, кто готовит на выходных.',
        'Deux amis parlent de la personne qui cuisine le week-end.',
        'Zwei Freunde sprechen darüber, wer am Wochenende kocht.',
        'Dos amigos hablan de quién cocina el fin de semana.',
        'Dois amigos falam sobre quem cozinha ao fim de semana.',
        'Due amici parlano di chi cucina nel fine settimana.'
      ),
      task: line(
        'Tell a friend who cooks at home and what you like to eat.',
        'Расскажите другу, кто готовит дома и что вы любите есть.',
        'Dites qui cuisine chez vous et ce que vous aimez manger.',
        'Sage, wer zu Hause kocht und was du gern isst.',
        'Di quién cocina en casa y qué te gusta comer.',
        'Diz quem cozinha em casa e o que gostas de comer.',
        'Di’ chi cucina a casa e cosa ti piace mangiare.'
      ),
      distractors: ['cook', 'cooking'],
      turns: [
        line(
          'Who cooks dinner at your house?',
          'Кто готовит ужин у вас дома?',
          'Qui prépare le dîner chez toi ?',
          'Wer kocht bei euch Abendessen?',
          '¿Quién prepara la cena en tu casa?',
          'Quem prepara o jantar em tua casa?',
          'Chi prepara la cena a casa tua?'
        ),
        line(
          'Sam [cooks] on weekdays.',
          'Сэм готовит по будням.',
          'Sam cuisine en semaine.',
          'Sam kocht unter der Woche.',
          'Sam cocina entre semana.',
          'O Sam cozinha durante a semana.',
          'Sam cucina nei giorni feriali.'
        ),
        line(
          'Does he cook on Saturdays?',
          'Он готовит по субботам?',
          'Il cuisine le samedi ?',
          'Kocht er samstags?',
          '¿Cocina los sábados?',
          'Ele cozinha aos sábados?',
          'Cucina il sabato?'
        ),
        line(
          'No, I cook on Saturdays.',
          'Нет, по субботам готовлю я.',
          'Non, le samedi, c’est moi qui cuisine.',
          'Nein, samstags koche ich.',
          'No, los sábados cocino yo.',
          'Não, aos sábados cozinho eu.',
          'No, il sabato cucino io.'
        ),
        line(
          'Great! I like your cooking.',
          'Здорово! Мне нравится, как ты готовишь.',
          'Super ! J’aime ta cuisine.',
          'Prima! Ich mag, wie du kochst.',
          '¡Genial! Me gusta cómo cocinas.',
          'Ótimo! Gosto de como cozinhas.',
          'Bene! Mi piace come cucini.'
        ),
        line('Thanks!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'Tea or coffee? (You don’t drink coffee.)',
      options: ['Coffee, please.', 'Tea, please. I don’t drink coffee.', 'She works at home.'],
      answerIndex: 1,
      completed: 'Tea, please. I don’t drink coffee.',
      explanation: line(
        'Decline coffee and say your preference.',
        'Откажитесь от кофе и назовите предпочтение.',
        'Refusez le café et indiquez votre préférence.',
        'Lehne Kaffee ab und nenne deine Vorliebe.',
        'Rechaza el café e indica tu preferencia.',
        'Recusa o café e indica a tua preferência.',
        'Rifiuta il caffè e indica la tua preferenza.'
      ),
    },
    {
      prompt: 'Where do you work?',
      options: ['I drink tea.', 'My sister reads.', 'I work at home.'],
      answerIndex: 2,
      completed: 'I work at home.',
      explanation: line(
        'Say where your workplace is.',
        'Скажите, где работаете.',
        'Dites où vous travaillez.',
        'Sage, wo du arbeitest.',
        'Di dónde trabajas.',
        'Diz onde trabalhas.',
        'Di’ dove lavori.'
      ),
    },

    {
      prompt: 'My sister ___ in Canada.',
      options: ['work', 'works', 'don’t work'],
      answerIndex: 1,
      completed: 'My sister works in Canada.',
      explanation: line(
        'My sister = she, so add -s to the verb: works.',
        'My sister = she, поэтому к глаголу добавляется -s: works.',
        'My sister = she : on ajoute -s au verbe (works).',
        'My sister = she, daher bekommt das Verb ein -s: works.',
        'My sister = she, así que añadimos -s al verbo: works.',
        'My sister = she, por isso acrescentamos -s ao verbo: works.',
        'My sister = she, quindi aggiungiamo -s al verbo: works.'
      ),
    },
    {
      prompt: 'We ___ coffee at night.',
      options: ['doesn’t drink', 'don’t drink', 'not drink'],
      answerIndex: 1,
      completed: 'We don’t drink coffee at night.',
      explanation: line(
        'With we, form the negative with don’t + base verb.',
        'С we отрицание строится через don’t + начальная форма глагола.',
        'Avec we, la négation se forme avec don’t + base verbale.',
        'Bei we bildet man die Verneinung mit don’t + Grundform.',
        'Con we, la negativa se forma con don’t + forma base del verbo.',
        'Com we, a negativa forma-se com don’t + forma base do verbo.',
        'Con we la negativa si forma con don’t + forma base.'
      ),
    },
    {
      prompt: 'Ana ___ French every day.',
      options: ['study', 'studies', 'don’t study'],
      answerIndex: 1,
      completed: 'Ana studies French every day.',
      explanation: line(
        'When a verb ends in consonant + y (study), change -y to -ies with he/she/it.',
        'Если глагол оканчивается на согласную + y (study), с he/she/it буква y меняется на -ies.',
        'Quand un verbe finit par consonne + y (study), le y devient -ies avec he/she/it.',
        'Endet ein Verb auf Konsonant + y (study), wird y bei he/she/it zu -ies.',
        'Si un verbo termina en consonante + y (study), la y cambia a -ies con he/she/it.',
        'Quando um verbo termina em consoante + y (study), o y muda para -ies com he/she/it.',
        'Quando un verbo finisce in consonante + y (study), la y diventa -ies con he/she/it.'
      ),
    },
    {
      prompt: 'Sam ___ a car.',
      options: ['doesn’t have', 'doesn’t has', 'don’t have'],
      answerIndex: 0,
      completed: 'Sam doesn’t have a car.',
      explanation: line(
        'Use doesn’t with he/she/it, followed by the base form have.',
        'С he/she/it используйте doesn’t и начальную форму have.',
        'Utilisez doesn’t avec he/she/it, suivi de la base verbale have.',
        'Nutze doesn’t bei he/she/it und danach die Grundform have.',
        'Usa doesn’t con he/she/it, seguido de la forma base have.',
        'Use doesn’t com he/she/it, seguido da forma base have.',
        'Usa doesn’t con he/she/it, seguito dalla forma base have.'
      ),
    },
    {
      prompt: 'Our cat ___ the red ball every morning.',
      options: ['watch', 'watches', 'don’t watch'],
      answerIndex: 1,
      completed: 'Our cat watches the red ball every morning.',
      explanation: line(
        'Verbs ending in -ch add -es with he/she/it: watches.',
        'К глаголам на -ch с he/she/it добавляется -es: watches.',
        'Les verbes en -ch prennent -es avec he/she/it : watches.',
        'Verben auf -ch erhalten bei he/she/it die Endung -es: watches.',
        'Los verbos terminados en -ch añaden -es con he/she/it: watches.',
        'Os verbos terminados em -ch recebem -es com he/she/it: watches.',
        'I verbi in -ch aggiungono -es con he/she/it: watches.'
      ),
    },
    {
      prompt: 'He ___ hot tea every morning.',
      options: ['drink', 'drinks', 'don’t drink'],
      answerIndex: 1,
      completed: 'He drinks hot tea every morning.',
      explanation: line(
        'With he, add -s to the verb: drinks.',
        'С he к глаголу добавляется -s: drinks.',
        'Avec he, ajoutez -s au verbe : drinks.',
        'Bei he hängst du -s an das Verb: drinks.',
        'Con he, añade -s al verbo: drinks.',
        'Com he, acrescente -s ao verbo: drinks.',
        'Con he aggiungi -s al verbo: drinks.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say her job is in France (she / work / in France).',
        'Она работает во Франции.',
        'Elle travaille en France.',
        'Sie arbeitet in Frankreich.',
        'Ella trabaja en Francia.',
        'Ela trabalha em França.',
        'Lei lavora in Francia.'
      ),
      tokens: ['She', 'works', 'in', 'France.'],
      sentence: 'She works in France.',
      explanation: line(
        'Subject + verb-s + place: “She works in France.”',
        'Подлежащее + глагол с -s + место: «She works in France.»',
        'Sujet + verbe en -s + lieu : « She works in France. »',
        'Subjekt + Verb mit -s + Ort: „She works in France.“',
        'Sujeto + verbo con -s + lugar: «She works in France.»',
        'Sujeito + verbo com -s + lugar: «She works in France.»',
        'Soggetto + verbo con -s + luogo: «She works in France.»'
      ),
    },
    {
      translation: line(
        'Say coffee at night is not your habit (I / drink / coffee / at night — negative).',
        'Я не пью кофе на ночь.',
        'Je ne bois pas de café le soir.',
        'Ich trinke abends keinen Kaffee.',
        'No tomo café por la noche.',
        'Não bebo café à noite.',
        'Non bevo caffè la sera.'
      ),
      tokens: ['I', 'don’t', 'drink', 'coffee', 'at', 'night.'],
      sentence: 'I don’t drink coffee at night.',
      explanation: line(
        'Put don’t right before the base verb: “I don’t drink coffee at night.”',
        'Ставьте don’t сразу перед основным глаголом: «I don’t drink coffee at night.»',
        'Placez don’t juste avant la base verbale : « I don’t drink coffee at night. »',
        'Setze don’t direkt vor das Hauptverb: „I don’t drink coffee at night.“',
        'Coloca don’t justo antes de la forma base: «I don’t drink coffee at night.»',
        'Coloque don’t logo antes da forma base: «I don’t drink coffee at night.»',
        'Metti don’t subito prima della forma base: «I don’t drink coffee at night.»'
      ),
    },
    {
      translation: line(
        'Say he dislikes cold tea (he / like / cold tea — negative).',
        'Он не любит холодный чай.',
        'Il n’aime pas le thé froid.',
        'Er mag keinen kalten Tee.',
        'A él no le gusta el té frío.',
        'Ele não gosta de chá frio.',
        'A lui non piace il tè freddo.'
      ),
      tokens: ['He', 'doesn’t', 'like', 'cold', 'tea.'],
      sentence: 'He doesn’t like cold tea.',
      explanation: line(
        'Use doesn’t + base verb (like, no -s) with he.',
        'С he используйте doesn’t + начальную форму (like, без -s).',
        'Avec he, utilisez doesn’t + base verbale (like, sans -s).',
        'Bei he steht doesn’t + Grundform (like, ohne -s).',
        'Con he se usa doesn’t + forma base (like, sin -s).',
        'Com he usa-se doesn’t + forma base (like, sem -s).',
        'Con he si usa doesn’t + forma base (like, senza -s).'
      ),
    },
    {
      translation: line(
        'Say their home is in a big city (they / live / in a big city).',
        'Они живут в большом городе.',
        'Ils habitent dans une grande ville.',
        'Sie wohnen in einer großen Stadt.',
        'Viven en una ciudad grande.',
        'Eles vivem numa cidade grande.',
        'Abitano in una grande città.'
      ),
      tokens: ['They', 'live', 'in', 'a', 'big', 'city.'],
      sentence: 'They live in a big city.',
      explanation: line(
        'After they, use the base form live without -s.',
        'После they глагол live стоит без -s.',
        'Avec they, le verbe live reste sans -s.',
        'Nach they steht live ohne -s.',
        'Con they, el verbo live va sin -s.',
        'Com they, o verbo live fica sem -s.',
        'Con they il verbo live resta senza -s.'
      ),
    },
    {
      translation: line(
        'Say Ana practises French daily (Ana / study / French / every day).',
        'Ана учит французский каждый день.',
        'Ana étudie le français tous les jours.',
        'Ana lernt jeden Tag Französisch.',
        'Ana estudia francés todos los días.',
        'A Ana estuda francês todos os dias.',
        'Ana studia francese ogni giorno.'
      ),
      tokens: ['Ana', 'studies', 'French', 'every', 'day.'],
      sentence: 'Ana studies French every day.',
      explanation: line(
        'Study ends in consonant + y, so Ana (she) takes studies.',
        'Study оканчивается на согласную + y, поэтому с Ana (she) пишем studies.',
        'Study finit par consonne + y, donc on écrit studies avec Ana (she).',
        'Study endet auf Konsonant + y, deshalb heißt es bei Ana (she) studies.',
        'Study termina en consonante + y, así que con Ana (she) es studies.',
        'Study termina em consoante + y, por isso com Ana (she) fica studies.',
        'Study finisce in consonante + y, quindi con Ana (she) diventa studies.'
      ),
    },
    {
      translation: line(
        'Say Sam prepares food at home (Sam / cook / at home).',
        'Сэм готовит дома.',
        'Sam cuisine à la maison.',
        'Sam kocht zu Hause.',
        'Sam cocina en casa.',
        'O Sam cozinha em casa.',
        'Sam cucina a casa.'
      ),
      tokens: ['Sam', 'cooks', 'at', 'home.'],
      sentence: 'Sam cooks at home.',
      explanation: line(
        'Sam = he, so add -s to cook: “Sam cooks at home.”',
        'Sam = he, поэтому к cook добавляем -s: «Sam cooks at home.»',
        'Sam = he : on ajoute -s à cook (« Sam cooks at home. »).',
        'Sam = he, daher bekommt cook ein -s: „Sam cooks at home.“',
        'Sam = he, así que añadimos -s a cook: «Sam cooks at home.»',
        'Sam = he, por isso acrescentamos -s a cook: «Sam cooks at home.»',
        'Sam = he, quindi aggiungiamo -s a cook: «Sam cooks at home.»'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'She work at home.',
      options: ['She works at home.', 'She don’t works at home.', 'She is work at home.'],
      answerIndex: 0,
      explanation: line(
        'In the Present Simple, she takes verb + -s: “She works at home.”',
        'В Present Simple с she нужен глагол с -s: «She works at home.»',
        'Au Present Simple, she demande le verbe avec -s : « She works at home. »',
        'Im Present Simple braucht she das Verb mit -s: „She works at home.“',
        'En Present Simple, she lleva el verbo con -s: «She works at home.»',
        'No Present Simple, she pede o verbo com -s: «She works at home.»',
        'Al Present Simple, she vuole il verbo con -s: «She works at home.»'
      ),
    },
    {
      mistake: 'He doesn’t likes hot tea.',
      options: ['He don’t like hot tea.', 'He doesn’t like hot tea.', 'He not likes hot tea.'],
      answerIndex: 1,
      explanation: line(
        'After doesn’t, always drop the -s on the main verb: doesn’t like.',
        'После doesn’t окончание -s у основного глагола убирается: doesn’t like.',
        'Après doesn’t, on retire toujours le -s du verbe principal : doesn’t like.',
        'Nach doesn’t fällt das -s beim Hauptverb weg: doesn’t like.',
        'Después de doesn’t, quita la -s del verbo principal: doesn’t like.',
        'Depois de doesn’t, retira-se o -s do verbo principal: doesn’t like.',
        'Dopo doesn’t si toglie la -s dal verbo principale: doesn’t like.'
      ),
    },
    {
      mistake: 'My sister don’t drink coffee.',
      options: [
        'My sister doesn’t drinks coffee.',
        'My sister not drink coffee.',
        'My sister doesn’t drink coffee.',
      ],
      answerIndex: 2,
      explanation: line(
        'My sister = she, so use doesn’t + base verb: doesn’t drink.',
        'My sister = she, поэтому нужно doesn’t + начальная форма: doesn’t drink.',
        'My sister = she : il faut donc doesn’t + base verbale (doesn’t drink).',
        'My sister = she, also nutzt man doesn’t + Grundform: doesn’t drink.',
        'My sister = she, así que se usa doesn’t + forma base: doesn’t drink.',
        'My sister = she, logo usa-se doesn’t + forma base: doesn’t drink.',
        'My sister = she, quindi si usa doesn’t + forma base: doesn’t drink.'
      ),
    },
    {
      mistake: 'Ana study French at home.',
      options: [
        'Ana doesn’t studies French at home.',
        'Ana studies French at home.',
        'Ana don’t study French at home.',
      ],
      answerIndex: 1,
      explanation: line(
        'Consonant + y changes to -ies with he/she/it: studies.',
        'Согласная + y с he/she/it меняется на -ies: studies.',
        'Consonne + y devient -ies avec he/she/it : studies.',
        'Konsonant + y wird bei he/she/it zu -ies: studies.',
        'Consonante + y cambia a -ies con he/she/it: studies.',
        'Consoante + y muda para -ies com he/she/it: studies.',
        'Consonante + y diventa -ies con he/she/it: studies.'
      ),
    },
    {
      mistake: 'We lives in Spain.',
      options: ['We live in Spain.', 'We doesn’t live in Spain.', 'We does live in Spain.'],
      answerIndex: 0,
      explanation: line(
        'Never add -s with I, you, we or they: “We live in Spain.”',
        'С I, you, we и they окончание -s не добавляется: «We live in Spain.»',
        'On n’ajoute jamais -s avec I, you, we ou they : « We live in Spain. »',
        'Bei I, you, we und they wird kein -s angehängt: „We live in Spain.“',
        'Nunca añadas -s con I, you, we o they: «We live in Spain.»',
        'Nunca acrescente -s com I, you, we ou they: «We live in Spain.»',
        'Non si aggiunge mai -s con I, you, we o they: «We live in Spain.»'
      ),
    },
    {
      mistake: 'Our cat watch the ball.',
      options: [
        'Our cat don’t watch the ball.',
        'Our cat doesn’t watches the ball.',
        'Our cat watches the ball.',
      ],
      answerIndex: 2,
      explanation: line(
        'Watch ends in -ch, so add -es with it: watches.',
        'Глагол watch оканчивается на -ch, поэтому с it добавляется -es: watches.',
        'Watch finit par -ch, donc on ajoute -es avec it : watches.',
        'Watch endet auf -ch, deshalb steht bei it -es: watches.',
        'Watch termina en -ch, así que añade -es con it: watches.',
        'Watch termina em -ch, por isso recebe -es com it: watches.',
        'Watch finisce in -ch, quindi con it aggiunge -es: watches.'
      ),
    },
  ],
});
