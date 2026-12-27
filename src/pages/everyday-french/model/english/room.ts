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
      example: 'The ball is in the box.',
      turns: [
        line(
          'Where’s the red ball? I want to play.',
          'Где красный мяч? Я хочу поиграть.',
          'Où est le ballon rouge ? Je veux jouer.',
          'Wo ist der rote Ball? Ich möchte spielen.',
          '¿Dónde está la pelota roja? Quiero jugar.',
          'Onde está a bola vermelha? Quero jogar.',
          'Dov’è la palla rossa? Voglio giocare.'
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
          'Which box? The big yellow one?',
          'В какой коробке? В большой жёлтой?',
          'Quelle boîte ? La grande jaune ?',
          'In welcher Schachtel? In der großen gelben?',
          '¿En qué caja? ¿En la grande amarilla?',
          'Em que caixa? Na grande amarela?',
          'In quale scatola? In quella grande gialla?'
        ),
        line(
          'Yes, the yellow box near the door.',
          'Да, в жёлтой коробке у двери.',
          'Oui, la boîte jaune près de la porte.',
          'Ja, in der gelben Schachtel an der Tür.',
          'Sí, la caja amarilla cerca de la puerta.',
          'Sim, na caixa amarela perto da porta.',
          'Sì, la scatola gialla vicino alla porta.'
        ),
        line(
          'Please open the box and pass it to me!',
          'Открой коробку и передай мне его, пожалуйста!',
          'Ouvre la boîte et passe-le-moi, s’il te plaît !',
          'Mach bitte die Schachtel auf und wirf ihn mir zu!',
          '¡Abre la caja y pásamela, por favor!',
          'Abre a caixa e passa-ma, por favor!',
          'Apri la scatola e passamela, per favore!'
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
      example: 'The ball is on the table.',
      turns: [
        line(
          'Can you see the ball? We need to set the table.',
          'Видишь мяч? Нам нужно накрыть на стол.',
          'Tu vois le ballon ? On doit mettre la table.',
          'Siehst du den Ball? Wir müssen den Tisch decken.',
          '¿Ves la pelota? Tenemos que poner la mesa.',
          'Vês a bola? Temos de pôr a mesa.',
          'Vedi la palla? Dobbiamo apparecchiare la tavola.'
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
          'Oh no! Please take it off the table.',
          'Ой! Убери его со стола, пожалуйста.',
          'Oh non ! Enlève-le de la table, s’il te plaît.',
          'Oh nein! Nimm ihn bitte vom Tisch.',
          '¡Oh, no! Quítala de la mesa, por favor.',
          'Oh não! Tira-a da mesa, por favor.',
          'Oh no! Toglila dal tavolo, per favore.'
        ),
        line(
          'Where should I put it?',
          'Куда мне его положить?',
          'Où est-ce que je le mets ?',
          'Wo soll ich ihn hinlegen?',
          '¿Dónde la pongo?',
          'Onde devo pô-la?',
          'Dove la metto?'
        ),
        line(
          'Put it in the toy box, please.',
          'Положи его в коробку с игрушками, пожалуйста.',
          'Mets-le dans la boîte à jouets, s’il te plaît.',
          'Leg ihn bitte in die Spielzeugkiste.',
          'Ponla dentro de la caja de juguetes, por favor.',
          'Põe-na dentro da caixa dos brinquedos, por favor.',
          'Mettila nella scatola dei giocattoli, per favore.'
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
      example: 'The ball is under the chair.',
      turns: [
        line(
          'Where is my ball? It isn’t on the table.',
          'Где мой мяч? На столе его нет.',
          'Où est mon ballon ? Il n’est pas sur la table.',
          'Wo ist mein Ball? Auf dem Tisch liegt er nicht.',
          '¿Dónde está mi pelota? No está encima de la mesa.',
          'Onde está a minha bola? Não está em cima da mesa.',
          'Dov’è la mia palla? Sul tavolo non c’è.'
        ),
        line(
          'Look down! It’s [under] the chair.',
          'Посмотри вниз! Он под стулом.',
          'Regarde en bas ! Il est sous la chaise.',
          'Schau nach unten! Er liegt unter dem Stuhl.',
          '¡Mira abajo! Está debajo de la silla.',
          'Olha para baixo! Está debaixo da cadeira.',
          'Guarda in basso! È sotto la sedia.'
        ),
        line(
          'I can’t reach it from here.',
          'Я отсюда до него не дотянусь.',
          'Je n’arrive pas à l’attraper d’ici.',
          'Ich komme von hier nicht dran.',
          'No llego desde aquí.',
          'Não consigo chegar-lhe daqui.',
          'Da qui non ci arrivo.'
        ),
        line(
          'I’ll move the chair for you.',
          'Я отодвину стул для тебя.',
          'Je vais déplacer la chaise pour toi.',
          'Ich schiebe den Stuhl für dich weg.',
          'Te aparto la silla.',
          'Eu afasto a cadeira para ti.',
          'Ti sposto la sedia.'
        ),
        line(
          'Thanks! Got it now.',
          'Спасибо! Теперь достал.',
          'Merci ! Je l’ai maintenant.',
          'Danke! Jetzt habe ich ihn.',
          '¡Gracias! Ya la tengo.',
          'Obrigado! Já a apanhei.',
          'Grazie! Ora l’ho presa.'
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
      example: 'The ball is on the bed.',
      turns: [
        line(
          'Is the ball on the floor in your bedroom?',
          'Мяч на полу у тебя в спальне?',
          'Le ballon est par terre dans ta chambre ?',
          'Liegt der Ball in deinem Zimmer auf dem Boden?',
          '¿Está la pelota en el suelo de tu dormitorio?',
          'A bola está no chão do teu quarto?',
          'La palla è per terra in camera tua?'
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
          'It’s dirty from the garden! Please take it off the blanket.',
          'Он грязный после сада! Убери его с одеяла, пожалуйста.',
          'Il est sale du jardin ! Enlève-le de la couverture, s’il te plaît.',
          'Er ist schmutzig vom Garten! Nimm ihn bitte von der Decke.',
          '¡Está sucia del jardín! Quítala de la manta, por favor.',
          'Está suja do jardim! Tira-a da manta, por favor.',
          'È sporca dal giardino! Toglila dalla coperta, per favore.'
        ),
        line(
          'Sorry! I’ll wash it and put it away.',
          'Прости! Я его помою и уберу.',
          'Pardon ! Je vais le laver et le ranger.',
          'Tut mir leid! Ich wasche ihn ab und räume ihn weg.',
          '¡Perdón! La lavaré y la guardaré.',
          'Desculpa! Vou lavá-la e arrumá-la.',
          'Scusa! La lavo e la metto a posto.'
        ),
        line(
          'Thank you. Put it in the bag by the door.',
          'Спасибо. Положи его в сумку у двери.',
          'Merci. Mets-le dans le sac près de la porte.',
          'Danke. Leg ihn in die Tasche an der Tür.',
          'Gracias. Ponla dentro de la bolsa junto a la puerta.',
          'Obrigado. Põe-na dentro do saco junto à porta.',
          'Grazie. Mettila nella borsa vicino alla porta.'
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
      example: 'The ball is in my bag.',
      turns: [
        line(
          'We’re at the park! Do you have the ball?',
          'Мы уже в парке! Мяч у тебя?',
          'On est au parc ! C’est toi qui as le ballon ?',
          'Wir sind im Park! Hast du den Ball?',
          '¡Ya estamos en el parque! ¿Tienes la pelota?',
          'Já estamos no parque! Tens a bola?',
          'Siamo al parco! Hai tu la palla?'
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
          'Is your bag heavy?',
          'У тебя тяжёлая сумка?',
          'Ton sac est lourd ?',
          'Ist deine Tasche schwer?',
          '¿Pesa mucho tu bolsa?',
          'O teu saco está pesado?',
          'La tua borsa è pesante?'
        ),
        line(
          'A little. I have water bottles in it too.',
          'Немного. У меня там ещё бутылки с водой.',
          'Un peu. J’ai aussi des bouteilles d’eau dedans.',
          'Ein bisschen. Ich habe auch Wasserflaschen drin.',
          'Un poco. También llevo botellas de agua dentro.',
          'Um pouco. Também tenho garrafas de água lá dentro.',
          'Un po’. Dentro ho anche le bottiglie d’acqua.'
        ),
        line(
          'Can you take the ball out? Let’s start the game!',
          'Можешь достать мяч? Давай начнём игру!',
          'Tu peux sortir le ballon ? On commence la partie !',
          'Kannst du den Ball rausholen? Fangen wir an!',
          '¿Puedes sacar la pelota? ¡Empecemos el partido!',
          'Podes tirar a bola? Vamos começar o jogo!',
          'Puoi tirare fuori la palla? Iniziamo a giocare!'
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
      example: 'The ball is under the table.',
      turns: [
        line(
          'What’s that red thing on the kitchen floor?',
          'Что это красное там на полу на кухне?',
          'Qu’est-ce que c’est que ce truc rouge sur le sol de la cuisine ?',
          'Was ist das Rote da auf dem Küchenboden?',
          '¿Qué es eso rojo en el suelo de la cocina?',
          'O que é aquilo vermelho no chão da cozinha?',
          'Cos’è quella cosa rossa sul pavimento della cucina?'
        ),
        line(
          'It’s a ball, [under] the table.',
          'Это мяч, под столом.',
          'C’est un ballon, sous la table.',
          'Das ist ein Ball, unter dem Tisch.',
          'Es una pelota, debajo de la mesa.',
          'É uma bola, debaixo da mesa.',
          'È una palla, sotto il tavolo.'
        ),
        line(
          'Did the cat push it there?',
          'Его туда кот закатил?',
          'C’est le chat qui l’a poussé là ?',
          'Hat die Katze ihn dorthin gerollt?',
          '¿La ha empujado el gato hasta ahí?',
          'Foi o gato que a empurrou para lá?',
          'L’ha spinta lì il gatto?'
        ),
        line(
          'Yes! Milo loves rolling it across the kitchen.',
          'Да! Майло обожает катать его по кухне.',
          'Oui ! Milo adore le faire rouler dans la cuisine.',
          'Ja! Milo rollt ihn liebend gern durch die Küche.',
          '¡Sí! A Milo le encanta hacerla rodar por la cocina.',
          'Sim! O Milo adora fazê-la rolar pela cozinha.',
          'Sì! Milo adora farla rotolare per la cucina.'
        ),
        line(
          'Let’s pick it up before someone trips on it.',
          'Давай поднимем его, пока кто-нибудь не споткнулся.',
          'Ramassons-le avant que quelqu’un ne trébuche dessus.',
          'Heben wir ihn auf, bevor jemand darüber stolpert.',
          'Vamos a recogerla antes de que alguien tropiece.',
          'Vamos apanhá-la antes que alguém tropece nela.',
          'Raccogliamola prima che qualcuno ci inciampi sopra.'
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
      example: 'The ball is on the chair.',
      turns: [
        line(
          'I’m tired! Can I sit on this chair?',
          'Я устал! Можно я сяду на этот стул?',
          'Je suis fatigué ! Je peux m’asseoir sur cette chaise ?',
          'Ich bin müde! Kann ich mich auf diesen Stuhl setzen?',
          '¡Estoy cansado! ¿Puedo sentarme en esta silla?',
          'Estou cansado! Posso sentar-me nesta cadeira?',
          'Sono stanco! Posso sedermi su questa sedia?'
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
          'Good thing you told me! I almost sat on it.',
          'Хорошо, что ты сказал! Я чуть на него не сел.',
          'Heureusement que tu me l’as dit ! J’ai failli m’asseoir dessus.',
          'Gut, dass du es gesagt hast! Ich hätte mich fast draufgesetzt.',
          '¡Menos mal que me avisaste! Casi me siento encima.',
          'Ainda bem que avisaste! Quase me sentava em cima dela.',
          'Meno male che me l’hai detto! Ci stavo quasi per sedere sopra.'
        ),
        line(
          'I’ll put it on the floor under the table.',
          'Я положу его на пол под стол.',
          'Je vais le poser par terre sous la table.',
          'Ich lege ihn auf den Boden unter den Tisch.',
          'La pondré en el suelo, debajo de la mesa.',
          'Vou pô-la no chão, debaixo da mesa.',
          'La metto per terra sotto il tavolo.'
        ),
        line(
          'Thanks! Now I can sit down and rest.',
          'Спасибо! Теперь можно сесть и отдохнуть.',
          'Merci ! Maintenant je peux m’asseoir et me reposer.',
          'Danke! Jetzt kann ich mich hinsetzen und ausruhen.',
          '¡Gracias! Ahora puedo sentarme y descansar.',
          'Obrigado! Agora posso sentar-me e descansar.',
          'Grazie! Adesso posso sedermi e riposare.'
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
      example: 'The ball is in the cupboard.',
      turns: [
        line(
          'I’m looking for the ball. Is it near the door?',
          'Я ищу мяч. Он у двери?',
          'Je cherche le ballon. Il est près de la porte ?',
          'Ich suche den Ball. Ist er an der Tür?',
          'Estoy buscando la pelota. ¿Está cerca de la puerta?',
          'Estou à procura da bola. Está perto da porta?',
          'Cerco la palla. È vicino alla porta?'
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
          'На какой он полке?',
          'Sur quelle étagère ?',
          'Auf welchem Regalbrett liegt er?',
          '¿En qué estante está?',
          'Em que prateleira está?',
          'Su quale ripiano è?'
        ),
        line(
          'On the top shelf, behind the blue box.',
          'На верхней полке, за синей коробкой.',
          'Sur l’étagère du haut, derrière la boîte bleue.',
          'Auf dem oberen Brett, hinter der blauen Schachtel.',
          'En el estante de arriba, detrás de la caja azul.',
          'Na prateleira de cima, atrás da caixa azul.',
          'Sul ripiano in alto, dietro la scatola blu.'
        ),
        line(
          'I see it now! Let me open both doors.',
          'Теперь вижу! Сейчас открою обе дверцы.',
          'Je le vois ! Je vais ouvrir les deux portes.',
          'Jetzt sehe ich ihn! Ich mache beide Türen auf.',
          '¡Ya la veo! Voy a abrir las dos puertas.',
          'Já a vejo! Deixa-me abrir as duas portas.',
          'Ora la vedo! Apro entrambe le ante.'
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
      example: 'The ball is under the bed.',
      turns: [
        line(
          'Where’s the red ball? It isn’t in the cupboard.',
          'Где красный мяч? В шкафу его нет.',
          'Où est le ballon rouge ? Il n’est pas dans le placard.',
          'Wo ist der rote Ball? Im Schrank ist er nicht.',
          '¿Dónde está la pelota roja? No está dentro del armario.',
          'Onde está a bola vermelha? Não está no armário.',
          'Dov’è la palla rossa? Nell’armadio non c’è.'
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
          'Oh yes, there it is, next to my boots!',
          'О да, вот он, рядом с моими сапогами!',
          'Oh oui, le voilà, à côté de mes bottes !',
          'Oh ja, da liegt er, neben meinen Stiefeln!',
          '¡Ah, sí, ahí está, al lado de mis botas!',
          'Ah, sim, ali está ela, ao lado das minhas botas!',
          'Oh sì, eccola lì, accanto ai miei stivali!'
        ),
        line(
          'Can you pull it out?',
          'Сможешь его вытащить?',
          'Tu arrives à le sortir ?',
          'Kannst du ihn hervorholen?',
          '¿Puedes sacarla?',
          'Consegues puxá-la para fora?',
          'Riesci a tirarla fuori?'
        ),
        line(
          'Got it! And I found my missing sock too.',
          'Достал! А заодно нашёл свой потерянный носок.',
          'Je l’ai ! Et j’ai aussi retrouvé ma chaussette perdue.',
          'Hab ihn! Und meine fehlende Socke habe ich auch gefunden.',
          '¡La tengo! Y también he encontrado mi calcetín perdido.',
          'Já está! E também encontrei a meia que faltava.',
          'Presa! E ho trovato anche il calzino sparito.'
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
      example: 'The ball is on the box.',
      turns: [
        line(
          'Is the ball inside the toy box?',
          'Мяч внутри коробки с игрушками?',
          'Le ballon est dans la boîte à jouets ?',
          'Ist der Ball in der Spielzeugkiste?',
          '¿Está la pelota dentro de la caja de juguetes?',
          'A bola está dentro da caixa dos brinquedos?',
          'La palla è dentro la scatola dei giocattoli?'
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
          'Take it off, please. I need to open the lid.',
          'Убери его оттуда, пожалуйста. Мне нужно открыть крышку.',
          'Enlève-le, s’il te plaît. Je dois ouvrir le couvercle.',
          'Nimm ihn bitte runter. Ich muss den Deckel aufmachen.',
          'Quítala de ahí, por favor. Necesito abrir la tapa.',
          'Tira-a daí, por favor. Preciso de abrir a tampa.',
          'Toglila, per favore. Devo aprire il coperchio.'
        ),
        line(
          'Done! What are you looking for inside?',
          'Готово! А что ты ищешь внутри?',
          'C’est fait ! Tu cherches quoi dedans ?',
          'Fertig! Was suchst du denn darin?',
          '¡Listo! ¿Qué buscas dentro?',
          'Pronto! O que estás a procurar lá dentro?',
          'Fatto! Cosa cerchi dentro?'
        ),
        line(
          'My chess game. Let’s play after lunch!',
          'Мои шахматы. Давай сыграем после обеда!',
          'Mon jeu d’échecs. On fait une partie après le déjeuner !',
          'Mein Schachspiel. Spielen wir nach dem Mittagessen!',
          'Mi ajedrez. ¡Juguemos después de comer!',
          'O meu jogo de xadrez. Vamos jogar depois do almoço!',
          'I miei scacchi. Giochiamo dopo pranzo!'
        ),
      ],
      alternatives: ['in', 'under'],
      picture: 'box-on',
    },
  ]
);
