// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;
const MAX_STUDENTU_CENTI = 300;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students === true) {
    maksa = Math.floor(maksa / 2);
    return Math.min(maksa, MAX_STUDENTU_CENTI);
  }
  return Math.min(maksa, MAX_MAKSA_CENTI);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return ((pirmaDiena + diena - 1) % 7 + 7) % 7;
}

function topKavetaji(maksas) {
  return [...maksas].sort((a, b) => b - a).slice(0, 3);
}

function formatetEur(centi) {
  const zime = centi < 0 ? "-" : "";
  centi = Math.abs(centi);
  const eiro = Math.floor(centi / 100);
  const c = String(centi % 100).padStart(2, "0");
  return `${zime}${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  if (!maksas || maksas.length === 0) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

function kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []) {
  if (atdots <= termins) {
    return 0;
  }

  let dienas = 0;

  for (let d = termins + 1; d <= atdots; d++) {
    if (nedelasDiena(d, pirmaDiena) !== 6 && !svetki.includes(d)) {
      dienas++;
    }
  }

  return dienas;
}

module.exports = { kavetasDienas, kavetasDarbaDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums };
