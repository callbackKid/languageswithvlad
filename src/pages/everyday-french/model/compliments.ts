import { COMPLIMENTS_PATH } from '@/shared/config';

import { lessonText, withFrenchPractice } from './frenchPractice';
import type {
  EverydayDialogueTurn,
  EverydayGapTurn,
  EverydayLesson,
  EverydayWord,
  LessonText,
} from './types';

const card = (
  word: string,
  meaning: LessonText,
  en: string,
  ru: string,
  de: string,
  es: string,
  pt: string,
  it: string
): EverydayWord => ({ word, meaning, translations: { en, ru, de, es, pt, it } });
const line = (who: string, ...text: Parameters<typeof lessonText>): EverydayDialogueTurn => ({
  who,
  text: text[0],
  translation: lessonText(...text),
});
const blank = (
  who: string,
  segments: readonly string[],
  answers: readonly string[],
  ...text: Parameters<typeof lessonText>
): EverydayGapTurn => ({ who, segments, answers, translation: lessonText(...text) });

export const COMPLIMENTS_LESSON: EverydayLesson = withFrenchPractice(
  {
    id: 'compliments',
    path: COMPLIMENTS_PATH,
    eyebrow: 'Communication · A1–A2',
    title: 'Faire et recevoir des compliments',
    cardSummary:
      'Complimenter une tenue, un travail, un repas ou un talent, et répondre naturellement.',
    intro: lessonText(
      'Apprenez à faire des compliments sincères et à y répondre dans la vie quotidienne, entre amis et au travail.',
      'Learn to give sincere compliments and respond naturally in daily life, with friends and at work.',
      'Научитесь искренне делать комплименты и естественно отвечать на них в повседневной жизни, с друзьями и на работе.',
      'Lernen Sie, im Alltag, unter Freunden und bei der Arbeit ehrliche Komplimente zu machen und darauf zu reagieren.',
      'Aprenda a hacer cumplidos sinceros y a responder con naturalidad en la vida cotidiana, entre amigos y en el trabajo.',
      'Aprenda a fazer elogios sinceros e a responder naturalmente no dia a dia, entre amigos e no trabalho.',
      'Impari a fare complimenti sinceri e a rispondere con naturalezza nella vita quotidiana, tra amici e al lavoro.'
    ),
    dialoguesTitle: 'Cinq situations du quotidien',
    words: [
      card(
        'Un compliment',
        lessonText(
          'Une parole positive sur une personne ou ce qu’elle fait.',
          'A positive remark about someone or what they do.',
          'Добрые слова о человеке или его поступках.',
          'Eine positive Bemerkung über eine Person oder ihr Handeln.',
          'Un comentario positivo sobre alguien o lo que hace.',
          'Um comentário positivo sobre alguém ou o que faz.',
          'Un commento positivo su una persona o su ciò che fa.'
        ),
        'A compliment',
        'Комплимент',
        'Ein Kompliment',
        'Un cumplido',
        'Um elogio',
        'Un complimento'
      ),
      card(
        'J’adore…',
        lessonText(
          'Pour dire qu’une chose plaît énormément.',
          'To say you really like something.',
          'Чтобы сказать, что что-то очень нравится.',
          'Damit sagt man, dass einem etwas ausgesprochen gut gefällt.',
          'Para decir que algo gusta muchísimo.',
          'Para dizer que se gosta muito de algo.',
          'Per dire che qualcosa piace moltissimo.'
        ),
        'I love…',
        'Обожаю…',
        'Ich liebe…',
        'Me encanta…',
        'Adoro…',
        'Adoro…'
      ),
      card(
        'Ça te va bien',
        lessonText(
          'Une tenue ou une couleur convient à la personne à qui on parle.',
          'An outfit or colour suits the person you are speaking to.',
          'Одежда или цвет идут собеседнику.',
          'Ein Kleidungsstück oder eine Farbe steht der angesprochenen Person gut.',
          'Una prenda o un color le sienta bien a la persona.',
          'Uma peça de roupa ou cor fica bem à pessoa.',
          'Un vestito o un colore sta bene alla persona.'
        ),
        'That suits you',
        'Тебе это идёт',
        'Das steht dir gut',
        'Te queda bien',
        'Fica-te bem',
        'Ti sta bene'
      ),
      card(
        'Quelle belle tenue !',
        lessonText(
          'On apprécie les vêtements que porte quelqu’un.',
          'You admire the clothes someone is wearing.',
          'Вы восхищаетесь одеждой человека.',
          'Man bewundert die Kleidung einer Person.',
          'Se admira la ropa que lleva alguien.',
          'Admira-se a roupa que alguém está a usar.',
          'Si apprezzano i vestiti che indossa qualcuno.'
        ),
        'What a lovely outfit!',
        'Какой красивый наряд!',
        'Was für ein schönes Outfit!',
        '¡Qué conjunto tan bonito!',
        'Que roupa tão bonita!',
        'Che bel completo!'
      ),
      card(
        'Élégant / élégante',
        lessonText(
          'Qui a beaucoup de style, avec une présentation soignée.',
          'Stylish and well presented.',
          'Стильный, с утончённым внешним видом.',
          'Stilvoll und gepflegt.',
          'Con estilo y una presentación cuidada.',
          'Com estilo e uma apresentação cuidada.',
          'Con stile e un aspetto curato.'
        ),
        'Elegant',
        'Элегантный / элегантная',
        'Elegant',
        'Elegante',
        'Elegante',
        'Elegante'
      ),
      card(
        'Tu as bon goût',
        lessonText(
          'Tu choisis de belles choses qui vont bien ensemble.',
          'You choose attractive things that go well together.',
          'Ты умеешь выбирать красивые, сочетающиеся вещи.',
          'Du suchst schöne Dinge aus, die gut zusammenpassen.',
          'Eliges cosas bonitas que combinan bien.',
          'Escolhes coisas bonitas que combinam bem.',
          'Scegli cose belle che stanno bene insieme.'
        ),
        'You have good taste',
        'У тебя хороший вкус',
        'Du hast guten Geschmack',
        'Tienes buen gusto',
        'Tens bom gosto',
        'Hai buon gusto'
      ),
      card(
        'C’est magnifique !',
        lessonText(
          'On trouve quelque chose particulièrement beau.',
          'You find something especially beautiful.',
          'Вы считаете что-то необыкновенно красивым.',
          'Man findet etwas besonders schön.',
          'Algo parece especialmente bonito.',
          'Algo parece particularmente bonito.',
          'Qualcosa sembra particolarmente bello.'
        ),
        'It’s gorgeous!',
        'Это великолепно!',
        'Das ist wunderschön!',
        '¡Es precioso!',
        'É lindíssimo!',
        'È magnifico!'
      ),
      card(
        'C’est délicieux !',
        lessonText(
          'On apprécie beaucoup le goût d’un plat ou d’une boisson.',
          'You really enjoy the taste of a dish or drink.',
          'Вам очень нравится вкус блюда или напитка.',
          'Ein Gericht oder Getränk schmeckt einem sehr gut.',
          'Gusta mucho el sabor de un plato o bebida.',
          'Gosta-se muito do sabor de um prato ou bebida.',
          'Si apprezza molto il sapore di un piatto o di una bevanda.'
        ),
        'It’s delicious!',
        'Это очень вкусно!',
        'Das ist köstlich!',
        '¡Está delicioso!',
        'Está delicioso!',
        'È delizioso!'
      ),
      card(
        'Tu cuisines très bien',
        lessonText(
          'On fait un compliment sur la façon de préparer les repas.',
          'You compliment someone’s cooking.',
          'Комплимент кулинарным способностям человека.',
          'Man lobt die Kochkünste einer Person.',
          'Se elogia cómo cocina alguien.',
          'Elogia-se a forma como alguém cozinha.',
          'Si fa un complimento a chi cucina bene.'
        ),
        'You cook really well',
        'Ты очень хорошо готовишь',
        'Du kochst sehr gut',
        'Cocinas muy bien',
        'Cozinhas muito bem',
        'Cucini benissimo'
      ),
      card(
        'Bravo ! / Bien joué !',
        lessonText(
          'On félicite quelqu’un après une réussite.',
          'You congratulate someone on a success.',
          'Вы хвалите человека после успеха.',
          'Man lobt jemanden für einen Erfolg.',
          'Se felicita a alguien por un logro.',
          'Felicita-se alguém por um sucesso.',
          'Ci si congratula con qualcuno per un risultato.'
        ),
        'Well done! / Great job!',
        'Молодец! / Отлично!',
        'Bravo! / Gut gemacht!',
        '¡Bravo! / ¡Bien hecho!',
        'Bravo! / Muito bem!',
        'Bravo! / Ben fatto!'
      ),
      card(
        'Félicitations !',
        lessonText(
          'On partage la joie de quelqu’un pour une bonne nouvelle ou une réussite.',
          'You share someone’s joy at good news or an achievement.',
          'Вы поздравляете человека с хорошей новостью или успехом.',
          'Man freut sich mit jemandem über eine gute Nachricht oder einen Erfolg.',
          'Se comparte la alegría por una buena noticia o un logro.',
          'Partilha-se a alegria de alguém por uma boa notícia ou sucesso.',
          'Si condivide la gioia di qualcuno per una buona notizia o un risultato.'
        ),
        'Congratulations!',
        'Поздравляю!',
        'Herzlichen Glückwunsch!',
        '¡Enhorabuena!',
        'Parabéns!',
        'Congratulazioni!'
      ),
      card(
        'Un beau travail',
        lessonText(
          'Un travail que l’on trouve réussi et soigné.',
          'Work you find successful and well done.',
          'Хорошо и аккуратно выполненная работа.',
          'Eine gelungene und sorgfältige Arbeit.',
          'Un trabajo que parece bien hecho y cuidado.',
          'Um trabalho bem feito e cuidado.',
          'Un lavoro riuscito e curato.'
        ),
        'Great work',
        'Отличная работа',
        'Eine tolle Arbeit',
        'Un buen trabajo',
        'Um ótimo trabalho',
        'Un bel lavoro'
      ),
      card(
        'Tu es doué / douée',
        lessonText(
          'Tu as beaucoup de facilité dans une activité.',
          'You have a natural ability for an activity.',
          'У тебя хорошие способности к какому-то занятию.',
          'Du hast viel Talent für eine Tätigkeit.',
          'Tienes mucha facilidad para una actividad.',
          'Tens muita facilidade numa atividade.',
          'Hai molto talento in un’attività.'
        ),
        'You’re talented',
        'Ты талантливый / талантливая',
        'Du bist begabt',
        'Tienes talento',
        'Tens talento',
        'Hai talento'
      ),
      card(
        'C’est impressionnant !',
        lessonText(
          'Une chose ou un résultat provoque beaucoup d’admiration.',
          'Something or a result inspires great admiration.',
          'Что-то или результат вызывает сильное восхищение.',
          'Etwas oder ein Ergebnis weckt große Bewunderung.',
          'Algo o un resultado provoca mucha admiración.',
          'Algo ou um resultado provoca muita admiração.',
          'Qualcosa o un risultato suscita molta ammirazione.'
        ),
        'That’s impressive!',
        'Это впечатляет!',
        'Das ist beeindruckend!',
        '¡Es impresionante!',
        'É impressionante!',
        'È impressionante!'
      ),
      card(
        'C’est gentil de ta part',
        lessonText(
          'On remercie un proche pour une parole ou une attention agréable.',
          'You thank someone close for a kind remark or gesture.',
          'Вы благодарите близкого человека за добрые слова или внимание.',
          'Man bedankt sich bei einer vertrauten Person für nette Worte oder eine Geste.',
          'Se agradece a alguien cercano sus palabras o un detalle amable.',
          'Agradece-se a alguém próximo uma palavra ou um gesto gentil.',
          'Si ringrazia una persona vicina per una parola o un gesto gentile.'
        ),
        'That’s kind of you',
        'Очень мило с твоей стороны',
        'Das ist nett von dir',
        'Es muy amable de tu parte',
        'É muito simpático da tua parte',
        'È gentile da parte tua'
      ),
      card(
        'Ça me fait plaisir',
        lessonText(
          'On dit que ces mots ou ce geste rendent heureux.',
          'You say these words or this gesture make you happy.',
          'Вы говорите, что вам приятны слова или поступок.',
          'Man sagt, dass einen diese Worte oder die Geste freuen.',
          'Se expresa alegría por esas palabras o ese gesto.',
          'Expressa-se alegria por essas palavras ou esse gesto.',
          'Si esprime piacere per quelle parole o quel gesto.'
        ),
        'That makes me happy / I’m glad',
        'Мне очень приятно',
        'Das freut mich',
        'Me alegra mucho',
        'Fico contente',
        'Mi fa piacere'
      ),
      card(
        'Merci, ça me touche',
        lessonText(
          'Le compliment provoque une émotion positive.',
          'The compliment moves you.',
          'Комплимент трогает вас.',
          'Das Kompliment berührt einen.',
          'El cumplido emociona.',
          'O elogio comove.',
          'Il complimento commuove.'
        ),
        'Thank you, that means a lot',
        'Спасибо, это меня трогает',
        'Danke, das berührt mich',
        'Gracias, me emociona',
        'Obrigado/a, isso comove-me',
        'Grazie, mi commuove'
      ),
      card(
        'Toi aussi ! / Vous aussi !',
        lessonText(
          'On retourne un compliment qui convient aussi à l’autre personne.',
          'You return a compliment that also applies to the other person.',
          'Вы отвечаете таким же комплиментом, если он подходит собеседнику.',
          'Man gibt ein Kompliment zurück, wenn es auch auf die andere Person zutrifft.',
          'Se devuelve un cumplido que también se aplica a la otra persona.',
          'Retribui-se um elogio que também se aplica à outra pessoa.',
          'Si ricambia un complimento adatto anche all’altra persona.'
        ),
        'You too! (informal / polite)',
        'Ты тоже! / Вы тоже!',
        'Du auch! / Sie auch!',
        '¡Tú también! / ¡Usted también!',
        'Tu também! / O senhor ou a senhora também!',
        'Anche tu! / Anche lei!'
      ),
    ],
    phrases: [
      {
        title: 'Le style et l’apparence',
        phrases: [
          'J’adore ta veste !',
          'Cette couleur te va très bien.',
          'Vous êtes très élégant aujourd’hui.',
          'Tu as vraiment bon goût.',
          'Quelle belle tenue !',
        ],
      },
      {
        title: 'Les goûts, les talents et le travail',
        phrases: [
          'C’est délicieux, tu cuisines très bien !',
          'Tes photos sont magnifiques.',
          'Bravo pour ta présentation ! Elle était très claire.',
          'Tu as fait un super travail.',
          'Tu parles vraiment bien français.',
          'Félicitations pour ton nouveau poste !',
        ],
      },
      {
        title: 'Répondre naturellement',
        phrases: [
          'Merci beaucoup, c’est gentil !',
          'Merci, ça me fait plaisir !',
          'Merci, ça me touche beaucoup.',
          'Merci, j’y ai passé beaucoup de temps.',
          'Toi aussi, j’adore ton style !',
          'Merci, je suis content / contente que ça te plaise.',
        ],
      },
    ],
    dialogues: [
      {
        title: 'Une nouvelle veste',
        turns: [
          line(
            'Léa',
            'Salut ! J’adore ta veste, elle te va super bien.',
            'Hi! I love your jacket, it really suits you.',
            'Привет! Обожаю твою куртку, она тебе очень идёт.',
            'Hallo! Ich liebe deine Jacke, sie steht dir super.',
            '¡Hola! Me encanta tu chaqueta, te queda genial.',
            'Olá! Adoro o teu casaco, fica-te muito bem.',
            'Ciao! Adoro la tua giacca, ti sta benissimo.'
          ),
          line(
            'Inès',
            'Merci, c’est gentil ! Je l’ai achetée samedi.',
            'Thanks, that’s kind! I bought it on Saturday.',
            'Спасибо, очень мило! Я купила её в субботу.',
            'Danke, das ist nett! Ich habe sie am Samstag gekauft.',
            '¡Gracias, qué amable! La compré el sábado.',
            'Obrigada, és muito simpática! Comprei-o no sábado.',
            'Grazie, che gentile! L’ho comprata sabato.'
          ),
          line(
            'Léa',
            'Ah oui ? Dans quelle boutique ?',
            'Really? In which shop?',
            'Правда? В каком магазине?',
            'Ach ja? In welchem Geschäft?',
            '¿Ah, sí? ¿En qué tienda?',
            'A sério? Em que loja?',
            'Davvero? In quale negozio?'
          ),
          line(
            'Inès',
            'Dans une petite boutique près de la gare.',
            'In a little shop near the station.',
            'В небольшом магазине возле вокзала.',
            'In einem kleinen Geschäft in der Nähe des Bahnhofs.',
            'En una tiendecita cerca de la estación.',
            'Numa pequena loja perto da estação.',
            'In un negozietto vicino alla stazione.'
          ),
          line(
            'Léa',
            'Tu as vraiment bon goût. Il faut que j’y aille !',
            'You really have good taste. I must go there!',
            'У тебя правда хороший вкус. Надо туда зайти!',
            'Du hast wirklich guten Geschmack. Da muss ich hin!',
            'Tienes muy buen gusto. ¡Tengo que ir!',
            'Tens mesmo bom gosto. Tenho de lá ir!',
            'Hai davvero buon gusto. Devo andarci!'
          ),
          line(
            'Inès',
            'On peut y aller ensemble ce week-end, si tu veux.',
            'We can go there together this weekend, if you like.',
            'Можем вместе сходить туда в эти выходные, если хочешь.',
            'Wir können dieses Wochenende zusammen hingehen, wenn du magst.',
            'Podemos ir juntas este fin de semana, si quieres.',
            'Podemos ir lá juntas este fim de semana, se quiseres.',
            'Possiamo andarci insieme questo fine settimana, se vuoi.'
          ),
        ],
      },
      {
        title: 'Après la présentation',
        turns: [
          line(
            'Marc',
            'Bravo pour ta présentation, elle était très claire.',
            'Well done on your presentation, it was very clear.',
            'Молодец, отличная презентация, всё было очень понятно.',
            'Gut gemacht mit deiner Präsentation, sie war sehr klar.',
            'Enhorabuena por tu presentación, ha sido muy clara.',
            'Parabéns pela apresentação, foi muito clara.',
            'Complimenti per la tua presentazione, era molto chiara.'
          ),
          line(
            'Nora',
            'Merci, ça me fait plaisir ! J’étais un peu stressée.',
            'Thanks, I’m glad! I was a little nervous.',
            'Спасибо, мне приятно! Я немного волновалась.',
            'Danke, das freut mich! Ich war ein bisschen nervös.',
            '¡Gracias, me alegra! Estaba un poco nerviosa.',
            'Obrigada, fico contente! Estava um pouco nervosa.',
            'Grazie, mi fa piacere! Ero un po’ nervosa.'
          ),
          line(
            'Marc',
            'Ça ne se voyait pas. Tes exemples étaient très utiles.',
            'You couldn’t tell. Your examples were very useful.',
            'Этого было не видно. Твои примеры были очень полезными.',
            'Das hat man nicht gemerkt. Deine Beispiele waren sehr hilfreich.',
            'No se notaba. Tus ejemplos eran muy útiles.',
            'Não se notava. Os teus exemplos foram muito úteis.',
            'Non si notava. I tuoi esempi erano molto utili.'
          ),
          line(
            'Nora',
            'Merci, j’ai passé du temps à les préparer.',
            'Thanks, I spent time preparing them.',
            'Спасибо, я потратила время на их подготовку.',
            'Danke, ich habe Zeit in die Vorbereitung gesteckt.',
            'Gracias, he dedicado tiempo a prepararlos.',
            'Obrigada, passei algum tempo a prepará-los.',
            'Grazie, ho dedicato del tempo a prepararli.'
          ),
          line(
            'Marc',
            'Tu peux m’envoyer tes diapositives ?',
            'Can you send me your slides?',
            'Можешь прислать мне слайды?',
            'Kannst du mir deine Folien schicken?',
            '¿Puedes enviarme tus diapositivas?',
            'Podes enviar-me os teus diapositivos?',
            'Puoi mandarmi le tue diapositive?'
          ),
          line(
            'Nora',
            'Bien sûr, je te les envoie cet après-midi.',
            'Of course, I’ll send them this afternoon.',
            'Конечно, пришлю сегодня после обеда.',
            'Natürlich, ich schicke sie dir heute Nachmittag.',
            'Claro, te las envío esta tarde.',
            'Claro, envio-tos esta tarde.',
            'Certo, te le mando questo pomeriggio.'
          ),
        ],
      },
      {
        title: 'Un dîner entre amis',
        turns: [
          line(
            'Hugo',
            'Cette soupe est délicieuse ! Tu l’as faite toi-même ?',
            'This soup is delicious! Did you make it yourself?',
            'Этот суп очень вкусный! Ты сам его приготовил?',
            'Diese Suppe ist köstlich! Hast du sie selbst gemacht?',
            '¡Esta sopa está deliciosa! ¿La has hecho tú?',
            'Esta sopa está deliciosa! Foste tu que a fizeste?',
            'Questa zuppa è deliziosa! L’hai fatta tu?'
          ),
          line(
            'Paul',
            'Oui, avec les tomates de mon jardin.',
            'Yes, with tomatoes from my garden.',
            'Да, из помидоров с моего огорода.',
            'Ja, mit Tomaten aus meinem Garten.',
            'Sí, con los tomates de mi huerto.',
            'Sim, com os tomates da minha horta.',
            'Sì, con i pomodori del mio orto.'
          ),
          line(
            'Hugo',
            'Tu cuisines vraiment bien. Qu’est-ce que tu mets dedans ?',
            'You cook really well. What do you put in it?',
            'Ты правда хорошо готовишь. Что ты туда добавляешь?',
            'Du kochst wirklich gut. Was kommt da rein?',
            'Cocinas muy bien. ¿Qué le echas?',
            'Cozinhas mesmo bem. O que pões na sopa?',
            'Cucini davvero bene. Cosa ci metti?'
          ),
          line(
            'Paul',
            'Un peu d’ail, des oignons et du basilic.',
            'A little garlic, onions and basil.',
            'Немного чеснока, лук и базилик.',
            'Etwas Knoblauch, Zwiebeln und Basilikum.',
            'Un poco de ajo, cebolla y albahaca.',
            'Um pouco de alho, cebola e manjericão.',
            'Un po’ d’aglio, cipolle e basilico.'
          ),
          line(
            'Hugo',
            'Tu peux me donner la recette ?',
            'Can you give me the recipe?',
            'Можешь дать мне рецепт?',
            'Kannst du mir das Rezept geben?',
            '¿Me puedes dar la receta?',
            'Podes dar-me a receita?',
            'Puoi darmi la ricetta?'
          ),
          line(
            'Paul',
            'Avec plaisir ! Je suis content que ça te plaise.',
            'Gladly! I’m happy you like it.',
            'С удовольствием! Рад, что тебе понравилось.',
            'Sehr gerne! Ich freue mich, dass es dir schmeckt.',
            '¡Con mucho gusto! Me alegra que te guste.',
            'Com muito gosto! Fico contente por gostares.',
            'Con piacere! Sono contento che ti piaccia.'
          ),
        ],
      },
      {
        title: 'Des photos de voyage',
        turns: [
          line(
            'Camille',
            'Tes photos de Bretagne sont magnifiques !',
            'Your photos of Brittany are gorgeous!',
            'Твои фотографии Бретани великолепны!',
            'Deine Fotos aus der Bretagne sind wunderschön!',
            '¡Tus fotos de Bretaña son preciosas!',
            'As tuas fotografias da Bretanha são lindíssimas!',
            'Le tue foto della Bretagna sono magnifiche!'
          ),
          line(
            'Alex',
            'Merci ! J’apprends la photo depuis six mois.',
            'Thanks! I’ve been learning photography for six months.',
            'Спасибо! Я учусь фотографии уже шесть месяцев.',
            'Danke! Ich lerne seit sechs Monaten fotografieren.',
            '¡Gracias! Llevo seis meses aprendiendo fotografía.',
            'Obrigado! Aprendo fotografia há seis meses.',
            'Grazie! Studio fotografia da sei mesi.'
          ),
          line(
            'Camille',
            'Seulement six mois ? C’est impressionnant !',
            'Only six months? That’s impressive!',
            'Всего шесть месяцев? Впечатляет!',
            'Nur sechs Monate? Das ist beeindruckend!',
            '¿Solo seis meses? ¡Es impresionante!',
            'Só seis meses? É impressionante!',
            'Solo sei mesi? È impressionante!'
          ),
          line(
            'Alex',
            'Merci, ça me touche. J’ai encore beaucoup à apprendre.',
            'Thanks, that means a lot. I still have a lot to learn.',
            'Спасибо, это меня трогает. Мне ещё многому нужно научиться.',
            'Danke, das berührt mich. Ich muss noch viel lernen.',
            'Gracias, me emociona. Todavía me queda mucho por aprender.',
            'Obrigado, isso comove-me. Ainda tenho muito para aprender.',
            'Grazie, mi commuove. Ho ancora molto da imparare.'
          ),
          line(
            'Camille',
            'Tu pourrais m’apprendre à faire de belles photos ?',
            'Could you teach me to take beautiful photos?',
            'Можешь научить меня делать красивые фотографии?',
            'Könntest du mir beibringen, schöne Fotos zu machen?',
            '¿Podrías enseñarme a hacer fotos bonitas?',
            'Podias ensinar-me a tirar fotografias bonitas?',
            'Potresti insegnarmi a fare belle foto?'
          ),
          line(
            'Alex',
            'Oui, on peut essayer dimanche au parc.',
            'Yes, we can try on Sunday in the park.',
            'Да, можем попробовать в воскресенье в парке.',
            'Ja, wir können es am Sonntag im Park versuchen.',
            'Sí, podemos intentarlo el domingo en el parque.',
            'Sim, podemos experimentar no domingo, no parque.',
            'Sì, possiamo provare domenica al parco.'
          ),
        ],
      },
      {
        title: 'Une bonne nouvelle',
        turns: [
          line(
            'Sophie',
            'Armand, j’ai enfin réussi mon examen de français !',
            'Armand, I finally passed my French exam!',
            'Арман, я наконец сдала экзамен по французскому!',
            'Armand, ich habe endlich meine Französischprüfung bestanden!',
            '¡Armand, por fin he aprobado mi examen de francés!',
            'Armand, finalmente passei no exame de francês!',
            'Armand, finalmente ho superato l’esame di francese!'
          ),
          line(
            'Armand',
            'Félicitations ! Tu as beaucoup travaillé.',
            'Congratulations! You worked really hard.',
            'Поздравляю! Ты много трудилась.',
            'Herzlichen Glückwunsch! Du hast viel gearbeitet.',
            '¡Enhorabuena! Has trabajado mucho.',
            'Parabéns! Trabalhaste muito.',
            'Congratulazioni! Hai studiato molto.'
          ),
          line(
            'Sophie',
            'Merci ! Je ne m’y attendais pas.',
            'Thanks! I wasn’t expecting it.',
            'Спасибо! Я этого не ожидала.',
            'Danke! Damit hatte ich nicht gerechnet.',
            '¡Gracias! No me lo esperaba.',
            'Obrigada! Não estava à espera.',
            'Grazie! Non me l’aspettavo.'
          ),
          line(
            'Armand',
            'Tu peux être fière de toi. On fête ça ce soir ?',
            'You can be proud of yourself. Shall we celebrate tonight?',
            'Можешь собой гордиться. Отпразднуем сегодня вечером?',
            'Du kannst stolz auf dich sein. Feiern wir heute Abend?',
            'Puedes estar orgullosa de ti. ¿Lo celebramos esta noche?',
            'Podes ter orgulho em ti. Vamos celebrar esta noite?',
            'Puoi essere fiera di te. Festeggiamo stasera?'
          ),
          line(
            'Sophie',
            'Avec plaisir ! Merci pour tes encouragements.',
            'Gladly! Thanks for your encouragement.',
            'С удовольствием! Спасибо за поддержку.',
            'Sehr gerne! Danke für deine Ermutigung.',
            '¡Con mucho gusto! Gracias por tus ánimos.',
            'Com muito gosto! Obrigada pelo teu incentivo.',
            'Con piacere! Grazie per il tuo incoraggiamento.'
          ),
          line(
            'Armand',
            'Je réserve une table pour deux alors.',
            'I’ll book a table for two then.',
            'Тогда забронирую столик на двоих.',
            'Dann reserviere ich einen Tisch für zwei.',
            'Entonces reservo una mesa para dos.',
            'Então reservo uma mesa para dois.',
            'Allora prenoto un tavolo per due.'
          ),
        ],
      },
    ],
    gapDialogues: [
      {
        title: 'Une nouvelle coupe de cheveux',
        wordBank: ['j’adore', 'va bien', 'gentil'],
        turns: [
          blank(
            'Emma',
            ['Salut, ', ' ta nouvelle coupe !'],
            ['j’adore'],
            'Salut, j’adore ta nouvelle coupe !',
            'Hi, I love your new haircut!',
            'Привет, обожаю твою новую стрижку!',
            'Hallo, ich liebe deine neue Frisur!',
            '¡Hola, me encanta tu nuevo corte de pelo!',
            'Olá, adoro o teu novo corte de cabelo!',
            'Ciao, adoro il tuo nuovo taglio!'
          ),
          blank(
            'Clara',
            ['Merci ! Tu trouves que ça me ', ' ?'],
            ['va bien'],
            'Merci ! Tu trouves que ça me va bien ?',
            'Thanks! Do you think it suits me?',
            'Спасибо! Думаешь, мне идёт?',
            'Danke! Findest du, dass es mir steht?',
            '¡Gracias! ¿Crees que me queda bien?',
            'Obrigada! Achas que me fica bem?',
            'Grazie! Pensi che mi stia bene?'
          ),
          blank(
            'Emma',
            ['Oui, vraiment, surtout avec tes lunettes.'],
            [],
            'Oui, vraiment, surtout avec tes lunettes.',
            'Yes, really, especially with your glasses.',
            'Да, правда, особенно с твоими очками.',
            'Ja, wirklich, besonders mit deiner Brille.',
            'Sí, de verdad, sobre todo con tus gafas.',
            'Sim, mesmo, sobretudo com os teus óculos.',
            'Sì, davvero, soprattutto con i tuoi occhiali.'
          ),
          blank(
            'Clara',
            ['C’est ', ' de ta part !'],
            ['gentil'],
            'C’est gentil de ta part !',
            'That’s kind of you!',
            'Очень мило с твоей стороны!',
            'Das ist nett von dir!',
            '¡Es muy amable de tu parte!',
            'É muito simpático da tua parte!',
            'È gentile da parte tua!'
          ),
        ],
      },
      {
        title: 'Le gâteau fait maison',
        wordBank: ['délicieux', 'cuisines', 'plaisir'],
        turns: [
          blank(
            'Zoé',
            ['Ce gâteau est ', ' !'],
            ['délicieux'],
            'Ce gâteau est délicieux !',
            'This cake is delicious!',
            'Этот пирог очень вкусный!',
            'Dieser Kuchen ist köstlich!',
            '¡Este pastel está delicioso!',
            'Este bolo está delicioso!',
            'Questa torta è deliziosa!'
          ),
          blank(
            'Louis',
            ['Merci, c’est une recette de mon père.'],
            [],
            'Merci, c’est une recette de mon père.',
            'Thanks, it’s my father’s recipe.',
            'Спасибо, это рецепт моего отца.',
            'Danke, das ist ein Rezept meines Vaters.',
            'Gracias, es una receta de mi padre.',
            'Obrigado, é uma receita do meu pai.',
            'Grazie, è una ricetta di mio padre.'
          ),
          blank(
            'Zoé',
            ['Tu ', ' très bien !'],
            ['cuisines'],
            'Tu cuisines très bien !',
            'You cook really well!',
            'Ты очень хорошо готовишь!',
            'Du kochst sehr gut!',
            '¡Cocinas muy bien!',
            'Cozinhas muito bem!',
            'Cucini benissimo!'
          ),
          blank(
            'Louis',
            ['Merci, ça me fait ', ' !'],
            ['plaisir'],
            'Merci, ça me fait plaisir !',
            'Thanks, I’m really pleased!',
            'Спасибо, мне очень приятно!',
            'Danke, das freut mich!',
            '¡Gracias, me alegra mucho!',
            'Obrigado, fico muito contente!',
            'Grazie, mi fa molto piacere!'
          ),
        ],
      },
      {
        title: 'Une collègue qui réussit',
        wordBank: ['félicitations', 'beau travail', 'touche'],
        turns: [
          blank(
            'Julie',
            ['J’ai obtenu le poste !'],
            [],
            'J’ai obtenu le poste !',
            'I got the job!',
            'Я получила эту должность!',
            'Ich habe die Stelle bekommen!',
            '¡He conseguido el puesto!',
            'Consegui o lugar!',
            'Ho ottenuto il posto!'
          ),
          blank(
            'Thomas',
            ['Quelle bonne nouvelle, ', ' !'],
            ['félicitations'],
            'Quelle bonne nouvelle, félicitations !',
            'What great news, congratulations!',
            'Какая хорошая новость, поздравляю!',
            'Was für eine gute Nachricht, herzlichen Glückwunsch!',
            '¡Qué buena noticia, enhorabuena!',
            'Que boa notícia, parabéns!',
            'Che bella notizia, congratulazioni!'
          ),
          blank(
            'Julie',
            ['Merci, je suis vraiment contente.'],
            [],
            'Merci, je suis vraiment contente.',
            'Thanks, I’m really happy.',
            'Спасибо, я очень рада.',
            'Danke, ich freue mich wirklich.',
            'Gracias, estoy muy contenta.',
            'Obrigada, estou mesmo contente.',
            'Grazie, sono davvero contenta.'
          ),
          blank(
            'Thomas',
            ['Tu as fait du ', ' cette année.'],
            ['beau travail'],
            'Tu as fait du beau travail cette année.',
            'You did great work this year.',
            'Ты отлично поработала в этом году.',
            'Du hast dieses Jahr tolle Arbeit geleistet.',
            'Has hecho un gran trabajo este año.',
            'Fizeste um ótimo trabalho este ano.',
            'Hai fatto un bel lavoro quest’anno.'
          ),
          blank(
            'Julie',
            ['Merci, ça me ', '.'],
            ['touche'],
            'Merci, ça me touche.',
            'Thank you, that means a lot.',
            'Спасибо, это меня трогает.',
            'Danke, das berührt mich.',
            'Gracias, me emociona.',
            'Obrigada, isso comove-me.',
            'Grazie, mi commuove.'
          ),
        ],
      },
    ],
  },
  {
    situations: [
      {
        level: 'A1',
        context: lessonText(
          'Une amie porte une nouvelle veste.',
          'A friend is wearing a new jacket.',
          'Подруга надела новую куртку.',
          'Eine Freundin trägt eine neue Jacke.',
          'Una amiga lleva una chaqueta nueva.',
          'Uma amiga está a usar um casaco novo.',
          'Un’amica indossa una giacca nuova.'
        ),
        task: lessonText(
          'Complimentez sa veste et demandez où elle l’a achetée.',
          'Compliment her jacket and ask where she bought it.',
          'Похвалите её куртку и спросите, где она её купила.',
          'Machen Sie ihr ein Kompliment für die Jacke und fragen Sie, wo sie sie gekauft hat.',
          'Haga un cumplido por su chaqueta y pregunte dónde la compró.',
          'Elogie o casaco e pergunte onde o comprou.',
          'Faccia un complimento per la giacca e chieda dove l’ha comprata.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Une collègue vient de terminer une présentation.',
          'A colleague has just finished a presentation.',
          'Коллега только что закончила презентацию.',
          'Eine Kollegin hat gerade eine Präsentation beendet.',
          'Una compañera acaba de terminar una presentación.',
          'Uma colega acabou de fazer uma apresentação.',
          'Una collega ha appena finito una presentazione.'
        ),
        task: lessonText(
          'Félicitez-la pour ses explications et demandez-lui un document.',
          'Praise her explanations and ask her for a document.',
          'Похвалите её объяснения и попросите документ.',
          'Loben Sie ihre Erklärungen und bitten Sie sie um ein Dokument.',
          'Felicítela por sus explicaciones y pídale un documento.',
          'Elogie as explicações e peça-lhe um documento.',
          'Faccia un complimento per le spiegazioni e le chieda un documento.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous dînez chez des amis.',
          'You are having dinner at friends’ place.',
          'Вы ужинаете у друзей.',
          'Sie essen bei Freunden zu Abend.',
          'Cena en casa de unos amigos.',
          'Janta em casa de amigos.',
          'Cena a casa di amici.'
        ),
        task: lessonText(
          'Complimentez le dessert et demandez la recette.',
          'Compliment the dessert and ask for the recipe.',
          'Похвалите десерт и попросите рецепт.',
          'Loben Sie den Nachtisch und fragen Sie nach dem Rezept.',
          'Elogie el postre y pida la receta.',
          'Elogie a sobremesa e peça a receita.',
          'Faccia un complimento per il dolce e chieda la ricetta.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Un ami vous montre ses nouvelles photos.',
          'A friend shows you his new photos.',
          'Друг показывает новые фотографии.',
          'Ein Freund zeigt Ihnen seine neuen Fotos.',
          'Un amigo le enseña sus fotos nuevas.',
          'Um amigo mostra-lhe as suas novas fotografias.',
          'Un amico le mostra le sue nuove foto.'
        ),
        task: lessonText(
          'Complimentez son talent et proposez une activité ensemble.',
          'Praise his talent and suggest doing something together.',
          'Похвалите его талант и предложите совместное занятие.',
          'Loben Sie sein Talent und schlagen Sie eine gemeinsame Aktivität vor.',
          'Elogie su talento y proponga una actividad juntos.',
          'Elogie o talento e proponha uma atividade em conjunto.',
          'Faccia un complimento per il suo talento e proponga un’attività insieme.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Une amie annonce qu’elle a trouvé un nouvel emploi.',
          'A friend announces she has found a new job.',
          'Подруга сообщает, что нашла новую работу.',
          'Eine Freundin erzählt, dass sie eine neue Stelle gefunden hat.',
          'Una amiga anuncia que ha encontrado un nuevo empleo.',
          'Uma amiga conta que encontrou um novo emprego.',
          'Un’amica annuncia di aver trovato un nuovo lavoro.'
        ),
        task: lessonText(
          'Félicitez-la et proposez de fêter la nouvelle.',
          'Congratulate her and suggest celebrating the news.',
          'Поздравьте её и предложите отпраздновать новость.',
          'Gratulieren Sie ihr und schlagen Sie vor, die Neuigkeit zu feiern.',
          'Felicítela y proponga celebrar la noticia.',
          'Dê-lhe os parabéns e proponha celebrar a notícia.',
          'Si congratuli con lei e proponga di festeggiare la notizia.'
        ),
      },
    ],
    examples: [
      'Merci pour ce beau compliment.',
      'J’adore ton sac !',
      'Le bleu te va très bien.',
      'Quelle belle tenue pour cette soirée !',
      'Tu es très élégante aujourd’hui.',
      'Tu as bon goût, ta décoration est très jolie.',
      'Ce paysage est magnifique !',
      'Ta tarte est délicieuse !',
      'Tu cuisines très bien, merci pour ce dîner.',
      'Bravo pour ton examen !',
      'Félicitations pour ton nouveau travail !',
      'C’est vraiment du beau travail.',
      'Tu es douée pour la musique.',
      'Tes progrès sont impressionnants !',
      'Merci, c’est gentil de ta part.',
      'Ça me fait plaisir de l’entendre.',
      'Merci, ton message me touche.',
      'Merci, toi aussi, tu es très élégant !',
    ],
    questions: [
      {
        title: 'Une nouvelle veste',
        question: 'Où Inès a-t-elle acheté sa veste ?',
        options: ['Dans une boutique près de la gare', 'Au marché de la ville', 'Sur Internet'],
        answerIndex: 0,
      },
      {
        title: 'Des photos de voyage',
        question: 'Depuis combien de temps Alex apprend-il la photo ?',
        options: ['Deux semaines', 'Un an', 'Six mois'],
        answerIndex: 2,
      },
    ],
    dictation: { title: 'Après la présentation', index: 1 },
    conversation: {
      goal: lessonText(
        'Faites un compliment précis à votre collègue, puis acceptez un compliment en retour.',
        'Give your colleague a specific compliment, then accept a compliment in return.',
        'Сделайте коллеге конкретный комплимент, затем примите комплимент в ответ.',
        'Machen Sie Ihrem Kollegen ein konkretes Kompliment und nehmen Sie dann ein Kompliment an.',
        'Haga un cumplido concreto a su compañero y acepte después un cumplido.',
        'Faça um elogio específico ao colega e aceite depois um elogio em troca.',
        'Faccia un complimento preciso al collega e accetti poi il complimento che riceve.'
      ),
      start: {
        prompt: 'Alors, qu’est-ce que tu as pensé de ma présentation sur notre projet ?',
        replies: [
          {
            text: 'Bravo, tes exemples étaient très clairs !',
            kind: 'continue',
            next: {
              prompt: 'Merci ! Tes questions étaient aussi très intéressantes.',
              replies: [
                {
                  text: 'Merci, ça me fait plaisir !',
                  kind: 'finish',
                  response: 'On prépare la prochaine réunion ensemble ?',
                },
                {
                  text: 'C’est gentil de ta part, merci.',
                  kind: 'finish',
                  response: 'Avec plaisir ! Ça fait du bien de travailler ensemble.',
                },
                {
                  text: 'Non, parle-moi plutôt de tes vacances.',
                  kind: 'retry',
                  response: 'Tu peux d’abord remercier ton collègue pour son compliment.',
                },
              ],
            },
          },
          {
            text: 'J’ai beaucoup aimé ta dernière diapositive.',
            kind: 'continue',
            next: {
              prompt: 'Merci ! Et tu as très bien expliqué ton idée au début.',
              replies: [
                {
                  text: 'Merci, c’est très gentil !',
                  kind: 'finish',
                  response: 'À la prochaine réunion alors !',
                },
                {
                  text: 'Merci, j’ai passé du temps à la préparer.',
                  kind: 'finish',
                  response: 'Ça se voit, beau travail !',
                },
                {
                  text: 'Je voudrais un café, s’il te plaît.',
                  kind: 'retry',
                  response: 'Réponds au compliment avant de changer de sujet.',
                },
              ],
            },
          },
          {
            text: 'Quelle heure est-il ?',
            kind: 'retry',
            response:
              'Ton collègue attend ton avis. Fais-lui un compliment sur un détail de sa présentation.',
          },
        ],
      },
    },
  }
);
