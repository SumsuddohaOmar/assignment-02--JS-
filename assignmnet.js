const allDrinks = () => {
  fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
    .then((res) => {
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    })
    .then((data) => {
      showDrinks(data);
    })
    .catch((err) => {
      console.error("Failed to fetch drinks: ", err.message);
      alert("The API server is currently unreachable. Please try again later.");
    });
};
// async function search() {
//   let text = searchInput.value;

//   let url = "";
//   if (text.length === 1) {
//     url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=" + text;
//   } else {
//     url = "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + text;
//   }

//   let response = await fetch(url);
//   let data = await response.json();

//   console.log(data.drinks);
// }
const showDrinks = (alldrinks) => {
  const drinksContainer = document.getElementById("drinks-container");

  alldrinks.drinks.forEach((singDrink) => {
    console.log(singDrink);
    const div = document.createElement("div");
    div.innerHTML = `
         <div class="card mt-3">       
         <img src="${singDrink.strDrinkThumb}/small" class="card-img-top" alt="${singDrink.strDrink}">       
         <div class="card-body">         
         <h5 
         class="card-title">${singDrink.strDrink}
         </h5>
         <p class="card-text">
         ${singDrink.strCategory}
         </p>
         <p class="card-text">
         ${singDrink.strInstructions.slice(0, 50)}
         </p>
         <div class="d-flex justify-content-between">
         <button type="button" class="btn-solid theme-primary btn-sm">
         Add to Cart
         </button>
         <button type="button" class="btn-solid theme-secondary btn-sm">
         Details
         </button>
         </div>
         </div>     
         </div>
    `;
    const showDrinks = document.getElementById("drinks-container");
    showDrinks.append(div);
  });
};

allDrinks();
