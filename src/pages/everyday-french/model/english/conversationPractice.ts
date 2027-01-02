import type { ConversationNode, ConversationReply, ConversationScenario } from '../types';
import type { EnglishTopicId } from './cards';

const node = (prompt: string, ...replies: ConversationReply[]): ConversationNode => ({
  prompt,
  replies,
});

const go = (text: string, next: ConversationNode): ConversationReply => ({
  text,
  kind: 'continue',
  next,
});

const finish = (text: string, response: string): ConversationReply => ({
  text,
  kind: 'finish',
  response,
});

const retry = (text: string, response: string): ConversationReply => ({
  text,
  kind: 'retry',
  response,
});

export const CONVERSATION_PRACTICE: Record<EnglishTopicId, ConversationScenario> = {
  introductions: {
    goal: {
      en: 'Meet a new classmate. Introduce yourself or ask their name, then say goodbye.',
      ru: 'Познакомьтесь с однокурсником: представьтесь или спросите имя, затем попрощайтесь.',
      fr: 'Rencontrez un camarade. Présentez-vous ou demandez son prénom, puis prenez congé.',
      de: 'Lerne einen Mitschüler kennen. Stell dich vor oder frage nach seinem Namen und verabschiede dich.',
      es: 'Conoce a un compañero. Preséntate o pregunta su nombre y después despídete.',
      pt: 'Conhece um colega. Apresenta-te ou pergunta o seu nome e depois despede-te.',
      it: 'Conosci un compagno. Presentati o chiedi il suo nome, poi salutalo.',
    },
    start: node(
      'Good morning!',
      go(
        'Hello! I’m Mia.',
        node(
          'Nice to meet you, Mia. See you tomorrow!',
          finish('See you tomorrow!', 'Bye, Mia!'),
          retry('Good morning!', 'Class is over. See you tomorrow!')
        )
      ),
      retry('Good night!', 'It is morning! Hello!'),
      go(
        'Hi! What’s your name?',
        node(
          'I’m Tom. Nice to meet you!',
          finish('Nice to meet you, too. Goodbye!', 'Goodbye!'),
          retry('I’m fine, thanks.', 'Nice to meet you!')
        )
      )
    ),
  },
  beHave: {
    goal: {
      en: 'Find out who is at home or who has a ball before you visit.',
      ru: 'Перед визитом узнайте, кто дома или у кого мяч.',
      fr: 'Avant votre visite, demandez qui est à la maison ou qui a un ballon.',
      de: 'Finde vor deinem Besuch heraus, wer zu Hause ist oder einen Ball hat.',
      es: 'Antes de una visita, averigua quién está en casa o quién tiene una pelota.',
      pt: 'Antes da visita, descobre quem está em casa ou quem tem uma bola.',
      it: 'Prima della visita, scopri chi è a casa o chi ha una palla.',
    },
    start: node(
      'Hello! I am Ana.',
      retry('Good night!', 'Hello! What do you want to know?'),
      go(
        'Is Sam at home?',
        node(
          'Yes, he is at home.',
          finish('Good! See you!', 'See you!'),
          retry('No, he is not.', 'He is at home.')
        )
      ),
      go(
        'Do you have a ball?',
        node(
          'Yes, I have a ball.',
          retry('She is at home.', 'I have a ball. Do you want it?'),
          finish('Yes, please.', 'Here you are!')
        )
      )
    ),
  },
  countries: {
    goal: {
      en: 'At a language class, share your country or ask about someone’s country.',
      ru: 'На языковом уроке назовите свою страну или спросите, откуда собеседник.',
      fr: 'En cours de langue, dites votre pays ou demandez celui de votre interlocuteur.',
      de: 'Nenne im Sprachkurs dein Herkunftsland oder frage nach dem Land deines Gegenübers.',
      es: 'En clase de idiomas, di tu país o pregunta por el país de tu interlocutor.',
      pt: 'Na aula de línguas, diz o teu país ou pergunta o país do teu interlocutor.',
      it: 'Al corso di lingua indica il tuo paese o chiedi quello dell’altra persona.',
    },
    start: node(
      'Hello! I’m from Canada.',
      go(
        'I’m from Brazil.',
        node(
          'Oh, are you Brazilian?',
          finish('Yes, I am.', 'Nice to meet you!'),
          retry('Yes, I’m Japanese.', 'Sorry, you said Brazil?')
        )
      ),
      go(
        'Are you Canadian?',
        node(
          'Yes, I am. Where are you from?',
          retry('I am fine.', 'I mean, what country?'),
          finish('I’m from India.', 'Nice to meet you!')
        )
      ),
      retry('Good night.', 'We have just met. Hello!')
    ),
  },
  questions: {
    goal: {
      en: 'Find Ana or borrow a pen before class.',
      ru: 'Найдите Ану или попросите ручку перед уроком.',
      fr: 'Retrouvez Ana ou empruntez un stylo avant le cours.',
      de: 'Finde Ana oder leihe dir vor dem Unterricht einen Stift.',
      es: 'Encuentra a Ana o pide un bolígrafo antes de clase.',
      pt: 'Encontra a Ana ou pede uma caneta antes da aula.',
      it: 'Trova Ana o chiedi in prestito una penna prima della lezione.',
    },
    start: node(
      'Hi! Are you ready?',
      go(
        'No. Do you have a pen?',
        node(
          'Yes, here is a pen.',
          retry('I am from France.', 'Here is your pen.'),
          finish('Thanks! I am ready.', 'Great!')
        )
      ),
      retry('I am from France.', 'Are you ready for class?'),
      go(
        'Yes. Is Ana here?',
        node(
          'No, she is not.',
          finish('Where is she?', 'She is at home.'),
          retry('What is in the bag?', 'Are you looking for Ana?')
        )
      )
    ),
  },
  possessives: {
    goal: {
      en: 'Identify the owner of a book or a coat before you leave.',
      ru: 'Перед уходом выясните, кому принадлежит книга или пальто.',
      fr: 'Avant de partir, identifiez le propriétaire d’un livre ou d’un manteau.',
      de: 'Finde vor dem Gehen heraus, wem ein Buch oder ein Mantel gehört.',
      es: 'Antes de salir, identifica al dueño de un libro o un abrigo.',
      pt: 'Antes de sair, descobre a quem pertence um livro ou um casaco.',
      it: 'Prima di uscire, scopri a chi appartiene un libro o un cappotto.',
    },
    start: node(
      'Here are Ana’s book and Sam’s coat.',
      retry('I am at home.', 'We need to find the owners.'),
      go(
        'Is this her book?',
        node(
          'Yes, it is Ana’s book.',
          finish('Here is her book.', 'Thank you.'),
          retry('Here is his book.', 'It belongs to Ana.')
        )
      ),
      go(
        'Is that his coat?',
        node(
          'Yes, it is Sam’s coat.',
          retry('Here is her coat.', 'It belongs to Sam.'),
          finish('Here is his coat.', 'Thanks!')
        )
      )
    ),
  },
  classroom: {
    goal: {
      en: 'Ask a teacher for help: request a repeat or check how a name is spelled.',
      ru: 'Обратитесь к учителю: попросите повторить или уточните написание имени.',
      fr: 'Demandez de l’aide au professeur : une répétition ou l’orthographe d’un prénom.',
      de: 'Bitte die Lehrkraft um Hilfe: eine Wiederholung oder die Schreibweise eines Namens.',
      es: 'Pide ayuda al profesor: que repita o deletree un nombre.',
      pt: 'Pede ajuda ao professor: que repita ou soletre um nome.',
      it: 'Chiedi aiuto all’insegnante: di ripetere o di dire come si scrive un nome.',
    },
    start: node(
      'Hello! Open your book.',
      go(
        'Sorry, can you repeat that?',
        node(
          'Open your book, please.',
          finish('OK, thank you.', 'Good! Listen, please.'),
          retry('Good night.', 'Please open your book.')
        )
      ),
      go(
        'How do you spell your name?',
        node(
          'My name is Sam. S-A-M.',
          retry('Good night.', 'My name is Sam: S-A-M.'),
          finish('Thank you, Sam.', 'You’re welcome.')
        )
      ),
      retry('I am thirsty.', 'Please ask me what you need for class.')
    ),
  },
  adjectives: {
    goal: {
      en: 'Choose a bag or a pair of boots. Ask about size or price.',
      ru: 'Выберите сумку или ботинки. Уточните размер или цену.',
      fr: 'Choisissez un sac ou des bottes. Renseignez-vous sur la taille ou le prix.',
      de: 'Wähle eine Tasche oder Stiefel. Frage nach Größe oder Preis.',
      es: 'Elige un bolso o unas botas. Pregunta por el tamaño o el precio.',
      pt: 'Escolhe uma mala ou umas botas. Pergunta pelo tamanho ou preço.',
      it: 'Scegli una borsa o degli stivali. Chiedi la misura o il prezzo.',
    },
    start: node(
      'Hello! A bag or boots?',
      go(
        'A bag, please.',
        node(
          'The red bag is small. The black bag is big.',
          finish('The big black bag, please.', 'Here you are.'),
          retry('The blue bag, please.', 'I have red or black.')
        )
      ),
      retry('I am at home.', 'Would you like a bag or boots?'),
      go(
        'Boots, please.',
        node(
          'The white boots are cheap. The black boots are expensive.',
          retry('The green boots, please.', 'I have white or black.'),
          finish('The cheap white boots, please.', 'Here you are.')
        )
      )
    ),
  },
  room: {
    goal: {
      en: 'At a friend’s house, ask where the shoes or a cup are.',
      ru: 'У друга дома спросите, где обувь или чашка.',
      fr: 'Chez un ami, demandez où se trouvent les chaussures ou une tasse.',
      de: 'Frage bei einem Freund, wo die Schuhe oder eine Tasse sind.',
      es: 'En casa de un amigo, pregunta dónde están los zapatos o una taza.',
      pt: 'Em casa de um amigo, pergunta onde estão os sapatos ou uma chávena.',
      it: 'A casa di un amico, chiedi dove sono le scarpe o una tazza.',
    },
    start: node(
      'What do you need?',
      go(
        'Where are my shoes?',
        node(
          'They are under the bed.',
          finish('Here they are. Thanks!', 'You’re welcome.'),
          retry('They are on the bed.', 'No, under the bed.')
        )
      ),
      retry('Goodbye.', 'Do you need anything?'),
      go(
        'Where is the cup?',
        node(
          'In the cupboard. The blue cup.',
          retry('It is on the table.', 'No, open the cupboard.'),
          finish('The blue cup? Thank you.', 'Yes, that one.')
        )
      )
    ),
  },
  feelings: {
    goal: {
      en: 'Tell a friend how you feel and ask for something you need.',
      ru: 'Расскажите другу о самочувствии и попросите то, что нужно.',
      fr: 'Dites à un ami comment vous vous sentez et demandez ce dont vous avez besoin.',
      de: 'Sage einem Freund, wie du dich fühlst, und bitte um das, was du brauchst.',
      es: 'Di a un amigo cómo te sientes y pide lo que necesitas.',
      pt: 'Diz a um amigo como te sentes e pede o que precisas.',
      it: 'Di’ a un amico come ti senti e chiedi ciò di cui hai bisogno.',
    },
    start: node(
      'How are you today?',
      retry('My book is blue.', 'How do you feel?'),
      go(
        'I’m thirsty.',
        node(
          'Do you want water?',
          finish('Yes, please.', 'Here you are.'),
          retry('I am from Japan.', 'Would you like water?')
        )
      ),
      go(
        'I’m tired and hungry.',
        node(
          'Do you want some food?',
          retry('The bag is red.', 'Would you like food?'),
          finish('Yes, thank you.', 'Here is some food.')
        )
      )
    ),
  },
  presentSimple: {
    goal: {
      en: 'Tell a new neighbour about your habits or where you work.',
      ru: 'Расскажите новому соседу о привычках или месте работы.',
      fr: 'Parlez à un nouveau voisin de vos habitudes ou de votre lieu de travail.',
      de: 'Erzähle einem neuen Nachbarn von deinen Gewohnheiten oder deinem Arbeitsplatz.',
      es: 'Habla con un nuevo vecino de tus hábitos o de dónde trabajas.',
      pt: 'Fala com um novo vizinho sobre os teus hábitos ou local de trabalho.',
      it: 'Parla con un nuovo vicino delle tue abitudini o del luogo in cui lavori.',
    },
    start: node(
      'Hi! I live here and I work at home.',
      go(
        'I work at home, too.',
        node(
          'Do you study English every day?',
          finish('Yes, I study every evening.', 'Great!'),
          retry('Yes, she works.', 'I’m asking about you.')
        )
      ),
      go(
        'I study French in the morning.',
        node(
          'Do you read French stories?',
          retry('No, she doesn’t.', 'Do you read them?'),
          finish('Yes, I read every day.', 'That’s great.')
        )
      ),
      retry('Good night!', 'Tell me about your everyday life.')
    ),
  },
  dailyRoutine: {
    goal: {
      en: 'Arrange a time for breakfast or lunch with a friend.',
      ru: 'Договоритесь с другом о времени завтрака или обеда.',
      fr: 'Fixez avec un ami une heure pour le petit déjeuner ou le déjeuner.',
      de: 'Vereinbare mit einem Freund eine Zeit zum Frühstücken oder Mittagessen.',
      es: 'Acuerda una hora para desayunar o comer con un amigo.',
      pt: 'Combina uma hora para o pequeno-almoço ou almoço com um amigo.',
      it: 'Concorda con un amico l’orario di colazione o pranzo.',
    },
    start: node(
      'Are you free for breakfast or lunch?',
      go(
        'How about breakfast at seven?',
        node(
          'I get up at seven. Half past seven?',
          finish('Yes, half past seven.', 'See you at half past seven!'),
          retry('See you at six.', 'I only get up at seven.')
        )
      ),
      retry('My shoes are under the bed.', 'Breakfast or lunch?'),
      go(
        'Lunch at one?',
        node(
          'I finish work at half past one. Two o’clock?',
          retry('One o’clock is good.', 'I am still at work at one.'),
          finish('OK, see you at two.', 'See you then!')
        )
      )
    ),
  },
  frequencyAdverbs: {
    goal: {
      en: 'Talk about your usual week and find a regular time to meet.',
      ru: 'Расскажите о привычном распорядке недели и договоритесь о регулярной встрече.',
      fr: 'Parlez de votre semaine habituelle et trouvez un créneau régulier pour vous voir.',
      de: 'Sprich über deine übliche Woche und finde einen regelmäßigen Termin.',
      es: 'Habla de tu semana habitual y encuentra una hora para quedar regularmente.',
      pt: 'Fala da tua semana habitual e combina uma hora para encontros regulares.',
      it: 'Parla della tua settimana abituale e trova un orario per incontrarvi regolarmente.',
    },
    start: node(
      'I’d like to meet once a week. Are you free on Monday or Friday?',
      retry('I drink coffee.', 'Which day is good for you?'),
      go(
        'I’m always busy on Monday. Friday?',
        node(
          'Friday is good. At seven?',
          finish('Yes, every Friday at seven.', 'Great, once a week!'),
          retry('Every Monday at seven.', 'You are busy on Monday. Friday?')
        )
      ),
      go(
        'I’m usually free on Monday.',
        node(
          'Great! Every Monday at six?',
          retry('Every Sunday at six.', 'I can meet on Monday.'),
          finish('Yes, once a week.', 'See you on Monday!')
        )
      )
    ),
  },
  freeTime: {
    goal: {
      en: 'Make a weekend plan together based on shared interests.',
      ru: 'Составьте общий план на выходные с учётом интересов.',
      fr: 'Préparez ensemble un programme de week-end selon vos intérêts communs.',
      de: 'Plant gemeinsam das Wochenende nach euren gemeinsamen Interessen.',
      es: 'Haced un plan para el fin de semana según vuestros intereses comunes.',
      pt: 'Façam um plano para o fim de semana com base nos interesses comuns.',
      it: 'Organizzate il fine settimana in base agli interessi comuni.',
    },
    start: node(
      'Are you free on Saturday? We can go swimming or go for a walk.',
      go(
        'I love swimming!',
        node(
          'Great! The pool at ten?',
          finish('Yes, see you at ten.', 'Perfect! Bring your swimsuit.'),
          retry('See you at the park.', 'We are going swimming at the pool.')
        )
      ),
      go(
        'I prefer going for a walk.',
        node(
          'OK. The park at eleven?',
          retry('See you at the pool.', 'We are going to the park.'),
          finish('Yes, meet me at the park.', 'See you at eleven!')
        )
      ),
      retry('My sister works at home.', 'Would you like swimming or a walk?')
    ),
  },
  presentSimpleQuestions: {
    goal: {
      en: 'Ask for travel information or shop opening hours and confirm the details.',
      ru: 'Уточните транспортную информацию или часы работы магазина и подтвердите детали.',
      fr: 'Demandez des informations de transport ou les horaires d’un magasin et confirmez-les.',
      de: 'Erfrage Reiseinformationen oder Ladenöffnungszeiten und bestätige die Angaben.',
      es: 'Pregunta por información de viaje o por el horario de una tienda y confirma los detalles.',
      pt: 'Pede informações de transporte ou sobre o horário de uma loja e confirma os detalhes.',
      it: 'Chiedi informazioni di viaggio o sugli orari di un negozio e conferma i dettagli.',
    },
    start: node(
      'Hello! Can I help you?',
      go(
        'What time does the train leave?',
        node(
          'At half past ten. It stops in the city centre.',
          finish('Great, thank you. Does it stop near the school?', 'Yes, it does.'),
          retry('Does the shop open on Sunday?', 'I’m giving you the train times.')
        )
      ),
      retry('I like listening to music.', 'What information do you need?'),
      go(
        'Does the shop open on Sunday?',
        node(
          'No, it opens at nine on Monday.',
          retry('See you on Sunday.', 'We are closed that day.'),
          finish('OK, what time does it close on Monday?', 'At six in the evening.')
        )
      )
    ),
  },
};
