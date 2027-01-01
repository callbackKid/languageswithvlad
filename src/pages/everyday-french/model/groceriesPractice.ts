import { lessonText, withFrenchPractice } from './frenchPractice';
import type { EverydayLesson } from './types';

export const withGroceriesPractice = (lesson: EverydayLesson) =>
  withFrenchPractice(lesson, {
    situations: [
      {
        level: 'A1',
        context: lessonText(
          'Vous achetez le petit-déjeuner à la boulangerie.',
          'You buy breakfast at the bakery.',
          'Вы покупаете завтрак в пекарне.',
          'Sie kaufen Ihr Frühstück in der Bäckerei.',
          'Compra el desayuno en la panadería.',
          'Compra o pequeno-almoço na padaria.',
          'Compra la colazione in panetteria.'
        ),
        task: lessonText(
          'Achetez deux pains au chocolat et demandez le prix.',
          'Buy two pains au chocolat and ask the price.',
          'Купите две шоколадные слойки и спросите цену.',
          'Kaufen Sie zwei Schokocroissants und fragen Sie nach dem Preis.',
          'Compre dos napolitanas de chocolate y pregunte el precio.',
          'Compre dois pães de chocolate e pergunte o preço.',
          'Compri due pain au chocolat e chieda il prezzo.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Vous préparez une salade de fruits pour ce soir.',
          'You are preparing fruit salad for tonight.',
          'Вы готовите фруктовый салат на вечер.',
          'Sie bereiten einen Obstsalat für heute Abend vor.',
          'Prepara una macedonia para esta noche.',
          'Está a preparar uma salada de fruta para esta noite.',
          'Prepara una macedonia per stasera.'
        ),
        task: lessonText(
          'Demandez si les poires sont mûres et achetez-en un kilo.',
          'Ask whether the pears are ripe and buy a kilo.',
          'Спросите, спелые ли груши, и купите килограмм.',
          'Fragen Sie, ob die Birnen reif sind, und kaufen Sie ein Kilo.',
          'Pregunte si las peras están maduras y compre un kilo.',
          'Pergunte se as peras estão maduras e compre um quilo.',
          'Chieda se le pere sono mature e ne compri un chilo.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Vous choisissez du fromage pour le dîner.',
          'You are choosing cheese for dinner.',
          'Вы выбираете сыр на ужин.',
          'Sie wählen Käse fürs Abendessen.',
          'Está eligiendo queso para cenar.',
          'Está a escolher queijo para o jantar.',
          'Sceglie il formaggio per cena.'
        ),
        task: lessonText(
          'Demandez 150 grammes de comté et un fromage de chèvre.',
          'Ask for 150 grams of Comté and some goat cheese.',
          'Попросите 150 граммов комте и козий сыр.',
          'Bitten Sie um 150 Gramm Comté und Ziegenkäse.',
          'Pida 150 gramos de comté y queso de cabra.',
          'Peça 150 gramas de comté e queijo de cabra.',
          'Chieda 150 grammi di comté e del formaggio di capra.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous ne trouvez pas un produit dans le magasin.',
          'You cannot find an item in the shop.',
          'Вы не можете найти товар в магазине.',
          'Sie finden ein Produkt im Laden nicht.',
          'No encuentra un producto en la tienda.',
          'Não encontra um produto na loja.',
          'Non trova un prodotto nel negozio.'
        ),
        task: lessonText(
          'Demandez où se trouvent le lait et les œufs.',
          'Ask where the milk and eggs are.',
          'Спросите, где молоко и яйца.',
          'Fragen Sie, wo Milch und Eier sind.',
          'Pregunte dónde están la leche y los huevos.',
          'Pergunte onde estão o leite e os ovos.',
          'Chieda dove sono il latte e le uova.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous arrivez à la caisse et vous n’avez pas de sac.',
          'You reach the checkout and have no bag.',
          'Вы подошли к кассе без пакета.',
          'Sie kommen ohne Tasche zur Kasse.',
          'Llega a la caja sin bolsa.',
          'Chega à caixa sem saco.',
          'Arriva alla cassa senza borsa.'
        ),
        task: lessonText(
          'Demandez un sac, payez en espèces et prenez le ticket.',
          'Ask for a bag, pay in cash and take the receipt.',
          'Попросите пакет, оплатите наличными и возьмите чек.',
          'Bitten Sie um eine Tasche, zahlen Sie bar und nehmen Sie den Kassenbon.',
          'Pida una bolsa, pague en efectivo y coja el recibo.',
          'Peça um saco, pague em dinheiro e leve o talão.',
          'Chieda un sacchetto, paghi in contanti e prenda lo scontrino.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Le prix affiché et le prix en caisse sont différents.',
          'The shelf and checkout prices differ.',
          'Цена на полке и на кассе различается.',
          'Regalpreis und Kassenpreis stimmen nicht überein.',
          'El precio del estante y el de caja son distintos.',
          'O preço da prateleira e o da caixa são diferentes.',
          'Il prezzo sullo scaffale e alla cassa è diverso.'
        ),
        task: lessonText(
          'Le paquet de riz coûte 3 € en rayon, mais 4 € en caisse. Demandez de vérifier.',
          'Rice costs €3 on the shelf but €4 at checkout. Ask for a price check.',
          'Рис стоит на полке 3 €, а на кассе 4 €. Попросите проверить.',
          'Der Reis kostet im Regal 3 €, an der Kasse aber 4 €. Bitten Sie um Überprüfung.',
          'El arroz cuesta 3 € en el estante y 4 € en caja. Pida comprobarlo.',
          'O arroz custa 3 € na prateleira e 4 € na caixa. Peça para verificar.',
          'Il riso costa 3 € sullo scaffale e 4 € alla cassa. Chieda di verificare.'
        ),
      },
    ],
    examples: [
      'Je vais à la boulangerie.',
      'Il y a une épicerie près de chez moi.',
      'Où est le rayon des pâtes ?',
      'Je prends un panier.',
      'Une baguette, s’il vous plaît.',
      'Un kilo de tomates.',
      'Un morceau de comté.',
      'Une barquette de fraises.',
      'Une bouteille de lait.',
      'Les pêches sont bien mûres.',
      'Ce sont des pommes locales.',
      'Le café est en promotion.',
      'Vérifiez la date de péremption.',
      'Vous avez un sac réutilisable ?',
      'Je passe à la caisse.',
      'Je voudrais le ticket de caisse.',
      'Vous avez la carte de fidélité ?',
      'Ce sera tout, merci.',
    ],
    questions: [
      {
        title: 'À la boulangerie',
        question: 'Qu’achète le client avec sa baguette ?',
        options: ['Deux croissants', 'Un café', 'Un pain au chocolat'],
        answerIndex: 0,
      },
      {
        title: 'Passer à la caisse',
        question: 'Comment le client paie-t-il ?',
        options: ['En espèces', 'Par carte', 'Par chèque'],
        answerIndex: 1,
      },
    ],
    dictation: { title: 'Au marché des fruits et légumes', index: 5 },
    conversation: {
      goal: lessonText(
        'Achetez du pain et de quoi manger au petit-déjeuner. Respectez un budget de 5 €.',
        'Buy bread and something for breakfast. Stay within €5.',
        'Купите хлеб и что-нибудь на завтрак. Бюджет 5 €.',
        'Kaufen Sie Brot und etwas zum Frühstück. Ihr Budget beträgt 5 €.',
        'Compre pan y algo para desayunar. Tiene un presupuesto de 5 €.',
        'Compre pão e algo para o pequeno-almoço. O orçamento é de 5 €.',
        'Compri pane e qualcosa per colazione. Ha 5 € di budget.'
      ),
      start: {
        prompt:
          'Bonjour ! Une baguette coûte 1,20 €, un croissant 1,30 € et un pain au chocolat 1,50 €. Qu’est-ce que je vous sers ?',
        replies: [
          {
            text: 'Une baguette et deux croissants, s’il vous plaît.',
            kind: 'continue',
            next: {
              prompt: 'Ça fait 3,80 €. Autre chose ?',
              replies: [
                {
                  text: 'Non, ce sera tout. Je paie par carte.',
                  kind: 'finish',
                  response: 'Très bien, merci et bonne journée !',
                },
                {
                  text: 'Une deuxième baguette, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Ça fait exactement cinq euros, merci !',
                },
                {
                  text: 'Trois pains au chocolat aussi.',
                  kind: 'retry',
                  response: 'Cela ferait 8,30 €. Vous avez un budget de cinq euros, non ?',
                },
              ],
            },
          },
          {
            text: 'Une baguette et un pain au chocolat, merci.',
            kind: 'continue',
            next: {
              prompt: 'Ça fait 2,70 €. Et avec ceci ?',
              replies: [
                {
                  text: 'Un croissant aussi, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Très bien, ça fait quatre euros.',
                },
                {
                  text: 'Ce sera tout, merci.',
                  kind: 'finish',
                  response: 'Voilà, bonne journée !',
                },
                {
                  text: 'Deux pains au chocolat de plus.',
                  kind: 'retry',
                  response: 'Cela ferait 5,70 €. Vous pouvez choisir autre chose.',
                },
              ],
            },
          },
          {
            text: 'Une baguette et quatre croissants.',
            kind: 'retry',
            response: 'Ça ferait 6,40 €. Vous souhaitez en prendre moins ?',
          },
        ],
      },
    },
  });
