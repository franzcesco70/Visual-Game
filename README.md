# Visual Game

Party game di disegno a coppie che si gioca dal browser, su telefono o computer, senza account.

## Come si gioca

1. Ognuno apre il sito, sceglie un nickname e un'icona.
2. Uno preme **Crea una stanza** e riceve un codice tipo `#11A1AA` (e un link di invito da copiare).
3. Gli altri scrivono il codice e premono **Entra**, oppure aprono il link di invito.
4. Ogni coppia crea la sua squadra con nome e pedina; chi ha creato la stanza avvia la partita.
5. Al proprio turno la squadra avanza di 3, 4, 5 o 6 caselle: 3 = oggetto, 4 = azione,
   5 = professione, luogo o animale, 6 = random. Uno disegna su carta, l'altro indovina entro 60 secondi.
   Se indovina prende il doblone della casella (100, 200 o 500), altrimenti torna dove era.
6. Le stelline fanno rubare un doblone a una squadra a scelta. Le carte Sorpresa fanno disegnare tutti:
   la prima coppia che indovina si sposta fino a 8 caselle avanti o indietro.
7. Chi arriva al traguardo fa una carta Random da 250 dobloni: se la indovina li incassa, se no supera
   il traguardo lo stesso senza incassare. Vale anche per chi ci arriva con lo spostamento della Sorpresa.
   Quando ci sono tutte le coppie vince chi ha più punti.

Si può anche giocare su un solo telefono passato di mano.

## Come funziona

- `index.html`: tutto il gioco (grafica, regole, parole).
- `mqtt.min.js`: libreria [MQTT.js](https://github.com/mqttjs/MQTT.js) 5.10.1 (licenza MIT). Ogni telefono si
  collega a un server MQTT pubblico e gratuito (broker.emqx.io, con broker.hivemq.com e test.mosquitto.org
  come riserva) che smista i messaggi della stanza. Chi guida la partita tiene lo stato del gioco; se esce,
  un altro giocatore prende il suo posto.

Il sito è pubblicato con GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).
