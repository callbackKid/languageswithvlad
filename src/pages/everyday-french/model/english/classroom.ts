import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'classroom',
  line(
    'Listen for classroom instructions. Use “please” when you ask for something. If you don’t understand, ask your teacher to repeat it.',
    'Слушайте указания учителя. Когда о чём-то просите, добавляйте «please». Если что-то непонятно, попросите учителя повторить.',
    'Écoutez les consignes en classe. Dites « please » quand vous demandez quelque chose. Si vous ne comprenez pas, demandez à votre professeur de répéter.',
    'Achte auf die Anweisungen im Unterricht. Sag „please“, wenn du um etwas bittest. Wenn du etwas nicht verstehst, bitte deine Lehrkraft, es zu wiederholen.',
    'Escucha las instrucciones en clase. Di «please» cuando pidas algo. Si no entiendes algo, pídele al profesor que lo repita.',
    'Ouça as instruções na aula. Diga «please» quando pedir alguma coisa. Se não perceber, peça ao professor que repita.',
    'Ascolta le istruzioni in classe. Di’ «please» quando chiedi qualcosa. Se non capisci, chiedi all’insegnante di ripetere.'
  ),
  [
    {
      title: 'Drawing',
      term: line(
        'a pencil',
        'карандаш',
        'un crayon',
        'ein Bleistift',
        'un lápiz',
        'um lápis',
        'una matita'
      ),
      example: 'Draw a cat with a pencil.',
      turns: [
        line(
          'Can I draw a cat in my notebook?',
          'Можно нарисовать кошку в тетради?',
          'Je peux dessiner un chat dans mon cahier ?',
          'Darf ich eine Katze in mein Heft malen?',
          '¿Puedo dibujar un gato en mi cuaderno?',
          'Posso desenhar um gato no meu caderno?',
          'Posso disegnare un gatto sul mio quaderno?'
        ),
        line(
          'Yes, use a [pencil], not a pen.',
          'Да, рисуй карандашом, а не ручкой.',
          'Oui, prends un crayon, pas un stylo.',
          'Ja, nimm einen Bleistift, keinen Kugelschreiber.',
          'Sí, usa un lápiz, no un bolígrafo.',
          'Sim, usa um lápis, não uma caneta.',
          'Sì, usa una matita, non una penna.'
        ),
        line(
          'Oh no, I forgot mine at home. Can I borrow a pencil, please?',
          'Ой, я забыл свой дома. Можно одолжить карандаш, пожалуйста?',
          'Oh non, j’ai oublié le mien à la maison. Je peux emprunter un crayon, s’il vous plaît ?',
          'Oh nein, ich habe meinen zu Hause vergessen. Kann ich mir bitte einen Bleistift ausleihen?',
          '¡Ay, olvidé el mío en casa! ¿Me prestas un lápiz, por favor?',
          'Oh não, esqueci-me do meu em casa. Posso pedir um lápis emprestado, por favor?',
          'Oh no, ho dimenticato la mia a casa. Posso prendere in prestito una matita, per favore?'
        ),
        line(
          'Of course! Take this yellow one from my desk.',
          'Конечно! Возьми этот жёлтый с моего стола.',
          'Bien sûr ! Prends ce crayon jaune sur mon bureau.',
          'Natürlich! Nimm diesen gelben von meinem Tisch.',
          '¡Claro! Coge este amarillo de mi mesa.',
          'Claro! Pega neste amarelo da minha secretária.',
          'Certo! Prendi questa gialla dalla mia cattedra.'
        ),
        line(
          'Thank you! I’ll give it back at the end of class.',
          'Спасибо! Я верну его в конце урока.',
          'Merci ! Je vous le rendrai à la fin du cours.',
          'Danke! Ich gebe ihn am Ende der Stunde zurück.',
          '¡Gracias! Te lo devolveré al final de la clase.',
          'Obrigado! Devolvo-lho no fim da aula.',
          'Grazie! Gliela restituisco alla fine della lezione.'
        ),
      ],
      alternatives: ['desk', 'door'],
      picture: '✏️',
    },
    {
      title: 'Reading',
      term: line('a book', 'книга', 'un livre', 'ein Buch', 'un libro', 'um livro', 'un libro'),
      example: 'Open your book to page ten.',
      turns: [
        line(
          'Good morning, teacher! What do we read today?',
          'Доброе утро, учитель! Что мы сегодня читаем?',
          'Bonjour ! Qu’est-ce qu’on lit aujourd’hui ?',
          'Guten Morgen! Was lesen wir heute?',
          '¡Buenos días, profe! ¿Qué leemos hoy?',
          'Bom dia, professor! O que vamos ler hoje?',
          'Buongiorno! Che cosa leggiamo oggi?'
        ),
        line(
          'Open your [book] to page ten, please.',
          'Откройте книгу на десятой странице, пожалуйста.',
          'Ouvrez votre livre à la page dix, s’il vous plaît.',
          'Schlagt bitte euer Buch auf Seite zehn auf.',
          'Abrid el libro por la página diez, por favor.',
          'Abram o livro na página dez, por favor.',
          'Aprite il libro a pagina dieci, per favore.'
        ),
        line(
          'I’m on page ten now. Is it the short dialogue at the top?',
          'Я уже на десятой странице. Это короткий диалог наверху?',
          'Je suis à la page dix. C’est le petit dialogue en haut ?',
          'Ich bin jetzt auf Seite zehn. Ist es der kurze Dialog oben?',
          'Ya estoy en la página diez. ¿Es el diálogo corto de arriba?',
          'Já estou na página dez. É o diálogo curto lá em cima?',
          'Sono a pagina dieci. È il breve dialogo in alto?'
        ),
        line(
          'Yes, “At the café”. Read it with your partner.',
          'Да, «В кафе». Прочитайте его в паре.',
          'Oui, « Au café ». Lisez-le avec votre voisin.',
          'Ja, „Im Café“. Lest ihn mit eurer Partnerin oder eurem Partner.',
          'Sí, «En la cafetería». Leedlo con vuestra pareja.',
          'Sim, «No café». Leiam-no com o vosso par.',
          'Sì, «Al bar». Leggetelo con il vostro compagno.'
        ),
        line(
          'Great! I’ll read person A first.',
          'Отлично! Я сначала прочитаю за А.',
          'Super ! Je lis le rôle A en premier.',
          'Toll! Ich lese zuerst Person A.',
          '¡Genial! Yo leo primero el papel A.',
          'Ótimo! Eu leio primeiro a parte A.',
          'Bene! Leggo prima la parte A.'
        ),
      ],
      alternatives: ['chair', 'window'],
      picture: '📖',
    },
    {
      title: 'Writing',
      term: line(
        'a pen',
        'ручка',
        'un stylo',
        'ein Kugelschreiber',
        'un bolígrafo',
        'uma caneta',
        'una penna'
      ),
      example: 'Write with a blue pen, please.',
      turns: [
        line(
          'We have a short test today. Can I write in pencil?',
          'У нас сегодня небольшой тест. Можно писать карандашом?',
          'On a un petit contrôle aujourd’hui. Je peux écrire au crayon ?',
          'Wir schreiben heute einen kurzen Test. Darf ich mit Bleistift schreiben?',
          'Hoy tenemos una prueba corta. ¿Puedo escribir a lápiz?',
          'Hoje temos um pequeno teste. Posso escrever a lápis?',
          'Oggi abbiamo una breve verifica. Posso scrivere a matita?'
        ),
        line(
          'No, use a blue [pen], please.',
          'Нет, пиши синей ручкой, пожалуйста.',
          'Non, utilise un stylo bleu, s’il te plaît.',
          'Nein, nimm bitte einen blauen Kugelschreiber.',
          'No, usa un bolígrafo azul, por favor.',
          'Não, usa uma caneta azul, por favor.',
          'No, usa una penna blu, per favore.'
        ),
        line(
          'Here’s my blue pen. Should I write my name at the top?',
          'Вот моя синяя ручка. Написать имя сверху?',
          'Voilà mon stylo bleu. J’écris mon nom en haut ?',
          'Hier ist mein blauer Kugelschreiber. Soll ich meinen Namen oben hinschreiben?',
          'Aquí está mi bolígrafo azul. ¿Escribo mi nombre arriba?',
          'Aqui está a minha caneta azul. Escrevo o meu nome em cima?',
          'Ecco la mia penna blu. Scrivo il mio nome in alto?'
        ),
        line(
          'Yes, your full name and today’s date.',
          'Да, имя, фамилию и сегодняшнее число.',
          'Oui, ton nom complet et la date d’aujourd’hui.',
          'Ja, deinen vollen Namen und das heutige Datum.',
          'Sí, tu nombre completo y la fecha de hoy.',
          'Sim, o teu nome completo e a data de hoje.',
          'Sì, nome, cognome e la data di oggi.'
        ),
        line(
          'All done! I’m ready to start.',
          'Готово! Я готов начинать.',
          'C’est fait ! Je suis prêt à commencer.',
          'Erledigt! Ich bin bereit anzufangen.',
          '¡Listo! Ya puedo empezar.',
          'Pronto! Posso começar.',
          'Fatto! Sono pronto per iniziare.'
        ),
      ],
      alternatives: ['board', 'bag'],
      picture: '🖊️',
    },
    {
      title: 'Before class',
      term: line(
        'a desk',
        'парта',
        'une table d’élève',
        'ein Schultisch',
        'un pupitre',
        'uma carteira',
        'un banco'
      ),
      example: 'Put your book on your desk.',
      turns: [
        line(
          'Class starts in one minute. Where do I put my book?',
          'Урок начинается через минуту. Куда мне положить книгу?',
          'Le cours commence dans une minute. Où est-ce que je pose mon livre ?',
          'Der Unterricht beginnt in einer Minute. Wohin soll ich mein Buch legen?',
          'La clase empieza en un minuto. ¿Dónde pongo el libro?',
          'A aula começa daqui a um minuto. Onde ponho o livro?',
          'La lezione inizia tra un minuto. Dove metto il libro?'
        ),
        line(
          'Put it on your [desk], next to your pencil case.',
          'Положи её на парту, рядом с пеналом.',
          'Pose-le sur ta table, à côté de ta trousse.',
          'Leg es auf deinen Tisch, neben dein Mäppchen.',
          'Ponlo encima de tu pupitre, al lado de tu estuche.',
          'Põe-no em cima da tua carteira, ao lado do estojo.',
          'Mettilo sul tuo banco, accanto all’astuccio.'
        ),
        line(
          'And where should I put my backpack?',
          'А куда мне поставить рюкзак?',
          'Et où est-ce que je mets mon sac à dos ?',
          'Und wohin soll ich meinen Rucksack stellen?',
          '¿Y dónde pongo la mochila?',
          'E onde devo pôr a mochila?',
          'E dove metto lo zaino?'
        ),
        line(
          'Put your backpack on the floor under your desk.',
          'Поставь рюкзак на пол под парту.',
          'Mets ton sac à dos par terre sous ta table.',
          'Stell deinen Rucksack auf den Boden unter deinen Tisch.',
          'Pon la mochila en el suelo, debajo del pupitre.',
          'Põe a mochila no chão, debaixo da carteira.',
          'Metti lo zaino per terra sotto il banco.'
        ),
        line(
          'OK, everything is tidy now!',
          'Хорошо, теперь всё в порядке!',
          'D’accord, tout est bien rangé maintenant !',
          'Okay, jetzt ist alles ordentlich!',
          '¡Vale, ya está todo ordenado!',
          'Está bem, agora está tudo arrumado!',
          'Va bene, adesso è tutto in ordine!'
        ),
      ],
      alternatives: ['door', 'wall'],
    },
    {
      title: 'A seat',
      term: line(
        'a chair',
        'стул',
        'une chaise',
        'ein Stuhl',
        'una silla',
        'uma cadeira',
        'una sedia'
      ),
      example: 'Take a chair in the front row.',
      turns: [
        line(
          'Excuse me, I’m new here. Can I sit down?',
          'Извините, я здесь новенький. Можно сесть?',
          'Excusez-moi, je suis nouveau ici. Je peux m’asseoir ?',
          'Entschuldigung, ich bin neu hier. Darf ich mich hinsetzen?',
          'Disculpa, soy nuevo aquí. ¿Me puedo sentar?',
          'Desculpe, sou novo aqui. Posso sentar-me?',
          'Scusi, sono nuovo qui. Posso sedermi?'
        ),
        line(
          'Welcome! Yes, take a [chair] in the front row.',
          'Добро пожаловать! Да, возьми стул в первом ряду.',
          'Bienvenue ! Oui, prends une chaise au premier rang.',
          'Willkommen! Ja, nimm dir einen Stuhl in der ersten Reihe.',
          '¡Bienvenido! Sí, coge una silla en la primera fila.',
          'Bem-vindo! Sim, pega numa cadeira na primeira fila.',
          'Benvenuto! Sì, prendi una sedia in prima fila.'
        ),
        line(
          'Is this seat by the window free?',
          'Это место у окна свободно?',
          'Cette place près de la fenêtre est libre ?',
          'Ist dieser Platz am Fenster frei?',
          '¿Está libre este sitio junto a la ventana?',
          'Este lugar junto à janela está livre?',
          'Questo posto vicino alla finestra è libero?'
        ),
        line(
          'Yes, nobody sits there. You can see the board well from there.',
          'Да, там никто не сидит. Оттуда хорошо видно доску.',
          'Oui, personne ne s’assoit là. On voit bien le tableau de là.',
          'Ja, dort sitzt niemand. Von da kannst du die Tafel gut sehen.',
          'Sí, ahí no se sienta nadie. Desde ahí se ve muy bien la pizarra.',
          'Sim, ninguém se senta aí. Daí vê-se muito bem o quadro.',
          'Sì, lì non si siede nessuno. Da lì si vede bene la lavagna.'
        ),
        line(
          'Thanks! I’ll sit here.',
          'Спасибо! Я сяду здесь.',
          'Merci ! Je vais m’asseoir ici.',
          'Danke! Ich setze mich hierhin.',
          '¡Gracias! Me sentaré aquí.',
          'Obrigado! Vou sentar-me aqui.',
          'Grazie! Mi siedo qui.'
        ),
      ],
      alternatives: ['window', 'ruler'],
      picture: '🪑',
    },
    {
      title: 'A straight line',
      term: line(
        'a ruler',
        'линейка',
        'une règle',
        'ein Lineal',
        'una regla',
        'uma régua',
        'un righello'
      ),
      example: 'Use a ruler for straight lines.',
      turns: [
        line(
          'How do I draw a neat table in my notebook?',
          'Как начертить аккуратную таблицу в тетради?',
          'Comment tracer un tableau bien droit dans mon cahier ?',
          'Wie zeichne ich eine saubere Tabelle in mein Heft?',
          '¿Cómo dibujo una tabla recta en mi cuaderno?',
          'Como faço uma tabela direita no meu caderno?',
          'Come faccio a disegnare una tabella ordinata sul quaderno?'
        ),
        line(
          'Use a [ruler] for the straight lines.',
          'Воспользуйся линейкой для прямых линий.',
          'Utilise une règle pour les lignes droites.',
          'Nimm ein Lineal für die geraden Linien.',
          'Usa una regla para las líneas rectas.',
          'Usa uma régua para as linhas retas.',
          'Usa un righello per le linee rette.'
        ),
        line(
          'I don’t have one today. Can I borrow yours?',
          'У меня сегодня нет с собой линейки. Можно взять вашу?',
          'Je n’en ai pas aujourd’hui. Vous pouvez me prêter la vôtre ?',
          'Ich habe heute keins dabei. Kann ich mir Ihres ausleihen?',
          'Hoy no tengo. ¿Me prestas la tuya?',
          'Hoje não tenho. Pode emprestar-me a sua?',
          'Oggi non ce l’ho. Mi presta il suo?'
        ),
        line(
          'Sure, here it is. Hold it flat on the page.',
          'Конечно, держи. Прижми её ровно к странице.',
          'Bien sûr, la voici. Tiens-la bien à plat sur la page.',
          'Klar, hier ist es. Halt es flach auf die Seite.',
          'Claro, aquí tienes. Sujétala firme sobre la página.',
          'Claro, aqui está. Segura-a bem direita na folha.',
          'Certo, eccolo. Tienilo ben fermo sul foglio.'
        ),
        line(
          'Thanks! Look, the lines are completely straight now.',
          'Спасибо! Смотрите, теперь линии идеально прямые.',
          'Merci ! Regardez, les lignes sont parfaitement droites maintenant.',
          'Danke! Schauen Sie, jetzt sind die Linien ganz gerade.',
          '¡Gracias! Mira, ahora las líneas salen completamente rectas.',
          'Obrigado! Veja, agora as linhas ficam completamente direitas.',
          'Grazie! Guardi, adesso le linee sono perfettamente dritte.'
        ),
      ],
      alternatives: ['bag', 'chair'],
      picture: '📏',
    },
    {
      title: 'At the front',
      term: line(
        'the board',
        'классная доска',
        'le tableau',
        'die Tafel',
        'la pizarra',
        'o quadro',
        'la lavagna'
      ),
      example: 'Look at the words on the board.',
      turns: [
        line(
          'Excuse me, where is the new word for today?',
          'Извините, где новое слово на сегодня?',
          'Excusez-moi, où est le nouveau mot d’aujourd’hui ?',
          'Entschuldigung, wo steht das neue Wort für heute?',
          'Perdona, ¿dónde está la palabra nueva de hoy?',
          'Desculpe, onde está a palavra nova de hoje?',
          'Scusi, dov’è la parola nuova di oggi?'
        ),
        line(
          'Look at the [board], on the left side.',
          'Посмотри на доску, с левой стороны.',
          'Regarde le tableau, sur le côté gauche.',
          'Schau an die Tafel, auf die linke Seite.',
          'Mira la pizarra, en el lado izquierdo.',
          'Olha para o quadro, do lado esquerdo.',
          'Guarda la lavagna, sul lato sinistro.'
        ),
        line(
          'Oh, I see it now! Should we copy all five words?',
          'А, теперь вижу! Нам переписать все пять слов?',
          'Ah, je le vois ! On doit recopier les cinq mots ?',
          'Ach, jetzt sehe ich es! Sollen wir alle fünf Wörter abschreiben?',
          '¡Ah, ya la veo! ¿Copiamos las cinco palabras?',
          'Ah, já vejo! Copiamos as cinco palavras?',
          'Ah, ora la vedo! Dobbiamo copiare tutte e cinque le parole?'
        ),
        line(
          'Yes, copy them into your notebook and read them aloud.',
          'Да, запишите их в тетрадь и прочитайте вслух.',
          'Oui, recopiez-les dans votre cahier et lisez-les à voix haute.',
          'Ja, schreibt sie in euer Heft und lest sie laut vor.',
          'Sí, copiadlas en el cuaderno y leedlas en voz alta.',
          'Sim, copiem-nas para o caderno e leiam-nas em voz alta.',
          'Sì, copiatele sul quaderno e leggetele ad alta voce.'
        ),
        line(
          'Got it, thank you!',
          'Понял, спасибо!',
          'Compris, merci !',
          'Verstanden, danke!',
          '¡Entendido, gracias!',
          'Percebido, obrigado!',
          'Capito, grazie!'
        ),
      ],
      alternatives: ['shoe', 'ceiling'],
    },
    {
      title: 'An audio lesson',
      term: line('Listen.', 'Слушайте.', 'Écoutez.', 'Hör zu.', 'Escucha.', 'Ouça.', 'Ascolta.'),
      example: 'Listen to the recording carefully.',
      turns: [
        line(
          'What do we do first in this exercise?',
          'Что мы делаем сначала в этом упражнении?',
          'Qu’est-ce qu’on fait d’abord dans cet exercice ?',
          'Was machen wir bei dieser Übung zuerst?',
          '¿Qué hacemos primero en este ejercicio?',
          'O que fazemos primeiro neste exercício?',
          'Che cosa facciamo per prima cosa in questo esercizio?'
        ),
        line(
          '[Listen] to the recording carefully.',
          'Внимательно послушайте запись.',
          'Écoutez attentivement l’enregistrement.',
          'Hört euch die Aufnahme aufmerksam an.',
          'Escuchad la grabación con atención.',
          'Ouçam a gravação com atenção.',
          'Ascoltate attentamente la registrazione.'
        ),
        line(
          'Should we close our books while we listen?',
          'Закрыть книги, пока мы слушаем?',
          'On ferme nos livres pendant qu’on écoute ?',
          'Sollen wir unsere Bücher zumachen, während wir zuhören?',
          '¿Cerramos los libros mientras escuchamos?',
          'Fechamos os livros enquanto ouvimos?',
          'Chiudiamo i libri mentre ascoltiamo?'
        ),
        line(
          'Yes, close your books first, and we’ll play it twice.',
          'Да, сначала закройте книги, мы включим запись два раза.',
          'Oui, fermez d’abord vos livres, et on l’écoutera deux fois.',
          'Ja, macht eure Bücher zuerst zu, und wir spielen sie zweimal ab.',
          'Sí, cerrad los libros primero y la pondremos dos veces.',
          'Sim, fechem os livros primeiro e vamos ouvi-la duas vezes.',
          'Sì, prima chiudete i libri e la faremo sentire due volte.'
        ),
        line(
          'Great, I’m ready. Please start the audio!',
          'Отлично, я готов. Включайте аудио, пожалуйста!',
          'Super, je suis prêt. Vous pouvez lancer l’audio !',
          'Super, ich bin bereit. Bitte starten Sie das Audio!',
          '¡Genial, estoy listo! ¡Pon el audio, por favor!',
          'Ótimo, estou pronto. Pode pôr o áudio!',
          'Bene, sono pronto. Faccia pure partire l’audio!'
        ),
      ],
      alternatives: ['Read', 'Write'],
      picture: '🎧',
    },
    {
      title: 'A question',
      term: line(
        'Can you repeat that?',
        'Можете повторить?',
        'Pouvez-vous répéter ?',
        'Können Sie das wiederholen?',
        '¿Puedes repetirlo?',
        'Pode repetir?',
        'Può ripetere?'
      ),
      example: 'I don’t understand. Can you repeat that, please?',
      turns: [
        line(
          'For homework, please open your books to page twelve and do task two.',
          'Для домашнего задания откройте книги на двенадцатой странице и сделайте второе задание.',
          'Pour les devoirs, ouvrez vos livres à la page douze et faites l’exercice deux.',
          'Für die Hausaufgaben schlagt bitte eure Bücher auf Seite zwölf auf und macht Aufgabe zwei.',
          'Para los deberes, abrid el libro por la página doce y haced la actividad dos.',
          'Para os trabalhos de casa, abram os livros na página doze e façam a tarefa dois.',
          'Per i compiti, aprite il libro a pagina dodici e fate l’esercizio due.'
        ),
        line(
          'Sorry, I don’t understand. Can you [repeat] that, please?',
          'Извините, я не понял. Можете повторить, пожалуйста?',
          'Pardon, je ne comprends pas. Pouvez-vous répéter, s’il vous plaît ?',
          'Entschuldigung, ich verstehe nicht. Können Sie das bitte wiederholen?',
          'Perdona, no entiendo. ¿Puedes repetirlo, por favor?',
          'Desculpe, não percebi. Pode repetir, por favor?',
          'Scusi, non capisco. Può ripetere, per favore?'
        ),
        line(
          'Of course! Page twelve, task two.',
          'Конечно! Страница двенадцать, задание два.',
          'Bien sûr ! Page douze, exercice deux.',
          'Natürlich! Seite zwölf, Aufgabe zwei.',
          '¡Claro! Página doce, actividad dos.',
          'Claro! Página doze, tarefa dois.',
          'Certo! Pagina dodici, esercizio due.'
        ),
        line(
          'Is it for tomorrow’s lesson?',
          'Это на завтрашний урок?',
          'C’est pour le cours de demain ?',
          'Ist das für den Unterricht morgen?',
          '¿Es para la clase de mañana?',
          'É para a aula de amanhã?',
          'È per la lezione di domani?'
        ),
        line(
          'Yes, bring it tomorrow morning. Thank you for asking!',
          'Да, принесите завтра утром. Спасибо, что спросил!',
          'Oui, apportez-le demain matin. Merci d’avoir demandé !',
          'Ja, bringt es morgen früh mit. Danke fürs Nachfragen!',
          'Sí, traedlo mañana por la mañana. ¡Gracias por preguntar!',
          'Sim, tragam amanhã de manhã. Obrigado por perguntar!',
          'Sì, portatelo domani mattina. Grazie per aver chiesto!'
        ),
      ],
      alternatives: ['listen', 'sit'],
    },
    {
      title: 'Spelling',
      term: line(
        'How do you spell it?',
        'Как это пишется?',
        'Comment ça s’écrit ?',
        'Wie schreibt man das?',
        '¿Cómo se deletrea?',
        'Como se soletra?',
        'Come si scrive?'
      ),
      example: 'How do you spell “desk”?',
      turns: [
        line(
          'Now write the word “desk” under your drawing.',
          'Теперь напишите слово «desk» под рисунком.',
          'Maintenant écrivez le mot « desk » sous votre dessin.',
          'Schreibt jetzt das Wort „desk“ unter eure Zeichnung.',
          'Ahora escribid la palabra «desk» debajo de vuestro dibujo.',
          'Agora escrevam a palavra «desk» debaixo do desenho.',
          'Adesso scrivete la parola «desk» sotto il vostro disegno.'
        ),
        line(
          'Excuse me, how do you [spell] it?',
          'Извините, как оно пишется?',
          'Excusez-moi, comment ça s’écrit ?',
          'Entschuldigung, wie schreibt man das?',
          'Perdona, ¿cómo se deletrea?',
          'Desculpe, como se soletra?',
          'Scusi, come si scrive?'
        ),
        line(
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.'
        ),
        line(
          'D, E, S, K — got it! Can you check my spelling?',
          'D, E, S, K — записал! Можете проверить, правильно ли написано?',
          'D, E, S, K — c’est noté ! Vous pouvez vérifier mon orthographe ?',
          'D, E, S, K — hab’s! Können Sie meine Schreibweise prüfen?',
          'D, E, S, K, ¡apuntado! ¿Puedes revisar si está bien escrito?',
          'D, E, S, K — anotado! Pode ver se escrevi bem?',
          'D, E, S, K — scritto! Può controllare se è giusto?'
        ),
        line(
          'Yes, that’s completely right. Well done!',
          'Да, абсолютно верно. Молодец!',
          'Oui, c’est tout à fait juste. Bravo !',
          'Ja, das ist völlig richtig. Gut gemacht!',
          'Sí, está perfectamente escrito. ¡Muy bien!',
          'Sim, está certíssimo. Muito bem!',
          'Sì, è giustissimo. Bravo!'
        ),
      ],
      alternatives: ['sit', 'listen'],
    },
  ]
);
