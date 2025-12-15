// Qui tengo le carte del gioco, cioè i percorsi delle immagini
let carte = [];
// Qui metto gli indici delle carte che ho girato
let girate = [];
// Questo conta quante coppie ho abbinato
let abbinate = 0;
// Questo è il tema che ho scelto
let temaSelezionato = "";

// Questa funzione la chiamo quando scelgo un tema, nasconde la scelta e mostra il gioco
function selezionaTema(tema) {
  temaSelezionato = tema;
  // Uso className per nascondere la sezione di scelta tema e mostrare il gioco
  document.getElementById("scelta-tema").className = "nascosto";
  document.getElementById("gioco").className = "";
  inizializzaGioco();
}

// Questa funzione mi dà le carte per il tema scelto, ogni immagine è ripetuta due volte
function ottieniCarteTema(tema) {
  if (tema === "calcio") {
    return [
      "Images.calcio/Cialda-per-torta-PAULO-DYBALA-Juventus-decorazione-alimentare-senza-glutine-topper-cake-img-02-Ostia-16-x-16-cm-B07NZXPKSD.jpg","Images.calcio/Cialda-per-torta-PAULO-DYBALA-Juventus-decorazione-alimentare-senza-glutine-topper-cake-img-02-Ostia-16-x-16-cm-B07NZXPKSD.jpg",
      "Images.calcio/Francesco_Totti_-_AS_Roma_1996-97.jpg","Images.calcio/Francesco_Totti_-_AS_Roma_1996-97.jpg",
      "Images.calcio/tmp-1095-g9RTNJlbItQu.webp","Images.calcio/tmp-1095-g9RTNJlbItQu.webp",
      "Images.calcio/Roberto_Baggio_-_Lanerossi_Vicenza.jpg","Images.calcio/Roberto_Baggio_-_Lanerossi_Vicenza.jpg",
      "Images.calcio/flat,750x,075,f-pad,750x1000,f8f8f8.u9.jpg","Images.calcio/flat,750x,075,f-pad,750x1000,f8f8f8.u9.jpg",
      "Images.calcio/Pixel.jpg","Images.calcio/Pixel.jpg",
      "Images.calcio/diego-maradona-playing-for-argentina-in-1986.jpg","Images.calcio/diego-maradona-playing-for-argentina-in-1986.jpg",
      "Images.calcio/neymar.barcellona.esulta.jpg.webp","Images.calcio/neymar.barcellona.esulta.jpg.webp"
    ];
  } else if (tema === "montagna") {
    return [
      "Images.montagne/4k-mountain-pictures-1z92yubz3vf7fzs0.jpg","Images.montagne/4k-mountain-pictures-1z92yubz3vf7fzs0.jpg",
      "Images.montagne/4k-ultra-hd-landscape-wallpaper-isljyp7mtx8nmr79.jpg","Images.montagne/4k-ultra-hd-landscape-wallpaper-isljyp7mtx8nmr79.jpg",
      "Images.montagne/11231dedecf14cda008f0e63ccc922e2.jpg","Images.montagne/11231dedecf14cda008f0e63ccc922e2.jpg",
      "Images.montagne/images (4).jpeg","Images.montagne/images (4).jpeg",
      "Images.montagne/images (5).jpeg","Images.montagne/images (5).jpeg",
      "Images.montagne/images (6).jpeg","Images.montagne/images (6).jpeg",
      "Images.montagne/photo-1503614472-8c93d56e92ce.jpeg","Images.montagne/photo-1503614472-8c93d56e92ce.jpeg",
      "Images.montagne/premium_photo-1673240367277-e1d394465b56.jpeg","Images.montagne/premium_photo-1673240367277-e1d394465b56.jpeg"
    ];
  } else if (tema === "macchine") {
    return [
      "Images.macchine/auto-familiare.jpg","Images.macchine/auto-familiare.jpg",
      "Images.macchine/HD-wallpaper-fiat-tipo-hatchback-2019-exterior-front-view-white-hatchback-new-white-tipo-italian-cars-fiat.jpg","Images.macchine/HD-wallpaper-fiat-tipo-hatchback-2019-exterior-front-view-white-hatchback-new-white-tipo-italian-cars-fiat.jpg",
      "Images.macchine/images (4).jpeg","Images.macchine/images (4).jpeg",
      "Images.macchine/images (5).jpeg","Images.macchine/images (5).jpeg",
      "Images.macchine/lamborghini-metallic-orange-car-4k-w0raqz9ef1ub9l34.jpg","Images.macchine/lamborghini-metallic-orange-car-4k-w0raqz9ef1ub9l34.jpg",
      "Images.macchine/mE9USpO.webp","Images.macchine/mE9USpO.webp",
      "Images.macchine/mercedes-car-4k-4vekjp29tah63ay0.jpg","Images.macchine/mercedes-car-4k-4vekjp29tah63ay0.jpg",
      "Images.macchine/ultra-wide-4k-car-2l5cn0q7ildho9j9.jpg","Images.macchine/ultra-wide-4k-car-2l5cn0q7ildho9j9.jpg"
    ];
  } else if (tema === "personaggi") {
    return [
      "Immagini.celebrità/Cristiano_Ronaldo_2018.jpg","Immagini.celebrità/Cristiano_Ronaldo_2018.jpg",
      "Immagini.celebrità/HD-wallpaper-celebrity-jeff-bezos.jpg","Immagini.celebrità/HD-wallpaper-celebrity-jeff-bezos.jpg",
      "Immagini.celebrità/HD-wallpaper-will-never-forget-iphone-apple-ipad-steve-jobs.jpg","Immagini.celebrità/HD-wallpaper-will-never-forget-iphone-apple-ipad-steve-jobs.jpg",
      "Immagini.celebrità/images (4).jpeg","Immagini.celebrità/images (4).jpeg",
      "Immagini.celebrità/images (5).jpeg","Immagini.celebrità/images (5).jpeg",
      "Immagini.celebrità/james-cameron-on-movie-set-mhhvkmaapfujpip6.jpg","Immagini.celebrità/james-cameron-on-movie-set-mhhvkmaapfujpip6.jpg",
      "Immagini.celebrità/jennifer-lawrence-american-actress-2021-photoshoot-3840x2160-4807.jpg","Immagini.celebrità/jennifer-lawrence-american-actress-2021-photoshoot-3840x2160-4807.jpg",
      "Immagini.celebrità/mark-zuckerberg_glamour_26jan16_pa_b.webp","Immagini.celebrità/mark-zuckerberg_glamour_26jan16_pa_b.webp"
    ];
  } else if (tema === "random") {
    return [
      "Images.random/albero-folta-chioma-alberi-verde-urbano-parco-giardino-by-fabio-roncaglia-adobe-stock-1200x800.jpeg","Images.random/albero-folta-chioma-alberi-verde-urbano-parco-giardino-by-fabio-roncaglia-adobe-stock-1200x800.jpeg",
      "Images.random/black-blum-lunch-box-original-1-k-842850-it.jpg","Images.random/black-blum-lunch-box-original-1-k-842850-it.jpg",
      "Images.random/capibara-e1682088652412-696x464.jpg","Images.random/capibara-e1682088652412-696x464.jpg",
      "Images.random/ELIANA_1.jpg","Images.random/ELIANA_1.jpg",
      "Images.random/images (4).jpeg","Images.random/images (4).jpeg",
      "Images.random/N_VER-MTB-908-GO.png","Images.random/N_VER-MTB-908-GO.png",
      "Images.random/photo-1587590227264-0ac64ce63ce8.jpeg","Images.random/photo-1587590227264-0ac64ce63ce8.jpeg",
      "Images.random/Razze_di_cani_guida_completa_a2c575fc8b.jpg","Images.random/Razze_di_cani_guida_completa_a2c575fc8b.jpg"
    ];
  }
}

// Questa funzione mescola l'array delle carte in modo casuale
function mescola(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
}

// Questa funzione prepara il gioco: prende le carte, resetta tutto e crea i quadratini
function inizializzaGioco() {
  carte = ottieniCarteTema(temaSelezionato);
  girate = [];
  abbinate = 0;
  let griglia = document.getElementById("griglia");
  griglia.innerHTML = "";

  for (let i = 0; i < carte.length; i++) {
    let div = document.createElement("div");
    div.id = "carta" + i;
    div.className = "carta";
    div.onclick = function() { giraCarta(i); };
    griglia.appendChild(div);
  }

  document.getElementById("messaggio").innerText = "";
}

// Questa funzione gira una carta quando la clicco, se non è già girata e non ho già girato due carte
function giraCarta(indice) {
  let div = document.getElementById("carta" + indice);
  if (div.innerHTML === "" && girate.length < 2) {
    let img = document.createElement("img");
    img.src = carte[indice];
    // Uso className per dare la classe CSS "immagine-carta" e fare in modo che l'immagine si adatti al quadrato
    img.className = "immagine-carta";
    div.appendChild(img);
    girate.push(indice);

    if (girate.length === 2) {
      controlla();
    }
  }
}

// Questa funzione controlla se le due carte girate sono uguali, se sì le lascia, se no le rigira dopo un secondo
function controlla() {
  let i1 = girate[0];
  let i2 = girate[1];
  let c1 = document.getElementById("carta" + i1);
  let c2 = document.getElementById("carta" + i2);

  if (carte[i1] === carte[i2]) {
    abbinate++;
    if (abbinate === carte.length / 2) {
      document.getElementById("messaggio").innerText = "Hai vinto!";
    }
  } else {
    // Rigiro le carte se non sono uguali
    c1.innerHTML = "";
    c2.innerHTML = "";
  }

  girate = [];
}
