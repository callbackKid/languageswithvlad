import { lessonText, withFrenchPractice } from './frenchPractice';
import type { EverydayLesson } from './types';

export const withDrinksPractice = (lesson: EverydayLesson) =>
  withFrenchPractice(lesson, {
    situations: [
      {
        level: 'A1',
        context: lessonText(
          'Vous êtes pressé avant de prendre le bus.',
          'You are in a hurry before catching the bus.',
          'Вы спешите на автобус.',
          'Sie haben es eilig, den Bus zu erreichen.',
          'Tiene prisa para coger el autobús.',
          'Tem pressa para apanhar o autocarro.',
          'Ha fretta di prendere l’autobus.'
        ),
        task: lessonText(
          'Commandez un café crème à emporter et payez en espèces.',
          'Order a takeaway coffee with milk and pay in cash.',
          'Закажите кофе с молоком с собой и заплатите наличными.',
          'Bestellen Sie einen Milchkaffee zum Mitnehmen und zahlen Sie bar.',
          'Pida un café con leche para llevar y pague en efectivo.',
          'Peça um café com leite para levar e pague em dinheiro.',
          'Ordini un caffè con latte da asporto e paghi in contanti.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Deux amis se retrouvent en terrasse.',
          'Two friends meet on a terrace.',
          'Двое друзей встретились на террасе.',
          'Zwei Freunde treffen sich auf einer Terrasse.',
          'Dos amigos se encuentran en una terraza.',
          'Dois amigos encontram-se numa esplanada.',
          'Due amici si incontrano in terrazza.'
        ),
        task: lessonText(
          'Demandez deux boissons différentes et de l’eau.',
          'Ask for two different drinks and water.',
          'Попросите два разных напитка и воду.',
          'Bestellen Sie zwei verschiedene Getränke und Wasser.',
          'Pida dos bebidas distintas y agua.',
          'Peça duas bebidas diferentes e água.',
          'Chieda due bevande diverse e dell’acqua.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Le serveur vous apporte la mauvaise boisson.',
          'The waiter brings the wrong drink.',
          'Официант приносит не тот напиток.',
          'Der Kellner bringt das falsche Getränk.',
          'El camarero trae la bebida equivocada.',
          'O empregado traz a bebida errada.',
          'Il cameriere porta la bevanda sbagliata.'
        ),
        task: lessonText(
          'Vous avez demandé un jus de pomme, mais on vous apporte un jus d’orange. Faites corriger la commande.',
          'You ordered apple juice but got orange juice. Ask for the correct drink.',
          'Вы заказали яблочный сок, а получили апельсиновый. Попросите заменить.',
          'Sie haben Apfelsaft bestellt, aber Orangensaft bekommen. Bitten Sie um das richtige Getränk.',
          'Pidió zumo de manzana, pero le traen zumo de naranja. Pida que lo cambien.',
          'Pediu sumo de maçã, mas trazem-lhe sumo de laranja. Peça a troca.',
          'Ha ordinato succo di mela, ma le portano succo d’arancia. Chieda di cambiarlo.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Votre boisson chaude est déjà presque froide.',
          'Your hot drink is already almost cold.',
          'Ваш горячий напиток уже почти холодный.',
          'Ihr Heißgetränk ist schon fast kalt.',
          'Su bebida caliente está casi fría.',
          'A sua bebida quente já está quase fria.',
          'La sua bevanda calda è già quasi fredda.'
        ),
        task: lessonText(
          'Votre thé est froid. Demandez poliment un nouveau thé.',
          'Your tea is cold. Politely ask for a new one.',
          'Ваш чай холодный. Вежливо попросите другой.',
          'Ihr Tee ist kalt. Bitten Sie höflich um einen neuen.',
          'Su té está frío. Pida otro con educación.',
          'O seu chá está frio. Peça outro educadamente.',
          'Il suo tè è freddo. Ne chieda un altro con cortesia.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous avez terminé et vous souhaitez payer.',
          'You have finished and want to pay.',
          'Вы закончили и хотите оплатить.',
          'Sie sind fertig und möchten bezahlen.',
          'Ha terminado y quiere pagar.',
          'Já terminou e quer pagar.',
          'Ha finito e vuole pagare.'
        ),
        task: lessonText(
          'Demandez l’addition et proposez de payer par carte.',
          'Ask for the bill and offer to pay by card.',
          'Попросите счёт и предложите оплатить картой.',
          'Bitten Sie um die Rechnung und bieten Sie Kartenzahlung an.',
          'Pida la cuenta y proponga pagar con tarjeta.',
          'Peça a conta e proponha pagar com cartão.',
          'Chieda il conto e proponga di pagare con carta.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Vous voulez une boisson sans alcool.',
          'You want an alcohol-free drink.',
          'Вы хотите безалкогольный напиток.',
          'Sie möchten ein alkoholfreies Getränk.',
          'Quiere una bebida sin alcohol.',
          'Quer uma bebida sem álcool.',
          'Vuole una bevanda analcolica.'
        ),
        task: lessonText(
          'Demandez s’il y a du jus de tomate.',
          'Ask whether tomato juice is available.',
          'Спросите, есть ли томатный сок.',
          'Fragen Sie, ob es Tomatensaft gibt.',
          'Pregunte si tienen zumo de tomate.',
          'Pergunte se há sumo de tomate.',
          'Chieda se c’è succo di pomodoro.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Votre premier choix n’est pas disponible.',
          'Your first choice is unavailable.',
          'Вашего первого выбора нет в наличии.',
          'Ihre erste Wahl ist nicht verfügbar.',
          'Su primera opción no está disponible.',
          'A sua primeira escolha não está disponível.',
          'La sua prima scelta non è disponibile.'
        ),
        task: lessonText(
          'Il n’y a plus de bière sans alcool. Trouvez une autre boisson sans alcool.',
          'There is no alcohol-free beer left. Find another alcohol-free drink.',
          'Безалкогольного пива нет. Выберите другой безалкогольный напиток.',
          'Es gibt kein alkoholfreies Bier mehr. Finden Sie ein anderes alkoholfreies Getränk.',
          'No queda cerveza sin alcohol. Busque otra bebida sin alcohol.',
          'Já não há cerveja sem álcool. Escolha outra bebida sem álcool.',
          'Non c’è più birra analcolica. Scelga un’altra bevanda analcolica.'
        ),
      },
    ],
    examples: [
      'Je voudrais un expresso, s’il vous plaît.',
      'Un allongé, merci.',
      'Je prends un café crème.',
      'À emporter, je suis pressé.',
      'Vous avez de la bière pression ?',
      'Un demi, s’il vous plaît.',
      'Je préfère une blonde.',
      'Vous avez une bière sans alcool ?',
      'Une carafe d’eau, s’il vous plaît.',
      'Mon café est tiède.',
      'L’addition, s’il vous plaît.',
      'Je paie par carte.',
    ],
    questions: [
      {
        title: 'Un café à emporter',
        question: 'Combien coûte le café ?',
        options: ['2,80 €', '3,20 €', '4 €'],
        answerIndex: 0,
      },
      {
        title: 'Ce n’est pas la bonne commande',
        question: 'Quelle boisson le client voulait-il ?',
        options: ['Une pinte', 'Un verre d’eau', 'Un demi'],
        answerIndex: 2,
      },
    ],
    dictation: { title: 'Demander l’addition et payer séparément', index: 0 },
    conversation: {
      goal: lessonText(
        'Vous souhaitez une boisson sans alcool. Trouvez une solution et terminez votre commande.',
        'You want an alcohol-free drink. Find an alternative and finish your order.',
        'Вы хотите безалкогольный напиток. Найдите вариант и завершите заказ.',
        'Sie möchten ein alkoholfreies Getränk. Finden Sie eine Alternative und schließen Sie die Bestellung ab.',
        'Quiere una bebida sin alcohol. Encuentre una alternativa y termine el pedido.',
        'Quer uma bebida sem álcool. Encontre uma alternativa e conclua o pedido.',
        'Vuole una bevanda analcolica. Trovi un’alternativa e completi l’ordine.'
      ),
      start: {
        prompt:
          'Bonjour ! Désolé, nous n’avons plus de bière sans alcool. Nous avons du jus de pomme et de l’eau gazeuse.',
        replies: [
          {
            text: 'Je vais prendre un jus de pomme, merci.',
            kind: 'continue',
            next: {
              prompt: 'Très bien. Un petit ou un grand verre ?',
              replies: [
                {
                  text: 'Un grand verre, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Voilà, bonne dégustation !',
                },
                {
                  text: 'Un petit verre, merci.',
                  kind: 'finish',
                  response: 'Très bien, je vous apporte ça.',
                },
                {
                  text: 'Deux euros.',
                  kind: 'retry',
                  response: 'Je vous demande la taille du verre.',
                },
              ],
            },
          },
          {
            text: 'De l’eau gazeuse, alors.',
            kind: 'continue',
            next: {
              prompt: 'Une petite bouteille ou une grande ?',
              replies: [
                {
                  text: 'Une petite bouteille, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Bien sûr, voilà !',
                },
                { text: 'Une grande, merci.', kind: 'finish', response: 'Très bien !' },
                {
                  text: 'Une bière blonde.',
                  kind: 'retry',
                  response: 'Vous voulez toujours une boisson sans alcool ?',
                },
              ],
            },
          },
          {
            text: 'Une bière blonde, alors.',
            kind: 'retry',
            response: 'Attention, elle contient de l’alcool. Vous souhaitez autre chose ?',
          },
        ],
      },
    },
  });
