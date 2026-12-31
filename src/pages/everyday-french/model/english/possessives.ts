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
      title: 'My name',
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
      turns: [
        line(
          'Hello! [My] name is Sam.',
          'Привет! Меня зовут Сэм.',
          'Bonjour ! Je m’appelle Sam.',
          'Hallo! Mein Name ist Sam.',
          '¡Hola! Mi nombre es Sam.',
          'Olá! O meu nome é Sam.',
          'Ciao! Il mio nome è Sam.'
        ),
        line(
          'Hi, Sam! My name is Ana.',
          'Привет, Сэм! Меня зовут Ана.',
          'Salut, Sam ! Je m’appelle Ana.',
          'Hi, Sam! Mein Name ist Ana.',
          '¡Hola, Sam! Mi nombre es Ana.',
          'Olá, Sam! O meu nome é Ana.',
          'Ciao, Sam! Il mio nome è Ana.'
        ),
        line(
          'Where are you from, Ana?',
          'Откуда ты, Ана?',
          'D’où viens-tu, Ana ?',
          'Woher kommst du, Ana?',
          '¿De dónde eres, Ana?',
          'De onde és, Ana?',
          'Di dove sei, Ana?'
        ),
        line(
          'I am from Brazil. Nice to meet you!',
          'Я из Бразилии. Приятно познакомиться!',
          'Je viens du Brésil. Ravie de te rencontrer !',
          'Ich komme aus Brasilien. Freut mich!',
          'Soy de Brasil. ¡Mucho gusto!',
          'Sou do Brasil. Muito prazer!',
          'Vengo dal Brasile. Piacere!'
        ),
      ],
      alternatives: ['Your', 'His'],
    },
    {
      title: 'Your seat',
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
      turns: [
        line(
          'Hello, Sam! Is this [your] seat?',
          'Привет, Сэм! Это твоё место?',
          'Bonjour, Sam ! Est-ce ta place ?',
          'Hallo, Sam! Ist das dein Platz?',
          '¡Hola, Sam! ¿Es este tu asiento?',
          'Olá, Sam! Este é o teu lugar?',
          'Ciao, Sam! È questo il tuo posto?'
        ),
        line(
          'Yes, it is my seat. Thanks!',
          'Да, это моё место. Спасибо!',
          'Oui, c’est ma place. Merci !',
          'Ja, das ist mein Platz. Danke!',
          'Sí, es mi asiento. ¡Gracias!',
          'Sim, é o meu lugar. Obrigado!',
          'Sì, è il mio posto. Grazie!'
        ),
        line(
          'And where is your bag?',
          'А где твоя сумка?',
          'Et où est ton sac ?',
          'Und wo ist deine Tasche?',
          '¿Y dónde está tu bolsa?',
          'E onde está o teu saco?',
          'E dov’è la tua borsa?'
        ),
        line(
          'My bag is here.',
          'Моя сумка здесь.',
          'Mon sac est ici.',
          'Meine Tasche ist hier.',
          'Mi bolsa está aquí.',
          'O meu saco está aqui.',
          'La mia borsa è qui.'
        ),
      ],
      alternatives: ['my', 'his'],
    },
    {
      title: 'His coat',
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
      turns: [
        line(
          'Where is Sam?',
          'Где Сэм?',
          'Où est Sam ?',
          'Wo ist Sam?',
          '¿Dónde está Sam?',
          'Onde está o Sam?',
          'Dov’è Sam?'
        ),
        line(
          'He is at home, and [his] coat is here.',
          'Он дома, а его пальто здесь.',
          'Il est à la maison, et son manteau est ici.',
          'Er ist zu Hause, und sein Mantel ist hier.',
          'Está en casa y su abrigo está aquí.',
          'Ele está em casa e o casaco dele está aqui.',
          'È a casa e il suo cappotto è qui.'
        ),
        line(
          'Is his pen in his coat?',
          'Его ручка в пальто?',
          'Son stylo est-il dans son manteau ?',
          'Ist sein Stift in seinem Mantel?',
          '¿Está su bolígrafo en su abrigo?',
          'A caneta dele está no casaco?',
          'La sua penna è nel suo cappotto?'
        ),
        line(
          'Yes, his pen is in his coat.',
          'Да, его ручка в пальто.',
          'Oui, son stylo est dans son manteau.',
          'Ja, sein Stift ist in seinem Mantel.',
          'Sí, su bolígrafo está en su abrigo.',
          'Sim, a caneta dele está no casaco.',
          'Sì, la sua penna è nel suo cappotto.'
        ),
      ],
      alternatives: ['her', 'my'],
    },
    {
      title: 'Her bag',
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
      turns: [
        line(
          'Is Ana ready?',
          'Ана готова?',
          'Ana est-elle prête ?',
          'Ist Ana bereit?',
          '¿Ana está lista?',
          'A Ana está pronta?',
          'Ana è pronta?'
        ),
        line(
          'Yes, [her] bag is in the car.',
          'Да, её сумка в машине.',
          'Oui, son sac est dans la voiture.',
          'Ja, ihre Tasche ist im Auto.',
          'Sí, su bolsa está en el coche.',
          'Sim, o saco dela está no carro.',
          'Sì, la sua borsa è in macchina.'
        ),
        line(
          'Does she have her book?',
          'У неё с собой своя книга?',
          'A-t-elle son livre ?',
          'Hat sie ihr Buch?',
          '¿Tiene su libro?',
          'Ela tem o livro dela?',
          'Ha il suo libro?'
        ),
        line(
          'Yes, her book is in her bag.',
          'Да, её книга в сумке.',
          'Oui, son livre est dans son sac.',
          'Ja, ihr Buch ist in ihrer Tasche.',
          'Sí, su libro está en su bolsa.',
          'Sim, o livro dela está no saco.',
          'Sì, il suo libro è nella sua borsa.'
        ),
      ],
      alternatives: ['his', 'our'],
    },
    {
      title: 'Its tail',
      term: line(
        'its tail',
        'его / её хвост (животного)',
        'sa queue',
        'sein / ihr Schwanz',
        'su cola (de animal)',
        'a cauda dele / dela',
        'la sua coda'
      ),
      example: 'My cat has a nice tail. Its tail is here.',
      turns: [
        line(
          'Do you have a pet, Ana?',
          'У тебя есть питомец, Ана?',
          'As-tu un animal de compagnie, Ana ?',
          'Hast du ein Haustier, Ana?',
          '¿Tienes mascota, Ana?',
          'Tens um animal de estimação, Ana?',
          'Hai un animale domestico, Ana?'
        ),
        line(
          'Yes, I have a cat. [Its] name is Sam!',
          'Да, у меня есть кот. Его зовут Сэм!',
          'Oui, j’ai un chat. Il s’appelle Sam !',
          'Ja, ich habe eine Katze. Sie heißt Sam!',
          'Sí, tengo un gato. ¡Se llama Sam!',
          'Sim, tenho um gato. O nome dele é Sam!',
          'Sì, ho un gatto. Si chiama Sam!'
        ),
        line(
          'Nice! Where is its ball?',
          'Здорово! Где его мяч?',
          'Chouette ! Où est son ballon ?',
          'Schön! Wo ist ihr Ball?',
          '¡Qué bien! ¿Dónde está su pelota?',
          'Que bom! Onde está a bola dele?',
          'Bello! Dov’è la sua palla?'
        ),
        line(
          'Its ball is at home.',
          'Его мяч дома.',
          'Son ballon est à la maison.',
          'Ihr Ball ist zu Hause.',
          'Su pelota está en casa.',
          'A bola dele está em casa.',
          'La sua palla è a casa.'
        ),
      ],
      alternatives: ['His', 'Their'],
    },
    {
      title: 'Our house',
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
      turns: [
        line(
          'Hi, Sam! [Our] house is in Portugal.',
          'Привет, Сэм! Наш дом в Португалии.',
          'Salut, Sam ! Notre maison est au Portugal.',
          'Hi, Sam! Unser Haus ist in Portugal.',
          '¡Hola, Sam! Nuestra casa está en Portugal.',
          'Olá, Sam! A nossa casa fica em Portugal.',
          'Ciao, Sam! La nostra casa è in Portogallo.'
        ),
        line(
          'Nice! Is your cat in your house?',
          'Здорово! А ваш кот у вас дома?',
          'Chouette ! Votre chat est-il dans votre maison ?',
          'Schön! Ist eure Katze in eurem Haus?',
          '¡Qué bien! ¿Vuestro gato está en vuestra casa?',
          'Que bom! O vosso gato está em vossa casa?',
          'Bello! Il vostro gatto è a casa vostra?'
        ),
        line(
          'Yes, our cat is at home!',
          'Да, наш кот дома!',
          'Oui, notre chat est à la maison !',
          'Ja, unsere Katze ist zu Hause!',
          '¡Sí, nuestro gato está en casa!',
          'Sim, o nosso gato está em casa!',
          'Sì, il nostro gatto è a casa!'
        ),
        line(
          'Good! Nice to see you, Ana!',
          'Отлично! Рад тебя видеть, Ана!',
          'Bien ! Content de te voir, Ana !',
          'Gut! Schön, dich zu sehen, Ana!',
          '¡Bien! ¡Qué alegría verte, Ana!',
          'Ótimo! Que bom ver-te, Ana!',
          'Bene! Che piacere vederti, Ana!'
        ),
      ],
      alternatives: ['My', 'Their'],
    },
    {
      title: 'Their bikes',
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
      turns: [
        line(
          'Do they have a car?',
          'У них есть машина?',
          'Ont-ils une voiture ?',
          'Haben sie ein Auto?',
          '¿Tienen coche?',
          'Eles têm carro?',
          'Hanno la macchina?'
        ),
        line(
          'No, they have [their] bikes.',
          'Нет, у них есть свои велосипеды.',
          'Non, ils ont leurs vélos.',
          'Nein, sie haben ihre Fahrräder.',
          'No, tienen sus bicis.',
          'Não, eles têm as bicicletas deles.',
          'No, hanno le loro bici.'
        ),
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
          'Their bikes are at our house.',
          'Их велосипеды у нас дома.',
          'Leurs vélos sont chez nous.',
          'Ihre Fahrräder sind bei uns zu Hause.',
          'Sus bicis están en nuestra casa.',
          'As bicicletas deles estão na nossa casa.',
          'Le loro bici sono a casa nostra.'
        ),
      ],
      alternatives: ['our', 'his'],
    },
    {
      title: 'My sister',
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
      turns: [
        line(
          'Who is she, Sam?',
          'Кто она, Сэм?',
          'Qui est-elle, Sam ?',
          'Wer ist sie, Sam?',
          '¿Quién es ella, Sam?',
          'Quem é ela, Sam?',
          'Chi è lei, Sam?'
        ),
        line(
          'She is [my] sister, Ana.',
          'Это моя сестра, Ана.',
          'C’est ma sœur, Ana.',
          'Das ist meine Schwester, Ana.',
          'Es mi hermana, Ana.',
          'É a minha irmã, Ana.',
          'È mia sorella, Ana.'
        ),
        line(
          'Does your sister have a pet?',
          'У твоей сестры есть питомец?',
          'Ta sœur a-t-elle un animal de compagnie ?',
          'Hat deine Schwester ein Haustier?',
          '¿Tu hermana tiene mascota?',
          'A tua irmã tem um animal de estimação?',
          'Tua sorella ha un animale domestico?'
        ),
        line(
          'Yes, she has a cat. Its tail is nice!',
          'Да, у неё есть кот. У него красивый хвост!',
          'Oui, elle a un chat. Sa queue est jolie !',
          'Ja, sie hat eine Katze. Ihr Schwanz ist hübsch!',
          'Sí, tiene un gato. ¡Su cola es bonita!',
          'Sim, tem um gato. A cauda dele é bonita!',
          'Sì, ha un gatto. La sua coda è bella!'
        ),
      ],
      alternatives: ['your', 'her'],
    },
    {
      title: 'Your book',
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
      turns: [
        line(
          'Hello, Ana! Do you have [your] book?',
          'Привет, Ана! У тебя с собой твоя книга?',
          'Bonjour, Ana ! As-tu ton livre ?',
          'Hallo, Ana! Hast du dein Buch?',
          '¡Hola, Ana! ¿Tienes tu libro?',
          'Olá, Ana! Tens o teu livro?',
          'Ciao, Ana! Hai il tuo libro?'
        ),
        line(
          'Yes, my book is in my bag.',
          'Да, моя книга у меня в сумке.',
          'Oui, mon livre est dans mon sac.',
          'Ja, mein Buch ist in meiner Tasche.',
          'Sí, mi libro está en mi bolsa.',
          'Sim, o meu livro está no meu saco.',
          'Sì, il mio libro è nella mia borsa.'
        ),
        line(
          'Do you have your pen, too?',
          'А твоя ручка у тебя тоже с собой?',
          'As-tu ton stylo aussi ?',
          'Hast du auch deinen Stift?',
          '¿Tienes también tu bolígrafo?',
          'Também tens a tua caneta?',
          'Hai anche la tua penna?'
        ),
        line(
          'Yes, I am ready!',
          'Да, я готова!',
          'Oui, je suis prête !',
          'Ja, ich bin bereit!',
          '¡Sí, estoy lista!',
          'Sim, estou pronta!',
          'Sì, sono pronta!'
        ),
      ],
      alternatives: ['my', 'his'],
    },
    {
      title: 'Our teacher',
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
      turns: [
        line(
          'Who is [our] teacher?',
          'Кто наш учитель?',
          'Qui est notre professeur ?',
          'Wer ist unser Lehrer?',
          '¿Quién es nuestro profesor?',
          'Quem é o nosso professor?',
          'Chi è il nostro insegnante?'
        ),
        line(
          'Our teacher is Sam. He is Canadian.',
          'Наш учитель — Сэм. Он канадец.',
          'Notre professeur, c’est Sam. Il est canadien.',
          'Unser Lehrer ist Sam. Er ist Kanadier.',
          'Nuestro profesor es Sam. Es canadiense.',
          'O nosso professor é o Sam. Ele é canadiano.',
          'Il nostro insegnante è Sam. È canadese.'
        ),
        line(
          'Is our teacher here?',
          'Наш учитель здесь?',
          'Notre professeur est-il ici ?',
          'Ist unser Lehrer hier?',
          '¿Está aquí nuestro profesor?',
          'O nosso professor está aqui?',
          'Il nostro insegnante è qui?'
        ),
        line(
          'Yes, he is here. Good morning!',
          'Да, он здесь. Доброе утро!',
          'Oui, il est ici. Bonjour !',
          'Ja, er ist hier. Guten Morgen!',
          'Sí, está aquí. ¡Buenos días!',
          'Sim, está aqui. Bom dia!',
          'Sì, è qui. Buongiorno!'
        ),
      ],
      alternatives: ['my', 'its'],
    },
  ]
);
