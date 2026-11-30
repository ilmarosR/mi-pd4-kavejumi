# koda skaidrošana trīs līmeņos

Paskaidro šo JavaScript kodu trīs līmeņos: 1) viens teikums: ko dara visa programma; 2) katrai funkcijai: ievade, izvade, viens piemērs ar konkrētām vērtībām; 3) rindas, kuras iesācējs visdrīzāk saprastu nepareizi, un kāpēc. NEMAINI kodu.

// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students) {
    maksa = Math.round(maksa / 2);
  }
  return Math.min(maksa, MAX_MAKSA_CENTI);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return (pirmaDiena + diena - 1) % 7;
}

function topKavetaji(maksas) {
  return [...maksas].sort().reverse().slice(0, 3);
}

function formatetEur(centi) {
  const eiro = Math.floor(centi / 100);
  const c = String(centi % 100).padStart(2, "0");
  return `${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  if (!maksas) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

module.exports = { kavetasDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums };

---

Šie ir bibliotēkas noteikumi. Kuras funkcijas tos neizpilda? Katram gadījumam dod: noteikuma numuru, konkrētu ievadi, ko kods atgriež un kas būtu pareizi pēc noteikuma.

Nr.	Noteikums
N1	Kavētās dienas: dienas pēc termiņa līdz atdošanas dienai. Ja grāmata atdota laikā vai agrāk, kavējuma nav
N2	Maksa ir 15 centi par dienu, bet ne vairāk kā 500 centi
N3	Studentiem maksa ir puse, noapaļota uz leju (par labu lasītājam)
N4	Nedēļas diena: 0 = pirmdiena ... 6 = svētdiena. Dienas numurē no gada sākuma, 1 = 1. janvāris, 0 = iepriekšējā gada 31. decembris
N5	Summas rāda formātā „12,34 €”; negatīvu summu (atmaksu) attēlo ar mīnusa zīmi, piemēram, „-1,50 €” (U2 papildu gadījums)
N6	Ja maksas nav, kopsavilkumā rāda „Nav kavējumu”
N7	Ja kavējumu nav, kopsavilkumā rāda „Nav kavējumu”

---

# labošana pēc neveiksmīga testa

Noteikums N3: Studentiem maksa ir puse, noapaļota uz leju (par labu lasītājam)

Tests neizdevās:  KĻŪDA maksaCenti(3, true) gaidīts 22 ir 23

Funkcija: 
function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students) {
    maksa = Math.round(maksa / 2);
  }
  return Math.min(maksa, MAX_MAKSA_CENTI);
}

 Paskaidro, kāpēc rezultāts ir 23, un dod TIKAI izlaboto funkciju maksaCenti. 
Nemaini nosaukumu un parametrus.

---

Noteikums N4: Nedēļas diena: 0 = pirmdiena ... 6 = svētdiena. Dienas numurē no gada sākuma, 1 = 1. janvāris, 0 = iepriekšējā gada 31. decembris


Tests neizdevās:  KĻŪDA nedelasDiena(0, 0) gaidīts 6 ir -1

Funkcija: 
function nedelasDiena(diena, pirmaDiena = 3) {
  return (pirmaDiena + diena - 1) % 7;
}

 Paskaidro, kāpēc rezultāts ir -1, un dod TIKAI izlaboto funkciju nedelasDiena. 
Nemaini nosaukumu un parametrus.

---

Noteikums N6: Ja maksas nav, kopsavilkumā rāda „Nav kavējumu”

Tests neizdevās:  KĻŪDA topKavetaji([45, 500, 120, 9]) gaidīts [500,120,45] ir [9,500,45]

Funkcija: 
function topKavetaji(maksas) {
  return [...maksas].sort().reverse().slice(0, 3);
}

 Paskaidro, kāpēc rezultāts ir [9,500,45], un dod TIKAI izlaboto funkciju nedelasDiena. 
Nemaini nosaukumu un parametrus.

---

Noteikums N7: Ja kavējumu nav, kopsavilkumā rāda „Nav kavējumu”

Tests neizdevās:  KĻŪDA kopsavilkums([]) gaidīts "Nav kavējumu" ir "0 kavējumi, kopā 0,00 €"

Funkcija: 
function kopsavilkums(maksas) {
  if (!maksas) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

 Paskaidro, kāpēc rezultāts ir "0 kavējumi, kopā 0,00 €", un dod TIKAI izlaboto funkciju kopsavilkums. 
Nemaini nosaukumu un parametrus.

---

Noteikums N5: Summas rāda formātā „12,34 €”; negatīvu summu (atmaksu) attēlo ar mīnusa zīmi, piemēram, „-1,50 €” (U2 papildu gadījums)

Tests neizdevās:  KĻŪDA formatetEur(-150) gaidīts "-1,50 €" ir "-2,-50 €"

Funkcija: 
function formatetEur(centi) {
  const eiro = Math.floor(centi / 100);
  const c = String(centi % 100).padStart(2, "0");
  return `${eiro},${c} €`;
}

 Paskaidro, kāpēc rezultāts ir "-2,-50 €", un dod TIKAI izlaboto funkciju formatetEur. 
Nemaini nosaukumu un parametrus.

---


# jautājumi pirms algoritma

Bibliotēkas prasība: „Kavējuma maksu aprēķināsim tikai par dienām, kurās bibliotēka strādā. Svētdienas un svētku dienas neieskaitīsim.” 
NERAKSTI KODU. 
Vispirms uzdod līdz pieciem jautājumiem par neskaidrajiem nosacījumiem, kas jāprecizē pirms algoritma izstrādes.

---

Funkcija: kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []).

Nr.	Modeļa jautājums	Mana atbilde
1	1. Bibliotēkas darba dienas: Vai bibliotēka strādā no pirmdienas līdz sestdienai, vai arī ir citas dienas, kad tā ir slēgta?	Bibliotēka strādā no pirmdienas līdz sestdienai. Sestdienas ieskaita; svētdienas (nedelasDiena(d, pirmaDiena) = 6) neieskaita. Tādēļ šajā uzdevumā „darba diena” nozīmē bibliotēkas darba dienu, nevis ierasto pirmdienu–piektdienu.
2	2. Svētku dienas: Vai jāņem vērā visas Latvijas oficiālās svētku dienas, tostarp mainīgā datuma svētki un pārceltās brīvdienas?	svetki satur izslēdzamo dienu numurus. Diena, kas vienlaikus ir svētdiena un svētku diena, netiek atskaitīta divreiz; atkārtoti svētku ieraksti nedrīkst mainīt rezultātu.
3	3. Kavējuma periods: Vai maksas aprēķinā jāiekļauj grāmatas atdošanas diena, ja tā ir bibliotēkas darba diena, bet atdošanas termiņa diena nav jāiekļauj?	Skaita dienas d, kur termins < d ≤ atdots.
4	4. Datumu uzskaite: Vai kavējums var turpināties pāri kalendārā gada robežai? Kā tiks norādīts gads, lai varētu pareizi noteikt nedēļas dienas un svētku datumus?	Ja atdots ≤ termins, rezultāts ir 0. Pieņem, ka ievadītie dienu numuri attiecas uz vienu 365 dienu gadu (2026. gadu) un termins, atdots un svetki satur veselus dienu numurus. Pāreja starp gadiem un ievades validācija šajā uzdevumā nav jāīsteno.
5	5. Esošie maksas noteikumi: Vai saglabājas maksa 15 centi par ieskaitīto kavējuma dienu, maksimālā maksa 500 centi un studentu 50 % atlaide ar noapaļošanu uz leju?	Jā.

---

Tagad uzraksti algoritmu vārdos (soli pa solim, bez koda) un norādi: 
1) cik operāciju tas veic atkarībā no dienu skaita;
2) kuras esošās kavejumi.js funkcijas tas izmanto; 
3) robežgadījumus ar gaidāmo rezultātu.

---

Uzraksti funkciju kavetasDarbaDienas pēc apstiprinātā algoritma. Izmanto esošo nedelasDiena un saglabā parametrus (termins, atdots, pirmaDiena = 3, svetki = []). Atgriez tikai jauno funkciju un atjaunināto module.exports izteiksmi.

---
