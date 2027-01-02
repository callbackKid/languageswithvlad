import { buildLesson, line } from './buildLesson';

// Lesson 8 new vocabulary (12 new words on top of Lessons 1–7):
// on, under, box, table, bed, cupboard, cup, shoes, room, look, or, there.
export default buildLesson(
  'room',
  line(
    'Say where things are in a room with in, on and under. Look at the red ball in each picture.',
    'Говорите, где находятся вещи в комнате, с помощью in, on и under. Посмотрите, где красный мяч на каждой картинке.',
    'Dites où se trouvent les objets dans une pièce avec in, on et under. Regardez le ballon rouge sur chaque image.',
    'Sage mit in, on und under, wo Dinge im Zimmer sind. Schau dir auf jedem Bild den roten Ball an.',
    'Di dónde están las cosas en una habitación con in, on y under. Mira la pelota roja en cada imagen.',
    'Diga onde estão as coisas num quarto com in, on e under. Veja onde está a bola vermelha em cada imagem.',
    'Di’ dove si trovano le cose in una stanza con in, on e under. Guarda dov’è la palla rossa in ogni immagine.'
  ),
  [
    {
      term: line(
        'in the box',
        'в коробке',
        'dans la boîte',
        'in der Kiste',
        'en la caja',
        'dentro da caixa',
        'nella scatola'
      ),
      example: 'The red ball is in the box.',
      picture: 'box-in',
    },
    {
      term: line(
        'on the table',
        'на столе',
        'sur la table',
        'auf dem Tisch',
        'sobre la mesa',
        'em cima da mesa',
        'sul tavolo'
      ),
      example: 'The red ball is on the table.',
      picture: 'table-on',
    },
    {
      term: line(
        'under the chair',
        'под стулом',
        'sous la chaise',
        'unter dem Stuhl',
        'debajo de la silla',
        'debaixo da cadeira',
        'sotto la sedia'
      ),
      example: 'The red ball is under the chair.',
      picture: 'chair-under',
    },
    {
      term: line(
        'on the bed',
        'на кровати',
        'sur le lit',
        'auf dem Bett',
        'sobre la cama',
        'em cima da cama',
        'sul letto'
      ),
      example: 'The red ball is on the bed.',
      picture: 'bed-on',
    },
    {
      term: line(
        'in the bag',
        'в сумке',
        'dans le sac',
        'in der Tasche',
        'en la bolsa',
        'dentro do saco',
        'nella borsa'
      ),
      example: 'The red ball is in the bag.',
      picture: 'bag-in',
    },
    {
      term: line(
        'under the table',
        'под столом',
        'sous la table',
        'unter dem Tisch',
        'debajo de la mesa',
        'debaixo da mesa',
        'sotto il tavolo'
      ),
      example: 'The red ball is under the table.',
      picture: 'table-under',
    },
    {
      term: line(
        'on the chair',
        'на стуле',
        'sur la chaise',
        'auf dem Stuhl',
        'sobre la silla',
        'em cima da cadeira',
        'sulla sedia'
      ),
      example: 'The red ball is on the chair.',
      picture: 'chair-on',
    },
    {
      term: line(
        'in the cupboard',
        'в шкафу',
        'dans le placard',
        'im Schrank',
        'en el armario',
        'no armário',
        'nell’armadio'
      ),
      example: 'The cup is in the cupboard.',
      picture: 'cupboard-in',
    },
    {
      term: line(
        'under the bed',
        'под кроватью',
        'sous le lit',
        'unter dem Bett',
        'debajo de la cama',
        'debaixo da cama',
        'sotto il letto'
      ),
      example: 'Your shoes are under the bed.',
      picture: 'bed-under',
    },
    {
      term: line(
        'on the box',
        'на коробке',
        'sur la boîte',
        'auf der Kiste',
        'sobre la caja',
        'em cima da caixa',
        'sulla scatola'
      ),
      example: 'The red ball is on the box.',
      picture: 'box-on',
    },
  ],
  [
    {
      title: 'The missing shoes',
      context: line(
        'Someone is looking for their shoes.',
        'Кто-то ищет свою обувь.',
        'Quelqu’un cherche ses chaussures.',
        'Jemand sucht seine Schuhe.',
        'Alguien busca sus zapatos.',
        'Alguém procura os seus sapatos.',
        'Qualcuno cerca le proprie scarpe.'
      ),
      task: line(
        'Help a friend find an object in the room.',
        'Помогите другу найти предмет в комнате.',
        'Aidez un ami à trouver un objet dans la pièce.',
        'Hilf einem Freund, einen Gegenstand im Zimmer zu finden.',
        'Ayuda a un amigo a encontrar un objeto en la habitación.',
        'Ajuda um amigo a encontrar um objeto no quarto.',
        'Aiuta un amico a trovare un oggetto nella stanza.'
      ),
      distractors: ['In', 'On'],
      turns: [
        line(
          'Where are my shoes?',
          'Где моя обувь?',
          'Où sont mes chaussures ?',
          'Wo sind meine Schuhe?',
          '¿Dónde están mis zapatos?',
          'Onde estão os meus sapatos?',
          'Dove sono le mie scarpe?'
        ),
        line(
          '[Under] the bed, not on it.',
          'Под кроватью, не на ней.',
          'Sous le lit, pas dessus.',
          'Unter dem Bett, nicht darauf.',
          'Debajo de la cama, no encima.',
          'Debaixo da cama, não em cima.',
          'Sotto il letto, non sopra.'
        ),
        line(
          'Oh, yes! Here they are.',
          'О, да! Вот они.',
          'Ah oui ! Les voilà.',
          'Ach ja! Da sind sie.',
          '¡Ah, sí! Aquí están.',
          'Ah, sim! Aqui estão.',
          'Ah, sì! Eccole.'
        ),
        line('Good!', 'Отлично!', 'Bien !', 'Gut!', '¡Bien!', 'Ótimo!', 'Bene!'),
      ],
    },
    {
      title: 'A cup for a guest',
      context: line(
        'A guest needs a cup.',
        'Гостю нужна чашка.',
        'Un invité a besoin d’une tasse.',
        'Ein Gast braucht eine Tasse.',
        'Un invitado necesita una taza.',
        'Um convidado precisa de uma chávena.',
        'Un ospite ha bisogno di una tazza.'
      ),
      task: line(
        'Tell a guest where a cup is.',
        'Скажите гостю, где чашка.',
        'Dites à un invité où est une tasse.',
        'Sage einem Gast, wo eine Tasse ist.',
        'Di a un invitado dónde hay una taza.',
        'Diz a um convidado onde está uma chávena.',
        'Di’ a un ospite dov’è una tazza.'
      ),
      distractors: ['under', 'on'],
      turns: [
        line(
          'Where is the cup?',
          'Где чашка?',
          'Où est la tasse ?',
          'Wo ist die Tasse?',
          '¿Dónde está la taza?',
          'Onde está a chávena?',
          'Dov’è la tazza?'
        ),
        line(
          'It is [in] the cupboard. Open it.',
          'Она в шкафу. Открой его.',
          'Elle est dans le placard. Ouvre-le.',
          'Sie ist im Schrank. Mach ihn auf.',
          'Está en el armario. Ábrelo.',
          'Está no armário. Abre-o.',
          'È nell’armadio. Aprilo.'
        ),
        line(
          'The blue cup?',
          'Синяя чашка?',
          'La tasse bleue ?',
          'Die blaue Tasse?',
          '¿La taza azul?',
          'A chávena azul?',
          'La tazza blu?'
        ),
        line(
          'Yes, that one.',
          'Да, эта.',
          'Oui, celle-là.',
          'Ja, die da.',
          'Sí, esa.',
          'Sim, essa.',
          'Sì, quella.'
        ),
      ],
    },
    {
      title: 'A place for the bag',
      context: line(
        'A visitor wants to put a bag down.',
        'Гость хочет поставить сумку.',
        'Un visiteur veut poser son sac.',
        'Ein Besucher möchte seine Tasche abstellen.',
        'Un visitante quiere dejar su bolso.',
        'Um visitante quer pousar a mala.',
        'Un visitatore vuole appoggiare la borsa.'
      ),
      task: line(
        'Tell someone where to put a bag.',
        'Скажите, куда поставить сумку.',
        'Dites où poser un sac.',
        'Sage jemandem, wohin die Tasche soll.',
        'Di dónde dejar un bolso.',
        'Diz onde pousar uma mala.',
        'Di’ dove mettere una borsa.'
      ),
      distractors: ['under', 'in'],
      turns: [
        line(
          'Is this your chair?',
          'Это твой стул?',
          'C’est ta chaise ?',
          'Ist das dein Stuhl?',
          '¿Es tu silla?',
          'É a tua cadeira?',
          'È la tua sedia?'
        ),
        line(
          'Yes. Your bag can be [on] the table, next to my book.',
          'Да. Поставь сумку на стол рядом с моей книгой.',
          'Oui. Tu peux poser ton sac sur la table, à côté de mon livre.',
          'Ja. Deine Tasche kann auf den Tisch neben mein Buch.',
          'Sí. Puedes dejar el bolso encima de la mesa, junto a mi libro.',
          'Sim. Podes pôr a mala em cima da mesa, junto ao meu livro.',
          'Sì. Puoi mettere la borsa sul tavolo, accanto al mio libro.'
        ),
        line('Here?', 'Сюда?', 'Ici ?', 'Hier?', '¿Aquí?', 'Aqui?', 'Qui?'),
        line(
          'Yes, thanks.',
          'Да, спасибо.',
          'Oui, merci.',
          'Ja, danke.',
          'Sí, gracias.',
          'Sim, obrigado.',
          'Sì, grazie.'
        ),
      ],
    },
    {
      title: 'Find the red ball',
      context: line(
        'Two children hunt for a ball.',
        'Дети ищут мяч.',
        'Deux enfants cherchent un ballon.',
        'Zwei Kinder suchen einen Ball.',
        'Dos niños buscan una pelota.',
        'Duas crianças procuram uma bola.',
        'Due bambini cercano una palla.'
      ),
      task: line(
        'Ask about two possible places for a ball.',
        'Спросите о двух возможных местах, где лежит мяч.',
        'Posez deux questions sur les endroits possibles du ballon.',
        'Frage nach zwei möglichen Orten für den Ball.',
        'Pregunta por dos lugares posibles para la pelota.',
        'Pergunta por dois lugares onde pode estar a bola.',
        'Chiedi due possibili posti in cui può essere la palla.'
      ),
      distractors: ['Are', 'Am'],
      turns: [
        line(
          '[Is] the ball in the box?',
          'Мяч в коробке?',
          'Le ballon est dans la boîte ?',
          'Ist der Ball in der Kiste?',
          '¿Está la pelota en la caja?',
          'A bola está na caixa?',
          'La palla è nella scatola?'
        ),
        line(
          'No, look under the chair.',
          'Нет, посмотри под стулом.',
          'Non, regarde sous la chaise.',
          'Nein, schau unter den Stuhl.',
          'No, mira debajo de la silla.',
          'Não, olha debaixo da cadeira.',
          'No, guarda sotto la sedia.'
        ),
        line(
          'Oh! It is under the chair.',
          'О! Он под стулом.',
          'Ah ! Il est sous la chaise.',
          'Oh! Er ist unter dem Stuhl.',
          '¡Ah! Está debajo de la silla.',
          'Ah! Está debaixo da cadeira.',
          'Ah! È sotto la sedia.'
        ),
        line('Great!', 'Отлично!', 'Super !', 'Prima!', '¡Genial!', 'Ótimo!', 'Ottimo!'),
      ],
    },
  ],
  [
    {
      prompt: 'Where are my shoes? (They are beneath the bed.)',
      options: ['Under the bed.', 'In the cupboard.', 'On the table.'],
      answerIndex: 0,
      completed: 'Under the bed.',
      explanation: line(
        'Under describes a lower position.',
        'Under обозначает положение снизу.',
        'Under indique une position en dessous.',
        'Under bezeichnet eine Position darunter.',
        'Under indica una posición debajo.',
        'Under indica uma posição por baixo.',
        'Under indica una posizione sotto.'
      ),
    },
    {
      prompt: 'The cup is inside the cupboard. Where is it?',
      options: ['On the cupboard.', 'In the cupboard.', 'Under the cupboard.'],
      answerIndex: 1,
      completed: 'In the cupboard.',
      explanation: line(
        'In means inside a place or container.',
        'In означает «внутри».',
        'In signifie à l’intérieur.',
        'In bedeutet innerhalb.',
        'In significa dentro.',
        'In significa dentro de algo.',
        'In significa all’interno.'
      ),
    },
  ]
);
