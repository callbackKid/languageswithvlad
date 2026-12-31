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
      title: 'In the box',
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
      turns: [
        line(
          'Where is the red ball?',
          'Где красный мяч?',
          'Où est le ballon rouge ?',
          'Wo ist der rote Ball?',
          '¿Dónde está la pelota roja?',
          'Onde está a bola vermelha?',
          'Dov’è la palla rossa?'
        ),
        line(
          'Look! It is [in] the box.',
          'Посмотри! Он в коробке.',
          'Regarde ! Il est dans la boîte.',
          'Schau! Er ist in der Kiste.',
          '¡Mira! Está en la caja.',
          'Olha! Está dentro da caixa.',
          'Guarda! È nella scatola.'
        ),
        line(
          'Is the box big or small?',
          'Коробка большая или маленькая?',
          'La boîte est-elle grande ou petite ?',
          'Ist die Kiste groß oder klein?',
          '¿La caja es grande o pequeña?',
          'A caixa é grande ou pequena?',
          'La scatola è grande o piccola?'
        ),
        line(
          'It is a big box in my room.',
          'Это большая коробка в моей комнате.',
          'C’est une grande boîte dans ma chambre.',
          'Es ist eine große Kiste in meinem Zimmer.',
          'Es una caja grande en mi habitación.',
          'É uma caixa grande no meu quarto.',
          'È una grande scatola nella mia stanza.'
        ),
      ],
      alternatives: ['on', 'under'],
    },
    {
      title: 'On the table',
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
      turns: [
        line(
          'Where is my green book?',
          'Где моя зелёная книга?',
          'Où est mon livre vert ?',
          'Wo ist mein grünes Buch?',
          '¿Dónde está mi libro verde?',
          'Onde está o meu livro verde?',
          'Dov’è il mio libro verde?'
        ),
        line(
          'It is [on] the table, there!',
          'Она на столе, вот там!',
          'Il est sur la table, là !',
          'Es liegt dort auf dem Tisch!',
          '¡Está sobre la mesa, allí!',
          'Está em cima da mesa, ali!',
          'È sul tavolo, lì!'
        ),
        line(
          'Thanks, Ana! Is my cup on the table, too?',
          'Спасибо, Ана! А моя чашка тоже на столе?',
          'Merci, Ana ! Ma tasse est-elle aussi sur la table ?',
          'Danke, Ana! Steht meine Tasse auch auf dem Tisch?',
          '¡Gracias, Ana! ¿Mi taza también está sobre la mesa?',
          'Obrigado, Ana! A minha chávena também está em cima da mesa?',
          'Grazie, Ana! Anche la mia tazza è sul tavolo?'
        ),
        line(
          'Yes, your cup is there, too!',
          'Да, твоя чашка тоже там!',
          'Oui, ta tasse est là aussi !',
          'Ja, deine Tasse steht auch dort!',
          '¡Sí, tu taza también está allí!',
          'Sim, a tua chávena também está ali!',
          'Sì, anche la tua tazza è lì!'
        ),
      ],
      alternatives: ['in', 'under'],
    },
    {
      title: 'Under the chair',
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
      turns: [
        line(
          'Where is our cat?',
          'Где наш кот?',
          'Où est notre chat ?',
          'Wo ist unsere Katze?',
          '¿Dónde está nuestro gato?',
          'Onde está o nosso gato?',
          'Dov’è il nostro gatto?'
        ),
        line(
          'Look! It is [under] the chair.',
          'Посмотри! Он под стулом.',
          'Regarde ! Il est sous la chaise.',
          'Schau! Sie ist unter dem Stuhl.',
          '¡Mira! Está debajo de la silla.',
          'Olha! Está debaixo da cadeira.',
          'Guarda! È sotto la sedia.'
        ),
        line(
          'Does it have the red ball?',
          'У него красный мяч?',
          'A-t-il le ballon rouge ?',
          'Hat sie den roten Ball?',
          '¿Tiene la pelota roja?',
          'Tem a bola vermelha?',
          'Ha la palla rossa?'
        ),
        line(
          'Yes, the ball is under the chair!',
          'Да, мяч под стулом!',
          'Oui, le ballon est sous la chaise !',
          'Ja, der Ball ist unter dem Stuhl!',
          '¡Sí, la pelota está debajo de la silla!',
          'Sim, a bola está debaixo da cadeira!',
          'Sì, la palla è sotto la sedia!'
        ),
      ],
      alternatives: ['on', 'in'],
    },
    {
      title: 'On the bed',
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
      turns: [
        line(
          'Where is my coat, Ana?',
          'Где моё пальто, Ана?',
          'Où est mon manteau, Ana ?',
          'Wo ist mein Mantel, Ana?',
          '¿Dónde está mi abrigo, Ana?',
          'Onde está o meu casaco, Ana?',
          'Dov’è il mio cappotto, Ana?'
        ),
        line(
          'Your coat is [on] the bed.',
          'Твоё пальто на кровати.',
          'Ton manteau est sur le lit.',
          'Dein Mantel liegt auf dem Bett.',
          'Tu abrigo está sobre la cama.',
          'O teu casaco está em cima da cama.',
          'Il tuo cappotto è sul letto.'
        ),
        line(
          'And where is my bag?',
          'А где моя сумка?',
          'Et où est mon sac ?',
          'Und wo ist meine Tasche?',
          '¿Y dónde está mi bolsa?',
          'E onde está o meu saco?',
          'E dov’è la mia borsa?'
        ),
        line(
          'Your bag is on the bed, there!',
          'Твоя сумка на кровати, вон там!',
          'Ton sac est sur le lit, là !',
          'Deine Tasche liegt dort auf dem Bett!',
          '¡Tu bolsa está sobre la cama, allí!',
          'O teu saco está em cima da cama, ali!',
          'La tua borsa è sul letto, lì!'
        ),
      ],
      alternatives: ['under', 'in'],
    },
    {
      title: 'In the bag',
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
      turns: [
        line(
          'Where are my grey glasses?',
          'Где мои серые очки?',
          'Où sont mes lunettes grises ?',
          'Wo ist meine graue Brille?',
          '¿Dónde están mis gafas grises?',
          'Onde estão os meus óculos cinzentos?',
          'Dove sono i miei occhiali grigi?'
        ),
        line(
          'They are [in] the bag.',
          'Они в сумке.',
          'Elles sont dans le sac.',
          'Sie ist in der Tasche.',
          'Están en la bolsa.',
          'Estão dentro do saco.',
          'Sono nella borsa.'
        ),
        line(
          'Is my blue pen in the bag?',
          'Моя синяя ручка в сумке?',
          'Mon stylo bleu est-il dans le sac ?',
          'Ist mein blauer Stift in der Tasche?',
          '¿Mi bolígrafo azul está en la bolsa?',
          'A minha caneta azul está no saco?',
          'La mia penna blu è nella borsa?'
        ),
        line(
          'Yes, open the bag and look!',
          'Да, открой сумку и посмотри!',
          'Oui, ouvre le sac et regarde !',
          'Ja, öffne die Tasche und schau!',
          '¡Sí, abre la bolsa y mira!',
          'Sim, abre o saco e olha!',
          'Sì, apri la borsa e guarda!'
        ),
      ],
      alternatives: ['on', 'under'],
    },
    {
      title: 'Under the table',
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
      turns: [
        line(
          'Where is the red ball?',
          'Где красный мяч?',
          'Où est le ballon rouge ?',
          'Wo ist der rote Ball?',
          '¿Dónde está la pelota roja?',
          'Onde está a bola vermelha?',
          'Dov’è la palla rossa?'
        ),
        line(
          'Look! It is [under] the table.',
          'Посмотри! Он под столом.',
          'Regarde ! Il est sous la table.',
          'Schau! Er ist unter dem Tisch.',
          '¡Mira! Está debajo de la mesa.',
          'Olha! Está debaixo da mesa.',
          'Guarda! È sotto il tavolo.'
        ),
        line(
          'Is my cat under the table?',
          'Мой кот под столом?',
          'Mon chat est-il sous la table ?',
          'Ist meine Katze unter dem Tisch?',
          '¿Mi gato está debajo de la mesa?',
          'O meu gato está debaixo da mesa?',
          'Il mio gatto è sotto il tavolo?'
        ),
        line(
          'Yes, look at its tail!',
          'Да, посмотри на его хвост!',
          'Oui, regarde sa queue !',
          'Ja, schau dir ihren Schwanz an!',
          '¡Sí, mira su cola!',
          'Sim, olha para a cauda dele!',
          'Sì, guarda la sua coda!'
        ),
      ],
      alternatives: ['on', 'in'],
    },
    {
      title: 'On the chair',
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
      turns: [
        line(
          'Where are my new jeans?',
          'Где мои новые джинсы?',
          'Où est mon jean neuf ?',
          'Wo ist meine neue Jeans?',
          '¿Dónde están mis vaqueros nuevos?',
          'Onde estão as minhas calças de ganga novas?',
          'Dove sono i miei jeans nuovi?'
        ),
        line(
          'They are [on] the chair in your room.',
          'Они на стуле в твоей комнате.',
          'Il est sur la chaise dans ta chambre.',
          'Sie liegt auf dem Stuhl in deinem Zimmer.',
          'Están sobre la silla, en tu habitación.',
          'Estão em cima da cadeira no teu quarto.',
          'Sono sulla sedia nella tua stanza.'
        ),
        line(
          'Is my coat on the chair?',
          'Моё пальто на стуле?',
          'Mon manteau est-il sur la chaise ?',
          'Liegt mein Mantel auf dem Stuhl?',
          '¿Mi abrigo está sobre la silla?',
          'O meu casaco está na cadeira?',
          'Il mio cappotto è sulla sedia?'
        ),
        line(
          'Yes, look there!',
          'Да, посмотри туда!',
          'Oui, regarde là !',
          'Ja, schau mal dort!',
          '¡Sí, mira allí!',
          'Sim, olha ali!',
          'Sì, guarda lì!'
        ),
      ],
      alternatives: ['in', 'under'],
    },
    {
      title: 'In the cupboard',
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
      turns: [
        line(
          'Where is my white cup?',
          'Где моя белая чашка?',
          'Où est ma tasse blanche ?',
          'Wo ist meine weiße Tasse?',
          '¿Dónde está mi taza blanca?',
          'Onde está a minha chávena branca?',
          'Dov’è la mia tazza bianca?'
        ),
        line(
          'Open the cupboard! It is [in] the cupboard.',
          'Открой шкаф! Она в шкафу.',
          'Ouvre le placard ! Elle est dans le placard.',
          'Öffne den Schrank! Sie ist im Schrank.',
          '¡Abre el armario! Está en el armario.',
          'Abre o armário! Está no armário.',
          'Apri l’armadio! È nell’armadio.'
        ),
        line(
          'Thanks! Is the red ball in the cupboard?',
          'Спасибо! А красный мяч в шкафу?',
          'Merci ! Le ballon rouge est-il dans le placard ?',
          'Danke! Ist der rote Ball im Schrank?',
          '¡Gracias! ¿La pelota roja está en el armario?',
          'Obrigado! A bola vermelha está no armário?',
          'Grazie! La palla rossa è nell’armadio?'
        ),
        line(
          'Yes, it is there!',
          'Да, он там!',
          'Oui, il est là !',
          'Ja, er ist dort!',
          '¡Sí, está allí!',
          'Sim, está ali!',
          'Sì, è lì!'
        ),
      ],
      alternatives: ['on', 'under'],
    },
    {
      title: 'Under the bed',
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
      turns: [
        line(
          'Where are my shoes, Sam?',
          'Где мои туфли, Сэм?',
          'Où sont mes chaussures, Sam ?',
          'Wo sind meine Schuhe, Sam?',
          '¿Dónde están mis zapatos, Sam?',
          'Onde estão os meus sapatos, Sam?',
          'Dove sono le mie scarpe, Sam?'
        ),
        line(
          'Look! Your shoes are [under] the bed.',
          'Посмотри! Твои туфли под кроватью.',
          'Regarde ! Tes chaussures sont sous le lit.',
          'Schau! Deine Schuhe sind unter dem Bett.',
          '¡Mira! Tus zapatos están debajo de la cama.',
          'Olha! Os teus sapatos estão debaixo da cama.',
          'Guarda! Le tue scarpe sono sotto il letto.'
        ),
        line(
          'And my boots?',
          'А мои ботинки?',
          'Et mes bottes ?',
          'Und meine Stiefel?',
          '¿Y mis botas?',
          'E as minhas botas?',
          'E i miei stivali?'
        ),
        line(
          'Your boots are under the bed!',
          'Твои ботинки под кроватью!',
          'Tes bottes sont sous le lit !',
          'Deine Stiefel sind unter dem Bett!',
          '¡Tus botas están debajo de la cama!',
          'As tuas botas estão debaixo da cama!',
          'I tuoi stivali sono sotto il letto!'
        ),
      ],
      alternatives: ['on', 'in'],
    },
    {
      title: 'On the box',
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
      turns: [
        line(
          'Where is my old photo?',
          'Где моё старое фото?',
          'Où est ma vieille photo ?',
          'Wo ist mein altes Foto?',
          '¿Dónde está mi foto vieja?',
          'Onde está a minha foto antiga?',
          'Dov’è la mia vecchia foto?'
        ),
        line(
          'It is [on] the box in your room.',
          'Оно на коробке в твоей комнате.',
          'Elle est sur la boîte dans ta chambre.',
          'Es liegt auf der Kiste in deinem Zimmer.',
          'Está sobre la caja en tu habitación.',
          'Está em cima da caixa no teu quarto.',
          'È sulla scatola nella tua stanza.'
        ),
        line(
          'And is the red ball on the box?',
          'А красный мяч на коробке?',
          'Et le ballon rouge est-il sur la boîte ?',
          'Und ist der rote Ball auf der Kiste?',
          '¿Y la pelota roja está sobre la caja?',
          'E a bola vermelha está em cima da caixa?',
          'E la palla rossa è sulla scatola?'
        ),
        line(
          'Yes, look there! It is on the box.',
          'Да, посмотри туда! Он на коробке.',
          'Oui, regarde là ! Il est sur la boîte.',
          'Ja, schau mal dort! Er ist auf der Kiste.',
          '¡Sí, mira allí! Está sobre la caja.',
          'Sim, olha ali! Está em cima da caixa.',
          'Sì, guarda lì! È sulla scatola.'
        ),
      ],
      alternatives: ['in', 'under'],
    },
  ]
);
