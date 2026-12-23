const API = "https://www.thecocktaildb.com/api/json/v1/1/search.php";

let groupCount = 0;

const loadDrinks = (url) => {
  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    })
    .then((data) => {
      showDrinks(data.drinks);
    })
    .catch((err) => {
      console.error("Failed to fetch drinks: ", err.message);
      alert("The API server is currently unreachable. Please try again later.");
    });
};

const showDrinks = (drinks) => {
  const drinksContainer = document.getElementById("drinks-container");
  const notFound = document.getElementById("not-found");
  drinksContainer.innerHTML = "";

  if (!Array.isArray(drinks)) {
    notFound.classList.remove("d-none");
    return;
  }
  notFound.classList.add("d-none");

  drinks.forEach((drink) => {
    const div = document.createElement("div");
    div.className = "col-12 col-md-6 col-lg-4";
    div.innerHTML = `
      <div class="card hover-lift mt-3 h-100 shadow">
        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
        <div class="card-body">
          <h5 class="card-title">${drink.strDrink}</h5>
          <p class="card-text"><b>Category:</b> ${drink.strCategory}</p>
          <p class="card-text text-truncate">${drink.strInstructions}</p>
          <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn btn-primary btn-sm add-button">Add to Group</button>
            <button type="button" class="btn btn-secondary btn-sm details-button" data-bs-toggle="modal" data-bs-target="#details-modal">Details</button>
          </div>
        </div>
      </div>
    `;
    div.querySelector(".add-button").addEventListener("click", (e) => {
      if (groupCount >= 7) {
        alert("You can not add more than 7 drinks to a group.");
        return;
      }
      addToGroup(drink);
      e.target.textContent = "Added";
      e.target.disabled = true;
    });
    div
      .querySelector(".details-button")
      .addEventListener("click", () => showDetails(drink));
    drinksContainer.append(div);
  });
};

const addToGroup = (drink) => {
  groupCount++;

  const row = document.createElement("tr");
  row.innerHTML = `
    <th scope="row">${groupCount}</th>
    <td><img src="${drink.strDrinkThumb}" class="group-img rounded-circle" alt="${drink.strDrink}"></td>
    <td>${drink.strDrink}</td>
  `;
  document.getElementById("group-list").append(row);
  document.getElementById("drinksCount").innerText = groupCount;
};

const showDetails = (drink) => {
  document.getElementById("modal-title").textContent = drink.strDrink;
  document.getElementById("modal-body").innerHTML = `
    <img src="${drink.strDrinkThumb}" class="img-fluid rounded mb-3" alt="${drink.strDrink}">
    <p><b>Category:</b> ${drink.strCategory}</p>
    <p><b>Type:</b> ${drink.strAlcoholic}</p>
    <p><b>Glass:</b> ${drink.strGlass}</p>
    <p><b>Ingredient 1:</b> ${drink.strIngredient1}</p>
    <p><b>Ingredient 2:</b> ${drink.strIngredient2}</p>
    <p><b>Instructions:</b> ${drink.strInstructions}</p>
  `;
};

const search = () => {
  const text = document.getElementById("search-input").value.trim();

  if (text === "") {
    loadDrinks(API + "?f=a");
  } else if (text.length === 1) {
    loadDrinks(API + "?f=" + text);
  } else {
    loadDrinks(API + "?s=" + text);
  }
};

document.getElementById("search-button").addEventListener("click", search);
document.getElementById("search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") search();
});

loadDrinks(API + "?f=a");
