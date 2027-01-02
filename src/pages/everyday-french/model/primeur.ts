import { PRIMEUR_PATH } from '@/shared/config';

import { lessonText, withFrenchPractice } from './frenchPractice';
import type {
  EverydayDialogueTurn,
  EverydayGapTurn,
  EverydayLesson,
  EverydayWord,
  LessonText,
} from './types';

const t = lessonText;
const word = (
  name: string,
  meaning: LessonText,
  en: string,
  ru: string,
  de: string,
  es: string,
  pt: string,
  it: string
): EverydayWord => ({ word: name, meaning, translations: { en, ru, de, es, pt, it } });
const turn = (who: string, translation: LessonText): EverydayDialogueTurn => ({
  who,
  text: translation.fr,
  translation,
});
const gap = (
  who: string,
  translation: LessonText,
  segments: string[],
  answers: string[]
): EverydayGapTurn => ({ who, translation, segments, answers });
const client = 'Client';
const seller = 'Primeur';

export const PRIMEUR_LESSON: EverydayLesson = withFrenchPractice(
  {
    id: 'primeur',
    path: PRIMEUR_PATH,
    eyebrow: 'Fruits et légumes · A1–A2',
    title: 'Chez le primeur',
    cardSummary:
      'Choisir des fruits et légumes de saison, demander le prix au kilo et trouver les produits mûrs au bon moment.',
    intro: t(
      'Apprenez à choisir vos fruits et légumes chez le primeur : quantités, prix, maturité, provenance et paiement.',
      'Learn to choose fruit and vegetables at the greengrocer: quantities, prices, ripeness, origin and payment.',
      'Научитесь выбирать овощи и фрукты в овощной лавке: количество, цена, спелость, происхождение и оплата.',
      'Lernen Sie, beim Obst- und Gemüsehändler einzukaufen: Mengen, Preise, Reife, Herkunft und Bezahlung.',
      'Aprenda a elegir fruta y verdura en la frutería: cantidades, precios, madurez, origen y pago.',
      'Aprenda a escolher fruta e legumes na frutaria: quantidades, preços, maturação, origem e pagamento.',
      'Impari a scegliere frutta e verdura dal fruttivendolo: quantità, prezzi, maturazione, provenienza e pagamento.'
    ),
    dialoguesTitle: 'Cinq situations chez le primeur',
    words: [
      word(
        'Un primeur',
        t(
          'Un commerçant qui vend des fruits et légumes frais.',
          'A seller of fresh fruit and vegetables.',
          'Продавец свежих овощей и фруктов.',
          'Ein Händler für frisches Obst und Gemüse.',
          'Comerciante que vende fruta y verdura fresca.',
          'Comerciante de fruta e legumes frescos.',
          'Commerciante di frutta e verdura fresca.'
        ),
        'Greengrocer',
        'Продавец овощей и фруктов',
        'Obst- und Gemüsehändler',
        'Frutero',
        'Fruteiro',
        'Fruttivendolo'
      ),
      word(
        'Une pêche',
        t(
          'Un fruit d’été à la peau douce et au gros noyau.',
          'A summer fruit with soft skin and a large stone.',
          'Летний фрукт с мягкой кожицей и крупной косточкой.',
          'Eine Sommerfrucht mit weicher Schale und großem Stein.',
          'Fruta de verano de piel suave y hueso grande.',
          'Fruta de verão de pele macia e caroço grande.',
          'Frutto estivo con buccia morbida e nocciolo grande.'
        ),
        'Peach',
        'Персик',
        'Pfirsich',
        'Melocotón',
        'Pêssego',
        'Pesca'
      ),
      word(
        'Un avocat',
        t(
          'Un fruit vert à chair crémeuse, souvent mangé en salade.',
          'A green fruit with creamy flesh, often eaten in salad.',
          'Зелёный плод с кремовой мякотью, часто для салатов.',
          'Eine grüne Frucht mit cremigem Fruchtfleisch, oft im Salat.',
          'Fruto verde de pulpa cremosa, a menudo en ensalada.',
          'Fruto verde de polpa cremosa, muitas vezes em saladas.',
          'Frutto verde dalla polpa cremosa, spesso in insalata.'
        ),
        'Avocado',
        'Авокадо',
        'Avocado',
        'Aguacate',
        'Abacate',
        'Avocado'
      ),
      word(
        'Une courgette',
        t(
          'Un légume allongé, généralement vert.',
          'A long vegetable, usually green.',
          'Продолговатый овощ, обычно зелёный.',
          'Ein längliches, meist grünes Gemüse.',
          'Verdura alargada, normalmente verde.',
          'Legume comprido, geralmente verde.',
          'Ortaggio allungato, generalmente verde.'
        ),
        'Courgette',
        'Кабачок',
        'Zucchini',
        'Calabacín',
        'Curgete',
        'Zucchina'
      ),
      word(
        'Un poivron',
        t(
          'Un légume rouge, jaune ou vert, souvent doux.',
          'A usually mild red, yellow or green vegetable.',
          'Красный, жёлтый или зелёный овощ, обычно сладкий.',
          'Ein meist mildes rotes, gelbes oder grünes Gemüse.',
          'Verdura roja, amarilla o verde, normalmente dulce.',
          'Legume vermelho, amarelo ou verde, geralmente doce.',
          'Ortaggio rosso, giallo o verde, di solito dolce.'
        ),
        'Sweet pepper',
        'Сладкий перец',
        'Paprika',
        'Pimiento',
        'Pimento',
        'Peperone'
      ),
      word(
        'Une botte',
        t(
          'Plusieurs légumes attachés ensemble.',
          'Several vegetables tied together.',
          'Несколько овощей, связанных в пучок.',
          'Mehrere zusammengebundene Gemüsepflanzen.',
          'Varias verduras atadas juntas.',
          'Vários legumes atados juntos.',
          'Più ortaggi legati insieme.'
        ),
        'Bunch',
        'Пучок',
        'Bund',
        'Manojo',
        'Molho',
        'Mazzo'
      ),
      word(
        'Une barquette',
        t(
          'Un petit récipient pour les fruits fragiles.',
          'A small container for delicate fruit.',
          'Небольшой лоток для нежных фруктов и ягод.',
          'Eine kleine Schale für empfindliches Obst.',
          'Recipiente pequeño para fruta delicada.',
          'Pequena cuvete para fruta delicada.',
          'Piccola vaschetta per la frutta delicata.'
        ),
        'Punnet / tray',
        'Лоток',
        'Schale',
        'Bandeja',
        'Cuvete',
        'Vaschetta'
      ),
      word(
        'Un kilo',
        t(
          'Une quantité de mille grammes.',
          'A quantity of one thousand grams.',
          'Количество в тысячу граммов.',
          'Eine Menge von tausend Gramm.',
          'Cantidad de mil gramos.',
          'Quantidade de mil gramas.',
          'Quantità di mille grammi.'
        ),
        'Kilogram',
        'Килограмм',
        'Kilo',
        'Kilo',
        'Quilo',
        'Chilo'
      ),
      word(
        'Une livre',
        t(
          'En France, une quantité de 500 grammes chez le commerçant.',
          'In French shops, a quantity of 500 grams.',
          'Во французской торговле — 500 граммов.',
          'Im französischen Handel eine Menge von 500 Gramm.',
          'En las tiendas francesas, una cantidad de 500 gramos.',
          'Nas lojas francesas, uma quantidade de 500 gramas.',
          'Nei negozi francesi, una quantità di 500 grammi.'
        ),
        'Half a kilo (French livre)',
        'Полкило (французский фунт)',
        'Ein halbes Kilo',
        'Medio kilo',
        'Meio quilo',
        'Mezzo chilo'
      ),
      word(
        'À la pièce',
        t(
          'Le prix est indiqué pour chaque fruit ou légume.',
          'The price is stated for each individual fruit or vegetable.',
          'Цена указана за один плод или овощ.',
          'Der Preis gilt pro einzelnes Obst- oder Gemüsestück.',
          'El precio corresponde a cada fruta o verdura.',
          'O preço é indicado por cada fruto ou legume.',
          'Il prezzo è indicato per ogni singolo frutto o ortaggio.'
        ),
        'Per item',
        'За штуку',
        'Pro Stück',
        'Por unidad',
        'À unidade',
        'Al pezzo'
      ),
      word(
        'Au kilo',
        t(
          'Le prix dépend du poids en kilogrammes.',
          'The price depends on the weight in kilograms.',
          'Цена зависит от веса в килограммах.',
          'Der Preis richtet sich nach dem Gewicht in Kilogramm.',
          'El precio depende del peso en kilos.',
          'O preço depende do peso em quilos.',
          'Il prezzo dipende dal peso in chilogrammi.'
        ),
        'Per kilo',
        'За килограмм',
        'Pro Kilo',
        'Por kilo',
        'Ao quilo',
        'Al chilo'
      ),
      word(
        'De saison',
        t(
          'Qui pousse et se récolte à cette période de l’année.',
          'Grown and harvested during this time of year.',
          'То, что растёт и собирается в это время года.',
          'Was zu dieser Jahreszeit wächst und geerntet wird.',
          'Que crece y se recoge en esta época del año.',
          'Que cresce e se colhe nesta altura do ano.',
          'Che cresce e si raccoglie in questo periodo dell’anno.'
        ),
        'In season',
        'Сезонный',
        'Saisonal',
        'De temporada',
        'Da época',
        'Di stagione'
      ),
      word(
        'Local / locale',
        t(
          'Produit dans la région, près du magasin.',
          'Produced in the region, near the shop.',
          'Произведённый в этом регионе, рядом с магазином.',
          'In der Region, nahe dem Laden, erzeugt.',
          'Producido en la región, cerca de la tienda.',
          'Produzido na região, perto da loja.',
          'Prodotto nella zona, vicino al negozio.'
        ),
        'Local',
        'Местный',
        'Regional',
        'Local',
        'Local',
        'Locale'
      ),
      word(
        'Bien mûr / mûre',
        t(
          'Prêt à manger, après avoir suffisamment mûri.',
          'Ripe and ready to eat.',
          'Спелый, готовый к употреблению.',
          'Reif und bereit zum Essen.',
          'Maduro y listo para comer.',
          'Maduro e pronto a comer.',
          'Maturo e pronto da mangiare.'
        ),
        'Fully ripe',
        'Спелый',
        'Schön reif',
        'Bien maduro',
        'Bem maduro',
        'Ben maturo'
      ),
      word(
        'Encore ferme',
        t(
          'Pas encore très souple au toucher.',
          'Not yet soft to the touch.',
          'Ещё твёрдый на ощупь.',
          'Noch nicht weich beim Anfassen.',
          'Todavía firme al tacto.',
          'Ainda firme ao toque.',
          'Ancora sodo al tatto.'
        ),
        'Still firm',
        'Ещё твёрдый',
        'Noch fest',
        'Todavía firme',
        'Ainda firme',
        'Ancora sodo'
      ),
      word(
        'Peser',
        t(
          'Mesurer le poids d’un produit avec une balance.',
          'Measure a product’s weight on a scale.',
          'Измерять вес товара на весах.',
          'Das Gewicht eines Produkts mit einer Waage bestimmen.',
          'Medir el peso de un producto con una balanza.',
          'Medir o peso de um produto numa balança.',
          'Misurare il peso di un prodotto con una bilancia.'
        ),
        'To weigh',
        'Взвешивать',
        'Wiegen',
        'Pesar',
        'Pesar',
        'Pesare'
      ),
      word(
        'Un peu moins',
        t(
          'Une quantité légèrement plus petite.',
          'A slightly smaller amount.',
          'Немного меньшее количество.',
          'Eine etwas kleinere Menge.',
          'Una cantidad algo menor.',
          'Uma quantidade um pouco menor.',
          'Una quantità leggermente inferiore.'
        ),
        'A little less',
        'Чуть меньше',
        'Etwas weniger',
        'Un poco menos',
        'Um pouco menos',
        'Un po’ meno'
      ),
      word(
        'La provenance',
        t(
          'Le lieu d’où vient un produit.',
          'The place a product comes from.',
          'Место, откуда привезён товар.',
          'Der Ort, aus dem ein Produkt stammt.',
          'Lugar del que procede un producto.',
          'Local de onde vem um produto.',
          'Luogo da cui proviene un prodotto.'
        ),
        'Origin',
        'Происхождение',
        'Herkunft',
        'Procedencia',
        'Proveniência',
        'Provenienza'
      ),
    ],
    phrases: [
      {
        title: 'Choisir les produits',
        phrases: [
          'Quels fruits sont de saison en ce moment ?',
          'D’où viennent ces tomates ?',
          'Ce sont des produits locaux ?',
          'Vous pouvez me les choisir ?',
          'Qu’est-ce que vous me conseillez ?',
        ],
      },
      {
        title: 'Maturité et conservation',
        phrases: [
          'Je voudrais des avocats bien mûrs pour ce soir.',
          'Il m’en faut deux encore fermes pour dans quelques jours.',
          'Ils seront mûrs quand ?',
          'Est-ce que je peux les garder jusqu’à vendredi ?',
        ],
      },
      {
        title: 'Quantités et prix',
        phrases: [
          'Combien coûte le kilo ?',
          'C’est au kilo ou à la pièce ?',
          'Une livre de cerises, s’il vous plaît.',
          'Une botte de radis et une barquette de fraises.',
          'Vous pouvez m’en peser 500 grammes ?',
          'Un peu moins, s’il vous plaît.',
          'Ça fait combien en tout ?',
        ],
      },
      {
        title: 'Remplacer et payer',
        phrases: [
          'Vous n’avez plus de courgettes ?',
          'Je vais prendre des poivrons à la place.',
          'Ce sera tout, merci.',
          'Je peux payer par carte ?',
          'Gardez la monnaie.',
        ],
      },
    ],
    dialogues: [
      {
        title: 'Prendre les bonnes quantités',
        turns: [
          turn(
            seller,
            t(
              'Bonjour ! Qu’est-ce que je vous sers ?',
              'Hello! What can I get you?',
              'Здравствуйте! Что вам подать?',
              'Guten Tag! Was darf es sein?',
              '¡Hola! ¿Qué le pongo?',
              'Bom dia! O que deseja?',
              'Buongiorno! Cosa le do?'
            )
          ),
          turn(
            client,
            t(
              'Une botte de radis et une barquette de fraises, s’il vous plaît.',
              'A bunch of radishes and a punnet of strawberries, please.',
              'Пучок редиса и лоток клубники, пожалуйста.',
              'Ein Bund Radieschen und eine Schale Erdbeeren, bitte.',
              'Un manojo de rábanos y una bandeja de fresas, por favor.',
              'Um molho de rabanetes e uma cuvete de morangos, por favor.',
              'Un mazzo di ravanelli e una vaschetta di fragole, per favore.'
            )
          ),
          turn(
            seller,
            t(
              'Et avec ceci ?',
              'Anything else?',
              'Что-нибудь ещё?',
              'Sonst noch etwas?',
              '¿Algo más?',
              'Mais alguma coisa?',
              'E poi?'
            )
          ),
          turn(
            client,
            t(
              'Une livre de cerises aussi.',
              'Half a kilo of cherries too.',
              'И ещё полкило черешни.',
              'Auch ein halbes Kilo Kirschen.',
              'También medio kilo de cerezas.',
              'Também meio quilo de cerejas.',
              'Anche mezzo chilo di ciliegie.'
            )
          ),
          turn(
            seller,
            t(
              'Bien sûr, je vous les pèse.',
              'Of course, I’ll weigh them for you.',
              'Конечно, сейчас взвешу.',
              'Natürlich, ich wiege sie Ihnen ab.',
              'Claro, se las peso.',
              'Claro, vou pesá-las.',
              'Certo, gliele peso.'
            )
          ),
        ],
      },
      {
        title: 'Des avocats pour deux jours différents',
        turns: [
          turn(
            client,
            t(
              'Bonjour, je voudrais deux avocats pour ce soir et deux pour vendredi.',
              'Hello, I’d like two avocados for tonight and two for Friday.',
              'Здравствуйте, два авокадо на сегодня и два на пятницу.',
              'Guten Tag, ich hätte gern zwei Avocados für heute Abend und zwei für Freitag.',
              'Hola, quisiera dos aguacates para esta noche y dos para el viernes.',
              'Bom dia, queria dois abacates para esta noite e dois para sexta-feira.',
              'Buongiorno, vorrei due avocado per stasera e due per venerdì.'
            )
          ),
          turn(
            seller,
            t(
              'Ceux-ci sont bien mûrs. Vous pouvez les manger aujourd’hui.',
              'These are fully ripe. You can eat them today.',
              'Эти уже спелые. Можно есть сегодня.',
              'Diese sind schön reif. Sie können sie heute essen.',
              'Estos están bien maduros. Puede comerlos hoy.',
              'Estes estão bem maduros. Pode comê-los hoje.',
              'Questi sono ben maturi. Può mangiarli oggi.'
            )
          ),
          turn(
            client,
            t(
              'Et les autres ?',
              'And the others?',
              'А остальные?',
              'Und die anderen?',
              '¿Y los otros?',
              'E os outros?',
              'E gli altri?'
            )
          ),
          turn(
            seller,
            t(
              'Ils sont encore fermes. Ils seront mûrs dans deux ou trois jours.',
              'They’re still firm. They’ll be ripe in two or three days.',
              'Они ещё твёрдые. Созреют через два-три дня.',
              'Sie sind noch fest. In zwei oder drei Tagen sind sie reif.',
              'Todavía están firmes. Estarán maduros en dos o tres días.',
              'Ainda estão firmes. Estarão maduros daqui a dois ou três dias.',
              'Sono ancora sodi. Saranno maturi fra due o tre giorni.'
            )
          ),
          turn(
            client,
            t(
              'Parfait, vous pouvez me les choisir ?',
              'Perfect, could you choose them for me?',
              'Отлично, можете выбрать их для меня?',
              'Perfekt, können Sie sie für mich aussuchen?',
              'Perfecto, ¿puede elegírmelos?',
              'Perfeito, pode escolhê-los para mim?',
              'Perfetto, può sceglierli per me?'
            )
          ),
        ],
      },
      {
        title: 'Des produits de saison et locaux',
        turns: [
          turn(
            client,
            t(
              'Quels légumes sont de saison en ce moment ?',
              'Which vegetables are in season right now?',
              'Какие овощи сейчас сезонные?',
              'Welches Gemüse hat gerade Saison?',
              '¿Qué verduras son de temporada ahora?',
              'Que legumes são da época neste momento?',
              'Quali verdure sono di stagione adesso?'
            )
          ),
          turn(
            seller,
            t(
              'Les courgettes et les tomates, par exemple.',
              'Courgettes and tomatoes, for example.',
              'Например, кабачки и помидоры.',
              'Zum Beispiel Zucchini und Tomaten.',
              'Los calabacines y los tomates, por ejemplo.',
              'As curgetes e os tomates, por exemplo.',
              'Le zucchine e i pomodori, per esempio.'
            )
          ),
          turn(
            client,
            t(
              'D’où viennent ces tomates ?',
              'Where do these tomatoes come from?',
              'Откуда эти помидоры?',
              'Woher kommen diese Tomaten?',
              '¿De dónde vienen estos tomates?',
              'De onde vêm estes tomates?',
              'Da dove vengono questi pomodori?'
            )
          ),
          turn(
            seller,
            t(
              'D’une ferme à vingt kilomètres d’ici. Elles sont locales.',
              'From a farm twenty kilometres away. They’re local.',
              'С фермы в двадцати километрах отсюда. Они местные.',
              'Von einem Bauernhof zwanzig Kilometer entfernt. Sie sind regional.',
              'De una granja a veinte kilómetros de aquí. Son locales.',
              'De uma quinta a vinte quilómetros daqui. São locais.',
              'Da un’azienda agricola a venti chilometri da qui. Sono locali.'
            )
          ),
          turn(
            client,
            t(
              'Alors, je prends un kilo de tomates.',
              'Then I’ll take a kilo of tomatoes.',
              'Тогда возьму килограмм помидоров.',
              'Dann nehme ich ein Kilo Tomaten.',
              'Entonces me llevo un kilo de tomates.',
              'Então levo um quilo de tomates.',
              'Allora prendo un chilo di pomodori.'
            )
          ),
        ],
      },
      {
        title: 'Vérifier le prix et le poids',
        turns: [
          turn(
            client,
            t(
              'Les pêches, c’est combien au kilo ?',
              'How much are the peaches per kilo?',
              'Сколько стоят персики за килограмм?',
              'Was kosten die Pfirsiche pro Kilo?',
              '¿A cuánto están los melocotones el kilo?',
              'Quanto custam os pêssegos ao quilo?',
              'Quanto costano le pesche al chilo?'
            )
          ),
          turn(
            seller,
            t(
              'Quatre euros le kilo.',
              'Four euros per kilo.',
              'Четыре евро за килограмм.',
              'Vier Euro das Kilo.',
              'Cuatro euros el kilo.',
              'Quatro euros o quilo.',
              'Quattro euro al chilo.'
            )
          ),
          turn(
            client,
            t(
              'Vous pouvez m’en peser 500 grammes ?',
              'Could you weigh out 500 grams for me?',
              'Можете взвесить 500 граммов?',
              'Können Sie mir 500 Gramm abwiegen?',
              '¿Puede pesarme 500 gramos?',
              'Pode pesar-me 500 gramas?',
              'Può pesarmene 500 grammi?'
            )
          ),
          turn(
            seller,
            t(
              'Il y en a 600 grammes. Ça vous va ?',
              'That’s 600 grams. Is that okay?',
              'Получилось 600 граммов. Подходит?',
              'Es sind 600 Gramm. Ist das in Ordnung?',
              'Hay 600 gramos. ¿Le parece bien?',
              'São 600 gramas. Está bem assim?',
              'Sono 600 grammi. Le va bene?'
            )
          ),
          turn(
            client,
            t(
              'Un peu moins, s’il vous plaît.',
              'A little less, please.',
              'Чуть меньше, пожалуйста.',
              'Etwas weniger, bitte.',
              'Un poco menos, por favor.',
              'Um pouco menos, por favor.',
              'Un po’ meno, per favore.'
            )
          ),
        ],
      },
      {
        title: 'Changer un produit et régler',
        turns: [
          turn(
            client,
            t(
              'Vous avez encore des courgettes ?',
              'Do you still have any courgettes?',
              'У вас ещё остались кабачки?',
              'Haben Sie noch Zucchini?',
              '¿Le quedan calabacines?',
              'Ainda tem curgetes?',
              'Ha ancora zucchine?'
            )
          ),
          turn(
            seller,
            t(
              'Non, désolé. Mais j’ai de très bons poivrons.',
              'No, sorry. But I have some very good peppers.',
              'Нет, извините. Но есть очень хорошие перцы.',
              'Nein, tut mir leid. Aber ich habe sehr gute Paprika.',
              'No, lo siento. Pero tengo unos pimientos muy buenos.',
              'Não, lamento. Mas tenho pimentos muito bons.',
              'No, mi dispiace. Ma ho degli ottimi peperoni.'
            )
          ),
          turn(
            client,
            t(
              'Je vais prendre trois poivrons à la place. C’est à la pièce ?',
              'I’ll take three peppers instead. Are they priced per item?',
              'Тогда возьму три перца. Цена за штуку?',
              'Dann nehme ich stattdessen drei Paprika. Gilt der Preis pro Stück?',
              'Me llevaré tres pimientos en su lugar. ¿Es por unidad?',
              'Levo antes três pimentos. É à unidade?',
              'Prendo tre peperoni al posto delle zucchine. Il prezzo è al pezzo?'
            )
          ),
          turn(
            seller,
            t(
              'Oui, un euro la pièce. Ça fait trois euros.',
              'Yes, one euro each. That’s three euros.',
              'Да, евро за штуку. Итого три евро.',
              'Ja, ein Euro pro Stück. Das macht drei Euro.',
              'Sí, un euro por unidad. Son tres euros.',
              'Sim, um euro à unidade. São três euros.',
              'Sì, un euro al pezzo. Fanno tre euro.'
            )
          ),
          turn(
            client,
            t(
              'Très bien, je paie par carte.',
              'Great, I’ll pay by card.',
              'Отлично, оплачу картой.',
              'Sehr gut, ich zahle mit Karte.',
              'Muy bien, pago con tarjeta.',
              'Muito bem, pago com cartão.',
              'Benissimo, pago con la carta.'
            )
          ),
        ],
      },
    ],
    gapDialogues: [
      {
        title: 'Au stand de fruits',
        wordBank: ['barquette', 'livre', 'pèse'],
        turns: [
          gap(
            client,
            t(
              'Une barquette de framboises, s’il vous plaît.',
              'A punnet of raspberries, please.',
              'Лоток малины, пожалуйста.',
              'Eine Schale Himbeeren, bitte.',
              'Una bandeja de frambuesas, por favor.',
              'Uma cuvete de framboesas, por favor.',
              'Una vaschetta di lamponi, per favore.'
            ),
            ['Une ', ' de framboises, s’il vous plaît.'],
            ['barquette']
          ),
          gap(
            seller,
            t(
              'Et je vous pèse autre chose ?',
              'And shall I weigh anything else for you?',
              'Ещё что-нибудь взвесить?',
              'Und soll ich Ihnen noch etwas abwiegen?',
              '¿Y le peso algo más?',
              'E peso-lhe mais alguma coisa?',
              'Le peso qualcos’altro?'
            ),
            ['Et je vous ', ' autre chose ?'],
            ['pèse']
          ),
          gap(
            client,
            t(
              'Oui, une livre d’abricots.',
              'Yes, half a kilo of apricots.',
              'Да, полкило абрикосов.',
              'Ja, ein halbes Kilo Aprikosen.',
              'Sí, medio kilo de albaricoques.',
              'Sim, meio quilo de alperces.',
              'Sì, mezzo chilo di albicocche.'
            ),
            ['Oui, une ', ' d’abricots.'],
            ['livre']
          ),
        ],
      },
      {
        title: 'Choisir des poires',
        wordBank: ['encore fermes', 'bien mûres', 'choisir'],
        turns: [
          gap(
            client,
            t(
              'Je voudrais des poires bien mûres pour le dessert.',
              'I’d like ripe pears for dessert.',
              'Мне нужны спелые груши на десерт.',
              'Ich hätte gern reife Birnen zum Nachtisch.',
              'Quisiera peras bien maduras para el postre.',
              'Queria peras bem maduras para a sobremesa.',
              'Vorrei pere ben mature per il dessert.'
            ),
            ['Je voudrais des poires ', ' pour le dessert.'],
            ['bien mûres']
          ),
          gap(
            seller,
            t(
              'Celles de gauche sont encore fermes.',
              'The ones on the left are still firm.',
              'Те, что слева, ещё твёрдые.',
              'Die links sind noch fest.',
              'Las de la izquierda todavía están firmes.',
              'As da esquerda ainda estão firmes.',
              'Quelle a sinistra sono ancora sode.'
            ),
            ['Celles de gauche sont ', '.'],
            ['encore fermes']
          ),
          gap(
            client,
            t(
              'Vous pouvez me les choisir ?',
              'Could you choose them for me?',
              'Можете выбрать их для меня?',
              'Können Sie sie für mich aussuchen?',
              '¿Puede elegírmelas?',
              'Pode escolhê-las para mim?',
              'Può sceglierle per me?'
            ),
            ['Vous pouvez me les ', ' ?'],
            ['choisir']
          ),
        ],
      },
      {
        title: 'Acheter des légumes pour une soupe',
        wordBank: ['de saison', 'au kilo', 'carte'],
        turns: [
          gap(
            client,
            t(
              'Les carottes sont-elles de saison ?',
              'Are the carrots in season?',
              'Морковь сейчас сезонная?',
              'Haben Karotten gerade Saison?',
              '¿Las zanahorias son de temporada?',
              'As cenouras são da época?',
              'Le carote sono di stagione?'
            ),
            ['Les carottes sont-elles ', ' ?'],
            ['de saison']
          ),
          gap(
            seller,
            t(
              'Oui, elles sont à deux euros au kilo.',
              'Yes, they’re two euros per kilo.',
              'Да, они стоят два евро за килограмм.',
              'Ja, sie kosten zwei Euro pro Kilo.',
              'Sí, están a dos euros el kilo.',
              'Sim, custam dois euros ao quilo.',
              'Sì, costano due euro al chilo.'
            ),
            ['Oui, elles sont à deux euros ', '.'],
            ['au kilo']
          ),
          gap(
            client,
            t(
              'Je prends un kilo. Je peux payer par carte ?',
              'I’ll take a kilo. Can I pay by card?',
              'Возьму килограмм. Можно оплатить картой?',
              'Ich nehme ein Kilo. Kann ich mit Karte bezahlen?',
              'Me llevo un kilo. ¿Puedo pagar con tarjeta?',
              'Levo um quilo. Posso pagar com cartão?',
              'Prendo un chilo. Posso pagare con la carta?'
            ),
            ['Je prends un kilo. Je peux payer par ', ' ?'],
            ['carte']
          ),
        ],
      },
    ],
  },
  {
    situations: [
      {
        level: 'A1',
        context: t(
          'Vous faites vos achats de fruits et légumes le matin.',
          'You are buying fruit and vegetables in the morning.',
          'Вы покупаете овощи и фрукты утром.',
          'Sie kaufen morgens Obst und Gemüse ein.',
          'Compra fruta y verdura por la mañana.',
          'Compra fruta e legumes de manhã.',
          'Compra frutta e verdura al mattino.'
        ),
        task: t(
          'Demandez une botte, une barquette et une livre de fruits.',
          'Ask for a bunch, a punnet and half a kilo of fruit.',
          'Попросите пучок, лоток и полкило фруктов.',
          'Bitten Sie um einen Bund, eine Schale und ein halbes Kilo Obst.',
          'Pida un manojo, una bandeja y medio kilo de fruta.',
          'Peça um molho, uma cuvete e meio quilo de fruta.',
          'Chieda un mazzo, una vaschetta e mezzo chilo di frutta.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Vous préparez un guacamole ce soir et un autre vendredi.',
          'You’re making guacamole tonight and again on Friday.',
          'Вы приготовите гуакамоле сегодня и в пятницу.',
          'Sie machen heute Abend und am Freitag Guacamole.',
          'Prepara guacamole esta noche y el viernes.',
          'Vai fazer guacamole esta noite e na sexta-feira.',
          'Prepara il guacamole stasera e venerdì.'
        ),
        task: t(
          'Demandez deux avocats mûrs et deux encore fermes.',
          'Ask for two ripe avocados and two still firm.',
          'Попросите два спелых и два ещё твёрдых авокадо.',
          'Bitten Sie um zwei reife und zwei noch feste Avocados.',
          'Pida dos aguacates maduros y dos todavía firmes.',
          'Peça dois abacates maduros e dois ainda firmes.',
          'Chieda due avocado maturi e due ancora sodi.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Vous souhaitez cuisiner avec des légumes de la région.',
          'You want to cook with vegetables grown locally.',
          'Вы хотите приготовить блюдо из местных овощей.',
          'Sie möchten mit regionalem Gemüse kochen.',
          'Quiere cocinar con verduras de la región.',
          'Quer cozinhar com legumes da região.',
          'Vuole cucinare con verdure della zona.'
        ),
        task: t(
          'Demandez quels produits sont de saison et leur provenance.',
          'Ask which products are in season and where they come from.',
          'Спросите, какие продукты сезонные и откуда они.',
          'Fragen Sie, welche Produkte Saison haben und woher sie kommen.',
          'Pregunte qué productos son de temporada y de dónde vienen.',
          'Pergunte que produtos são da época e de onde vêm.',
          'Chieda quali prodotti sono di stagione e da dove vengono.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Vous avez besoin d’un demi-kilo de pêches.',
          'You need half a kilo of peaches.',
          'Вам нужно полкило персиков.',
          'Sie brauchen ein halbes Kilo Pfirsiche.',
          'Necesita medio kilo de melocotones.',
          'Precisa de meio quilo de pêssegos.',
          'Ha bisogno di mezzo chilo di pesche.'
        ),
        task: t(
          'Vérifiez le prix et demandez une quantité plus petite si nécessaire.',
          'Check the price and ask for a smaller quantity if necessary.',
          'Уточните цену и при необходимости попросите уменьшить вес.',
          'Prüfen Sie den Preis und bitten Sie bei Bedarf um eine kleinere Menge.',
          'Compruebe el precio y pida menos cantidad si es necesario.',
          'Confirme o preço e peça uma quantidade menor se necessário.',
          'Controlli il prezzo e chieda una quantità minore se necessario.'
        ),
      },
      {
        level: 'A1',
        context: t(
          'Il ne reste plus de courgettes.',
          'There are no courgettes left.',
          'Кабачки закончились.',
          'Es sind keine Zucchini mehr da.',
          'Ya no quedan calabacines.',
          'Já não há curgetes.',
          'Non ci sono più zucchine.'
        ),
        task: t(
          'Choisissez un autre légume et payez par carte.',
          'Choose another vegetable and pay by card.',
          'Выберите другой овощ и заплатите картой.',
          'Wählen Sie anderes Gemüse und zahlen Sie mit Karte.',
          'Elija otra verdura y pague con tarjeta.',
          'Escolha outro legume e pague com cartão.',
          'Scelga un altro ortaggio e paghi con la carta.'
        ),
      },
    ],
    examples: [
      'Je vais chez le primeur.',
      'Les pêches sont très bonnes en été.',
      'Cet avocat est bien mûr.',
      'Je prends deux courgettes.',
      'Un poivron rouge, s’il vous plaît.',
      'Une botte de radis, s’il vous plaît.',
      'Combien coûte cette barquette de fraises ?',
      'Un kilo de pommes, s’il vous plaît.',
      'Je voudrais une livre de cerises.',
      'Les melons sont vendus à la pièce.',
      'C’est trois euros au kilo.',
      'Quels fruits sont de saison ?',
      'Ce sont des pommes locales.',
      'Les poires sont bien mûres.',
      'Les avocats sont encore fermes.',
      'Vous pouvez peser les tomates ?',
      'Un peu moins, s’il vous plaît.',
      'Quelle est la provenance des tomates ?',
    ],
    questions: [
      {
        title: 'Des avocats pour deux jours différents',
        question: 'Quand les avocats encore fermes seront-ils mûrs ?',
        options: ['Ce soir', 'Dans deux ou trois jours', 'Dans deux semaines'],
        answerIndex: 1,
      },
      {
        title: 'Changer un produit et régler',
        question: 'Combien coûtent les trois poivrons ?',
        options: ['Un euro', 'Six euros', 'Trois euros'],
        answerIndex: 2,
      },
    ],
    dictation: { title: 'Prendre les bonnes quantités', index: 1 },
    conversation: {
      goal: t(
        'Achetez des fruits mûrs pour le dessert de ce soir avec un budget de 5 €.',
        'Buy ripe fruit for tonight’s dessert with a budget of €5.',
        'Купите спелые фрукты для сегодняшнего десерта в пределах 5 евро.',
        'Kaufen Sie reifes Obst für den Nachtisch heute Abend mit einem Budget von 5 €.',
        'Compre fruta madura para el postre de esta noche con un presupuesto de 5 €.',
        'Compre fruta madura para a sobremesa desta noite com um orçamento de 5 €.',
        'Compri frutta matura per il dessert di stasera con un budget di 5 €.'
      ),
      start: {
        prompt:
          'Bonjour ! Les fraises bien mûres coûtent 3 € la barquette, les pêches mûres 4 € le kilo et les poires encore fermes 2 € le kilo. Qu’est-ce que je vous sers ?',
        replies: [
          {
            text: 'Une barquette de fraises, s’il vous plaît.',
            kind: 'continue',
            next: {
              prompt: 'Très bien, trois euros. Et avec ceci ?',
              replies: [
                {
                  text: 'Une livre de pêches aussi.',
                  kind: 'finish',
                  response: 'Ça fait exactement cinq euros. Bon dessert !',
                },
                {
                  text: 'Ce sera tout, merci.',
                  kind: 'finish',
                  response: 'Trois euros, merci et bonne journée !',
                },
                {
                  text: 'Un kilo de pêches aussi.',
                  kind: 'retry',
                  response:
                    'Cela ferait sept euros. Une livre de pêches coûte deux euros seulement.',
                },
              ],
            },
          },
          {
            text: 'Un kilo de pêches mûres, s’il vous plaît.',
            kind: 'continue',
            next: {
              prompt: 'Ça fait quatre euros. Vous voulez autre chose ?',
              replies: [
                {
                  text: 'Non, ce sera tout. Je paie par carte.',
                  kind: 'finish',
                  response: 'Voilà vos pêches. Bon appétit !',
                },
                {
                  text: 'Une autre livre de pêches.',
                  kind: 'retry',
                  response: 'Cela ferait six euros, au-delà de votre budget.',
                },
              ],
            },
          },
          {
            text: 'Un kilo de poires, s’il vous plaît.',
            kind: 'retry',
            response:
              'Elles sont encore fermes : pour ce soir, choisissez plutôt les pêches ou les fraises.',
          },
        ],
      },
    },
  }
);
