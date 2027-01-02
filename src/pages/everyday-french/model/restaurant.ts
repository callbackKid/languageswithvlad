import { RESTAURANT_PATH } from '@/shared/config';

import { lessonText, withFrenchPractice } from './frenchPractice';
import type {
  EverydayDialogueTurn,
  EverydayGapTurn,
  EverydayLesson,
  EverydayWord,
  LessonText,
} from './types';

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
const turn = (
  who: string,
  ...translation: Parameters<typeof lessonText>
): EverydayDialogueTurn => ({ who, text: translation[0], translation: lessonText(...translation) });
const gap = (
  who: string,
  segments: readonly string[],
  answers: readonly string[],
  ...translation: Parameters<typeof lessonText>
): EverydayGapTurn => ({ who, segments, answers, translation: lessonText(...translation) });

export const RESTAURANT_LESSON: EverydayLesson = withFrenchPractice(
  {
    id: 'restaurant',
    path: RESTAURANT_PATH,
    eyebrow: 'Restaurant · A1–A2',
    title: 'Au restaurant',
    cardSummary:
      'Réserver une table, choisir un plat, préciser ses préférences et demander l’addition.',
    intro: lessonText(
      'De la réservation à l’addition : commandez un repas, posez des questions sur les plats et réglez un problème avec votre commande.',
      'From booking to the bill: order a meal, ask about dishes and resolve a problem with your order.',
      'От бронирования столика до оплаты: закажите еду, уточните состав блюд и решите проблему с заказом.',
      'Von der Reservierung bis zur Rechnung: Bestellen Sie ein Essen, fragen Sie nach Gerichten und klären Sie ein Problem mit Ihrer Bestellung.',
      'De la reserva a la cuenta: pida comida, pregunte por los platos y resuelva un problema con su pedido.',
      'Da reserva à conta: peça uma refeição, pergunte sobre os pratos e resolva um problema com o pedido.',
      'Dalla prenotazione al conto: ordini da mangiare, chieda informazioni sui piatti e risolva un problema con l’ordinazione.'
    ),
    dialoguesTitle: 'Cinq situations pour s’entraîner',
    words: [
      word(
        'Réserver une table',
        lessonText(
          'Demander une table à l’avance.',
          'Arrange a table in advance.',
          'Забронировать столик заранее.',
          'Einen Tisch im Voraus buchen.',
          'Pedir una mesa con antelación.',
          'Marcar uma mesa com antecedência.',
          'Prenotare un tavolo in anticipo.'
        ),
        'Book a table',
        'Забронировать столик',
        'Einen Tisch reservieren',
        'Reservar una mesa',
        'Reservar uma mesa',
        'Prenotare un tavolo'
      ),
      word(
        'Une table pour deux',
        lessonText(
          'Une place au restaurant pour deux personnes.',
          'A restaurant table for two people.',
          'Столик в ресторане на двоих.',
          'Ein Restauranttisch für zwei Personen.',
          'Una mesa de restaurante para dos personas.',
          'Uma mesa de restaurante para duas pessoas.',
          'Un tavolo al ristorante per due persone.'
        ),
        'A table for two',
        'Столик на двоих',
        'Ein Tisch für zwei',
        'Una mesa para dos',
        'Uma mesa para dois',
        'Un tavolo per due'
      ),
      word(
        'La carte',
        lessonText(
          'La liste des plats et de leurs prix.',
          'The list of dishes and prices.',
          'Список блюд и цен.',
          'Die Liste der Gerichte und Preise.',
          'La lista de platos y precios.',
          'A lista dos pratos e dos preços.',
          'L’elenco dei piatti e dei prezzi.'
        ),
        'The menu',
        'Меню (список блюд)',
        'Die Speisekarte',
        'La carta',
        'A ementa',
        'Il menù'
      ),
      word(
        'Le menu / la formule',
        lessonText(
          'Un ensemble de plats proposé à un prix fixé.',
          'A set of courses offered at a fixed price.',
          'Набор блюд по фиксированной цене.',
          'Mehrere Gänge zu einem Festpreis.',
          'Conjunto de platos ofrecidos a un precio fijo.',
          'Conjunto de pratos a um preço fixo.',
          'Più portate a un prezzo fisso.'
        ),
        'Set menu / meal deal',
        'Комплексное меню / набор блюд',
        'Das Menü / Angebot',
        'El menú del día / menú cerrado',
        'O menu / a fórmula',
        'Il menù fisso'
      ),
      word(
        'L’entrée',
        lessonText(
          'Le premier petit plat du repas.',
          'The first small course of a meal.',
          'Первое небольшое блюдо перед основным.',
          'Der erste kleine Gang einer Mahlzeit.',
          'El primer plato pequeño de la comida.',
          'O primeiro prato, geralmente pequeno.',
          'La prima piccola portata del pasto.'
        ),
        'Starter',
        'Закуска',
        'Die Vorspeise',
        'El entrante',
        'A entrada',
        'L’antipasto'
      ),
      word(
        'Le plat principal',
        lessonText(
          'Le plat le plus important du repas.',
          'The main course of the meal.',
          'Главное блюдо обеда или ужина.',
          'Der Hauptgang einer Mahlzeit.',
          'El plato más importante de la comida.',
          'O prato mais importante da refeição.',
          'La portata principale del pasto.'
        ),
        'Main course',
        'Основное блюдо',
        'Das Hauptgericht',
        'El plato principal',
        'O prato principal',
        'Il piatto principale'
      ),
      word(
        'Le plat du jour',
        lessonText(
          'Le plat spécial préparé pour aujourd’hui.',
          'The special dish prepared for today.',
          'Специальное блюдо, приготовленное сегодня.',
          'Das besondere Gericht des Tages.',
          'El plato especial preparado para hoy.',
          'O prato especial preparado para hoje.',
          'Il piatto speciale preparato per oggi.'
        ),
        'Dish of the day',
        'Блюдо дня',
        'Das Tagesgericht',
        'El plato del día',
        'O prato do dia',
        'Il piatto del giorno'
      ),
      word(
        'Le dessert',
        lessonText(
          'Un plat souvent sucré, à la fin du repas.',
          'A usually sweet dish at the end of the meal.',
          'Обычно сладкое блюдо в конце трапезы.',
          'Eine meist süße Speise zum Abschluss.',
          'Un plato normalmente dulce al final de la comida.',
          'Um prato geralmente doce no fim da refeição.',
          'Una portata di solito dolce alla fine del pasto.'
        ),
        'Dessert',
        'Десерт',
        'Der Nachtisch',
        'El postre',
        'A sobremesa',
        'Il dolce'
      ),
      word(
        'L’accompagnement',
        lessonText(
          'Ce qui est servi avec le plat principal : riz, légumes, frites…',
          'A side served with the main course: rice, vegetables, chips…',
          'Гарнир к основному блюду: рис, овощи, картофель фри…',
          'Die Beilage zum Hauptgericht: Reis, Gemüse, Pommes…',
          'Lo que acompaña al plato principal: arroz, verduras, patatas fritas…',
          'O que acompanha o prato principal: arroz, legumes, batatas fritas…',
          'Ciò che accompagna il piatto principale: riso, verdure, patatine…'
        ),
        'Side dish',
        'Гарнир',
        'Die Beilage',
        'La guarnición',
        'O acompanhamento',
        'Il contorno'
      ),
      word(
        'La cuisson',
        lessonText(
          'La façon dont la viande est cuite : saignante, à point ou bien cuite.',
          'How meat is cooked: rare, medium or well done.',
          'Степень прожарки мяса: с кровью, средняя или полная.',
          'Wie das Fleisch gegart ist: blutig, medium oder durch.',
          'El punto de la carne: poco hecha, al punto o bien hecha.',
          'O ponto da carne: malpassada, no ponto ou bem-passada.',
          'Il grado di cottura della carne: al sangue, media o ben cotta.'
        ),
        'Degree of cooking / doneness',
        'Степень прожарки',
        'Der Gargrad',
        'El punto de cocción',
        'O ponto de cozedura',
        'Il grado di cottura'
      ),
      word(
        'Sans viande',
        lessonText(
          'Un plat qui ne contient pas de viande.',
          'A dish containing no meat.',
          'Блюдо без мяса.',
          'Ein Gericht ohne Fleisch.',
          'Un plato que no lleva carne.',
          'Um prato que não leva carne.',
          'Un piatto che non contiene carne.'
        ),
        'Without meat',
        'Без мяса',
        'Ohne Fleisch',
        'Sin carne',
        'Sem carne',
        'Senza carne'
      ),
      word(
        'Les ingrédients',
        lessonText(
          'Les produits utilisés pour préparer un plat.',
          'The foods used to prepare a dish.',
          'Продукты, из которых готовят блюдо.',
          'Die Zutaten, aus denen ein Gericht zubereitet wird.',
          'Los alimentos que se usan para preparar un plato.',
          'Os produtos usados para preparar um prato.',
          'Gli alimenti usati per preparare un piatto.'
        ),
        'Ingredients',
        'Ингредиенты',
        'Die Zutaten',
        'Los ingredientes',
        'Os ingredientes',
        'Gli ingredienti'
      ),
      word(
        'Une allergie',
        lessonText(
          'Une réaction du corps à une substance ou à un aliment.',
          'A bodily reaction to a substance or food.',
          'Реакция организма на вещество или продукт.',
          'Eine Reaktion des Körpers auf einen Stoff oder ein Lebensmittel.',
          'Una reacción del cuerpo a una sustancia o alimento.',
          'Uma reação do corpo a uma substância ou alimento.',
          'Una reazione del corpo a una sostanza o alimento.'
        ),
        'An allergy',
        'Аллергия',
        'Eine Allergie',
        'Una alergia',
        'Uma alergia',
        'Un’allergia'
      ),
      word(
        'Une carafe d’eau',
        lessonText(
          'Un récipient d’eau à poser sur la table.',
          'A jug of water for the table.',
          'Графин воды для стола.',
          'Eine Karaffe Wasser für den Tisch.',
          'Una jarra de agua para la mesa.',
          'Um jarro de água para a mesa.',
          'Una caraffa d’acqua per il tavolo.'
        ),
        'A jug of water',
        'Графин воды',
        'Eine Karaffe Wasser',
        'Una jarra de agua',
        'Um jarro de água',
        'Una caraffa d’acqua'
      ),
      word(
        'La commande',
        lessonText(
          'Les plats et les boissons que le client demande.',
          'The dishes and drinks the customer requests.',
          'Блюда и напитки, которые заказывает клиент.',
          'Die Speisen und Getränke, die der Gast bestellt.',
          'Los platos y bebidas que pide el cliente.',
          'Os pratos e bebidas que o cliente pede.',
          'I piatti e le bevande che ordina il cliente.'
        ),
        'Order',
        'Заказ',
        'Die Bestellung',
        'El pedido',
        'O pedido',
        'L’ordinazione'
      ),
      word(
        'L’addition',
        lessonText(
          'La somme à payer pour le repas.',
          'The amount due for the meal.',
          'Сумма к оплате за еду.',
          'Der Betrag, der für das Essen zu zahlen ist.',
          'La cantidad que hay que pagar por la comida.',
          'O valor a pagar pela refeição.',
          'L’importo da pagare per il pasto.'
        ),
        'The bill / check',
        'Счёт',
        'Die Rechnung',
        'La cuenta',
        'A conta',
        'Il conto'
      ),
      word(
        'Payer séparément',
        lessonText(
          'Chaque personne paie sa propre part.',
          'Each person pays their own share.',
          'Каждый платит за себя.',
          'Jede Person bezahlt ihren eigenen Anteil.',
          'Cada persona paga su parte.',
          'Cada pessoa paga a sua parte.',
          'Ogni persona paga la propria parte.'
        ),
        'Pay separately',
        'Платить раздельно',
        'Getrennt bezahlen',
        'Pagar por separado',
        'Pagar separadamente',
        'Pagare separatamente'
      ),
      word(
        'Par carte / en espèces',
        lessonText(
          'Avec une carte bancaire / avec des pièces ou des billets.',
          'By bank card / using coins or notes.',
          'Банковской картой / монетами или купюрами.',
          'Mit Bankkarte / mit Münzen oder Scheinen.',
          'Con tarjeta bancaria / con monedas o billetes.',
          'Com cartão bancário / com moedas ou notas.',
          'Con carta bancaria / con monete o banconote.'
        ),
        'By card / in cash',
        'Картой / наличными',
        'Mit Karte / bar',
        'Con tarjeta / en efectivo',
        'Com cartão / em dinheiro',
        'Con carta / in contanti'
      ),
    ],
    phrases: [
      {
        title: 'Réserver et s’installer',
        phrases: [
          'Vous avez une table pour deux ce soir ?',
          'J’ai réservé au nom de Martin.',
          'On peut s’installer en terrasse ?',
          'On peut avoir la carte, s’il vous plaît ?',
        ],
      },
      {
        title: 'Choisir et commander',
        phrases: [
          'Quel est le plat du jour ?',
          'Qu’est-ce que vous me conseillez ?',
          'Je vais prendre le menu à 20 euros.',
          'Pour moi, le poulet avec du riz, s’il vous plaît.',
          'Une carafe d’eau, s’il vous plaît.',
          'À point, s’il vous plaît.',
        ],
      },
      {
        title: 'Préciser ses préférences',
        phrases: [
          'Je ne mange pas de viande.',
          'Est-ce que ce plat contient des noix ?',
          'Je suis allergique aux arachides.',
          'Vous pouvez vérifier auprès de la cuisine ?',
          'Est-ce possible d’avoir la sauce à part ?',
        ],
      },
      {
        title: 'Signaler un problème et payer',
        phrases: [
          'Excusez-moi, ce n’est pas ce que j’ai commandé.',
          'Mon plat est froid.',
          'Vous pouvez le réchauffer, s’il vous plaît ?',
          'L’addition, s’il vous plaît.',
          'On peut payer séparément ?',
          'Je règle par carte.',
        ],
      },
    ],
    dialogues: [
      {
        title: 'Une table pour deux',
        turns: [
          turn(
            'Cliente',
            'Bonsoir, vous avez une table pour deux ?',
            'Good evening, do you have a table for two?',
            'Добрый вечер, у вас есть столик на двоих?',
            'Guten Abend, haben Sie einen Tisch für zwei?',
            'Buenas noches, ¿tienen una mesa para dos?',
            'Boa noite, têm uma mesa para dois?',
            'Buonasera, avete un tavolo per due?'
          ),
          turn(
            'Serveur',
            'Vous avez réservé ?',
            'Do you have a reservation?',
            'Вы бронировали?',
            'Haben Sie reserviert?',
            '¿Han reservado?',
            'Tem reserva?',
            'Avete prenotato?'
          ),
          turn(
            'Cliente',
            'Non, mais une table en terrasse serait parfaite.',
            'No, but a table on the terrace would be perfect.',
            'Нет, но столик на террасе был бы идеальным.',
            'Nein, aber ein Tisch auf der Terrasse wäre ideal.',
            'No, pero una mesa en la terraza sería perfecta.',
            'Não, mas uma mesa na esplanada seria perfeita.',
            'No, ma un tavolo in terrazza sarebbe perfetto.'
          ),
          turn(
            'Serveur',
            'Il reste une table dehors. Suivez-moi, s’il vous plaît.',
            'There’s one table left outside. Follow me, please.',
            'На улице остался один столик. Следуйте за мной, пожалуйста.',
            'Draußen ist noch ein Tisch frei. Folgen Sie mir bitte.',
            'Queda una mesa fuera. Síganme, por favor.',
            'Ainda há uma mesa lá fora. Acompanhem-me, por favor.',
            'È rimasto un tavolo fuori. Seguitemi, per favore.'
          ),
          turn(
            'Cliente',
            'Merci ! On peut avoir la carte ?',
            'Thank you! Could we have the menu?',
            'Спасибо! Можно меню?',
            'Danke! Können wir die Speisekarte bekommen?',
            '¡Gracias! ¿Nos puede traer la carta?',
            'Obrigado! Podemos ver a ementa?',
            'Grazie! Possiamo avere il menù?'
          ),
          turn(
            'Serveur',
            'Bien sûr, je vous l’apporte tout de suite.',
            'Of course, I’ll bring it right away.',
            'Конечно, сейчас принесу.',
            'Natürlich, ich bringe sie sofort.',
            'Claro, se la traigo enseguida.',
            'Claro, trago-a já.',
            'Certo, ve lo porto subito.'
          ),
        ],
      },
      {
        title: 'Choisir le menu',
        turns: [
          turn(
            'Serveuse',
            'Vous avez choisi ?',
            'Are you ready to order?',
            'Вы уже выбрали?',
            'Haben Sie gewählt?',
            '¿Ya han elegido?',
            'Já escolheram?',
            'Avete scelto?'
          ),
          turn(
            'Client',
            'Qu’est-ce qu’il y a dans la formule à vingt euros ?',
            'What comes with the twenty-euro set menu?',
            'Что входит в комплексное меню за двадцать евро?',
            'Was ist im Menü für zwanzig Euro enthalten?',
            '¿Qué incluye el menú de veinte euros?',
            'O que inclui o menu de vinte euros?',
            'Cosa comprende il menù da venti euro?'
          ),
          turn(
            'Serveuse',
            'Une soupe en entrée et le poulet du jour avec des légumes.',
            'Soup as a starter and today’s chicken with vegetables.',
            'Суп на закуску и сегодняшнее блюдо из курицы с овощами.',
            'Eine Suppe als Vorspeise und das Hähnchengericht des Tages mit Gemüse.',
            'Una sopa de entrante y el pollo del día con verduras.',
            'Uma sopa de entrada e o frango do dia com legumes.',
            'Una zuppa come antipasto e il pollo del giorno con verdure.'
          ),
          turn(
            'Client',
            'Parfait, je vais prendre la formule. Le dessert est compris ?',
            'Perfect, I’ll have the set menu. Is dessert included?',
            'Отлично, возьму комплексное меню. Десерт входит?',
            'Perfekt, ich nehme das Menü. Ist der Nachtisch inklusive?',
            'Perfecto, tomaré el menú. ¿Incluye el postre?',
            'Perfeito, vou querer o menu. A sobremesa está incluída?',
            'Perfetto, prendo il menù. Il dolce è incluso?'
          ),
          turn(
            'Serveuse',
            'Non, mais la tarte du jour coûte quatre euros.',
            'No, but today’s tart is four euros.',
            'Нет, но сегодняшний пирог стоит четыре евро.',
            'Nein, aber die Tarte des Tages kostet vier Euro.',
            'No, pero la tarta del día cuesta cuatro euros.',
            'Não, mas a tarte do dia custa quatro euros.',
            'No, ma la crostata del giorno costa quattro euro.'
          ),
          turn(
            'Client',
            'D’accord, la tarte aussi, et une carafe d’eau, merci.',
            'All right, the tart as well, and a jug of water, please.',
            'Хорошо, ещё пирог и графин воды, спасибо.',
            'Gut, die Tarte auch und eine Karaffe Wasser, bitte.',
            'De acuerdo, también la tarta y una jarra de agua, gracias.',
            'Está bem, também a tarte e um jarro de água, por favor.',
            'Va bene, anche la crostata e una caraffa d’acqua, grazie.'
          ),
        ],
      },
      {
        title: 'Un plat sans viande',
        turns: [
          turn(
            'Cliente',
            'Excusez-moi, je ne mange pas de viande. Vous avez un plat végétarien ?',
            'Excuse me, I don’t eat meat. Do you have a vegetarian dish?',
            'Извините, я не ем мясо. У вас есть вегетарианское блюдо?',
            'Entschuldigung, ich esse kein Fleisch. Haben Sie ein vegetarisches Gericht?',
            'Disculpe, no como carne. ¿Tienen un plato vegetariano?',
            'Desculpe, não como carne. Têm algum prato vegetariano?',
            'Scusi, non mangio carne. Avete un piatto vegetariano?'
          ),
          turn(
            'Serveur',
            'Oui, nous avons des pâtes aux champignons et un risotto aux légumes.',
            'Yes, we have mushroom pasta and vegetable risotto.',
            'Да, у нас паста с грибами и ризотто с овощами.',
            'Ja, wir haben Pasta mit Pilzen und Gemüserisotto.',
            'Sí, tenemos pasta con champiñones y risotto de verduras.',
            'Sim, temos massa com cogumelos e risoto de legumes.',
            'Sì, abbiamo pasta ai funghi e risotto alle verdure.'
          ),
          turn(
            'Cliente',
            'Je suis aussi allergique aux noix. Est-ce que le risotto en contient ?',
            'I’m also allergic to walnuts. Does the risotto contain any?',
            'У меня ещё аллергия на грецкие орехи. Они есть в ризотто?',
            'Ich bin auch allergisch gegen Walnüsse. Sind welche im Risotto?',
            'También tengo alergia a las nueces. ¿El risotto lleva?',
            'Também sou alérgica a nozes. O risoto leva nozes?',
            'Sono anche allergica alle noci. Il risotto ne contiene?'
          ),
          turn(
            'Serveur',
            'Je ne suis pas sûr. Je vais vérifier avec la cuisine.',
            'I’m not sure. I’ll check with the kitchen.',
            'Я не уверен. Уточню на кухне.',
            'Ich bin mir nicht sicher. Ich frage in der Küche nach.',
            'No estoy seguro. Voy a comprobarlo con cocina.',
            'Não tenho a certeza. Vou confirmar com a cozinha.',
            'Non ne sono sicuro. Chiedo in cucina.'
          ),
          turn(
            'Cliente',
            'Merci, c’est important. Je vais attendre votre réponse avant de commander.',
            'Thank you, it’s important. I’ll wait for your answer before ordering.',
            'Спасибо, это важно. Подожду вашего ответа, прежде чем заказывать.',
            'Danke, das ist wichtig. Ich warte auf Ihre Antwort, bevor ich bestelle.',
            'Gracias, es importante. Esperaré su respuesta antes de pedir.',
            'Obrigada, é importante. Vou esperar pela sua resposta antes de pedir.',
            'Grazie, è importante. Aspetto la sua risposta prima di ordinare.'
          ),
          turn(
            'Serveur',
            'Bien sûr, je reviens dans un instant.',
            'Of course, I’ll be back in a moment.',
            'Конечно, сейчас вернусь.',
            'Natürlich, ich bin gleich zurück.',
            'Por supuesto, vuelvo en un momento.',
            'Claro, volto já.',
            'Certo, torno tra un attimo.'
          ),
        ],
      },
      {
        title: 'Une erreur dans la commande',
        turns: [
          turn(
            'Serveuse',
            'Voilà votre steak avec des frites. Bon appétit !',
            'Here’s your steak with chips. Enjoy!',
            'Вот ваш стейк с картофелем фри. Приятного аппетита!',
            'Hier ist Ihr Steak mit Pommes. Guten Appetit!',
            'Aquí tiene su filete con patatas fritas. ¡Que aproveche!',
            'Aqui tem o bife com batatas fritas. Bom apetite!',
            'Ecco la sua bistecca con patatine. Buon appetito!'
          ),
          turn(
            'Client',
            'Excusez-moi, j’ai commandé du poisson avec du riz.',
            'Excuse me, I ordered fish with rice.',
            'Извините, я заказал рыбу с рисом.',
            'Entschuldigung, ich habe Fisch mit Reis bestellt.',
            'Disculpe, he pedido pescado con arroz.',
            'Desculpe, pedi peixe com arroz.',
            'Scusi, ho ordinato pesce con riso.'
          ),
          turn(
            'Serveuse',
            'Oh, pardon ! Je me suis trompée de table.',
            'Oh, sorry! I got the wrong table.',
            'Ой, простите! Я перепутала столики.',
            'Oh, Verzeihung! Ich habe den Tisch verwechselt.',
            '¡Ay, perdón! Me he equivocado de mesa.',
            'Oh, desculpe! Enganei-me na mesa.',
            'Oh, mi scusi! Ho sbagliato tavolo.'
          ),
          turn(
            'Client',
            'Pas de souci. Ça va prendre longtemps ?',
            'No problem. Will it take long?',
            'Ничего страшного. Это займёт много времени?',
            'Kein Problem. Dauert es lange?',
            'No pasa nada. ¿Va a tardar mucho?',
            'Não faz mal. Vai demorar muito?',
            'Non c’è problema. Ci vorrà molto?'
          ),
          turn(
            'Serveuse',
            'Non, votre plat est presque prêt. Deux minutes, s’il vous plaît.',
            'No, your dish is almost ready. Two minutes, please.',
            'Нет, ваше блюдо почти готово. Две минуты, пожалуйста.',
            'Nein, Ihr Gericht ist fast fertig. Zwei Minuten bitte.',
            'No, su plato está casi listo. Dos minutos, por favor.',
            'Não, o seu prato está quase pronto. Dois minutos, por favor.',
            'No, il suo piatto è quasi pronto. Due minuti, per favore.'
          ),
          turn(
            'Client',
            'Merci beaucoup.',
            'Thank you very much.',
            'Большое спасибо.',
            'Vielen Dank.',
            'Muchas gracias.',
            'Muito obrigado.',
            'Grazie mille.'
          ),
        ],
      },
      {
        title: 'Demander l’addition',
        turns: [
          turn(
            'Cliente',
            'L’addition, s’il vous plaît.',
            'The bill, please.',
            'Счёт, пожалуйста.',
            'Die Rechnung, bitte.',
            'La cuenta, por favor.',
            'A conta, por favor.',
            'Il conto, per favore.'
          ),
          turn(
            'Serveur',
            'Bien sûr. Tout s’est bien passé ?',
            'Of course. Was everything all right?',
            'Конечно. Всё было хорошо?',
            'Natürlich. War alles in Ordnung?',
            'Claro. ¿Todo bien?',
            'Claro. Correu tudo bem?',
            'Certo. È andato tutto bene?'
          ),
          turn(
            'Cliente',
            'Oui, très bien ! On peut payer séparément ?',
            'Yes, very well! Can we pay separately?',
            'Да, отлично! Можно заплатить раздельно?',
            'Ja, sehr gut! Können wir getrennt bezahlen?',
            '¡Sí, muy bien! ¿Podemos pagar por separado?',
            'Sim, muito bem! Podemos pagar separadamente?',
            'Sì, molto bene! Possiamo pagare separatamente?'
          ),
          turn(
            'Serveur',
            'Oui. Vous avez pris la salade et le café, c’est ça ?',
            'Yes. You had the salad and coffee, right?',
            'Да. Вы брали салат и кофе, верно?',
            'Ja. Sie hatten den Salat und den Kaffee, richtig?',
            'Sí. Usted ha tomado la ensalada y el café, ¿verdad?',
            'Sim. Pediu a salada e o café, certo?',
            'Sì. Lei ha preso l’insalata e il caffè, giusto?'
          ),
          turn(
            'Cliente',
            'Exactement. Je règle par carte.',
            'Exactly. I’ll pay by card.',
            'Именно. Я оплачу картой.',
            'Genau. Ich zahle mit Karte.',
            'Exacto. Pago con tarjeta.',
            'Exatamente. Pago com cartão.',
            'Esatto. Pago con carta.'
          ),
          turn(
            'Serveur',
            'Ça fait seize euros. Merci et bonne soirée !',
            'That’s sixteen euros. Thank you and have a nice evening!',
            'С вас шестнадцать евро. Спасибо и хорошего вечера!',
            'Das macht sechzehn Euro. Danke und einen schönen Abend!',
            'Son dieciséis euros. Gracias y ¡buena noche!',
            'São dezasseis euros. Obrigado e boa noite!',
            'Sono sedici euro. Grazie e buona serata!'
          ),
        ],
      },
    ],
    gapDialogues: [
      {
        title: 'Réserver par téléphone',
        wordBank: ['réserver', 'personnes', 'nom', 'vingt heures'],
        turns: [
          gap(
            'Client',
            ['Bonjour, je voudrais ', ' une table pour samedi.'],
            ['réserver'],
            'Bonjour, je voudrais réserver une table pour samedi.',
            'Hello, I’d like to book a table for Saturday.',
            'Здравствуйте, я хотел бы забронировать столик на субботу.',
            'Guten Tag, ich möchte einen Tisch für Samstag reservieren.',
            'Hola, quisiera reservar una mesa para el sábado.',
            'Bom dia, gostava de reservar uma mesa para sábado.',
            'Buongiorno, vorrei prenotare un tavolo per sabato.'
          ),
          gap(
            'Serveuse',
            ['Pour combien de ', ' et à quelle heure ?'],
            ['personnes'],
            'Pour combien de personnes et à quelle heure ?',
            'For how many people and at what time?',
            'На сколько человек и на какое время?',
            'Für wie viele Personen und um wie viel Uhr?',
            '¿Para cuántas personas y a qué hora?',
            'Para quantas pessoas e a que horas?',
            'Per quante persone e a che ora?'
          ),
          gap(
            'Client',
            ['Pour quatre, à ', '.'],
            ['vingt heures'],
            'Pour quatre, à vingt heures.',
            'For four, at eight in the evening.',
            'На четверых, в восемь вечера.',
            'Für vier, um zwanzig Uhr.',
            'Para cuatro, a las ocho de la tarde.',
            'Para quatro, às vinte horas.',
            'Per quattro, alle venti.'
          ),
          gap(
            'Serveuse',
            ['Parfait, je réserve à quel ', ' ?'],
            ['nom'],
            'Parfait, je réserve à quel nom ?',
            'Great, what name shall I put the booking under?',
            'Отлично, на какое имя забронировать?',
            'Perfekt, auf welchen Namen soll ich reservieren?',
            'Perfecto, ¿a qué nombre hago la reserva?',
            'Perfeito, em que nome faço a reserva?',
            'Perfetto, a che nome prenoto?'
          ),
          gap(
            'Client',
            ['Au nom de Dupont, merci.'],
            [],
            'Au nom de Dupont, merci.',
            'Under Dupont, thanks.',
            'На имя Дюпон, спасибо.',
            'Auf den Namen Dupont, danke.',
            'A nombre de Dupont, gracias.',
            'Em nome de Dupont, obrigado.',
            'A nome Dupont, grazie.'
          ),
        ],
      },
      {
        title: 'Commander au déjeuner',
        wordBank: ['plat du jour', 'accompagnement', 'carafe', 'dessert'],
        turns: [
          gap(
            'Cliente',
            ['Quel est le ', ' ?'],
            ['plat du jour'],
            'Quel est le plat du jour ?',
            'What is today’s special?',
            'Какое сегодня блюдо дня?',
            'Was ist das Tagesgericht?',
            '¿Cuál es el plato del día?',
            'Qual é o prato do dia?',
            'Qual è il piatto del giorno?'
          ),
          gap(
            'Serveur',
            ['Du saumon, avec du riz en ', '.'],
            ['accompagnement'],
            'Du saumon, avec du riz en accompagnement.',
            'Salmon with rice as a side dish.',
            'Лосось с рисом на гарнир.',
            'Lachs mit Reis als Beilage.',
            'Salmón con arroz de guarnición.',
            'Salmão com arroz como acompanhamento.',
            'Salmone con riso come contorno.'
          ),
          gap(
            'Cliente',
            ['Très bien, et une ', ' d’eau, s’il vous plaît.'],
            ['carafe'],
            'Très bien, et une carafe d’eau, s’il vous plaît.',
            'Great, and a jug of water, please.',
            'Хорошо, и графин воды, пожалуйста.',
            'Sehr gut, und eine Karaffe Wasser, bitte.',
            'Muy bien, y una jarra de agua, por favor.',
            'Muito bem, e um jarro de água, por favor.',
            'Molto bene, e una caraffa d’acqua, per favore.'
          ),
          gap(
            'Serveur',
            ['Vous souhaitez un ', ' aussi ?'],
            ['dessert'],
            'Vous souhaitez un dessert aussi ?',
            'Would you like a dessert as well?',
            'Хотите ещё десерт?',
            'Möchten Sie auch einen Nachtisch?',
            '¿Quiere también un postre?',
            'Quer também uma sobremesa?',
            'Desidera anche un dolce?'
          ),
          gap(
            'Cliente',
            ['Non merci, c’est tout pour l’instant.'],
            [],
            'Non merci, c’est tout pour l’instant.',
            'No thanks, that’s all for now.',
            'Нет, спасибо, пока всё.',
            'Nein danke, das ist erst einmal alles.',
            'No, gracias, de momento nada más.',
            'Não, obrigada, é tudo por agora.',
            'No grazie, per ora basta così.'
          ),
        ],
      },
      {
        title: 'Régler au restaurant',
        wordBank: ['addition', 'séparément', 'espèces', 'carte'],
        turns: [
          gap(
            'Client',
            ['On peut avoir l’', ', s’il vous plaît ?'],
            ['addition'],
            'On peut avoir l’addition, s’il vous plaît ?',
            'Could we have the bill, please?',
            'Можно счёт, пожалуйста?',
            'Könnten wir bitte die Rechnung haben?',
            '¿Nos trae la cuenta, por favor?',
            'Podemos ter a conta, por favor?',
            'Possiamo avere il conto, per favore?'
          ),
          gap(
            'Serveuse',
            ['Bien sûr. Vous payez ensemble ou ', ' ?'],
            ['séparément'],
            'Bien sûr. Vous payez ensemble ou séparément ?',
            'Of course. Are you paying together or separately?',
            'Конечно. Вы платите вместе или раздельно?',
            'Natürlich. Zahlen Sie zusammen oder getrennt?',
            'Claro. ¿Pagan juntos o por separado?',
            'Claro. Pagam juntos ou separadamente?',
            'Certo. Pagate insieme o separatamente?'
          ),
          gap(
            'Client',
            ['Chacun sa part. Moi, je paie en ', '.'],
            ['espèces'],
            'Chacun sa part. Moi, je paie en espèces.',
            'Each pays their share. I’m paying in cash.',
            'Каждый за себя. Я плачу наличными.',
            'Jeder seinen Anteil. Ich zahle bar.',
            'Cada uno su parte. Yo pago en efectivo.',
            'Cada um a sua parte. Eu pago em dinheiro.',
            'Ognuno la sua parte. Io pago in contanti.'
          ),
          gap(
            'Cliente',
            ['Et moi, par ', '.'],
            ['carte'],
            'Et moi, par carte.',
            'And I’ll pay by card.',
            'А я картой.',
            'Und ich mit Karte.',
            'Y yo, con tarjeta.',
            'E eu, com cartão.',
            'E io con carta.'
          ),
          gap(
            'Serveuse',
            ['Très bien, je vous apporte le terminal.'],
            [],
            'Très bien, je vous apporte le terminal.',
            'Very good, I’ll bring the card terminal.',
            'Хорошо, принесу терминал.',
            'Sehr gut, ich bringe das Kartengerät.',
            'Muy bien, les traigo el datáfono.',
            'Muito bem, trago o terminal de pagamento.',
            'Molto bene, vi porto il terminale.'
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
          'Vous arrivez au restaurant sans réservation.',
          'You arrive at the restaurant without a booking.',
          'Вы пришли в ресторан без брони.',
          'Sie kommen ohne Reservierung ins Restaurant.',
          'Llega al restaurante sin reserva.',
          'Chega ao restaurante sem reserva.',
          'Arriva al ristorante senza prenotazione.'
        ),
        task: lessonText(
          'Demandez une table pour trois à l’intérieur, puis la carte.',
          'Ask for a table for three indoors, then the menu.',
          'Попросите столик на троих внутри, затем меню.',
          'Bitten Sie um einen Tisch für drei im Innenbereich und um die Speisekarte.',
          'Pida una mesa para tres dentro y después la carta.',
          'Peça uma mesa para três no interior e depois a ementa.',
          'Chieda un tavolo per tre all’interno e poi il menù.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous choisissez un déjeuner avec deux plats.',
          'You are choosing a two-course lunch.',
          'Вы выбираете обед из двух блюд.',
          'Sie wählen ein Mittagessen mit zwei Gängen.',
          'Va a elegir una comida de dos platos.',
          'Está a escolher um almoço de dois pratos.',
          'Sta scegliendo un pranzo di due portate.'
        ),
        task: lessonText(
          'Demandez ce qui est inclus, commandez un plat principal et un dessert.',
          'Ask what is included, then order a main course and a dessert.',
          'Спросите, что входит в меню, и закажите основное блюдо и десерт.',
          'Fragen Sie, was inklusive ist, und bestellen Sie ein Hauptgericht und einen Nachtisch.',
          'Pregunte qué está incluido y pida un plato principal y un postre.',
          'Pergunte o que está incluído e peça um prato principal e uma sobremesa.',
          'Chieda cosa è incluso e ordini un piatto principale e un dolce.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Vous cherchez un repas adapté à vos préférences alimentaires.',
          'You are looking for a meal suited to your dietary preferences.',
          'Вы ищете блюдо, подходящее вашим предпочтениям в еде.',
          'Sie suchen ein Essen, das zu Ihren Ernährungswünschen passt.',
          'Busca un plato que se ajuste a sus preferencias alimentarias.',
          'Procura uma refeição adequada às suas preferências alimentares.',
          'Cerca un pasto adatto alle sue preferenze alimentari.'
        ),
        task: lessonText(
          'Demandez un plat sans viande et faites vérifier si la sauce contient du lait.',
          'Ask for a meat-free dish and have them check whether the sauce contains milk.',
          'Попросите блюдо без мяса и уточните, есть ли в соусе молоко.',
          'Bitten Sie um ein fleischloses Gericht und lassen Sie prüfen, ob die Soße Milch enthält.',
          'Pida un plato sin carne y que comprueben si la salsa lleva leche.',
          'Peça um prato sem carne e que confirmem se o molho leva leite.',
          'Chieda un piatto senza carne e faccia verificare se la salsa contiene latte.'
        ),
      },
      {
        level: 'A2',
        context: lessonText(
          'Le serveur vous apporte un plat différent de votre commande.',
          'The waiter brings a different dish from the one you ordered.',
          'Официант принёс не то блюдо, которое вы заказали.',
          'Der Kellner bringt Ihnen ein anderes Gericht als bestellt.',
          'El camarero le trae un plato distinto del que ha pedido.',
          'O empregado traz um prato diferente do que pediu.',
          'Il cameriere porta un piatto diverso da quello ordinato.'
        ),
        task: lessonText(
          'Expliquez que vous avez commandé du poulet et demandez combien de temps il faut attendre.',
          'Explain you ordered chicken and ask how long you will have to wait.',
          'Объясните, что заказали курицу, и спросите, сколько ждать.',
          'Erklären Sie, dass Sie Hähnchen bestellt haben, und fragen Sie, wie lange Sie warten müssen.',
          'Explique que ha pedido pollo y pregunte cuánto tendrá que esperar.',
          'Explique que pediu frango e pergunte quanto tempo terá de esperar.',
          'Spieghi che ha ordinato pollo e chieda quanto dovrà aspettare.'
        ),
      },
      {
        level: 'A1',
        context: lessonText(
          'Vous avez fini de manger avec un ami.',
          'You have finished eating with a friend.',
          'Вы закончили обед с другом.',
          'Sie haben mit einem Freund fertig gegessen.',
          'Ha terminado de comer con un amigo.',
          'Acabou de comer com um amigo.',
          'Ha finito di mangiare con un amico.'
        ),
        task: lessonText(
          'Demandez l’addition, payez séparément et choisissez de régler en espèces.',
          'Ask for the bill, pay separately and choose to pay in cash.',
          'Попросите счёт, заплатите раздельно и выберите оплату наличными.',
          'Bitten Sie um die Rechnung, zahlen Sie getrennt und wählen Sie Barzahlung.',
          'Pida la cuenta, pague por separado y elija pagar en efectivo.',
          'Peça a conta, paguem separadamente e escolha pagar em dinheiro.',
          'Chieda il conto, paghi separatamente e scelga di pagare in contanti.'
        ),
      },
    ],
    examples: [
      'Je voudrais réserver une table pour ce soir.',
      'Vous avez une table pour deux ?',
      'On peut avoir la carte ?',
      'Je prends la formule à vingt euros.',
      'Une soupe en entrée, s’il vous plaît.',
      'Pour le plat principal, je prends le saumon.',
      'Quel est le plat du jour ?',
      'Je voudrais une mousse au chocolat en dessert.',
      'Je peux avoir des légumes en accompagnement ?',
      'Quelle cuisson souhaitez-vous pour le steak ?',
      'Vous avez un plat sans viande ?',
      'Quels sont les ingrédients de cette sauce ?',
      'J’ai une allergie aux noix.',
      'Une carafe d’eau, s’il vous plaît.',
      'Ce n’est pas ma commande.',
      'L’addition, s’il vous plaît.',
      'On peut payer séparément ?',
      'Je paie par carte.',
    ],
    questions: [
      {
        title: 'Choisir le menu',
        question: 'Qu’est-ce qui est compris dans la formule à vingt euros ?',
        options: [
          'Une soupe et du poulet avec des légumes',
          'Le poulet et une tarte',
          'Une soupe, du poisson et un café',
        ],
        answerIndex: 0,
      },
      {
        title: 'Une erreur dans la commande',
        question: 'Qu’a commandé le client ?',
        options: ['Un steak avec du riz', 'Du poisson avec du riz', 'Du poulet avec des frites'],
        answerIndex: 1,
      },
    ],
    dictation: { title: 'Demander l’addition', index: 2 },
    conversation: {
      goal: lessonText(
        'Commandez un repas sans viande avec une boisson, pour 20 € maximum.',
        'Order a meat-free meal with a drink, spending no more than €20.',
        'Закажите блюдо без мяса и напиток на сумму не более 20 €.',
        'Bestellen Sie ein fleischloses Essen mit Getränk für höchstens 20 €.',
        'Pida una comida sin carne y una bebida por un máximo de 20 €.',
        'Peça uma refeição sem carne com uma bebida, por um máximo de 20 €.',
        'Ordini un pasto senza carne con una bevanda per un massimo di 20 €.'
      ),
      start: {
        prompt:
          'Bonjour ! Aujourd’hui, nous avons le poulet à 16 €, le risotto aux légumes à 14 € et la salade végétarienne à 12 €. Qu’est-ce que vous prenez ?',
        replies: [
          {
            text: 'Le risotto aux légumes, s’il vous plaît.',
            kind: 'continue',
            next: {
              prompt:
                'Très bien. Et comme boisson ? Le jus est à 4 €, la limonade à 5 € et la carafe d’eau est gratuite.',
              replies: [
                {
                  text: 'Un jus, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Parfait, ça fera dix-huit euros en tout.',
                },
                {
                  text: 'Une limonade, merci.',
                  kind: 'finish',
                  response: 'Très bien, ça fera dix-neuf euros.',
                },
                {
                  text: 'Deux limonades.',
                  kind: 'retry',
                  response:
                    'Cela ferait vingt-quatre euros. Vous souhaitez choisir une seule boisson ?',
                },
              ],
            },
          },
          {
            text: 'Je vais prendre la salade végétarienne.',
            kind: 'continue',
            next: {
              prompt:
                'Et pour boire ? Nous avons du jus à 4 €, une limonade à 5 € ou une carafe d’eau gratuite.',
              replies: [
                {
                  text: 'Une carafe d’eau, s’il vous plaît.',
                  kind: 'finish',
                  response: 'Très bien, ça fera douze euros.',
                },
                {
                  text: 'Une limonade, merci.',
                  kind: 'finish',
                  response: 'Parfait, ça fera dix-sept euros.',
                },
                {
                  text: 'Deux limonades, s’il vous plaît.',
                  kind: 'retry',
                  response: 'Cela ferait vingt-deux euros. Vous pouvez choisir une seule limonade.',
                },
              ],
            },
          },
          {
            text: 'Le poulet du jour, s’il vous plaît.',
            kind: 'retry',
            response: 'Le poulet contient de la viande. Voulez-vous plutôt un plat végétarien ?',
          },
        ],
      },
    },
  }
);
