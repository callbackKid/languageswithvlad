import { buildLesson, line } from './buildLesson';

// Lesson 5 new vocabulary (17 new words on top of Lessons 1–4):
// my, your, his, her, its, our, their, name, seat, coat, tail, house, bikes, sister, teacher, this, too.
export default buildLesson(
  'possessives',
  line(
    'Say who owns something with my, your, his, her, its, our and their. Use his for a man or boy, her for a woman or girl, and its for an animal or thing.',
    'Говорите, кому что принадлежит, с помощью my, your, his, her, its, our и their. Используйте his для мужчины или мальчика, her для женщины или девочки и its для животного или предмета.',
    'Indiquez à qui appartient quelque chose avec my, your, his, her, its, our et their. Utilisez his pour un homme ou un garçon, her pour une femme ou une fille et its pour un animal ou un objet.',
    'Sage mit my, your, his, her, its, our und their, wem etwas gehört. Nutze his für Männer oder Jungen, her für Frauen oder Mädchen und its für Tiere oder Dinge.',
    'Di de quién es algo con my, your, his, her, its, our y their. Usa his para un hombre o un niño, her para una mujer o una niña e its para un animal o una cosa.',
    'Diga a quem pertence algo com my, your, his, her, its, our e their. Use his para um homem ou um rapaz, her para uma mulher ou uma rapariga e its para um animal ou uma coisa.',
    'Di’ di chi è qualcosa con my, your, his, her, its, our e their. Usa his per un uomo o un ragazzo, her per una donna o una ragazza e its per un animale o una cosa.'
  ),
  [
    {
      term: line(
        'my name',
        'моё имя',
        'mon nom',
        'mein Name',
        'mi nombre',
        'o meu nome',
        'il mio nome'
      ),
      example: 'My name is Sam.',
    },
    {
      term: line(
        'your seat',
        'твоё место',
        'ta place',
        'dein Platz',
        'tu asiento',
        'o teu lugar',
        'il tuo posto'
      ),
      example: 'Here is your seat.',
    },
    {
      term: line(
        'his coat',
        'его пальто',
        'son manteau (à lui)',
        'sein Mantel',
        'su abrigo (de él)',
        'o casaco dele',
        'il suo cappotto (di lui)'
      ),
      example: 'His coat is here.',
    },
    {
      term: line(
        'her bag',
        'её сумка',
        'son sac (à elle)',
        'ihre Tasche',
        'su bolsa (de ella)',
        'o saco dela',
        'la sua borsa (di lei)'
      ),
      example: 'Her bag is in the car.',
    },
    {
      term: line(
        'its tail',
        'его / её хвост (животного)',
        'sa queue',
        'sein / ihr Schwanz',
        'su cola (de animal)',
        'a cauda dele / dela',
        'la sua coda'
      ),
      example: 'My cat has a long tail. Its tail is black.',
    },
    {
      term: line(
        'our house',
        'наш дом',
        'notre maison',
        'unser Haus',
        'nuestra casa',
        'a nossa casa',
        'la nostra casa'
      ),
      example: 'Our house is in Spain.',
    },
    {
      term: line(
        'their bikes',
        'их велосипеды',
        'leurs vélos',
        'ihre Fahrräder',
        'sus bicis',
        'as bicicletas deles',
        'le loro bici'
      ),
      example: 'Their bikes are at home.',
    },
    {
      term: line(
        'my sister',
        'моя сестра',
        'ma sœur',
        'meine Schwester',
        'mi hermana',
        'a minha irmã',
        'mia sorella'
      ),
      example: 'My sister is from Italy.',
    },
    {
      term: line(
        'your book',
        'твоя книга',
        'ton livre',
        'dein Buch',
        'tu libro',
        'o teu livro',
        'il tuo libro'
      ),
      example: 'Here is your book.',
    },
    {
      term: line(
        'our teacher',
        'наш учитель',
        'notre professeur',
        'unser Lehrer',
        'nuestro profesor',
        'o nosso professor',
        'il nostro insegnante'
      ),
      example: 'Our teacher is from Canada.',
    },
  ],
  [
    {
      title: 'At a desk',
      context: line(
        'A student helps a classmate find a seat.',
        'Ученик помогает найти место.',
        'Un élève aide un camarade à trouver sa place.',
        'Ein Schüler hilft einem Mitschüler, seinen Platz zu finden.',
        'Un alumno ayuda a un compañero a encontrar su sitio.',
        'Um aluno ajuda um colega a encontrar o seu lugar.',
        'Uno studente aiuta un compagno a trovare il suo posto.'
      ),
      task: line(
        'Show a classmate their seat and book.',
        'Покажите однокурснику его место и книгу.',
        'Montrez à un camarade sa place et son livre.',
        'Zeige einem Mitschüler seinen Platz und sein Buch.',
        'Muestra a un compañero su sitio y su libro.',
        'Mostra a um colega o seu lugar e o seu livro.',
        'Mostra a un compagno il suo posto e il suo libro.'
      ),
      distractors: ['His', 'Her'],
      turns: [
        line(
          'Is this my seat?',
          'Это моё место?',
          'C’est ma place ?',
          'Ist das mein Platz?',
          '¿Es mi sitio?',
          'É o meu lugar?',
          'È il mio posto?'
        ),
        line(
          'Yes. [Your] book is here, too.',
          'Да. Твоя книга тоже здесь.',
          'Oui. Ton livre est là aussi.',
          'Ja. Dein Buch ist auch hier.',
          'Sí. Tu libro también está aquí.',
          'Sim. O teu livro também está aqui.',
          'Sì. Anche il tuo libro è qui.'
        ),
        line(
          'And this pen?',
          'А эта ручка?',
          'Et ce stylo ?',
          'Und dieser Stift?',
          '¿Y este bolígrafo?',
          'E esta caneta?',
          'E questa penna?'
        ),
        line(
          'Sorry, that is my pen.',
          'Извини, это моя ручка.',
          'Désolé, c’est mon stylo.',
          'Entschuldigung, das ist mein Stift.',
          'Perdón, es mi bolígrafo.',
          'Desculpa, essa é a minha caneta.',
          'Scusa, è la mia penna.'
        ),
      ],
    },
    {
      title: 'Bags and coats',
      context: line(
        'Friends sort their things before leaving.',
        'Друзья собирают вещи перед уходом.',
        'Des amis rassemblent leurs affaires avant de partir.',
        'Freunde sammeln vor dem Gehen ihre Sachen.',
        'Unos amigos recogen sus cosas antes de salir.',
        'Uns amigos juntam as suas coisas antes de sair.',
        'Gli amici raccolgono le loro cose prima di uscire.'
      ),
      task: line(
        'Identify two things belonging to friends.',
        'Уточните, кому принадлежат две вещи.',
        'Identifiez deux objets appartenant à des amis.',
        'Ordne zwei Dinge deinen Freunden zu.',
        'Identifica dos cosas que pertenecen a amigos.',
        'Identifica dois objetos de amigos.',
        'Individua a chi appartengono due oggetti.'
      ),
      distractors: ['her', 'their'],
      turns: [
        line(
          'Is this Ana’s bag?',
          'Это сумка Аны?',
          'C’est le sac d’Ana ?',
          'Ist das Anas Tasche?',
          '¿Es el bolso de Ana?',
          'É a mala da Ana?',
          'È la borsa di Ana?'
        ),
        line(
          'Yes, it is her bag.',
          'Да, это её сумка.',
          'Oui, c’est son sac.',
          'Ja, das ist ihre Tasche.',
          'Sí, es su bolso.',
          'Sim, é a mala dela.',
          'Sì, è la sua borsa.'
        ),
        line(
          'And your brother Sam’s coat?',
          'А пальто твоего брата Сэма?',
          'Et le manteau de ton frère Sam ?',
          'Und der Mantel deines Bruders Sam?',
          '¿Y el abrigo de tu hermano Sam?',
          'E o casaco do teu irmão Sam?',
          'E il cappotto di tuo fratello Sam?'
        ),
        line(
          '[His] coat is in the car.',
          'Его пальто в машине.',
          'Son manteau est dans la voiture.',
          'Sein Mantel ist im Auto.',
          'Su abrigo está en el coche.',
          'O casaco dele está no carro.',
          'Il suo cappotto è in macchina.'
        ),
      ],
    },
    {
      title: 'A family photo',
      context: line(
        'Ana shows a photo of her family.',
        'Ана показывает семейное фото.',
        'Ana montre une photo de sa famille.',
        'Ana zeigt ein Familienfoto.',
        'Ana muestra una foto de su familia.',
        'A Ana mostra uma fotografia da família.',
        'Ana mostra una foto di famiglia.'
      ),
      task: line(
        'Introduce someone in a family photo.',
        'Представьте человека на семейном фото.',
        'Présentez quelqu’un sur une photo de famille.',
        'Stelle jemanden auf einem Familienfoto vor.',
        'Presenta a alguien de una foto familiar.',
        'Apresenta alguém numa fotografia de família.',
        'Presenta qualcuno in una foto di famiglia.'
      ),
      distractors: ['our', 'your'],
      turns: [
        line(
          'Who is she?',
          'Кто она?',
          'Qui est-ce ?',
          'Wer ist sie?',
          '¿Quién es ella?',
          'Quem é ela?',
          'Chi è lei?'
        ),
        line(
          'She is my sister.',
          'Это моя сестра.',
          'C’est ma sœur.',
          'Das ist meine Schwester.',
          'Es mi hermana.',
          'É a minha irmã.',
          'È mia sorella.'
        ),
        line(
          'And this is [her] house?',
          'А это её дом?',
          'Et c’est sa maison ?',
          'Und das ist ihr Haus?',
          '¿Y esta es su casa?',
          'E esta é a casa dela?',
          'E questa è casa sua?'
        ),
        line(
          'Yes, in Italy.',
          'Да, в Италии.',
          'Oui, en Italie.',
          'Ja, in Italien.',
          'Sí, en Italia.',
          'Sim, em Itália.',
          'Sì, in Italia.'
        ),
      ],
    },
    {
      title: 'The bikes',
      context: line(
        'Two friends talk about bikes at home.',
        'Друзья говорят о велосипедах дома.',
        'Deux amis parlent de vélos chez eux.',
        'Zwei Freunde sprechen über Fahrräder zu Hause.',
        'Dos amigos hablan de bicicletas en casa.',
        'Dois amigos falam de bicicletas em casa.',
        'Due amici parlano di biciclette a casa.'
      ),
      task: line(
        'Say where your things and other people’s things are.',
        'Скажите, где ваши и чужие вещи.',
        'Dites où sont vos affaires et celles des autres.',
        'Sage, wo deine und fremde Sachen sind.',
        'Di dónde están tus cosas y las de otros.',
        'Diz onde estão as tuas coisas e as dos outros.',
        'Di’ dove sono le tue cose e quelle degli altri.'
      ),
      distractors: ['my', 'his'],
      turns: [
        line(
          'Where are our bikes?',
          'Где наши велосипеды?',
          'Où sont nos vélos ?',
          'Wo sind unsere Fahrräder?',
          '¿Dónde están nuestras bicicletas?',
          'Onde estão as nossas bicicletas?',
          'Dove sono le nostre bici?'
        ),
        line(
          'They are at home.',
          'Они дома.',
          'Ils sont à la maison.',
          'Sie sind zu Hause.',
          'Están en casa.',
          'Estão em casa.',
          'Sono a casa.'
        ),
        line(
          'And Ana and Sam’s bikes?',
          'А велосипеды Аны и Сэма?',
          'Et les vélos d’Ana et de Sam ?',
          'Und Anas und Sams Fahrräder?',
          '¿Y las bicicletas de Ana y Sam?',
          'E as bicicletas da Ana e do Sam?',
          'E le bici di Ana e Sam?'
        ),
        line(
          '[Their] bikes are here.',
          'Их велосипеды здесь.',
          'Leurs vélos sont ici.',
          'Ihre Fahrräder sind hier.',
          'Sus bicicletas están aquí.',
          'As bicicletas deles estão aqui.',
          'Le loro bici sono qui.'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'Is this my book? (You own the book.)',
      options: ['Yes, that is their book.', 'No, this is his book.', 'No, this is my book.'],
      answerIndex: 2,
      completed: 'No, this is my book.',
      explanation: line(
        'Use my for something belonging to the speaker.',
        'Используйте my для своей вещи.',
        'Utilisez my pour ce qui vous appartient.',
        'Benutze my für etwas, das dir gehört.',
        'Usa my para algo que te pertenece.',
        'Usa my para algo que te pertence.',
        'Usa my per qualcosa che ti appartiene.'
      ),
    },
    {
      prompt: 'Where is Ana’s coat?',
      options: ['Her coat is here.', 'His coat is here.', 'Our teacher is here.'],
      answerIndex: 0,
      completed: 'Her coat is here.',
      explanation: line(
        'Use her for something that belongs to Ana.',
        'Используйте her для вещи Аны.',
        'Utilisez her pour une chose qui appartient à Ana.',
        'Benutze her für etwas, das Ana gehört.',
        'Usa her para una cosa de Ana.',
        'Usa her para algo da Ana.',
        'Usa her per qualcosa di Ana.'
      ),
    },
  ]
);
