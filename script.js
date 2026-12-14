// =====================================================
//  CODE FOURNI : tu n'as pas besoin de le modifier
// =====================================================

// Le tableau qui contiendra les 151 premiers Pokémon.
// Chaque Pokémon est un objet :
// { id: 1, name: 'bulbasaur', image: 'https://…', types: 'grass, poison', attack: 49, ability: 'overgrow', height: 0.7, weight: 6.9 }
let pokemons;

const requetes = [];
for (let i = 1; i <= 151; i++) {
  requetes.push(
    fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((res) => res.json()),
  );
}

Promise.all(requetes).then((resultats) => {
  pokemons = resultats.map((data) => ({
    id: data.id,
    name: data.name,
    image: data.sprites.front_default,
    types: data.types.map((t) => t.type.name).join(", "),
    attack: data.stats[1].base_stat, // puissance d'attaque
    ability: data.abilities[0].ability.name, // nom de la capacité
    height: data.height / 10, // en mètres
    weight: data.weight / 10, // en kilogrammes
  }));

  afficherPokemons(pokemons);
});

// =====================================================
//  À TOI DE JOUER (suis les étapes du README)
// =====================================================

// Sélectionner le conteneur qui va accueillir la liste des pokémons
// (stocke-le dans une variable nommée pokedex : c'est le nom utilisé dans le README)
const pokedex = document.getElementById("pokedex");


// Cette fonction est appelée automatiquement quand les Pokémon sont chargés.
function afficherPokemons(pokemons) {
  // ÉTAPE 5 (tri) : on vide le conteneur pour éviter les doublons quand on trie
  pokedex.innerHTML = "";

  // ÉTAPE 1 : regarde dans la console (F12) ce que contient "pokemons"
  // console.log(pokemons);

  // ÉTAPE 2 : affiche UNE carte, celle du premier Pokémon (pokemons[0])
  // On veut afficher son id - nom - image - type - attaque : - capacité :
  // Il faut également qu'elle ait un bouton de mise en favoris : <button class="favorite-btn">★</button>
  // -> Regarde bien style.css pour ajouter les classes adéquates

  // const firstCard = `
  //   <div class="card">
  //     <h2>${pokemons[0].name}</h2>
  //     <img src="${pokemons[0].image}" alt="${pokemons[0].name}" class="card-image">
  //     <div class="card-info">
  //       <p>Numéro : ${pokemons[0].id}</p>
  //       <p>Type : ${pokemons[0].types}</p>
  //       <p>Attaque : ${pokemons[0].attack}</p>
  //       <p>Capacité : ${pokemons[0].ability}</p>
  //       <p>Taille : ${pokemons[0].height} m</p>
  //       <p>Poids : ${pokemons[0].weight} kg</p>
  //       <button class="favorite-btn">★</button>
  //     </div>
  //   </div>
  // `;

  // pokedex.insertAdjacentHTML("beforeend", firstCard);

  // ÉTAPE 3 : remplace cette carte unique par une boucle forEach
  // pour afficher une carte par Pokémon

  pokemons.forEach((pokemon) => {
    // BONUS : l'étoile est jaune si le Pokémon est dans les favoris
    let classeFavori = "";
    if (getFavorites().includes(pokemon.id)) {
      classeFavori = "is-favorite";
    }

    const carte = `
      <li class="card">
        <a href="pokemon.html?id=${pokemon.id}">
          <h2 class="card-title">${pokemon.name}</h2>
          <img src="${pokemon.image}" alt="${pokemon.name}" class="card-image">
        </a>
        <div class="card-info">
          <p>Numéro : ${pokemon.id}</p>
          <p>Type : ${pokemon.types}</p>
          <p>Attaque : ${pokemon.attack}</p>
          <p>Capacité : ${pokemon.ability}</p>
          <p>Taille : ${pokemon.height} m</p>
          <p>Poids : ${pokemon.weight} kg</p>
          <button class="favorite-btn ${classeFavori}" data-id="${pokemon.id}">★</button>
        </div>
      </li>
    `;

    pokedex.insertAdjacentHTML("beforeend", carte); 
  })

  // ÉTAPE 6 : dans la carte, ajoute un lien <a href="pokemon.html?id=${pokemon.id}">
  // vers la page du Pokémon (voir le README), puis écris pokemon.js


  // ÉTAPE 4 (favoris) : une fois les cartes affichées, appelle activerFavoris() ici
  activerFavoris();

}

// ÉTAPE 4 : clic sur l'étoile
function activerFavoris() {
  // 1. Récupère tous les boutons avec la classe "favorite-btn" en utilisant querySelectorAll pour que le résultat soit un tableau
  // ( -> si getElementByClassname il faut convertir en tableau avec Array.from())
  // 2. Pour chaque bouton, ajoute un addEventListener('click', ...)
  // 3. Dans la fonction, bascule la classe "is-favorite" avec classList.toggle(...)
  const favoriteButtons = document.querySelectorAll(".favorite-btn");
  favoriteButtons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      bouton.classList.toggle("is-favorite");

      const idPokemon = Number(bouton.dataset.id);
      const favoris = getFavorites();

      if (favoris.includes(idPokemon)) {
        const position = favoris.indexOf(idPokemon);
        favoris.splice(position, 1);
      } else {
        favoris.push(idPokemon);
      }

      saveFavorites(favoris);
    });
  });

}

// ÉTAPE 5 : tri
// Les 3 boutons existent déjà dans index.html (ids : tri-id, tri-nom, tri-attaque).
// Pour chacun : getElementById + addEventListener('click', ...)
// puis pokemons.sort(...) et afficherPokemons(pokemons)
//   - nom     : (a, b) => a.name.localeCompare(b.name)
//   - attaque : (a, b) => b.attack - a.attack   (les plus forts en premier)
//   - id      : à toi de trouver ! (c'est un nombre, comme l'attaque, mais dans l'ordre croissant)

// BONUS
// Voir les favoris 

const searchInput = document.getElementById("recherche");
const typeFilter = document.getElementById("filtre-type");
let favoritesOnly = false;

function applyFilters() {
  const texte = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const favoris = getFavorites();

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.includes(texte) &&
    pokemon.types.includes(type) &&
    (!favoritesOnly || favoris.includes(pokemon.id))
  );
  afficherPokemons(filteredPokemons);

  if (filteredPokemons.length === 0) {
    const message = favoritesOnly && favoris.length === 0
      ? "Aucun favori pour le moment"
      : "Aucun Pokemon trouvé";
    pokedex.innerHTML = `<li class="empty-message">${message}</li>`;
  }
}

searchInput.addEventListener("input", applyFilters);
typeFilter.addEventListener("change", applyFilters);

const btnFilterId = document.getElementById("tri-id");
btnFilterId.addEventListener("click", () => {
  pokemons.sort((a, b) => a.id - b.id);
  favoritesOnly = false;
  applyFilters();
});

const btnFilterName = document.getElementById("tri-nom");
btnFilterName.addEventListener("click", () => {
  pokemons.sort((a, b) => a.name.localeCompare(b.name));
  favoritesOnly = false;
  applyFilters();
});

const btnFilterAttack = document.getElementById("tri-attaque");
btnFilterAttack.addEventListener("click", () => {
  pokemons.sort((a, b) => b.attack - a.attack);
  favoritesOnly = false;
  applyFilters();
});

const boutonFavoris = document.getElementById("voir-favoris");
boutonFavoris.addEventListener("click", () => {
  favoritesOnly = true;
  applyFilters();
});

const boutonVoirTous = document.getElementById("voir-tous");
boutonVoirTous.addEventListener("click", () => {
  document.getElementById("tri-id").click();
});

const boutons = document.querySelectorAll(".sort-buttons button:not(#voir-tous)");
boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.classList.remove("active"));
    bouton.classList.add("active");

    if (bouton.id === "voir-favoris") {
      boutonVoirTous.hidden = false;
    } else {
      boutonVoirTous.hidden = true;
    }
  });
});
