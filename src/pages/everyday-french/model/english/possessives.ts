import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'possessives',
  line(
    'Use my, your, his, her, its, our or their before a noun. Choose the word for the owner. Tom has a sister. His sister is Mia.',
    'Перед существительным поставьте my, your, his, her, its, our или their. Выбор зависит от того, о ком речь. У Тома есть сестра. Его сестру зовут Мия.',
    'Placez my, your, his, her, its, our ou their devant un nom. Choisissez le mot en fonction de la personne à qui appartient la chose. Tom a une sœur. Sa sœur s’appelle Mia.',
    'Setze my, your, his, her, its, our oder their vor ein Nomen. Wähle das Wort danach aus, wem etwas gehört. Tom hat eine Schwester. Seine Schwester heißt Mia.',
    'Pon my, your, his, her, its, our o their delante de un sustantivo. Elige el posesivo según de quién sea algo. Tom tiene una hermana. Su hermana se llama Mia.',
    'Use my, your, his, her, its, our ou their antes de um nome. Escolha o possessivo de acordo com o possuidor. O Tom tem uma irmã. A irmã dele chama-se Mia.',
    'Usa my, your, his, her, its, our o their prima di un nome. Scegli il possessivo in base a chi possiede qualcosa. Tom ha una sorella. Sua sorella si chiama Mia.'
  ),
  [
    {
      title: 'A first meeting',
      term: line(
        'my name',
        'моё имя',
        'mon prénom',
        'mein Name',
        'mi nombre',
        'o meu nome',
        'il mio nome'
      ),
      example: 'My name is Ali.',
      turns: [
        line(
          'Hello! What’s your name?',
          'Здравствуйте! Как вас зовут?',
          'Bonjour ! Comment vous appelez-vous ?',
          'Hallo! Wie heißt du?',
          '¡Hola! ¿Cómo te llamas?',
          'Olá! Como se chama?',
          'Ciao! Come ti chiami?'
        ),
        line(
          '[My] name is Ali.',
          'Меня зовут Али.',
          'Je m’appelle Ali.',
          'Ich heiße Ali.',
          'Me llamo Ali.',
          'Chamo-me Ali.',
          'Mi chiamo Ali.'
        ),
        line(
          'Nice to meet you, Ali! Where are you from?',
          'Приятно познакомиться, Али! Откуда вы?',
          'Enchanté, Ali ! D’où venez-vous ?',
          'Freut mich, Ali! Woher kommst du?',
          '¡Mucho gusto, Ali! ¿De dónde eres?',
          'Muito prazer, Ali! De onde é?',
          'Piacere, Ali! Da dove vieni?'
        ),
        line(
          'I’m from London, and my family lives near the park.',
          'Я из Лондона, и моя семья живёт рядом с парком.',
          'Je viens de Londres, et ma famille habite près du parc.',
          'Ich komme aus London, und meine Familie wohnt am Park.',
          'Soy de Londres y mi familia vive cerca del parque.',
          'Sou de Londres e a minha família mora perto do parque.',
          'Vengo da Londra e la mia famiglia abita vicino al parco.'
        ),
        line(
          'Welcome to our school, Ali!',
          'Добро пожаловать в нашу школу, Али!',
          'Bienvenue dans notre école, Ali !',
          'Willkommen an unserer Schule, Ali!',
          '¡Bienvenido a nuestra escuela, Ali!',
          'Bem-vindo à nossa escola, Ali!',
          'Benvenuto nella nostra scuola, Ali!'
        ),
      ],
      alternatives: ['His', 'Their'],
    },
    {
      title: 'On the bus',
      term: line(
        'your seat',
        'ваше место',
        'votre place',
        'dein Platz',
        'tu asiento',
        'o seu lugar',
        'il tuo posto'
      ),
      example: 'This is your seat.',
      turns: [
        line(
          'Excuse me, where do I sit?',
          'Извините, куда мне сесть?',
          'Excusez-moi, où dois-je m’asseoir ?',
          'Entschuldigung, wo soll ich sitzen?',
          'Disculpa, ¿dónde me siento?',
          'Desculpe, onde me sento?',
          'Scusa, dove mi siedo?'
        ),
        line(
          'This is [your] seat, by the window.',
          'Вот ваше место, у окна.',
          'Voici votre place, près de la fenêtre.',
          'Das ist dein Platz, am Fenster.',
          'Este es tu asiento, junto a la ventana.',
          'Este é o seu lugar, junto à janela.',
          'Questo è il tuo posto, vicino al finestrino.'
        ),
        line(
          'Thanks! Where can I put my bag?',
          'Спасибо! Куда мне поставить сумку?',
          'Merci ! Où puis-je poser mon sac ?',
          'Danke! Wo kann ich meine Tasche hinstellen?',
          '¡Gracias! ¿Dónde puedo poner mi bolso?',
          'Obrigado! Onde posso pôr a minha mala?',
          'Grazie! Dove posso mettere la mia borsa?'
        ),
        line(
          'Put your bag under the seat.',
          'Поставьте сумку под сиденье.',
          'Mettez votre sac sous le siège.',
          'Stell deine Tasche unter den Sitz.',
          'Pon tu bolso debajo del asiento.',
          'Ponha a sua mala debaixo do assento.',
          'Metti la tua borsa sotto il sedile.'
        ),
        line(
          'Great, I’m ready for the trip!',
          'Отлично, я готов к поездке!',
          'Super, je suis prêt pour le voyage !',
          'Super, ich bin bereit für die Fahrt!',
          '¡Genial, estoy listo para el viaje!',
          'Ótimo, estou pronto para a viagem!',
          'Bene, sono pronto per il viaggio!'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'A boy at the door',
      term: line(
        'his coat',
        'его пальто',
        'son manteau à lui',
        'sein Mantel',
        'su abrigo (de él)',
        'o casaco dele',
        'il suo cappotto (di lui)'
      ),
      example: 'This is his coat.',
      turns: [
        line(
          'Look at this blue coat. Is it Tom’s coat?',
          'Посмотри на это синее пальто. Это пальто Тома?',
          'Regarde ce manteau bleu. C’est le manteau de Tom ?',
          'Schau dir diesen blauen Mantel an. Ist das Toms Mantel?',
          'Mira este abrigo azul. ¿Es el abrigo de Tom?',
          'Olha para este casaco azul. É o casaco do Tom?',
          'Guarda questo cappotto blu. È il cappotto di Tom?'
        ),
        line(
          'Yes, it’s [his] coat.',
          'Да, это его пальто.',
          'Oui, c’est son manteau.',
          'Ja, das ist sein Mantel.',
          'Sí, es su abrigo.',
          'Sim, é o casaco dele.',
          'Sì, è il suo cappotto.'
        ),
        line(
          'Is this yellow scarf his too?',
          'Этот жёлтый шарф тоже его?',
          'Cette écharpe jaune est à lui aussi ?',
          'Gehört dieser gelbe Schal auch ihm?',
          '¿Esta bufanda amarilla también es suya?',
          'Este cachecol amarelo também é dele?',
          'Anche questa sciarpa gialla è sua?'
        ),
        line(
          'Yes, he left both on the chair.',
          'Да, он оставил и то, и другое на стуле.',
          'Oui, il a laissé les deux sur la chaise.',
          'Ja, er hat beides auf dem Stuhl liegen lassen.',
          'Sí, dejó las dos cosas encima de la silla.',
          'Sim, deixou as duas coisas em cima da cadeira.',
          'Sì, ha lasciato entrambi sulla sedia.'
        ),
        line(
          'I’ll take them to Tom before it rains.',
          'Я отнесу их Тому, пока не пошёл дождь.',
          'Je vais les apporter à Tom avant qu’il ne pleuve.',
          'Ich bringe sie Tom, bevor es regnet.',
          'Se los llevaré a Tom antes de que llueva.',
          'Vou levá-los ao Tom antes que chova.',
          'Li porto a Tom prima che piova.'
        ),
      ],
      alternatives: ['her', 'our'],
    },
    {
      title: 'A girl at school',
      term: line(
        'her bag',
        'её сумка',
        'son sac à elle',
        'ihre Tasche',
        'su bolso (de ella)',
        'a mala dela',
        'la sua borsa (di lei)'
      ),
      example: 'That is her green bag.',
      turns: [
        line(
          'Someone forgot a green bag here. Is that Mia’s bag?',
          'Кто-то забыл здесь зелёную сумку. Это сумка Мии?',
          'Quelqu’un a oublié un sac vert ici. C’est le sac de Mia ?',
          'Jemand hat hier eine grüne Tasche vergessen. Ist das Mias Tasche?',
          'Alguien ha olvidado un bolso verde aquí. ¿Es el bolso de Mia?',
          'Alguém esqueceu-se aqui de uma mala verde. É a mala da Mia?',
          'Qualcuno ha dimenticato qui una borsa verde. È la borsa di Mia?'
        ),
        line(
          'Yes, it’s [her] bag.',
          'Да, это её сумка.',
          'Oui, c’est son sac.',
          'Ja, das ist ihre Tasche.',
          'Sí, es su bolso.',
          'Sim, é a mala dela.',
          'Sì, è la sua borsa.'
        ),
        line(
          'Are her glasses inside?',
          'Её очки внутри?',
          'Ses lunettes sont dedans ?',
          'Ist ihre Brille darin?',
          '¿Están sus gafas dentro?',
          'Os óculos dela estão lá dentro?',
          'I suoi occhiali sono dentro?'
        ),
        line(
          'Yes, her glasses and her English book are in it.',
          'Да, там её очки и её учебник английского.',
          'Oui, ses lunettes et son livre d’anglais sont dedans.',
          'Ja, ihre Brille und ihr Englischbuch sind drin.',
          'Sí, sus gafas y su libro de inglés están dentro.',
          'Sim, os óculos e o livro de inglês dela estão lá dentro.',
          'Sì, ci sono i suoi occhiali e il suo libro di inglese.'
        ),
        line(
          'I’ll run and give it to Mia now.',
          'Я сбегаю и отдам её Мие прямо сейчас.',
          'Je cours la lui rendre tout de suite.',
          'Ich laufe schnell und bringe sie Mia.',
          'Voy corriendo a dárselo a Mia ahora mismo.',
          'Vou a correr entregá-la à Mia agora.',
          'Corro subito a portarla a Mia.'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'A little dog',
      term: line(
        'its tail',
        'его или её хвост (о животном)',
        'sa queue (animal)',
        'sein Schwanz (Tier)',
        'su cola (de un animal)',
        'a sua cauda (de um animal)',
        'la sua coda (di un animale)'
      ),
      example: 'The dog is small, and its tail is long.',
      turns: [
        line(
          'Look at that little dog by the bench!',
          'Посмотри на эту маленькую собачку у скамейки!',
          'Regarde ce petit chien près du banc !',
          'Schau dir den kleinen Hund an der Bank an!',
          '¡Mira ese perrito junto al banco!',
          'Olha para aquele cãozinho junto ao banco!',
          'Guarda quel cagnolino vicino alla panchina!'
        ),
        line(
          'Wow! [Its] tail is so long.',
          'Ух ты! У неё такой длинный хвост.',
          'Oh ! Sa queue est si longue.',
          'Wow! Sein Schwanz ist so lang.',
          '¡Hala! ¡Qué cola tan larga tiene!',
          'Uau! Tem uma cauda tão comprida!',
          'Wow! Ha una coda lunghissima.'
        ),
        line(
          'And its ears are so small and soft!',
          'А уши такие маленькие и мягкие!',
          'Et ses oreilles sont si petites et douces !',
          'Und seine Ohren sind so klein und weich!',
          '¡Y qué orejas tan pequeñas y suaves!',
          'E as orelhas são tão pequenas e macias!',
          'E le sue orecchie sono così piccole e morbide!'
        ),
        line(
          'Is it friendly?',
          'Она дружелюбная?',
          'Il est gentil ?',
          'Ist er freundlich?',
          '¿Es cariñoso?',
          'É meiguinho?',
          'È amichevole?'
        ),
        line(
          'Yes! Look, it wants to play with our ball.',
          'Да! Смотри, она хочет поиграть с нашим мячом.',
          'Oui ! Regarde, il veut jouer avec notre ballon.',
          'Ja! Schau, er will mit unserem Ball spielen.',
          '¡Sí! Mira, quiere jugar con nuestra pelota.',
          'Sim! Olha, quer brincar com a nossa bola.',
          'Sì! Guarda, vuole giocare con la nostra palla.'
        ),
      ],
      alternatives: ['Our', 'Your'],
    },
    {
      title: 'Home',
      term: line(
        'our house',
        'наш дом',
        'notre maison',
        'unser Haus',
        'nuestra casa',
        'a nossa casa',
        'la nostra casa'
      ),
      example: 'This is our new house.',
      turns: [
        line(
          'Look at the white door and the garden. Do we live here now?',
          'Посмотри на белую дверь и сад. Мы теперь здесь живём?',
          'Regarde la porte blanche et le jardin. On habite ici maintenant ?',
          'Schau dir die weiße Tür und den Garten an. Wohnen wir jetzt hier?',
          'Mira la puerta blanca y el jardín. ¿Ahora vivimos aquí?',
          'Olha para a porta branca e para o jardim. Agora vivemos aqui?',
          'Guarda la porta bianca e il giardino. Adesso abitiamo qui?'
        ),
        line(
          'Yes, this is [our] house.',
          'Да, это наш дом.',
          'Oui, c’est notre maison.',
          'Ja, das ist unser Haus.',
          'Sí, esta es nuestra casa.',
          'Sim, esta é a nossa casa.',
          'Sì, questa è casa nostra.'
        ),
        line(
          'Is our kitchen upstairs or downstairs?',
          'Наша кухня наверху или внизу?',
          'Notre cuisine est en haut ou en bas ?',
          'Ist unsere Küche oben oder unten?',
          '¿Nuestra cocina está arriba o abajo?',
          'A nossa cozinha é lá em cima ou cá em baixo?',
          'La nostra cucina è di sopra o di sotto?'
        ),
        line(
          'It’s downstairs, and our bedrooms are upstairs.',
          'Внизу, а наши спальни наверху.',
          'Elle est en bas, et nos chambres sont à l’étage.',
          'Sie ist unten, und unsere Schlafzimmer sind oben.',
          'Está abajo y nuestros dormitorios están arriba.',
          'É cá em baixo e os nossos quartos são lá em cima.',
          'È di sotto, e le nostre camere sono di sopra.'
        ),
        line(
          'I love our new home! Let’s open the door.',
          'Мне так нравится наш новый дом! Давай откроем дверь.',
          'J’adore notre nouvelle maison ! Ouvrons la porte.',
          'Ich liebe unser neues Zuhause! Machen wir die Tür auf.',
          '¡Me encanta nuestra nueva casa! Vamos a abrir la puerta.',
          'Adoro a nossa casa nova! Vamos abrir a porta.',
          'Adoro la nostra nuova casa! Apriamo la porta.'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'At the park',
      term: line(
        'their bikes',
        'их велосипеды',
        'leurs vélos',
        'ihre Fahrräder',
        'sus bicis (de ellos)',
        'as bicicletas deles',
        'le loro biciclette'
      ),
      example: 'These are their bikes.',
      turns: [
        line(
          'Look near the tree. Are these Ben and Anna’s bikes?',
          'Посмотри у дерева. Это велосипеды Бена и Анны?',
          'Regarde près de l’arbre. Ce sont les vélos de Ben et d’Anna ?',
          'Schau beim Baum. Sind das die Fahrräder von Ben und Anna?',
          'Mira cerca del árbol. ¿Son estas las bicis de Ben y Anna?',
          'Olha perto da árvore. Estas são as bicicletas do Ben e da Anna?',
          'Guarda vicino all’albero. Queste sono le biciclette di Ben e Anna?'
        ),
        line(
          'Yes, these are [their] bikes.',
          'Да, это их велосипеды.',
          'Oui, ce sont leurs vélos.',
          'Ja, das sind ihre Fahrräder.',
          'Sí, son sus bicis.',
          'Sim, são as bicicletas deles.',
          'Sì, sono le loro biciclette.'
        ),
        line(
          'So Ben and Anna are in the park right now!',
          'Значит, Бен и Анна прямо сейчас в парке!',
          'Alors Ben et Anna sont dans le parc en ce moment !',
          'Dann sind Ben und Anna gerade im Park!',
          '¡Entonces Ben y Anna están en el parque ahora mismo!',
          'Então o Ben e a Anna estão agora mesmo no parque!',
          'Allora Ben e Anna sono al parco proprio adesso!'
        ),
        line(
          'Yes, they’re buying ice cream over there.',
          'Да, они там покупают мороженое.',
          'Oui, ils achètent des glaces là-bas.',
          'Ja, sie kaufen dort drüben Eis.',
          'Sí, están comprando helados allí.',
          'Sim, estão a comprar gelados ali.',
          'Sì, stanno comprando il gelato laggiù.'
        ),
        line(
          'Let’s wait for them here by their bikes.',
          'Давайте подождём их здесь, у их велосипедов.',
          'Attendons-les ici, près de leurs vélos.',
          'Warten wir hier bei ihren Fahrrädern auf sie.',
          'Vamos a esperarlos aquí junto a sus bicis.',
          'Vamos esperar por eles aqui junto às bicicletas deles.',
          'Aspettiamoli qui vicino alle loro biciclette.'
        ),
      ],
      alternatives: ['his', 'her'],
    },
    {
      title: 'Family',
      term: line(
        'my sister',
        'моя сестра',
        'ma sœur',
        'meine Schwester',
        'mi hermana',
        'a minha irmã',
        'mia sorella'
      ),
      example: 'My sister is six years old.',
      turns: [
        line(
          'Do you have a big family?',
          'У вас большая семья?',
          'Vous avez une grande famille ?',
          'Hast du eine große Familie?',
          '¿Tienes una familia grande?',
          'Tem uma família grande?',
          'Hai una famiglia numerosa?'
        ),
        line(
          'Not very big. I have one sister.',
          'Не очень. У меня есть одна сестра.',
          'Pas très grande. J’ai une sœur.',
          'Nicht sehr groß. Ich habe eine Schwester.',
          'No muy grande. Tengo una hermana.',
          'Não muito grande. Tenho uma irmã.',
          'Non molto grande. Ho una sorella.'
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
          '[My] sister is six.',
          'Моей сестре шесть лет.',
          'Ma sœur a six ans.',
          'Meine Schwester ist sechs.',
          'Mi hermana tiene seis años.',
          'A minha irmã tem seis anos.',
          'Mia sorella ha sei anni.'
        ),
        line(
          'What’s her name?',
          'Как её зовут?',
          'Comment s’appelle-t-elle ?',
          'Wie heißt sie?',
          '¿Cómo se llama?',
          'Como se chama ela?',
          'Come si chiama?'
        ),
        line(
          'Her name is Lily. She loves drawing cats.',
          'Её зовут Лили. Она любит рисовать кошек.',
          'Elle s’appelle Lily. Elle adore dessiner des chats.',
          'Sie heißt Lily. Sie malt sehr gern Katzen.',
          'Se llama Lily. Le encanta dibujar gatos.',
          'Chama-se Lily. Adora desenhar gatos.',
          'Si chiama Lily. Le piace tantissimo disegnare gatti.'
        ),
      ],
      alternatives: ['Your', 'His'],
    },
    {
      title: 'A desk',
      term: line(
        'your book',
        'ваша книга',
        'votre livre',
        'dein Buch',
        'tu libro',
        'o seu livro',
        'il tuo libro'
      ),
      example: 'Here is your English book.',
      turns: [
        line(
          'There’s a new English book on my desk. Is it for me?',
          'У меня на парте новая книга по английскому. Это для меня?',
          'Il y a un nouveau livre d’anglais sur mon bureau. C’est pour moi ?',
          'Auf meinem Tisch liegt ein neues Englischbuch. Ist das für mich?',
          'Hay un libro nuevo de inglés en mi pupitre. ¿Es para mí?',
          'Há um livro novo de inglês na minha carteira. É para mim?',
          'C’è un nuovo libro di inglese sul mio banco. È per me?'
        ),
        line(
          'Yes, it’s [your] book.',
          'Да, это ваша книга.',
          'Oui, c’est votre livre.',
          'Ja, das ist dein Buch.',
          'Sí, es tu libro.',
          'Sim, é o seu livro.',
          'Sì, è il tuo libro.'
        ),
        line(
          'Does it have pictures and dialogues?',
          'В ней есть картинки и диалоги?',
          'Il y a des images et des dialogues dedans ?',
          'Hat es Bilder und Dialoge?',
          '¿Tiene dibujos y diálogos?',
          'Tem imagens e diálogos?',
          'Ci sono immagini e dialoghi?'
        ),
        line(
          'Yes, and write your name on page one.',
          'Да, и напишите своё имя на первой странице.',
          'Oui, et écrivez votre nom à la page une.',
          'Ja, und schreib deinen Namen auf Seite eins.',
          'Sí, y escribe tu nombre en la página uno.',
          'Sim, e escreva o seu nome na página um.',
          'Sì, e scrivi il tuo nome a pagina uno.'
        ),
        line(
          'Thank you! I’ll write my name right now.',
          'Спасибо! Я напишу имя прямо сейчас.',
          'Merci ! Je vais écrire mon nom tout de suite.',
          'Danke! Ich schreibe meinen Namen gleich hinein.',
          '¡Gracias! Escribiré mi nombre ahora mismo.',
          'Obrigado! Vou escrever o meu nome já.',
          'Grazie! Scrivo subito il mio nome.'
        ),
      ],
      alternatives: ['her', 'their'],
    },
    {
      title: 'A new class',
      term: line(
        'our teacher',
        'наш учитель',
        'notre professeur',
        'unser Lehrer',
        'nuestro profesor',
        'o nosso professor',
        'il nostro insegnante'
      ),
      example: 'Mr Lee is our teacher.',
      turns: [
        line(
          'Is this room six? Are we in Mr Lee’s class?',
          'Это шестой кабинет? Мы в классе мистера Ли?',
          'C’est bien la salle six ? On est dans la classe de M. Lee ?',
          'Ist das Raum sechs? Sind wir in der Klasse von Herrn Lee?',
          '¿Es esta el aula seis? ¿Estamos en la clase del señor Lee?',
          'Esta é a sala seis? Estamos na turma do professor Lee?',
          'Questa è l’aula sei? Siamo nella classe del signor Lee?'
        ),
        line(
          'Yes, he’s [our] teacher.',
          'Да, он наш учитель.',
          'Oui, c’est notre professeur.',
          'Ja, er ist unser Lehrer.',
          'Sí, es nuestro profesor.',
          'Sim, é o nosso professor.',
          'Sì, è il nostro insegnante.'
        ),
        line(
          'Where is he from?',
          'Откуда он?',
          'D’où vient-il ?',
          'Woher kommt er?',
          '¿De dónde es?',
          'De onde é ele?',
          'Da dove viene?'
        ),
        line(
          'He’s from Canada, and he’s very friendly.',
          'Он из Канады, и он очень дружелюбный.',
          'Il vient du Canada et il est très sympa.',
          'Er kommt aus Kanada und ist sehr freundlich.',
          'Es de Canadá y es muy simpático.',
          'É do Canadá e é muito simpático.',
          'Viene dal Canada ed è molto simpatico.'
        ),
        line(
          'Look, he’s at the board now. Let’s go and say hello to him.',
          'Смотрите, он уже у доски. Давайте подойдём и поздороваемся.',
          'Regardez, il est déjà au tableau. Allons lui dire bonjour.',
          'Schau, er steht schon an der Tafel. Gehen wir hin und sagen Hallo.',
          'Mira, ya está en la pizarra. Vamos a saludarlo.',
          'Olha, já está junto ao quadro. Vamos cumprimentá-lo.',
          'Guarda, è già alla lavagna. Andiamo a salutarlo.'
        ),
      ],
      alternatives: ['their', 'her'],
    },
  ]
);
