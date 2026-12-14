import type { AcademyId, AppLanguage } from '../types/world';
import { translator } from './puzzles';

export type Path = 0 | 1;
export type Lanterns = Partial<Record<AcademyId, Path>>;

export const festivalName = (lang: AppLanguage) =>
  translator(lang)('La noche de los faroles', 'Farolen gaua', 'Lantern night');

export function storyFor(id: AcademyId, lang: AppLanguage) {
  const t = translator(lang);
  switch (id) {
    case 'historia':
      return {
        title: t('El reloj de Ortz', 'Ortzen erlojua', 'Ortz’s clock'),
        scenes: [
          t(
            'El reloj del castillo ha dado trece campanadas. ¡Los siglos se han caído al suelo! Ayúdame a colocarlos antes de que suene otra vez.',
            'Gazteluko erlojuak hamahiru kanpai jo ditu. Mendeak lurrera erori dira! Lagundu ordenatzen berriz jo baino lehen.',
            'The castle clock struck thirteen. The centuries fell out! Help me put them back before it chimes again.',
          ),
          t(
            '¡Tic! La aguja corta se mueve. La larga se ha enganchado en cuatro recuerdos. ¿En qué orden ocurrieron?',
            'Tik! Orratz motza badabil. Luzea lau oroitzapenetan trabatu da. Zein ordenatan gertatu ziren?',
            'Tick! The short hand moves. The long one is snagged on four memories. Which came first?',
          ),
          t(
            '¡Tac! Se abre una caja con cuatro fechas. Dos parecen contar hacia atrás. La más antigua abre la primera cerradura.',
            'Tak! Kutxa batean lau data daude. Bik atzera egiten dutela dirudi. Zaharrenak lehen sarraila irekiko du.',
            'Tock! A box opens on four dates. Two seem to run backwards. The oldest unlocks the first latch.',
          ),
        ],
        fork: t(
          'Dentro hay un farol que ilumina un recuerdo. ¿Qué viaje quieres ver desde la torre?',
          'Barruan oroitzapen bat argitzen duen farola dago. Zein bidaia ikusi nahi duzu dorretik?',
          'Inside is a lantern that lights up a memory. Which voyage shall we watch from the tower?',
        ),
        choices: [t('Por mar', 'Itsasoz', 'By sea'), t('Por el aire', 'Airez', 'By air')],
        endings: [
          t(
            'Las velas de un barco cruzan la pared. Ortz por fin reconoce el dibujo que su abuela grabó en el reloj.',
            'Itsasontzi baten belak horman zehar doaz. Hortxe dago amonak erlojuan grabatutako irudia!',
            'Sails glide across the wall. Ortz finally recognises the picture Grandma carved into the clock.',
          ),
          t(
            'Una sombra con alas planea por el techo. Ortz corre a abrir la ventana y el avión de luz sale a dar la vuelta al valle.',
            'Hegodun itzal bat sabaian dabil. Ortzek leihoa ireki eta argizko hegazkinak haranari bira egin dio.',
            'A winged shadow sails across the ceiling. Ortz opens the window and the plane of light loops over the valley.',
          ),
        ],
      };
    case 'zientzia':
      return {
        title: t('El cielo de bolsillo', 'Poltsikoko zerua', 'A pocket sky'),
        scenes: [
          t(
            'Guardé un cielo diminuto en mi bolsillo para la fiesta. Al sacarlo, ¡los planetas salieron rodando por el observatorio!',
            'Zeru txiki bat poltsikoan gorde dut jairako. Atera dudanean, planetak biraka joan dira behatokian zehar!',
            'I packed a tiny sky in my pocket for the festival. When I pulled it out, planets rolled all over the observatory!',
          ),
          t(
            'Ya giran, pero la Luna tapa el Sol entero. Creo que intercambié las lentes de aumento.',
            'Biraka dabiltza, baina Ilargiak Eguzkia guztiz estaltzen du. Lupak nahastu ditut!',
            'They spin again, but the Moon fills my whole sky. I think I mixed up the magnifying lenses.',
          ),
          t(
            '¡Hay vaho en el cristal! Una gota quiere volver al mar. Dibujemos su viaje para despejar el cielo.',
            'Lurruna dago kristalean! Tanta batek itsasora itzuli nahi du. Marraztu haren bidaia zerua garbitzeko.',
            'Mist on the glass! A drop wants to go home to the sea. Trace its journey to clear the sky.',
          ),
        ],
        fork: t(
          'El cristal deja pasar un rayo. Puedo enviarlo a un farol con dos espejos. ¿Cuál encendemos?',
          'Argi izpi bat kristaletik igaro da. Bi ispilurekin farol batera bidal dezaket. Zein piztuko dugu?',
          'A ray shines through the glass. Two mirrors can steer it to a lantern. Which one shall we light?',
        ),
        choices: [t('La Luna', 'Ilargia', 'The Moon'), t('La estrella', 'Izarra', 'The star')],
        endings: [
          t(
            'Una luna de plata cabe ahora en la palma de Izar. Esta vez le cose un bolsillo con cremallera.',
            'Zilarrezko ilargia Izarren eskuan kabitzen da. Oraingoan kremaileradun poltsikoa josi dio.',
            'A silver moon fits in Izar’s palm. This time Izar sews a zip into the pocket.',
          ),
          t(
            'La estrella dibuja puntitos de luz en la cúpula. Izar los une con un hilo y aparece una constelación con tu silueta.',
            'Izarrak argi puntuak margotu ditu kupulan. Hari batez lotuta, zure itxurako konstelazioa agertu da.',
            'The star paints dots on the dome. Izar joins them with thread and a constellation takes your shape.',
          ),
        ],
      };
    case 'natura':
      return {
        title: t('La última abeja', 'Azken erlea', 'The last bee'),
        scenes: [
          t(
            'Todas las abejas han vuelto a la colmena menos una. Oigo un zumbido en una semilla hueca. ¿Le damos un árbol donde descansar?',
            'Erle guztiak itzuli dira erlauntzera, bat izan ezik. Burrunba entzun dut hazi huts batean. Zuhaitz bat haziko dugu atseden har dezan?',
            'Every bee is back in the hive except one. I hear buzzing in a hollow seed. Shall we grow her a shady tree?',
          ),
          t(
            'La abeja sale de su escondite. Busca a una amiga que era oruga ayer. ¿En qué se habrá convertido?',
            'Erlea ezkutalekutik atera da. Atzo beldarra zen lagunaren bila dabil. Zer izango da orain?',
            'Out she comes! She’s looking for a friend who used to be a caterpillar. What could her friend look like now?',
          ),
          t(
            'Su amiga dejó un mapa en una hoja mordida. Sigue las flechas de la comida y encontraremos el prado.',
            'Lagunak mapa bat utzi du hosto koskatuan. Jarraitu janariaren geziei belardia aurkitzeko.',
            'Her friend left a map on a nibbled leaf. Follow the food arrows to find the meadow.',
          ),
        ],
        fork: t(
          '¡Ahí está la colmena! La abeja aún puede llevar polen de flor en flor. ¿Por dónde la guiamos?',
          'Hor dago erlauntza! Erleak oraindik polena eraman dezake lorez lore. Nondik joango gara?',
          'There’s the hive! She can still carry pollen from flower to flower. Which way shall we guide her?',
        ),
        choices: [t('El arroyo', 'Erreka', 'The stream'), t('El sendero', 'Bidezidorra', 'The path')],
        endings: [
          t(
            'Su zumbido se mezcla con el agua. Iratxo cuelga el farol en la orilla. ¡En el reflejo hay otro!',
            'Burrunba uraren hotsarekin nahastu da. Iratxok farola ertzean jarri du. Islan beste bat dago!',
            'Her hum blends with the water. Iratxo hangs the lantern on the bank. Its reflection makes two!',
          ),
          t(
            'Las abejas salen a recibirla. Iratxo ilumina el sendero para que mañana hasta la más pequeña sepa volver.',
            'Erleak harrera egitera atera dira. Iratxok bidea argitu du bihar txikienak ere etxera itzultzen jakin dezan.',
            'The bees fly out to greet her. Iratxo lights the path so even the smallest can find her way home tomorrow.',
          ),
        ],
      };
    case 'ku':
      return {
        title: t('El molino de Lau', 'Lauren errota', 'Lau’s mill'),
        scenes: [
          t(
            'Prometí pan para la fiesta y el molino se ha parado. ¡Por un solo kilo de más se atascan las aspas!',
            'Jairako ogia agindu dut eta errota gelditu da. Kilo bakar bat sobera eta hegalak trabatu egiten dira!',
            'I promised bread for the festival and the mill stopped. Just one extra kilo jams the sails!',
          ),
          t(
            '¡Vuelve a girar! Pero han llegado tres familias más. Necesitamos otra tanda de harina.',
            'Berriro biraka! Beste hiru familia etorri dira ordea. Irin gehiago behar dugu.',
            'It turns again! But three more families just arrived. We need another batch of flour.',
          ),
          t(
            'Mientras sube la masa, mira esas gallinas. ¡Van directas al trigo! Cerremos el huerto.',
            'Orea harrotu bitartean, begira oiloei. Garira doaz! Itxi dezagun baratzea.',
            'While the dough rises, look at those hens. Straight for the wheat! Let’s fence the garden.',
          ),
        ],
        fork: t(
          'El pan ya huele desde la plaza. Hay que equilibrar las alforjas para repartirlo. ¿Qué llevamos?',
          'Plazaraino iristen da ogi usaina. Zorroak orekatu behar ditugu banatzeko. Zer eramango dugu?',
          'You can smell bread from the square. Balance the saddlebags for delivery. What shall we take?',
        ),
        choices: [t('Panecillos', 'Ogitxoak', 'Rolls'), t('Hogazas', 'Ogi handiak', 'Loaves')],
        endings: [
          t(
            'Lau guarda el último panecillo para quien llega tarde. En la ventana, el farol encendido dice que aún queda sitio.',
            'Lauk azken ogitxoa gorde du berandu datorrenarentzat. Leihoko farolak tokia dagoela dio.',
            'Lau saves the last roll for a late arrival. A lantern in the window says there’s still room.',
          ),
          t(
            'La hogaza más grande pasa de mano en mano bajo el farol. Cuando vuelve a Lau solo quedan migas y una nota de agradecimiento.',
            'Ogi handiena eskuz esku dabil farolpean. Laurengana itzultzean apurrak eta esker ohar bat besterik ez dago.',
            'The biggest loaf goes from hand to hand under the lantern. It comes back to Lau as crumbs and a thank-you note.',
          ),
        ],
      };
    case 'bira':
      return {
        title: t('La carta sin sello', 'Zigilurik gabeko gutuna', 'The unstamped letter'),
        scenes: [
          t(
            'Esta carta es para Kimu. El viento se llevó el sello y parte de la dirección. Preguntemos dónde está.',
            'Gutun hau Kimurentzat da. Haizeak zigilua eta helbidearen zati bat eraman ditu. Non dago Kimu?',
            'This letter is for Kimu. The wind took the stamp and half the address. Let’s ask where Kimu is.',
          ),
          t(
            'Acaba de pasar por aquí. Alguien le vio doblar la esquina. ¿Cómo preguntamos adónde va?',
            'Hemendik igaro berri da. Norbaitek izkina hartzen ikusi du. Nola galdetuko dugu nora doan?',
            'Just missed Kimu! Someone saw a little green blur turn the corner. How do we ask where Kimu is going?',
          ),
          t(
            'Hay dos juegos de huellas. Para saber cuáles son las de Kimu, averigua de dónde viene.',
            'Bi arrasto daude. Kimurenak zein diren jakiteko, aurkitu nondik datorren.',
            'Two sets of tracks! To spot Kimu’s, find out where Kimu came from.',
          ),
        ],
        fork: t(
          '¡La carta se abre sola! Lleva dos mapas con indicaciones en euskera. ¿Dónde quedamos con Kimu?',
          'Gutuna berez ireki da! Bi mapa daude, argibideak euskaraz. Non elkartuko gara Kimurekin?',
          'The letter opens by itself! Two maps, both in Basque. Where shall we meet Kimu?',
        ),
        choices: [t('En casa', 'Etxean', 'At home'), t('En el bosque', 'Basoan', 'In the woods')],
        endings: [
          t(
            'Kimu lee la invitación en voz alta. Luma dobla el papel hasta formar un farol y lo cuelga sobre la puerta.',
            'Kimuk gonbidapena ozen irakurri du. Lumak papera tolestu, farola egin eta ate gainean jarri du.',
            'Kimu reads the invitation aloud. Luma folds the paper into a lantern and hangs it above the door.',
          ),
          t(
            '«Ongi etorri», dice la carta. Kimu y Luma dejan un farol en la rama más baja para dar la bienvenida a los más pequeños.',
            '«Ongi etorri» dio gutunak. Kimuk eta Lumak farola utzi dute adarrik baxuenean txikienei ongietorria egiteko.',
            '“Ongi etorri”, says the letter. Kimu and Luma hang a lantern on the lowest branch to welcome the littlest guests.',
          ),
        ],
      };
    case 'doinu':
      return {
        title: t('El eco tímido', 'Oihartzun lotsatia', 'The shy echo'),
        scenes: [
          t(
            'Anoche el eco cantaba conmigo. Hoy se esconde en la bocina del quiosco. Prueba a llamarlo con tres notas.',
            'Bart oihartzunak nirekin abestu zuen. Gaur kioskoko bozinan ezkutatu da. Deitu hiru notarekin.',
            'Last night the echo sang with me. Today it’s hiding in the bandstand horn. Call it with three notes.',
          ),
          t(
            '¡Se asomó un poquito! Dice que le da vértigo subir tan alto. Dale una melodía que vuelva a casa.',
            'Pixka bat agertu da! Hain gora igotzeak beldurra ematen dio. Jo etxera itzultzen den doinua.',
            'It peeked out! It’s afraid of heights. Give it a tune that finds its way home.',
          ),
          t(
            'Ya se atreve a cantar. Antes de saltar coge impulso repitiendo el primer sonido. ¿Lo hacemos juntos?',
            'Abestera ausartu da. Jauzi aurretik lehen soinua errepikatzen du indarra hartzeko. Elkarrekin?',
            'It dares to sing! Before the leap it repeats the first sound for courage. Can we join in?',
          ),
        ],
        fork: t(
          'El eco quiere un solo. Dejemos huecos para que pueda contestar. ¿Qué ritmo le damos?',
          'Oihartzunak bakarka jo nahi du. Utzi tarteak erantzun dezan. Zein erritmo emango diogu?',
          'The echo wants a solo. Leave gaps so it can answer. Which beat shall we give it?',
        ),
        choices: [
          t('Gotas de lluvia', 'Euri tantak', 'Raindrops'),
          t('Pasos de baile', 'Dantza pausoak', 'Dance steps'),
        ],
        endings: [
          t(
            'En cada pausa cae una nota como una gota de lluvia. Txio apaga el micrófono. El eco ya canta solo bajo su farol.',
            'Isilune bakoitzean nota bat erortzen da euri tanta bezala. Txiok mikrofonoa itzali du. Oihartzuna bakarrik ari da kantuan farolpean.',
            'A note falls like rain into each pause. Txio turns off the microphone. The echo sings alone under its lantern.',
          ),
          t(
            'Txio marca el compás con las alas. El eco sale de la bocina, hace una reverencia y lleva su farol al baile.',
            'Txiok hegoekin markatu du erritmoa. Oihartzuna bozinatik atera da, agurra egin eta farola dantzara eraman du.',
            'Txio beats time with both wings. The echo steps out of the horn, bows and takes its lantern to the dance.',
          ),
        ],
      };
  }
}
