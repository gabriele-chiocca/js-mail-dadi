/*Mail,
Crea una lista di email di invitati ad una festa.
Chiedi all’utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.

Prima di partire a scrivere codice poniamoci qualche domanda:
Che ci sia un array da qualche parte?
Se dobbiamo confrontare qualcosa che "cosa" ci serve?

Nota: 
Non è necessario provvedere alla validazione delle email


Consigli del giorno:,
scriviamo sempre prima dei commenti in italiano per capire cosa vogliamo fare,
javascript non fa nulla da solo, dobbiamo dirgli noi cosa vogliamo fare,
si ma noi cosa vogliamo fare?,
torniamo a scrivere in italiano,
proviamo ad immaginare le operazioni che vogliamo far svolgere al nostro programma così come lo faremmo "a mano",
*/

/*Mail
const emailParty = [
  'gabriele@ciao.it',
  'giovanni@ciao.it',
  'pasquale@ciao.it',
  'ciro@ciao.it',
];

console.log(emailParty);

const mailUser = prompt('Inserisci la tua mail');

let foundUser = false;

for (i = 0; i < emailParty.length; i++) {
  if (emailParty[i] == mailUser) {
    foundUser = true;
    console.log('Utente trovato');
    break;
  }
}

if (!foundUser) {
  console.log('Utente non trovato');
} */

/*Gioco dei dadi,
Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto. */

//Dadi

const numUser = ((Math.random() * 1000) % 6).toFixed(0);
console.log(numUser);

const numPc = ((Math.random() * 1000) % 6).toFixed(0);
console.log(numPc);

if (numUser > numPc) {
  console.log("L'utente ha vinto");
} else if (numPc > numUser) {
  console.log('Il Pc ha vinto');
} else {
  console.log('Pareggio, il numero è uguale');
}
