import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'room',
  line(
    'In means inside. On means touching the top. Under means below. Look for the red ball in each room.',
    'In значит «внутри», on — «на поверхности», а under — «под». Найдите красный мяч в каждой комнате.',
    'In signifie « à l’intérieur », on « sur » et under « sous ». Cherchez le ballon rouge dans chaque pièce.',
    'In bedeutet „in“, on „auf“ und under „unter“. Such in jedem Zimmer den roten Ball.',
    'In significa «dentro de», on «encima de» y under «debajo de». Busca la pelota roja en cada habitación.',
    'In significa «dentro de», on «em cima de» e under «debaixo de». Procure a bola vermelha em cada divisão.',
    'In significa «dentro», on «sopra» e under «sotto». Cerca la palla rossa in ogni stanza.'
  ),
  [
    {
      title: 'The box',
      term: line(
        'in the box',
        'в коробке',
        'dans la boîte',
        'in der Schachtel',
        'dentro de la caja',
        'dentro da caixa',
        'nella scatola'
      ),
      turns: [
        line(
          'Where’s the ball?',
          'Где мяч?',
          'Où est le ballon ?',
          'Wo ist der Ball?',
          '¿Dónde está la pelota?',
          'Onde está a bola?',
          'Dov’è la palla?'
        ),
        line(
          'It’s [in] the box.',
          'Он в коробке.',
          'Il est dans la boîte.',
          'Er ist in der Schachtel.',
          'Está dentro de la caja.',
          'Está dentro da caixa.',
          'È nella scatola.'
        ),
        line(
          'Please open the box.',
          'Открой коробку, пожалуйста.',
          'Ouvre la boîte, s’il te plaît.',
          'Mach bitte die Schachtel auf.',
          'Abre la caja, por favor.',
          'Abre a caixa, por favor.',
          'Apri la scatola, per favore.'
        ),
      ],
      alternatives: ['on', 'under'],
      picture: 'box-in',
    },
    {
      title: 'The table',
      term: line(
        'on the table',
        'на столе',
        'sur la table',
        'auf dem Tisch',
        'encima de la mesa',
        'em cima da mesa',
        'sul tavolo'
      ),
      turns: [
        line(
          'Can you see the ball?',
          'Видишь мяч?',
          'Tu vois le ballon ?',
          'Siehst du den Ball?',
          '¿Ves la pelota?',
          'Vês a bola?',
          'Vedi la palla?'
        ),
        line(
          'Yes, it’s [on] the table.',
          'Да, он на столе.',
          'Oui, il est sur la table.',
          'Ja, er liegt auf dem Tisch.',
          'Sí, está encima de la mesa.',
          'Sim, está em cima da mesa.',
          'Sì, è sul tavolo.'
        ),
        line(
          'Please take it off the table.',
          'Убери его со стола, пожалуйста.',
          'Enlève-le de la table, s’il te plaît.',
          'Nimm ihn bitte vom Tisch.',
          'Quítala de la mesa, por favor.',
          'Tira-a da mesa, por favor.',
          'Toglila dal tavolo, per favore.'
        ),
      ],
      alternatives: ['in', 'under'],
      picture: 'table-on',
    },
    {
      title: 'The chair',
      term: line(
        'under the chair',
        'под стулом',
        'sous la chaise',
        'unter dem Stuhl',
        'debajo de la silla',
        'debaixo da cadeira',
        'sotto la sedia'
      ),
      turns: [
        line(
          'Where is my ball?',
          'Где мой мяч?',
          'Où est mon ballon ?',
          'Wo ist mein Ball?',
          '¿Dónde está mi pelota?',
          'Onde está a minha bola?',
          'Dov’è la mia palla?'
        ),
        line(
          'It’s [under] the chair.',
          'Он под стулом.',
          'Il est sous la chaise.',
          'Er liegt unter dem Stuhl.',
          'Está debajo de la silla.',
          'Está debaixo da cadeira.',
          'È sotto la sedia.'
        ),
        line(
          'I’ll move the chair.',
          'Я отодвину стул.',
          'Je vais déplacer la chaise.',
          'Ich schiebe den Stuhl weg.',
          'Voy a mover la silla.',
          'Vou afastar a cadeira.',
          'Sposto la sedia.'
        ),
      ],
      alternatives: ['on', 'in'],
      picture: 'chair-under',
    },
    {
      title: 'The bed',
      term: line(
        'on the bed',
        'на кровати',
        'sur le lit',
        'auf dem Bett',
        'encima de la cama',
        'em cima da cama',
        'sul letto'
      ),
      turns: [
        line(
          'Is the ball on the floor?',
          'Мяч на полу?',
          'Le ballon est par terre ?',
          'Liegt der Ball auf dem Boden?',
          '¿Está la pelota en el suelo?',
          'A bola está no chão?',
          'La palla è per terra?'
        ),
        line(
          'No, it’s [on] the bed.',
          'Нет, он на кровати.',
          'Non, il est sur le lit.',
          'Nein, er liegt auf dem Bett.',
          'No, está encima de la cama.',
          'Não, está em cima da cama.',
          'No, è sul letto.'
        ),
        line(
          'I’ll put it away.',
          'Я его уберу.',
          'Je vais le ranger.',
          'Ich räume ihn weg.',
          'Voy a guardarla.',
          'Vou arrumá-la.',
          'La metto a posto.'
        ),
      ],
      alternatives: ['under', 'in'],
      picture: 'bed-on',
    },
    {
      title: 'The bag',
      term: line(
        'in the bag',
        'в сумке',
        'dans le sac',
        'in der Tasche',
        'dentro de la bolsa',
        'dentro do saco',
        'nella borsa'
      ),
      turns: [
        line(
          'Do you have the ball?',
          'Мяч у тебя?',
          'C’est toi qui as le ballon ?',
          'Hast du den Ball?',
          '¿Tienes la pelota?',
          'Tens a bola?',
          'Hai tu la palla?'
        ),
        line(
          'Yes, it’s [in] my bag.',
          'Да, он у меня в сумке.',
          'Oui, il est dans mon sac.',
          'Ja, er ist in meiner Tasche.',
          'Sí, está en mi bolsa.',
          'Sim, está no meu saco.',
          'Sì, è nella mia borsa.'
        ),
        line(
          'Can you take it out?',
          'Можешь его достать?',
          'Tu peux le sortir ?',
          'Kannst du ihn rausholen?',
          '¿Puedes sacarla?',
          'Podes tirá-la de lá?',
          'Puoi tirarla fuori?'
        ),
      ],
      alternatives: ['on', 'under'],
      picture: 'bag-in',
    },
    {
      title: 'The kitchen',
      term: line(
        'under the table',
        'под столом',
        'sous la table',
        'unter dem Tisch',
        'debajo de la mesa',
        'debaixo da mesa',
        'sotto il tavolo'
      ),
      turns: [
        line(
          'What’s on the floor?',
          'Что там на полу?',
          'Qu’est-ce qu’il y a par terre ?',
          'Was liegt da auf dem Boden?',
          '¿Qué hay en el suelo?',
          'O que está no chão?',
          'Cosa c’è per terra?'
        ),
        line(
          'A ball, [under] the table.',
          'Мяч, под столом.',
          'Un ballon, sous la table.',
          'Ein Ball, unter dem Tisch.',
          'Una pelota, debajo de la mesa.',
          'Uma bola, debaixo da mesa.',
          'Una palla, sotto il tavolo.'
        ),
        line(
          'Let’s pick it up.',
          'Давай его поднимем.',
          'On le ramasse ?',
          'Heben wir ihn auf.',
          'Vamos a recogerla.',
          'Vamos apanhá-la.',
          'Raccogliamola.'
        ),
      ],
      alternatives: ['on', 'in'],
      picture: 'table-under',
    },
    {
      title: 'A seat',
      term: line(
        'on the chair',
        'на стуле',
        'sur la chaise',
        'auf dem Stuhl',
        'encima de la silla',
        'em cima da cadeira',
        'sulla sedia'
      ),
      turns: [
        line(
          'Can I sit here?',
          'Можно я здесь сяду?',
          'Je peux m’asseoir ici ?',
          'Kann ich mich hier hinsetzen?',
          '¿Puedo sentarme aquí?',
          'Posso sentar-me aqui?',
          'Posso sedermi qui?'
        ),
        line(
          'Wait! There’s a ball [on] the chair.',
          'Подожди! На стуле мяч.',
          'Attends ! Il y a un ballon sur la chaise.',
          'Warte! Auf dem Stuhl liegt ein Ball.',
          '¡Espera! Hay una pelota encima de la silla.',
          'Espera! Está uma bola em cima da cadeira.',
          'Aspetta! C’è una palla sulla sedia.'
        ),
        line(
          'I’ll put it on the floor.',
          'Я положу его на пол.',
          'Je vais le poser par terre.',
          'Ich lege ihn auf den Boden.',
          'La pondré en el suelo.',
          'Vou pô-la no chão.',
          'La metto per terra.'
        ),
      ],
      alternatives: ['under', 'in'],
      picture: 'chair-on',
    },
    {
      title: 'The cupboard',
      term: line(
        'in the cupboard',
        'в шкафу',
        'dans le placard',
        'im Schrank',
        'dentro del armario',
        'dentro do armário',
        'nell’armadio'
      ),
      turns: [
        line(
          'Is the ball near the door?',
          'Мяч у двери?',
          'Le ballon est près de la porte ?',
          'Ist der Ball an der Tür?',
          '¿Está la pelota cerca de la puerta?',
          'A bola está perto da porta?',
          'La palla è vicino alla porta?'
        ),
        line(
          'No, it’s [in] the cupboard.',
          'Нет, он в шкафу.',
          'Non, il est dans le placard.',
          'Nein, er ist im Schrank.',
          'No, está dentro del armario.',
          'Não, está dentro do armário.',
          'No, è nell’armadio.'
        ),
        line(
          'Which shelf is it on?',
          'На какой полке?',
          'Sur quelle étagère ?',
          'Auf welchem Regalbrett liegt er?',
          '¿En qué estante está?',
          'Em que prateleira está?',
          'Su quale ripiano?'
        ),
      ],
      alternatives: ['under', 'on'],
      picture: 'cupboard-in',
    },
    {
      title: 'The bedroom',
      term: line(
        'under the bed',
        'под кроватью',
        'sous le lit',
        'unter dem Bett',
        'debajo de la cama',
        'debaixo da cama',
        'sotto il letto'
      ),
      turns: [
        line(
          'Where’s the red ball?',
          'Где красный мяч?',
          'Où est le ballon rouge ?',
          'Wo ist der rote Ball?',
          '¿Dónde está la pelota roja?',
          'Onde está a bola vermelha?',
          'Dov’è la palla rossa?'
        ),
        line(
          'Look [under] the bed.',
          'Посмотри под кроватью.',
          'Regarde sous le lit.',
          'Schau unter dem Bett nach.',
          'Mira debajo de la cama.',
          'Vê debaixo da cama.',
          'Guarda sotto il letto.'
        ),
        line(
          'There it is!',
          'Вот он!',
          'Le voilà !',
          'Da ist er ja!',
          '¡Ahí está!',
          'Ali está ela!',
          'Eccola!'
        ),
      ],
      alternatives: ['in', 'on'],
      picture: 'bed-under',
    },
    {
      title: 'A toy',
      term: line(
        'on the box',
        'на коробке',
        'sur la boîte',
        'auf der Schachtel',
        'encima de la caja',
        'em cima da caixa',
        'sulla scatola'
      ),
      turns: [
        line(
          'Is the ball inside the box?',
          'Мяч внутри коробки?',
          'Le ballon est dans la boîte ?',
          'Ist der Ball in der Schachtel?',
          '¿Está la pelota dentro de la caja?',
          'A bola está dentro da caixa?',
          'La palla è dentro la scatola?'
        ),
        line(
          'No, it’s [on] the box.',
          'Нет, он на коробке.',
          'Non, il est sur la boîte.',
          'Nein, er liegt auf der Schachtel.',
          'No, está encima de la caja.',
          'Não, está em cima da caixa.',
          'No, è sulla scatola.'
        ),
        line(
          'Take it off, please.',
          'Убери его оттуда, пожалуйста.',
          'Enlève-le, s’il te plaît.',
          'Nimm ihn bitte runter.',
          'Quítala de ahí, por favor.',
          'Tira-a daí, por favor.',
          'Toglila, per favore.'
        ),
      ],
      alternatives: ['in', 'under'],
      picture: 'box-on',
    },
  ]
);
