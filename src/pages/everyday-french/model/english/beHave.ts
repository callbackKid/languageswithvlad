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
      example: 'I am Sam.',
      turns: [
        line(
          'Hello! Who are you?',
          'Здравствуйте! Кто вы?',
          'Bonjour ! Qui êtes-vous ?',
          'Hallo! Wer bist du?',
          '¡Hola! ¿Quién eres?',
          'Olá! Quem é?',
          'Ciao! Chi sei?'
        ),
        line(
          'I [am] Sam. I’m the new neighbour.',
          'Я Сэм. Я ваш новый сосед.',
          'Je suis Sam. Je suis le nouveau voisin.',
          'Ich bin Sam. Ich bin der neue Nachbar.',
          'Soy Sam. Soy el vecino nuevo.',
          'Sou o Sam. Sou o novo vizinho.',
          'Sono Sam. Sono il nuovo vicino.'
        ),
        line(
          'Welcome, Sam! Come in, please.',
          'Добро пожаловать, Сэм! Входите, пожалуйста.',
          'Bienvenue, Sam ! Entrez, je vous en prie.',
          'Willkommen, Sam! Komm bitte rein.',
          '¡Bienvenido, Sam! Pasa, por favor.',
          'Bem-vindo, Sam! Entre, por favor.',
          'Benvenuto, Sam! Entra, prego.'
        ),
        line(
          'Thank you. I have some biscuits for you.',
          'Спасибо. Я принёс вам немного печенья.',
          'Merci. J’ai des biscuits pour vous.',
          'Danke. Ich habe ein paar Kekse für dich.',
          'Gracias. Tengo unas galletas para ti.',
          'Obrigado. Tenho uns biscoitos para si.',
          'Grazie. Ho dei biscotti per te.'
        ),
        line(
          'How nice! Would you like some tea?',
          'Как мило! Хотите чаю?',
          'C’est gentil ! Vous voulez du thé ?',
          'Wie nett! Möchtest du einen Tee?',
          '¡Qué detalle! ¿Quieres un té?',
          'Que simpático! Quer chá?',
          'Che gentile! Vuoi del tè?'
        ),
        line(
          'Yes, please. I’m thirsty.',
          'Да, пожалуйста. Я хочу пить.',
          'Oui, volontiers. J’ai soif.',
          'Ja, gerne. Ich habe Durst.',
          'Sí, por favor. Tengo sed.',
          'Sim, por favor. Tenho sede.',
          'Sì, grazie. Ho sete.'
        ),
      ],
      alternatives: ['is', 'are'],
    },
    {
      title: 'A new face',
      term: line('you are', 'вы…', 'vous êtes', 'du bist', 'tú eres / estás', 'é / está', 'tu sei'),
      example: 'You are in my class.',
      turns: [
        line(
          'Excuse me, am I in your class?',
          'Извините, мы с вами в одном классе?',
          'Excusez-moi, je suis dans votre classe ?',
          'Entschuldigung, bin ich in deiner Klasse?',
          'Disculpa, ¿estoy en tu clase?',
          'Desculpe, estou na sua turma?',
          'Scusa, sono nella tua classe?'
        ),
        line(
          'Yes, you [are]. This is English A0.',
          'Да, в одном. Это группа английского A0.',
          'Oui, tout à fait. C’est le cours d’anglais A0.',
          'Ja, bist du. Das ist der Englischkurs A0.',
          'Sí, estás en mi clase. Esta es la clase de inglés A0.',
          'Sim, está. Esta é a turma de inglês A0.',
          'Sì, ci sei. Questo è il corso di inglese A0.'
        ),
        line(
          'Great! Is that seat free?',
          'Отлично! Это место свободно?',
          'Super ! Cette place est libre ?',
          'Toll! Ist der Platz da frei?',
          '¡Genial! ¿Está libre ese asiento?',
          'Ótimo! Aquele lugar está livre?',
          'Bene! Quel posto è libero?'
        ),
        line(
          'Yes, it is. Let’s sit together.',
          'Да, свободно. Давайте сядем вместе.',
          'Oui, elle est libre. Asseyons-nous ensemble.',
          'Ja, der ist frei. Setzen wir uns zusammen.',
          'Sí, está libre. Vamos a sentarnos juntos.',
          'Sim, está. Vamos sentar-nos juntos.',
          'Sì, è libero. Sediamoci insieme.'
        ),
        line(
          'Thanks! Do you have a notebook?',
          'Спасибо! У вас есть тетрадь?',
          'Merci ! Vous avez un cahier ?',
          'Danke! Hast du ein Heft?',
          '¡Gracias! ¿Tienes un cuaderno?',
          'Obrigado! Tem um caderno?',
          'Grazie! Hai un quaderno?'
        ),
        line(
          'Yes, I have two. You can use one.',
          'Да, у меня две. Можете взять одну.',
          'Oui, j’en ai deux. Vous pouvez en prendre un.',
          'Ja, ich habe zwei. Du kannst eins nehmen.',
          'Sí, tengo dos. Puedes usar uno.',
          'Sim, tenho dois. Pode usar um.',
          'Sì, ne ho due. Puoi usarne uno.'
        ),
      ],
      alternatives: ['am', 'is'],
    },
    {
      title: 'A photo',
      term: line('he is', 'он…', 'il est', 'er ist', 'él es / está', 'ele é / está', 'lui è'),
      example: 'He is my brother.',
      turns: [
        line(
          'Look at this photo. Who is that boy?',
          'Посмотри на это фото. Кто этот мальчик?',
          'Regarde cette photo. Qui est ce garçon ?',
          'Schau dir dieses Foto an. Wer ist der Junge da?',
          'Mira esta foto. ¿Quién es ese chico?',
          'Olha para esta fotografia. Quem é aquele rapaz?',
          'Guarda questa foto. Chi è quel ragazzo?'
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
          'Comment il s’appelle ?',
          'Wie heißt er?',
          '¿Cómo se llama?',
          'Como se chama ele?',
          'Come si chiama?'
        ),
        line(
          'His name is Tom. He is twelve.',
          'Его зовут Том. Ему двенадцать лет.',
          'Il s’appelle Tom. Il a douze ans.',
          'Er heißt Tom. Er ist zwölf.',
          'Se llama Tom. Tiene doce años.',
          'Chama-se Tom. Tem doze anos.',
          'Si chiama Tom. Ha dodici anni.'
        ),
        line(
          'Does Tom play sport?',
          'Том занимается спортом?',
          'Tom fait du sport ?',
          'Macht Tom Sport?',
          '¿Tom hace deporte?',
          'O Tom pratica desporto?',
          'Tom fa sport?'
        ),
        line(
          'Yes, he loves football and tennis.',
          'Да, он любит футбол и теннис.',
          'Oui, il adore le foot et le tennis.',
          'Ja, er liebt Fußball und Tennis.',
          'Sí, le encantan el fútbol y el tenis.',
          'Sim, ele adora futebol e ténis.',
          'Sì, ama il calcio e il tennis.'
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
      example: 'She is in the kitchen.',
      turns: [
        line(
          'Hello, I’m here to see Mia. Where is she?',
          'Привет, я пришёл к Мие. Где она?',
          'Salut, je viens voir Mia. Elle est où ?',
          'Hallo, ich möchte zu Mia. Wo ist sie?',
          'Hola, vengo a ver a Mia. ¿Dónde está?',
          'Olá, vim ver a Mia. Onde está ela?',
          'Ciao, sono qui per vedere Mia. Dov’è?'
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
          'Is she cooking dinner?',
          'Она готовит ужин?',
          'Elle prépare le dîner ?',
          'Kocht sie das Abendessen?',
          '¿Está preparando la cena?',
          'Está a fazer o jantar?',
          'Sta preparando la cena?'
        ),
        line(
          'No, she is making tea and cutting cake.',
          'Нет, она заваривает чай и режет торт.',
          'Non, elle fait du thé et elle coupe du gâteau.',
          'Nein, sie macht Tee und schneidet Kuchen.',
          'No, está haciendo té y cortando pastel.',
          'Não, está a fazer chá e a cortar bolo.',
          'No, sta preparando il tè e tagliando la torta.'
        ),
        line(
          'That smells wonderful! I’ll go and say hello.',
          'Пахнет чудесно! Пойду поздороваюсь.',
          'Ça sent trop bon ! Je vais lui dire bonjour.',
          'Das riecht wunderbar! Ich gehe mal Hallo sagen.',
          '¡Huele genial! Voy a saludarla.',
          'Cheira tão bem! Vou cumprimentá-la.',
          'Che profumo! Vado a salutarla.'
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
      example: 'We are hungry.',
      turns: [
        line(
          'It’s one o’clock. Are you and Ben hungry?',
          'Уже час дня. Вы с Беном голодны?',
          'Il est une heure. Vous avez faim, Ben et toi ?',
          'Es ist ein Uhr. Habt ihr Hunger, du und Ben?',
          'Es la una. ¿Tenéis hambre Ben y tú?',
          'É uma hora. Tu e o Ben têm fome?',
          'È l’una. Tu e Ben avete fame?'
        ),
        line(
          'Yes, we [are]. We had a long walk.',
          'Да, голодны. Мы долго гуляли.',
          'Oui, on a faim. On a fait une longue promenade.',
          'Ja, haben wir. Wir hatten einen langen Spaziergang.',
          'Sí, tenemos hambre. Hemos dado un paseo largo.',
          'Sim, temos. Demos um passeio comprido.',
          'Sì, abbiamo fame. Abbiamo fatto una lunga passeggiata.'
        ),
        line(
          'Here are two cheese sandwiches.',
          'Вот два бутерброда с сыром.',
          'Voici deux sandwichs au fromage.',
          'Hier sind zwei Käsesandwiches.',
          'Aquí tenéis dos bocadillos de queso.',
          'Aqui têm duas sandes de queijo.',
          'Ecco due panini al formaggio.'
        ),
        line(
          'Thank you! Do we have any orange juice?',
          'Спасибо! А у нас есть апельсиновый сок?',
          'Merci ! On a du jus d’orange ?',
          'Danke! Haben wir Orangensaft?',
          '¡Gracias! ¿Tenemos zumo de naranja?',
          'Obrigado! Temos sumo de laranja?',
          'Grazie! Abbiamo del succo d’arancia?'
        ),
        line(
          'Yes, the bottle is on the table.',
          'Да, бутылка стоит на столе.',
          'Oui, la bouteille est sur la table.',
          'Ja, die Flasche steht auf dem Tisch.',
          'Sí, la botella está encima de la mesa.',
          'Sim, a garrafa está em cima da mesa.',
          'Sì, la bottiglia è sul tavolo.'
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
      example: 'They are ten years old.',
      turns: [
        line(
          'Are Max and Leo twins?',
          'Макс и Лео — близнецы?',
          'Max et Léo sont jumeaux ?',
          'Sind Max und Leo Zwillinge?',
          '¿Max y Leo son gemelos?',
          'O Max e o Leo são gémeos?',
          'Max e Leo sono gemelli?'
        ),
        line(
          'Yes, and it’s their birthday today.',
          'Да, и у них сегодня день рождения.',
          'Oui, et c’est leur anniversaire aujourd’hui.',
          'Ja, und heute haben sie Geburtstag.',
          'Sí, y hoy es su cumpleaños.',
          'Sim, e hoje fazem anos.',
          'Sì, e oggi è il loro compleanno.'
        ),
        line(
          'How old are the twins now?',
          'Сколько лет близнецам исполнилось?',
          'Quel âge ont les jumeaux maintenant ?',
          'Wie alt sind die Zwillinge jetzt?',
          '¿Cuántos años tienen ahora los gemelos?',
          'Quantos anos têm os gémeos agora?',
          'Quanti anni hanno adesso i gemelli?'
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
          'Ten already! Do they have a cake?',
          'Уже десять! У них есть торт?',
          'Déjà dix ans ! Ils ont un gâteau ?',
          'Schon zehn! Haben sie einen Kuchen?',
          '¡Ya tienen diez años! ¿Tienen tarta?',
          'Já têm dez anos! Têm bolo?',
          'Già dieci anni! Hanno una torta?'
        ),
        line(
          'Yes, a big chocolate cake with ten candles.',
          'Да, большой шоколадный торт с десятью свечками.',
          'Oui, un grand gâteau au chocolat avec dix bougies.',
          'Ja, einen großen Schokoladenkuchen mit zehn Kerzen.',
          'Sí, una tarta grande de chocolate con diez velas.',
          'Sim, um bolo grande de chocolate com dez velas.',
          'Sì, una grande torta al cioccolato con dieci candeline.'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'A pet',
      term: line('I have', 'у меня есть', 'j’ai', 'ich habe', 'yo tengo', 'eu tenho', 'io ho'),
      example: 'I have a cat.',
      turns: [
        line(
          'Do you have a pet at home?',
          'У вас дома есть питомец?',
          'Vous avez un animal à la maison ?',
          'Hast du zu Hause ein Haustier?',
          '¿Tienes mascota en casa?',
          'Tem algum animal de estimação em casa?',
          'Hai un animale domestico a casa?'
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
        line(
          'He is black and white, with green eyes.',
          'Он чёрно-белый, с зелёными глазами.',
          'Il est noir et blanc, avec les yeux verts.',
          'Sie ist schwarz-weiß und hat grüne Augen.',
          'Es blanco y negro, con ojos verdes.',
          'É preto e branco, com olhos verdes.',
          'È bianco e nero, con gli occhi verdi.'
        ),
        line(
          'What’s his name?',
          'Как его зовут?',
          'Comment il s’appelle ?',
          'Wie heißt sie?',
          '¿Cómo se llama?',
          'Como se chama?',
          'Come si chiama?'
        ),
        line(
          'His name is Milo. He sleeps on my bed.',
          'Его зовут Майло. Он спит на моей кровати.',
          'Il s’appelle Milo. Il dort sur mon lit.',
          'Sie heißt Milo. Sie schläft auf meinem Bett.',
          'Se llama Milo. Duerme encima de mi cama.',
          'Chama-se Milo. Dorme em cima da minha cama.',
          'Si chiama Milo. Dorme sul mio letto.'
        ),
      ],
      alternatives: ['has', 'am'],
    },
    {
      title: 'The key',
      term: line('he has', 'у него есть', 'il a', 'er hat', 'él tiene', 'ele tem', 'lui ha'),
      example: 'He has the key.',
      turns: [
        line(
          'The classroom door is locked. Who has the key?',
          'Дверь в класс заперта. У кого ключ?',
          'La porte de la classe est fermée à clé. Qui a la clé ?',
          'Die Klassenzimmertür ist abgeschlossen. Wer hat den Schlüssel?',
          'La puerta del aula está cerrada con llave. ¿Quién tiene la llave?',
          'A porta da sala está trancada. Quem tem a chave?',
          'La porta dell’aula è chiusa a chiave. Chi ha la chiave?'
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
          'Where is Ben right now?',
          'А где сейчас Бен?',
          'Où est Ben en ce moment ?',
          'Wo ist Ben gerade?',
          '¿Dónde está Ben ahora mismo?',
          'Onde está o Ben agora?',
          'Dov’è Ben adesso?'
        ),
        line(
          'He is in the yard with Anna.',
          'Он во дворе с Анной.',
          'Il est dans la cour avec Anna.',
          'Er ist mit Anna auf dem Hof.',
          'Está en el patio con Anna.',
          'Está no pátio com a Anna.',
          'È in cortile con Anna.'
        ),
        line(
          'Let’s go and ask Ben for the key.',
          'Давайте пойдём и попросим у Бена ключ.',
          'Allons demander la clé à Ben.',
          'Gehen wir hin und bitten Ben um den Schlüssel.',
          'Vamos a pedirle la llave a Ben.',
          'Vamos pedir a chave ao Ben.',
          'Andiamo a chiedere la chiave a Ben.'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'A bike ride',
      term: line('she has', 'у неё есть', 'elle a', 'sie hat', 'ella tiene', 'ela tem', 'lei ha'),
      example: 'She has a blue bike.',
      turns: [
        line(
          'We’re going to the park by bike. Can Anna come with us?',
          'Мы едем в парк на велосипедах. Анна может поехать с нами?',
          'On va au parc à vélo. Anna peut venir avec nous ?',
          'Wir fahren mit dem Rad in den Park. Kann Anna mitkommen?',
          'Vamos al parque en bici. ¿Puede venir Anna con nosotros?',
          'Vamos ao parque de bicicleta. A Anna pode vir connosco?',
          'Andiamo al parco in bici. Anna può venire con noi?'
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
          'Is her bike new?',
          'У неё новый велосипед?',
          'Son vélo est neuf ?',
          'Ist ihr Fahrrad neu?',
          '¿Su bici es nueva?',
          'A bicicleta dela é nova?',
          'La sua bici è nuova?'
        ),
        line(
          'Yes, it’s a blue bike. She loves riding it.',
          'Да, синий велосипед. Она обожает на нём кататься.',
          'Oui, c’est un vélo bleu. Elle adore en faire.',
          'Ja, es ist ein blaues Fahrrad. Sie fährt sehr gern damit.',
          'Sí, es una bici azul. Le encanta montar en ella.',
          'Sim, é uma bicicleta azul. Ela adora andar nela.',
          'Sì, è una bici blu. Le piace tantissimo usarla.'
        ),
        line(
          'Great! Let’s call her and go together.',
          'Отлично! Давай ей позвоним и поедем вместе.',
          'Super ! Appelons-la et partons ensemble.',
          'Super! Rufen wir sie an und fahren zusammen los.',
          '¡Genial! Vamos a llamarla e ir juntos.',
          'Ótimo! Vamos ligar-lhe e ir juntos.',
          'Fantastico! Chiamiamola e andiamo insieme.'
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
      example: 'We have a ball.',
      turns: [
        line(
          'It’s sunny outside. Can we play football?',
          'На улице солнечно. Можно поиграть в футбол?',
          'Il fait beau dehors. On peut jouer au foot ?',
          'Draußen scheint die Sonne. Können wir Fußball spielen?',
          'Hace sol fuera. ¿Podemos jugar al fútbol?',
          'Está sol lá fora. Podemos jogar futebol?',
          'Fuori c’è il sole. Possiamo giocare a calcio?'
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
          'Where is it? In the cupboard?',
          'Где он? В шкафу?',
          'Il est où ? Dans le placard ?',
          'Wo ist er? Im Schrank?',
          '¿Dónde está? ¿En el armario?',
          'Onde está? No armário?',
          'Dov’è? Nell’armadio?'
        ),
        line(
          'No, it’s in my bag near the door.',
          'Нет, он в моей сумке у двери.',
          'Non, il est dans mon sac près de la porte.',
          'Nein, er ist in meiner Tasche an der Tür.',
          'No, está en mi bolsa cerca de la puerta.',
          'Não, está no meu saco perto da porta.',
          'No, è nella mia borsa vicino alla porta.'
        ),
        line(
          'I’ll get it. Let’s meet in the garden!',
          'Я его принесу. Встретимся в саду!',
          'Je vais le chercher. On se retrouve dans le jardin !',
          'Ich hole ihn. Treffen wir uns im Garten!',
          'Voy a por él. ¡Nos vemos en el jardín!',
          'Vou buscá-la. Encontramo-nos no jardim!',
          'Vado a prenderlo. Ci vediamo in giardino!'
        ),
      ],
      alternatives: ['has', 'are'],
    },
  ]
);
