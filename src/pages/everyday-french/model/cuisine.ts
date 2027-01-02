import { CUISINE_PATH } from '@/shared/config';

import { lessonText as t, withFrenchPractice } from './frenchPractice';
import type {
  EverydayDialogueTurn,
  EverydayGapTurn,
  EverydayLesson,
  EverydayWord,
  LessonText,
} from './types';

const card = ({ fr, ...translations }: LessonText, meaning: LessonText): EverydayWord => ({
  word: fr,
  translations,
  meaning,
});

const turn = (who: string, translation: LessonText): EverydayDialogueTurn => ({
  who,
  text: translation.fr,
  translation,
});

const gap = (
  who: string,
  segments: readonly string[],
  answers: readonly string[],
  translation: LessonText
): EverydayGapTurn => ({ who, segments, answers, translation });

const dialogues = [
  {
    title: 'Qu’est-ce qu’on mange ce soir ?',
    turns: [
      turn(
        'Lina',
        t(
          'Qu’est-ce qu’on mange ce soir ?',
          'What shall we eat tonight?',
          'Что будем есть сегодня вечером?',
          'Was essen wir heute Abend?',
          '¿Qué cenamos esta noche?',
          'O que vamos comer esta noite?',
          'Che cosa mangiamo stasera?'
        )
      ),
      turn(
        'Noé',
        t(
          'On fait des pâtes aux tomates ?',
          'Shall we make pasta with tomatoes?',
          'Приготовим пасту с помидорами?',
          'Machen wir Nudeln mit Tomaten?',
          '¿Hacemos pasta con tomates?',
          'Fazemos massa com tomate?',
          'Facciamo la pasta al pomodoro?'
        )
      ),
      turn(
        'Lina',
        t(
          'Bonne idée. Il reste des tomates ?',
          'Good idea. Are there any tomatoes left?',
          'Хорошая идея. Остались помидоры?',
          'Gute Idee. Sind noch Tomaten da?',
          'Buena idea. ¿Quedan tomates?',
          'Boa ideia. Ainda há tomates?',
          'Buona idea. Ci sono ancora pomodori?'
        )
      ),
      turn(
        'Noé',
        t(
          'Oui, et on a aussi du fromage.',
          'Yes, and we also have cheese.',
          'Да, и у нас ещё есть сыр.',
          'Ja, und wir haben auch Käse.',
          'Sí, y también tenemos queso.',
          'Sim, e também temos queijo.',
          'Sì, e abbiamo anche del formaggio.'
        )
      ),
      turn(
        'Lina',
        t(
          'Parfait ! Je prépare la sauce.',
          'Perfect! I’ll make the sauce.',
          'Отлично! Я приготовлю соус.',
          'Perfekt! Ich mache die Soße.',
          '¡Perfecto! Yo preparo la salsa.',
          'Perfeito! Eu preparo o molho.',
          'Perfetto! Io preparo il sugo.'
        )
      ),
      turn(
        'Noé',
        t(
          'Et moi, je fais cuire les pâtes.',
          'And I’ll cook the pasta.',
          'А я сварю пасту.',
          'Und ich koche die Nudeln.',
          'Y yo cuezo la pasta.',
          'E eu cozo a massa.',
          'E io cuocio la pasta.'
        )
      ),
    ],
  },
  {
    title: 'Il manque un ingrédient',
    turns: [
      turn(
        'Jules',
        t(
          'Tu peux me passer le beurre ?',
          'Can you pass me the butter?',
          'Можешь передать мне сливочное масло?',
          'Kannst du mir die Butter reichen?',
          '¿Me pasas la mantequilla?',
          'Podes passar-me a manteiga?',
          'Mi passi il burro?'
        )
      ),
      turn(
        'Nora',
        t(
          'Il n’y en a plus.',
          'There isn’t any left.',
          'Его больше нет.',
          'Es ist keine mehr da.',
          'Ya no queda.',
          'Já não há.',
          'Non ce n’è più.'
        )
      ),
      turn(
        'Jules',
        t(
          'On peut utiliser de l’huile à la place ?',
          'Can we use oil instead?',
          'Можем использовать растительное масло вместо него?',
          'Können wir stattdessen Öl nehmen?',
          '¿Podemos usar aceite en su lugar?',
          'Podemos usar azeite ou óleo?',
          'Possiamo usare l’olio al posto del burro?'
        )
      ),
      turn(
        'Nora',
        t(
          'Oui, pour faire cuire les légumes, ça marche.',
          'Yes, that works for cooking the vegetables.',
          'Да, для приготовления овощей подойдёт.',
          'Ja, zum Garen des Gemüses geht das.',
          'Sí, para cocinar las verduras sirve.',
          'Sim, para cozinhar os legumes serve.',
          'Sì, per cuocere le verdure va bene.'
        )
      ),
      turn(
        'Jules',
        t(
          'Alors, je mets deux cuillères à soupe d’huile.',
          'Then I’ll add two tablespoons of oil.',
          'Тогда добавлю две столовые ложки масла.',
          'Dann gebe ich zwei Esslöffel Öl dazu.',
          'Entonces pongo dos cucharadas de aceite.',
          'Então ponho duas colheres de sopa de óleo.',
          'Allora metto due cucchiai d’olio.'
        )
      ),
      turn(
        'Nora',
        t(
          'D’accord, il y a assez de sel aussi.',
          'Okay, there is enough salt too.',
          'Хорошо, соли тоже достаточно.',
          'Gut, Salz ist auch genug da.',
          'Vale, también hay suficiente sal.',
          'Está bem, também há sal suficiente.',
          'Va bene, c’è anche abbastanza sale.'
        )
      ),
    ],
  },
  {
    title: 'Une soupe maison',
    turns: [
      turn(
        'Aïcha',
        t(
          'Comment tu fais ta soupe de carottes ?',
          'How do you make your carrot soup?',
          'Как ты готовишь морковный суп?',
          'Wie machst du deine Karottensuppe?',
          '¿Cómo haces tu sopa de zanahoria?',
          'Como fazes a tua sopa de cenoura?',
          'Come prepari la tua zuppa di carote?'
        )
      ),
      turn(
        'Hugo',
        t(
          'D’abord, j’épluche trois carottes et une pomme de terre.',
          'First, I peel three carrots and a potato.',
          'Сначала я чищу три морковки и одну картофелину.',
          'Zuerst schäle ich drei Karotten und eine Kartoffel.',
          'Primero pelo tres zanahorias y una patata.',
          'Primeiro descasco três cenouras e uma batata.',
          'Prima pelo tre carote e una patata.'
        )
      ),
      turn(
        'Aïcha',
        t(
          'Et après ?',
          'And then?',
          'А потом?',
          'Und danach?',
          '¿Y después?',
          'E depois?',
          'E poi?'
        )
      ),
      turn(
        'Hugo',
        t(
          'Je coupe les légumes, puis je les mets dans une casserole avec de l’eau.',
          'I chop the vegetables, then put them in a saucepan with water.',
          'Нарезаю овощи, затем кладу в кастрюлю с водой.',
          'Ich schneide das Gemüse und gebe es dann in einen Topf mit Wasser.',
          'Corto las verduras y luego las pongo en una cazuela con agua.',
          'Corto os legumes e depois ponho-os num tacho com água.',
          'Taglio le verdure e poi le metto in una pentola con dell’acqua.'
        )
      ),
      turn(
        'Aïcha',
        t(
          'Tu laisses cuire combien de temps ?',
          'How long do you let it cook?',
          'Сколько времени ты варишь?',
          'Wie lange lässt du es kochen?',
          '¿Cuánto tiempo lo dejas cocer?',
          'Quanto tempo deixas cozer?',
          'Quanto tempo lasci cuocere?'
        )
      ),
      turn(
        'Hugo',
        t(
          'Environ vingt-cinq minutes. À la fin, je mixe et j’ajoute un peu de sel.',
          'About twenty-five minutes. At the end, I blend it and add a little salt.',
          'Около двадцати пяти минут. В конце измельчаю блендером и добавляю немного соли.',
          'Etwa fünfundzwanzig Minuten. Zum Schluss püriere ich alles und gebe etwas Salz dazu.',
          'Unos veinticinco minutos. Al final lo trituro y añado un poco de sal.',
          'Cerca de vinte e cinco minutos. No fim, trituro tudo e junto um pouco de sal.',
          'Circa venticinque minuti. Alla fine frullo tutto e aggiungo un po’ di sale.'
        )
      ),
    ],
  },
  {
    title: 'On cuisine ensemble',
    turns: [
      turn(
        'Sam',
        t(
          'Je peux t’aider ?',
          'Can I help you?',
          'Могу тебе помочь?',
          'Kann ich dir helfen?',
          '¿Puedo ayudarte?',
          'Posso ajudar-te?',
          'Posso aiutarti?'
        )
      ),
      turn(
        'Zoé',
        t(
          'Oui, lave les légumes, s’il te plaît.',
          'Yes, wash the vegetables, please.',
          'Да, помой овощи, пожалуйста.',
          'Ja, wasch bitte das Gemüse.',
          'Sí, lava las verduras, por favor.',
          'Sim, lava os legumes, por favor.',
          'Sì, lava le verdure, per favore.'
        )
      ),
      turn(
        'Sam',
        t(
          'Je les coupe aussi ?',
          'Shall I chop them as well?',
          'Мне их ещё нарезать?',
          'Soll ich sie auch schneiden?',
          '¿También las corto?',
          'Também os corto?',
          'Le taglio anche?'
        )
      ),
      turn(
        'Zoé',
        t(
          'Oui, pendant ce temps, je préchauffe le four.',
          'Yes, meanwhile, I’ll preheat the oven.',
          'Да, а я тем временем разогрею духовку.',
          'Ja, in der Zwischenzeit heize ich den Ofen vor.',
          'Sí, mientras tanto precaliento el horno.',
          'Sim, entretanto pré-aqueço o forno.',
          'Sì, nel frattempo preriscaldo il forno.'
        )
      ),
      turn(
        'Sam',
        t(
          'C’est à quelle température ?',
          'At what temperature?',
          'При какой температуре?',
          'Bei welcher Temperatur?',
          '¿A qué temperatura?',
          'A que temperatura?',
          'A quale temperatura?'
        )
      ),
      turn(
        'Zoé',
        t(
          'Deux cents degrés. On laisse les légumes au four jusqu’à ce qu’ils soient tendres.',
          'Two hundred degrees. We roast the vegetables until they are tender.',
          'Двести градусов. Оставим овощи в духовке, пока они не станут мягкими.',
          'Zweihundert Grad. Wir lassen das Gemüse im Ofen, bis es weich ist.',
          'Doscientos grados. Dejamos las verduras en el horno hasta que estén tiernas.',
          'Duzentos graus. Deixamos os legumes no forno até ficarem tenros.',
          'Duecento gradi. Lasciamo le verdure in forno finché non saranno tenere.'
        )
      ),
    ],
  },
  {
    title: 'Des amis viennent dîner',
    turns: [
      turn(
        'Paul',
        t(
          'Nos amis arrivent à huit heures. Tout est prêt ?',
          'Our friends arrive at eight. Is everything ready?',
          'Наши друзья придут в восемь. Всё готово?',
          'Unsere Freunde kommen um acht. Ist alles fertig?',
          'Nuestros amigos llegan a las ocho. ¿Está todo listo?',
          'Os nossos amigos chegam às oito. Está tudo pronto?',
          'I nostri amici arrivano alle otto. È tutto pronto?'
        )
      ),
      turn(
        'Maya',
        t(
          'Presque ! Tu peux goûter le plat ?',
          'Almost! Can you taste the dish?',
          'Почти! Можешь попробовать блюдо?',
          'Fast! Kannst du das Gericht probieren?',
          '¡Casi! ¿Puedes probar el plato?',
          'Quase! Podes provar o prato?',
          'Quasi! Puoi assaggiare il piatto?'
        )
      ),
      turn(
        'Paul',
        t(
          'C’est très bon, mais il manque un peu de sel.',
          'It’s very good, but it needs a little salt.',
          'Очень вкусно, но не хватает немного соли.',
          'Sehr lecker, aber ein bisschen Salz fehlt.',
          'Está muy bueno, pero le falta un poco de sal.',
          'Está muito bom, mas falta um pouco de sal.',
          'È molto buono, ma manca un po’ di sale.'
        )
      ),
      turn(
        'Maya',
        t(
          'D’accord. Pour le dessert, il y a un gâteau au chocolat.',
          'Okay. For dessert, there is a chocolate cake.',
          'Хорошо. На десерт шоколадный торт.',
          'Gut. Zum Nachtisch gibt es einen Schokoladenkuchen.',
          'Vale. De postre hay una tarta de chocolate.',
          'Está bem. Para a sobremesa há um bolo de chocolate.',
          'Va bene. Per dolce c’è una torta al cioccolato.'
        )
      ),
      turn(
        'Paul',
        t(
          'Super ! Je mets la table.',
          'Great! I’ll set the table.',
          'Здорово! Я накрою на стол.',
          'Super! Ich decke den Tisch.',
          '¡Genial! Pongo la mesa.',
          'Ótimo! Ponho a mesa.',
          'Fantastico! Apparecchio la tavola.'
        )
      ),
      turn(
        'Maya',
        t(
          'Merci ! On pourra servir dès leur arrivée.',
          'Thanks! We’ll be able to serve the food as soon as they arrive.',
          'Спасибо! Сможем подать еду сразу, как они придут.',
          'Danke! Wir können servieren, sobald sie da sind.',
          '¡Gracias! Podremos servir en cuanto lleguen.',
          'Obrigada! Podemos servir assim que chegarem.',
          'Grazie! Potremo servire appena arrivano.'
        )
      ),
    ],
  },
];

export const CUISINE_LESSON: EverydayLesson = withFrenchPractice(
  {
    id: 'cuisine',
    path: CUISINE_PATH,
    eyebrow: 'Cuisine · A1–A2',
    title: 'L’alimentation et la cuisine',
    cardSummary:
      'Choisir un repas, préparer des ingrédients, expliquer une recette et cuisiner ensemble.',
    intro: t(
      'Préparez un repas à la maison : choisissez le menu, expliquez une recette, remplacez un ingrédient et partagez les tâches.',
      'Prepare a meal at home: choose a menu, explain a recipe, replace an ingredient and share the tasks.',
      'Приготовьте еду дома: выберите меню, объясните рецепт, замените ингредиент и распределите задачи.',
      'Bereite zu Hause ein Essen vor: Wähle das Menü, erkläre ein Rezept, ersetze eine Zutat und teile die Aufgaben auf.',
      'Prepara una comida en casa: elige el menú, explica una receta, sustituye un ingrediente y reparte las tareas.',
      'Prepara uma refeição em casa: escolhe o menu, explica uma receita, substitui um ingrediente e divide as tarefas.',
      'Prepara un pasto a casa: scegli il menu, spiega una ricetta, sostituisci un ingrediente e dividi i compiti.'
    ),
    dialoguesTitle: 'Cinq dialogues à la maison',
    words: [
      card(
        t(
          'Un ingrédient',
          'An ingredient',
          'Ингредиент',
          'Eine Zutat',
          'Un ingrediente',
          'Um ingrediente',
          'Un ingrediente'
        ),
        t(
          'Un aliment utilisé dans une recette.',
          'Food used in a recipe.',
          'Продукт, используемый в рецепте.',
          'Ein Lebensmittel in einem Rezept.',
          'Un alimento que se usa en una receta.',
          'Um alimento usado numa receita.',
          'Un alimento usato in una ricetta.'
        )
      ),
      card(
        t(
          'Une recette',
          'A recipe',
          'Рецепт',
          'Ein Rezept',
          'Una receta',
          'Uma receita',
          'Una ricetta'
        ),
        t(
          'Les instructions pour préparer un plat.',
          'Instructions for making a dish.',
          'Инструкции по приготовлению блюда.',
          'Die Anleitung für ein Gericht.',
          'Las instrucciones para preparar un plato.',
          'As instruções para preparar um prato.',
          'Le istruzioni per preparare un piatto.'
        )
      ),
      card(
        t('Le sel', 'Salt', 'Соль', 'Salz', 'La sal', 'O sal', 'Il sale'),
        t(
          'Ce qu’on ajoute aux aliments pour leur donner un goût salé.',
          'Something added to food for a salty taste.',
          'Добавка, придающая еде солёный вкус.',
          'Etwas, das Speisen salzig schmecken lässt.',
          'Lo que se añade a la comida para darle sabor salado.',
          'O que se adiciona aos alimentos para lhes dar um sabor salgado.',
          'Ciò che si aggiunge al cibo per dargli un sapore salato.'
        )
      ),
      card(
        t('L’huile', 'Oil', 'Растительное масло', 'Öl', 'El aceite', 'O óleo / o azeite', 'L’olio'),
        t(
          'Une matière grasse liquide utilisée en cuisine.',
          'A liquid fat used in cooking.',
          'Жидкий жир для приготовления пищи.',
          'Ein flüssiges Fett zum Kochen.',
          'Una grasa líquida que se usa para cocinar.',
          'Uma gordura líquida usada na cozinha.',
          'Un grasso liquido usato in cucina.'
        )
      ),
      card(
        t(
          'Le beurre',
          'Butter',
          'Сливочное масло',
          'Butter',
          'La mantequilla',
          'A manteiga',
          'Il burro'
        ),
        t(
          'Une matière grasse fabriquée à partir du lait.',
          'A fat made from milk.',
          'Жирный продукт из молока.',
          'Ein Fett aus Milch.',
          'Una grasa elaborada a partir de la leche.',
          'Uma gordura feita a partir do leite.',
          'Un grasso fatto con il latte.'
        )
      ),
      card(
        t(
          'Une cuillère à soupe',
          'A tablespoon',
          'Столовая ложка',
          'Ein Esslöffel',
          'Una cucharada sopera',
          'Uma colher de sopa',
          'Un cucchiaio'
        ),
        t(
          'Une grande cuillère qui sert aussi à mesurer un ingrédient.',
          'A large spoon also used to measure an ingredient.',
          'Большая ложка, которой также отмеряют ингредиенты.',
          'Ein großer Löffel, auch zum Abmessen von Zutaten.',
          'Una cuchara grande que también sirve para medir ingredientes.',
          'Uma colher grande que também serve para medir ingredientes.',
          'Un cucchiaio grande usato anche per misurare gli ingredienti.'
        )
      ),
      card(
        t(
          'Une casserole',
          'A saucepan',
          'Кастрюля',
          'Ein Kochtopf',
          'Una cazuela',
          'Um tacho',
          'Una pentola'
        ),
        t(
          'Un récipient pour faire cuire des aliments ou de l’eau.',
          'A container for cooking food or boiling water.',
          'Ёмкость для варки продуктов или воды.',
          'Ein Gefäß zum Kochen von Essen oder Wasser.',
          'Un recipiente para cocer alimentos o agua.',
          'Um recipiente para cozer alimentos ou água.',
          'Un recipiente per cuocere alimenti o acqua.'
        )
      ),
      card(
        t(
          'Une poêle',
          'A frying pan',
          'Сковорода',
          'Eine Bratpfanne',
          'Una sartén',
          'Uma frigideira',
          'Una padella'
        ),
        t(
          'Un récipient plat pour cuire des aliments sur le feu.',
          'A shallow pan for cooking food on the stove.',
          'Плоская посуда для готовки на плите.',
          'Ein flaches Gefäß zum Braten auf dem Herd.',
          'Un recipiente plano para cocinar alimentos al fuego.',
          'Um recipiente baixo para cozinhar alimentos ao lume.',
          'Un recipiente basso per cuocere alimenti sul fornello.'
        )
      ),
      card(
        t('Le four', 'Oven', 'Духовка', 'Backofen', 'El horno', 'O forno', 'Il forno'),
        t(
          'Un appareil fermé qui chauffe pour cuire les aliments.',
          'An enclosed appliance that heats up to cook food.',
          'Закрытый прибор, нагревающийся для приготовления пищи.',
          'Ein geschlossenes Gerät zum Garen mit Hitze.',
          'Un aparato cerrado que calienta para cocinar los alimentos.',
          'Um aparelho fechado que aquece para cozinhar alimentos.',
          'Un apparecchio chiuso che riscalda per cuocere i cibi.'
        )
      ),
      card(
        t('Laver', 'To wash', 'Мыть', 'Waschen', 'Lavar', 'Lavar', 'Lavare'),
        t(
          'Nettoyer un aliment avec de l’eau.',
          'To clean food with water.',
          'Очистить продукты водой.',
          'Lebensmittel mit Wasser reinigen.',
          'Limpiar un alimento con agua.',
          'Limpar um alimento com água.',
          'Pulire un alimento con acqua.'
        )
      ),
      card(
        t('Éplucher', 'To peel', 'Чистить кожуру', 'Schälen', 'Pelar', 'Descascar', 'Pelare'),
        t(
          'Enlever la peau d’un fruit ou d’un légume.',
          'To remove the skin from fruit or vegetables.',
          'Снять кожуру с фрукта или овоща.',
          'Die Schale von Obst oder Gemüse entfernen.',
          'Quitar la piel de una fruta o verdura.',
          'Retirar a casca de um fruto ou legume.',
          'Togliere la buccia da un frutto o una verdura.'
        )
      ),
      card(
        t('Couper', 'To cut', 'Резать', 'Schneiden', 'Cortar', 'Cortar', 'Tagliare'),
        t(
          'Diviser un aliment en morceaux.',
          'To divide food into pieces.',
          'Разделить продукт на кусочки.',
          'Ein Lebensmittel in Stücke teilen.',
          'Dividir un alimento en trozos.',
          'Dividir um alimento em pedaços.',
          'Dividere un alimento in pezzi.'
        )
      ),
      card(
        t('Ajouter', 'To add', 'Добавлять', 'Hinzufügen', 'Añadir', 'Juntar', 'Aggiungere'),
        t(
          'Mettre un ingrédient de plus dans une préparation.',
          'To put another ingredient into a mixture.',
          'Положить ещё один ингредиент в блюдо.',
          'Eine weitere Zutat in eine Zubereitung geben.',
          'Poner otro ingrediente en una preparación.',
          'Colocar mais um ingrediente numa preparação.',
          'Mettere un altro ingrediente in una preparazione.'
        )
      ),
      card(
        t('Mélanger', 'To mix', 'Смешивать', 'Mischen', 'Mezclar', 'Misturar', 'Mescolare'),
        t(
          'Mettre ensemble plusieurs ingrédients.',
          'To combine several ingredients.',
          'Соединить несколько ингредиентов.',
          'Mehrere Zutaten zusammengeben.',
          'Combinar varios ingredientes.',
          'Combinar vários ingredientes.',
          'Unire più ingredienti.'
        )
      ),
      card(
        t(
          'Faire cuire',
          'To cook',
          'Готовить на огне / варить',
          'Garen',
          'Cocinar',
          'Cozinhar',
          'Cuocere'
        ),
        t(
          'Chauffer un aliment pour qu’il soit prêt à manger.',
          'To heat food until it is ready to eat.',
          'Нагревать продукт до готовности.',
          'Lebensmittel erhitzen, bis sie essfertig sind.',
          'Calentar un alimento hasta que esté listo para comer.',
          'Aquecer um alimento até estar pronto a comer.',
          'Riscaldare un alimento finché è pronto da mangiare.'
        )
      ),
      card(
        t('Goûter', 'To taste', 'Пробовать на вкус', 'Kosten', 'Probar', 'Provar', 'Assaggiare'),
        t(
          'Manger une petite quantité pour vérifier le goût.',
          'To eat a small amount to check the taste.',
          'Попробовать немного, чтобы оценить вкус.',
          'Eine kleine Menge essen, um den Geschmack zu prüfen.',
          'Comer una pequeña cantidad para comprobar el sabor.',
          'Comer uma pequena quantidade para verificar o sabor.',
          'Mangiare una piccola quantità per controllare il sapore.'
        )
      ),
      card(
        t('Un plat', 'A dish', 'Блюдо', 'Ein Gericht', 'Un plato', 'Um prato', 'Un piatto'),
        t(
          'Un ensemble d’aliments préparés pour un repas.',
          'Food prepared for a meal.',
          'Еда, приготовленная для приёма пищи.',
          'Für eine Mahlzeit zubereitete Speisen.',
          'Comida preparada para una comida.',
          'Alimentos preparados para uma refeição.',
          'Cibo preparato per un pasto.'
        )
      ),
      card(
        t('Le dessert', 'Dessert', 'Десерт', 'Nachtisch', 'El postre', 'A sobremesa', 'Il dolce'),
        t(
          'Ce qu’on mange, souvent sucré, à la fin du repas.',
          'Something, often sweet, eaten at the end of a meal.',
          'То, что едят в конце трапезы, часто сладкое.',
          'Etwas, oft Süßes, das man nach dem Essen isst.',
          'Lo que se come, a menudo dulce, al final de la comida.',
          'O que se come, muitas vezes doce, no fim da refeição.',
          'Ciò che si mangia, spesso dolce, alla fine del pasto.'
        )
      ),
    ],
    phrases: [
      {
        title: 'Choisir le repas',
        phrases: [
          'Qu’est-ce qu’on mange ce soir ?',
          'On fait des pâtes ?',
          'Il reste des tomates ?',
          'Il manque un ingrédient.',
          'On peut utiliser de l’huile à la place.',
        ],
      },
      {
        title: 'Expliquer une recette',
        phrases: [
          'D’abord, on lave les légumes.',
          'Ensuite, on les coupe.',
          'Ajoute deux cuillères à soupe d’huile.',
          'Mélange bien.',
          'Laisse cuire vingt minutes.',
        ],
      },
      {
        title: 'Cuisiner ensemble',
        phrases: [
          'Je peux t’aider ?',
          'Tu peux me passer le sel ?',
          'À quelle température ?',
          'Tu peux goûter le plat ?',
          'Je mets la table.',
          'C’est prêt !',
        ],
      },
    ],
    dialogues,
    orderDialogues: dialogues.filter((_dialogue, index) => index % 2 === 0),
    gapDialogues: [
      {
        title: 'Une omelette rapide',
        wordBank: ['poêle', 'sel', 'mélanges', 'four'],
        turns: [
          gap(
            'Alex',
            ['Tu mets les œufs dans un bol et tu ', ' bien.'],
            ['mélanges'],
            t(
              'Tu mets les œufs dans un bol et tu mélanges bien.',
              'Put the eggs in a bowl and mix well.',
              'Положи яйца в миску и хорошо перемешай.',
              'Gib die Eier in eine Schüssel und verrühre sie gut.',
              'Pon los huevos en un bol y mezcla bien.',
              'Põe os ovos numa taça e mistura bem.',
              'Metti le uova in una ciotola e mescola bene.'
            )
          ),
          gap(
            'Éva',
            ['D’accord. Je prends une ', ' ?'],
            ['poêle'],
            t(
              'D’accord. Je prends une poêle ?',
              'Okay. Shall I get a frying pan?',
              'Хорошо. Возьму сковороду?',
              'Okay. Soll ich eine Bratpfanne nehmen?',
              'Vale. ¿Cojo una sartén?',
              'Está bem. Pego numa frigideira?',
              'Va bene. Prendo una padella?'
            )
          ),
          gap(
            'Alex',
            ['Oui, et ajoute un peu de ', '.'],
            ['sel'],
            t(
              'Oui, et ajoute un peu de sel.',
              'Yes, and add a little salt.',
              'Да, и добавь немного соли.',
              'Ja, und gib etwas Salz dazu.',
              'Sí, y añade un poco de sal.',
              'Sim, e junta um pouco de sal.',
              'Sì, e aggiungi un po’ di sale.'
            )
          ),
        ],
      },
      {
        title: 'Une salade à partager',
        wordBank: ['laver', 'couper', 'huile', 'dessert'],
        turns: [
          gap(
            'Léa',
            ['Je vais ', ' les tomates.'],
            ['laver'],
            t(
              'Je vais laver les tomates.',
              'I’ll wash the tomatoes.',
              'Я помою помидоры.',
              'Ich wasche die Tomaten.',
              'Voy a lavar los tomates.',
              'Vou lavar os tomates.',
              'Lavo i pomodori.'
            )
          ),
          gap(
            'Omar',
            ['Et moi, je vais ', ' le concombre.'],
            ['couper'],
            t(
              'Et moi, je vais couper le concombre.',
              'And I’ll cut up the cucumber.',
              'А я нарежу огурец.',
              'Und ich schneide die Gurke.',
              'Y yo voy a cortar el pepino.',
              'E eu vou cortar o pepino.',
              'E io taglio il cetriolo.'
            )
          ),
          gap(
            'Léa',
            ['On ajoute un peu d’', ' à la fin.'],
            ['huile'],
            t(
              'On ajoute un peu d’huile à la fin.',
              'We add a little oil at the end.',
              'В конце добавим немного масла.',
              'Zum Schluss geben wir etwas Öl dazu.',
              'Añadimos un poco de aceite al final.',
              'Juntamos um pouco de azeite no fim.',
              'Alla fine aggiungiamo un po’ d’olio.'
            )
          ),
        ],
      },
      {
        title: 'Un gâteau pour dimanche',
        wordBank: ['ingrédients', 'beurre', 'four', 'casserole'],
        turns: [
          gap(
            'Rita',
            ['On a tous les ', ' pour le gâteau ?'],
            ['ingrédients'],
            t(
              'On a tous les ingrédients pour le gâteau ?',
              'Do we have all the ingredients for the cake?',
              'У нас есть все ингредиенты для пирога?',
              'Haben wir alle Zutaten für den Kuchen?',
              '¿Tenemos todos los ingredientes para el pastel?',
              'Temos todos os ingredientes para o bolo?',
              'Abbiamo tutti gli ingredienti per la torta?'
            )
          ),
          gap(
            'Max',
            ['Il nous manque du ', '.'],
            ['beurre'],
            t(
              'Il nous manque du beurre.',
              'We are missing some butter.',
              'Нам не хватает сливочного масла.',
              'Uns fehlt Butter.',
              'Nos falta mantequilla.',
              'Falta-nos manteiga.',
              'Ci manca il burro.'
            )
          ),
          gap(
            'Rita',
            ['D’accord, je vais en acheter. Tu peux préchauffer le ', ' ?'],
            ['four'],
            t(
              'D’accord, je vais en acheter. Tu peux préchauffer le four ?',
              'Okay, I’ll go and buy some. Can you preheat the oven?',
              'Хорошо, пойду куплю. Можешь разогреть духовку?',
              'Gut, ich kaufe welche. Kannst du den Ofen vorheizen?',
              'Vale, voy a comprarla. ¿Puedes precalentar el horno?',
              'Está bem, vou comprar. Podes pré-aquecer o forno?',
              'Va bene, vado a comprarlo. Puoi preriscaldare il forno?'
            )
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
          'Deux personnes choisissent leur dîner en regardant ce qu’il reste à la maison.',
          'Two people choose dinner based on what is left at home.',
          'Два человека выбирают ужин из оставшихся дома продуктов.',
          'Zwei Personen wählen ihr Abendessen anhand der Lebensmittel zu Hause.',
          'Dos personas eligen la cena según lo que queda en casa.',
          'Duas pessoas escolhem o jantar com o que resta em casa.',
          'Due persone scelgono la cena in base a ciò che rimane in casa.'
        ),
        task: t(
          'Propose un autre plat et répartis la préparation.',
          'Suggest another dish and divide the preparation.',
          'Предложи другое блюдо и распредели подготовку.',
          'Schlage ein anderes Gericht vor und teile die Zubereitung auf.',
          'Propón otro plato y reparte la preparación.',
          'Propõe outro prato e divide a preparação.',
          'Proponi un altro piatto e dividi i compiti.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Il manque un produit pendant la préparation des légumes.',
          'An ingredient is missing while preparing vegetables.',
          'Во время приготовления овощей не хватает одного продукта.',
          'Bei der Gemüsezubereitung fehlt eine Zutat.',
          'Falta un ingrediente al preparar las verduras.',
          'Falta um ingrediente durante a preparação dos legumes.',
          'Manca un ingrediente mentre si preparano le verdure.'
        ),
        task: t(
          'Explique quel produit manque et propose une solution.',
          'Explain what is missing and suggest a solution.',
          'Объясни, чего не хватает, и предложи решение.',
          'Erkläre, was fehlt, und schlage eine Lösung vor.',
          'Explica qué falta y propón una solución.',
          'Explica o que falta e propõe uma solução.',
          'Spiega cosa manca e proponi una soluzione.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Une amie demande comment préparer une soupe simple.',
          'A friend asks how to make a simple soup.',
          'Подруга спрашивает, как приготовить простой суп.',
          'Eine Freundin fragt, wie man eine einfache Suppe macht.',
          'Una amiga pregunta cómo preparar una sopa sencilla.',
          'Uma amiga pergunta como preparar uma sopa simples.',
          'Un’amica chiede come preparare una zuppa semplice.'
        ),
        task: t(
          'Explique ta propre recette en trois étapes.',
          'Explain your own recipe in three steps.',
          'Объясни свой рецепт в три этапа.',
          'Erkläre dein eigenes Rezept in drei Schritten.',
          'Explica tu propia receta en tres pasos.',
          'Explica a tua própria receita em três passos.',
          'Spiega la tua ricetta in tre passaggi.'
        ),
      },
      {
        level: 'A2',
        context: t(
          'Deux amis préparent des légumes au four.',
          'Two friends prepare roasted vegetables.',
          'Два друга готовят овощи в духовке.',
          'Zwei Freunde bereiten Ofengemüse zu.',
          'Dos amigos preparan verduras al horno.',
          'Dois amigos preparam legumes no forno.',
          'Due amici preparano delle verdure al forno.'
        ),
        task: t(
          'Demande comment aider et vérifie la température du four.',
          'Ask how to help and check the oven temperature.',
          'Спроси, чем помочь, и уточни температуру духовки.',
          'Frage, wie du helfen kannst, und prüfe die Ofentemperatur.',
          'Pregunta cómo ayudar y comprueba la temperatura del horno.',
          'Pergunta como ajudar e verifica a temperatura do forno.',
          'Chiedi come aiutare e verifica la temperatura del forno.'
        ),
      },
      {
        level: 'A1',
        context: t(
          'Des amis arrivent bientôt pour dîner.',
          'Friends are coming over for dinner soon.',
          'Скоро друзья придут на ужин.',
          'Freunde kommen bald zum Abendessen.',
          'Pronto llegan unos amigos a cenar.',
          'Os amigos chegam em breve para jantar.',
          'Degli amici arrivano presto per cena.'
        ),
        task: t(
          'Vérifie si le repas est prêt et propose ton aide.',
          'Check whether the meal is ready and offer your help.',
          'Уточни, готова ли еда, и предложи помощь.',
          'Prüfe, ob das Essen fertig ist, und biete Hilfe an.',
          'Comprueba si la comida está lista y ofrece tu ayuda.',
          'Verifica se o jantar está pronto e oferece ajuda.',
          'Controlla se la cena è pronta e offri il tuo aiuto.'
        ),
      },
    ],
    examples: [
      'Il manque un ingrédient.',
      'J’ai une recette très simple.',
      'Ajoute un peu de sel.',
      'Je prends deux cuillères d’huile.',
      'Il n’y a plus de beurre.',
      'Mets une cuillère à soupe d’huile.',
      'Fais chauffer l’eau dans une casserole.',
      'Je fais cuire les œufs dans une poêle.',
      'Préchauffe le four à 180 degrés.',
      'Je lave les légumes.',
      'Elle épluche les carottes.',
      'On coupe les tomates en petits morceaux.',
      'J’ajoute du fromage.',
      'Mélange les œufs et le lait.',
      'On fait cuire les pâtes.',
      'Goûte la soupe !',
      'Ce plat est délicieux.',
      'On prépare un gâteau pour le dessert.',
    ],
    questions: [
      {
        title: 'Il manque un ingrédient',
        question: 'Pourquoi Jules utilise-t-il de l’huile ?',
        options: [
          'Il n’y a plus de beurre.',
          'Il n’aime pas les légumes.',
          'Il prépare un dessert.',
        ],
        answerIndex: 0,
      },
      {
        title: 'Une soupe maison',
        question: 'Combien de temps Hugo laisse-t-il cuire la soupe ?',
        options: ['Dix minutes.', 'Environ vingt-cinq minutes.', 'Une heure.'],
        answerIndex: 1,
      },
    ],
    dictation: { title: 'On cuisine ensemble', index: 1 },
    conversation: {
      goal: t(
        'Prépare une soupe avec ton ami : choisis les ingrédients, explique une étape et propose ton aide.',
        'Make soup with your friend: choose ingredients, explain a step and offer help.',
        'Приготовь суп с другом: выбери ингредиенты, объясни этап и предложи помощь.',
        'Koche mit deinem Freund Suppe: Wähle Zutaten, erkläre einen Schritt und biete Hilfe an.',
        'Prepara una sopa con tu amigo: elige los ingredientes, explica un paso y ofrece ayuda.',
        'Prepara uma sopa com o teu amigo: escolhe os ingredientes, explica um passo e oferece ajuda.',
        'Prepara una zuppa con un amico: scegli gli ingredienti, spiega un passaggio e offri il tuo aiuto.'
      ),
      start: {
        prompt: 'On fait une soupe. Il nous faut quoi ?',
        replies: [
          {
            text: 'Des carottes et des pommes de terre.',
            kind: 'continue',
            next: {
              prompt: 'Très bien ! On commence comment ?',
              replies: [
                {
                  text: 'On lave les légumes et on les coupe.',
                  kind: 'continue',
                  next: {
                    prompt: 'Tu veux m’aider à faire cuire les légumes ?',
                    replies: [
                      {
                        text: 'Oui, je prends une casserole.',
                        kind: 'finish',
                        response: 'Parfait ! On met les légumes dans la casserole avec de l’eau.',
                      },
                      {
                        text: 'Oui, je mets la table d’abord.',
                        kind: 'finish',
                        response: 'Merci ! Je mets les légumes à cuire pendant ce temps.',
                      },
                      {
                        text: 'Le gâteau est au chocolat.',
                        kind: 'retry',
                        response: 'On prépare la soupe. Qu’est-ce que tu peux faire pour aider ?',
                      },
                    ],
                  },
                },
                {
                  text: 'On sert la soupe tout de suite.',
                  kind: 'retry',
                  response: 'Pas encore ! Qu’est-ce qu’on fait d’abord avec les légumes ?',
                },
                {
                  text: 'Il est huit heures.',
                  kind: 'retry',
                  response: 'Je te demande comment préparer les légumes.',
                },
              ],
            },
          },
          {
            text: 'Une table et deux chaises.',
            kind: 'retry',
            response: 'Pour la soupe, il nous faut surtout des ingrédients !',
          },
          {
            text: 'Du savon et du papier.',
            kind: 'retry',
            response: 'Quels légumes veux-tu mettre dans la soupe ?',
          },
        ],
      },
    },
  }
);
