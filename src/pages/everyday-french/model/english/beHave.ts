import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'beHave',
  line(
    'Use am, is or are to say who you are or how you feel. Use have or has for things you own. Say “I am ten” for your age.',
    'Чтобы сказать, кто вы или как вы себя чувствуете, используйте am, is или are. Если у вас что-то есть, используйте have или has. О возрасте говорят так: «I am ten».',
    'Pour dire qui vous êtes ou comment vous vous sentez, utilisez am, is ou are. Pour dire ce que vous avez, utilisez have ou has. Pour donner votre âge, dites par exemple « I am ten ».',
    'Mit am, is oder are sagst du, wer du bist oder wie du dich fühlst. Mit have oder has sagst du, was du hast. Dein Alter gibst du so an: „I am ten“.',
    'Usa am, is o are para decir quién eres o cómo te sientes. Usa have o has para decir qué tienes. Para decir tu edad, di, por ejemplo, «I am ten».',
    'Use am, is ou are para dizer quem é ou como se sente. Use have ou has para dizer o que tem. Para indicar a idade, diga, por exemplo, «I am ten».',
    'Usa am, is o are per dire chi sei o come ti senti. Usa have o has per dire che cosa possiedi. Per dire la tua età, di’ ad esempio «I am ten».'
  ),
  [
    {
      title: 'At the door',
      term: line('I am', 'я…', 'je suis', 'ich bin', 'yo soy / estoy', 'eu sou / estou', 'io sono'),
      turns: [
        line(
          'Who are you?',
          'Кто вы?',
          'Qui êtes-vous ?',
          'Wer bist du?',
          '¿Quién eres?',
          'Quem é?',
          'Chi sei?'
        ),
        line(
          'I [am] Sam.',
          'Я Сэм.',
          'Je suis Sam.',
          'Ich bin Sam.',
          'Soy Sam.',
          'Sou o Sam.',
          'Sono Sam.'
        ),
        line(
          'Come in, Sam!',
          'Входите, Сэм!',
          'Entrez, Sam !',
          'Komm rein, Sam!',
          '¡Pasa, Sam!',
          'Entre, Sam!',
          'Entra, Sam!'
        ),
      ],
      alternatives: ['is', 'are'],
    },
    {
      title: 'A new face',
      term: line('you are', 'вы…', 'vous êtes', 'du bist', 'tú eres / estás', 'é / está', 'tu sei'),
      turns: [
        line(
          'Am I in your class?',
          'Мы с вами в одном классе?',
          'Je suis dans votre classe ?',
          'Bin ich in deiner Klasse?',
          '¿Estoy en tu clase?',
          'Estou na sua turma?',
          'Sono nella tua classe?'
        ),
        line(
          'Yes, you [are].',
          'Да, в одном.',
          'Oui, tout à fait.',
          'Ja, bist du.',
          'Sí, estás en mi clase.',
          'Sim, está.',
          'Sì, siamo nella stessa classe.'
        ),
        line(
          'Great! Let’s sit together.',
          'Отлично! Давайте сядем вместе.',
          'Super ! Asseyons-nous ensemble.',
          'Toll! Setzen wir uns zusammen.',
          '¡Genial! Vamos a sentarnos juntos.',
          'Ótimo! Vamos sentar-nos juntos.',
          'Bene! Sediamoci insieme.'
        ),
      ],
      alternatives: ['am', 'is'],
    },
    {
      title: 'A photo',
      term: line('he is', 'он…', 'il est', 'er ist', 'él es / está', 'ele é / está', 'lui è'),
      turns: [
        line(
          'Who is that boy?',
          'Кто этот мальчик?',
          'Qui est ce garçon ?',
          'Wer ist der Junge da?',
          '¿Quién es ese chico?',
          'Quem é aquele rapaz?',
          'Chi è quel ragazzo?'
        ),
        line(
          'He [is] my brother.',
          'Он мой брат.',
          'C’est mon frère.',
          'Er ist mein Bruder.',
          'Es mi hermano.',
          'É o meu irmão.',
          'È mio fratello.'
        ),
        line(
          'What’s his name?',
          'Как его зовут?',
          'Comment s’appelle-t-il ?',
          'Wie heißt er?',
          '¿Cómo se llama?',
          'Como se chama ele?',
          'Come si chiama?'
        ),
      ],
      alternatives: ['are', 'am'],
    },
    {
      title: 'At home',
      term: line(
        'she is',
        'она…',
        'elle est',
        'sie ist',
        'ella es / está',
        'ela é / está',
        'lei è'
      ),
      turns: [
        line(
          'Where is Mia?',
          'Где Мия?',
          'Où est Mia ?',
          'Wo ist Mia?',
          '¿Dónde está Mia?',
          'Onde está a Mia?',
          'Dov’è Mia?'
        ),
        line(
          'She [is] in the kitchen.',
          'Она на кухне.',
          'Elle est dans la cuisine.',
          'Sie ist in der Küche.',
          'Está en la cocina.',
          'Está na cozinha.',
          'È in cucina.'
        ),
        line(
          'I’ll go and say hello.',
          'Пойду поздороваюсь.',
          'Je vais lui dire bonjour.',
          'Ich gehe mal Hallo sagen.',
          'Voy a saludarla.',
          'Vou cumprimentá-la.',
          'Vado a salutarla.'
        ),
      ],
      alternatives: ['have', 'are'],
    },
    {
      title: 'Lunch',
      term: line(
        'we are',
        'мы…',
        'nous sommes',
        'wir sind',
        'nosotros somos / estamos',
        'nós somos / estamos',
        'noi siamo'
      ),
      turns: [
        line(
          'Are you and Ben hungry?',
          'Вы с Беном голодны?',
          'Vous avez faim, Ben et vous ?',
          'Habt ihr beide Hunger, du und Ben?',
          '¿Tenéis hambre Ben y tú?',
          'O Ben e você têm fome?',
          'Tu e Ben avete fame?'
        ),
        line(
          'Yes, we [are].',
          'Да, мы голодны.',
          'Oui, nous avons faim.',
          'Ja, haben wir.',
          'Sí, tenemos hambre.',
          'Sim, temos.',
          'Sì, abbiamo fame.'
        ),
        line(
          'Here are two sandwiches.',
          'Вот два бутерброда.',
          'Voici deux sandwichs.',
          'Hier sind zwei Sandwiches.',
          'Aquí tenéis dos bocadillos.',
          'Aqui têm duas sandes.',
          'Ecco due panini.'
        ),
      ],
      alternatives: ['is', 'am'],
    },
    {
      title: 'The twins',
      term: line(
        'they are',
        'они…',
        'ils / elles sont',
        'sie sind',
        'ellos son / están',
        'eles são / estão',
        'loro sono'
      ),
      turns: [
        line(
          'How old are the twins?',
          'Сколько лет близнецам?',
          'Quel âge ont les jumeaux ?',
          'Wie alt sind die Zwillinge?',
          '¿Cuántos años tienen los gemelos?',
          'Quantos anos têm os gémeos?',
          'Quanti anni hanno i gemelli?'
        ),
        line(
          'They [are] ten.',
          'Им десять.',
          'Ils ont dix ans.',
          'Sie sind zehn.',
          'Tienen diez años.',
          'Têm dez anos.',
          'Hanno dieci anni.'
        ),
        line(
          'Ten already!',
          'Уже десять!',
          'Déjà dix ans !',
          'Schon zehn!',
          '¡Ya tienen diez años!',
          'Já têm dez anos!',
          'Già dieci anni!'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'A pet',
      term: line('I have', 'у меня есть', 'j’ai', 'ich habe', 'yo tengo', 'eu tenho', 'io ho'),
      turns: [
        line(
          'Do you have a pet?',
          'У вас есть питомец?',
          'Vous avez un animal de compagnie ?',
          'Hast du ein Haustier?',
          '¿Tienes mascota?',
          'Tem algum animal de estimação?',
          'Hai un animale domestico?'
        ),
        line(
          'Yes, I [have] a cat.',
          'Да, у меня есть кот.',
          'Oui, j’ai un chat.',
          'Ja, ich habe eine Katze.',
          'Sí, tengo un gato.',
          'Sim, tenho um gato.',
          'Sì, ho un gatto.'
        ),
        line(
          'What colour is your cat?',
          'Какого цвета ваш кот?',
          'De quelle couleur est votre chat ?',
          'Welche Farbe hat deine Katze?',
          '¿De qué color es tu gato?',
          'De que cor é o seu gato?',
          'Di che colore è il tuo gatto?'
        ),
      ],
      alternatives: ['has', 'am'],
    },
    {
      title: 'The key',
      term: line('he has', 'у него есть', 'il a', 'er hat', 'él tiene', 'ele tem', 'lui ha'),
      turns: [
        line(
          'Who has the key?',
          'У кого ключ?',
          'Qui a la clé ?',
          'Wer hat den Schlüssel?',
          '¿Quién tiene la llave?',
          'Quem tem a chave?',
          'Chi ha la chiave?'
        ),
        line(
          'Ben [has] it.',
          'Он у Бена.',
          'C’est Ben qui l’a.',
          'Ben hat ihn.',
          'La tiene Ben.',
          'O Ben é que a tem.',
          'Ce l’ha Ben.'
        ),
        line(
          'Let’s ask Ben for it.',
          'Давайте попросим ключ у Бена.',
          'Demandons-la à Ben.',
          'Bitten wir Ben um den Schlüssel.',
          'Vamos a pedírsela a Ben.',
          'Vamos pedi-la ao Ben.',
          'Chiediamola a Ben.'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'A bike ride',
      term: line('she has', 'у неё есть', 'elle a', 'sie hat', 'ella tiene', 'ela tem', 'lei ha'),
      turns: [
        line(
          'Can Anna ride with us?',
          'Анна может поехать с нами на велосипеде?',
          'Anna peut venir à vélo avec nous ?',
          'Kann Anna mit uns Rad fahren?',
          '¿Puede venir Anna en bici con nosotros?',
          'A Anna pode vir de bicicleta connosco?',
          'Anna può venire in bici con noi?'
        ),
        line(
          'Yes, she [has] a bike.',
          'Да, у неё есть велосипед.',
          'Oui, elle a un vélo.',
          'Ja, sie hat ein Fahrrad.',
          'Sí, tiene bici.',
          'Sim, ela tem bicicleta.',
          'Sì, ha una bici.'
        ),
        line(
          'Great! Let’s go together.',
          'Отлично! Поедем вместе.',
          'Super ! Allons-y ensemble.',
          'Super! Fahren wir zusammen.',
          '¡Genial! Vamos juntos.',
          'Ótimo! Vamos juntos.',
          'Fantastico! Andiamo insieme.'
        ),
      ],
      alternatives: ['have', 'are'],
    },
    {
      title: 'A game',
      term: line(
        'we have',
        'у нас есть',
        'nous avons',
        'wir haben',
        'nosotros tenemos',
        'nós temos',
        'noi abbiamo'
      ),
      turns: [
        line(
          'Can we play football?',
          'Можно нам поиграть в футбол?',
          'On peut jouer au foot ?',
          'Können wir Fußball spielen?',
          '¿Podemos jugar al fútbol?',
          'Podemos jogar futebol?',
          'Possiamo giocare a calcio?'
        ),
        line(
          'Yes, we [have] a ball.',
          'Да, у нас есть мяч.',
          'Oui, nous avons un ballon.',
          'Ja, wir haben einen Ball.',
          'Sí, tenemos un balón.',
          'Sim, temos uma bola.',
          'Sì, abbiamo un pallone.'
        ),
        line(
          'I’ll get the ball.',
          'Я принесу мяч.',
          'Je vais chercher le ballon.',
          'Ich hole den Ball.',
          'Voy a por el balón.',
          'Vou buscar a bola.',
          'Vado a prendere il pallone.'
        ),
      ],
      alternatives: ['has', 'are'],
    },
  ]
);
