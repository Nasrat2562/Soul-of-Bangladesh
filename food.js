document.getElementById("search-btn").addEventListener("click", function () {
    const query = document.getElementById("search-input").value.trim();
    if (query !== "") {
        fetchRecipes(query);
    }
});

function fetchRecipes(query) {
    const loader = document.getElementById("loader");
    loader.style.display = "block";

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then((res) => res.json())
        .then((data) => {
            loader.style.display = "none";
            displayRecipes(data.meals || []);
        })
        .catch((err) => {
            loader.style.display = "none";
            alert("Error fetching recipes. Try again.");
            console.error(err);
        });
}

function fetchRecipesByCategory(category) {
    const loader = document.getElementById("loader");
    loader.style.display = "block";

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        .then((res) => res.json())
        .then((data) => {
            loader.style.display = "none";
            displayRecipes(data.meals || []);
        })
        .catch((err) => {
            loader.style.display = "none";
            alert("Error loading category.");
            console.error(err);
        });
}

function displayRecipes(recipes) {
    const container = document.getElementById("recipes");
    container.innerHTML = "";

    if (recipes.length === 0) {
        container.innerHTML = "<p>No recipes found.</p>";
        return;
    }

    recipes.forEach((meal) => {
        const col = document.createElement("div");
        col.className = "col mb-3";

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <div class="card-body text-center recipe-card">
                <figure>
                    <img class="img-fluid" src="${meal.strMealThumb}" alt="${meal.strMeal}">
                </figure>
                <h5 class="mb-2 fw-bold">${meal.strMeal}</h5>
                <button class="btn btn-warning" onclick="showRecipeDetails('${meal.idMeal}')">View Details</button>
            </div>
        `;

        col.appendChild(card);
        container.appendChild(col);
    });
}

function showRecipeDetails(mealId) {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        .then((res) => res.json())
        .then((data) => {
            const meal = data.meals[0];
            document.getElementById("popup-title").textContent = meal.strMeal;
            document.getElementById("popup-img").src = meal.strMealThumb;
            document.getElementById("popup-area").textContent = `Origin: ${meal.strArea}`;
            document.getElementById("popup-instructions").innerHTML = `<p>${meal.strInstructions}</p>`;
            document.getElementById("recipe-popup").style.display = "flex";
        });
}

document.getElementById("close-popup").addEventListener("click", function () {
    document.getElementById("recipe-popup").style.display = "none";
});
const recipes = {
  Beef: [
    {
      title: "Beef Rezala",
      img: "https://www.rajkonna.com.bd/wp-content/uploads/2021/07/beef-rezala.jpg",
      area: "Bangladesh",
      instructions: "Slow-cooked beef in yogurt-based gravy with subtle spices. Commonly served during Eid.",
    },
    {
      title: "Kacci Biryani",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4kT1Bk1sP53B9vAbJP8g1YX5nK3gx1iNgtA",
      area: "Old Dhaka",
      instructions: "Marinated beef with rice, cooked on dum with potatoes and spices. A signature wedding dish.",
    }
  ],
  Chicken: [
    {
      title: "Chicken Curry with Potato",
      img: "https://www.banglarecipes.com.au/wp-content/uploads/2020/06/Murgir-Rosuner-Jhol-1024x683.jpg",
      area: "Bangladesh",
      instructions: "Simple and spicy curry made with garlic, onions, and green chilies.",
    },
    {
      title: "Chicken Roast",
      img: "https://www.kalponikfoods.com/images/dishimg/roast.jpg",
      area: "Dhaka",
      instructions: "Rich dish with ghee, almonds, raisins, used in weddings and festivals.",
    }
  ],
  Dessert: [
    {
      title: "Doi Pitha",
      img: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/shaheen_ali/Doi_Pitha.jpg",
      area: "Sylhet",
      instructions: "Steamed rice cakes with sweet yogurt topping. A winter delicacy.",
    },
    {
      title: "Roshogolla",
      img: "https://cdn.tasteatlas.com/Images/Dishes/54b79b77f5e14be4a36d0a6d6fbbc148.jpg",
      area: "Bengal",
      instructions: "Soft, syrupy balls made from chhena (curdled milk).",
    }
  ]
};

// Handle fetching recipes
function fetchRecipesByCategory(category) {
  const container = document.getElementById('recipes');
  container.innerHTML = ''; // Clear previous
  document.getElementById('loader').classList.remove('hidden');

  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    recipes[category].forEach(recipe => {
      const card = document.createElement('div');
      card.className = 'bg-white rounded-lg shadow-md p-4 text-center';

      card.innerHTML = `
        <img src="${recipe.img}" alt="${recipe.title}" class="mx-auto mb-4 rounded-md max-h-48">
        <h3 class="font-bold text-lg mb-1">${recipe.title}</h3>
        <p class="text-sm italic text-gray-500 mb-2">${recipe.area}</p>
        <button class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md" onclick='showRecipe(${JSON.stringify(recipe)})'>See More</button>
      `;
      container.appendChild(card);
    });
  }, 800);
}

// food.js

// Function to show the modal with recipe details
function showRecipe(recipe) {
  const popup = document.getElementById("recipe-popup");
  const popupTitle = document.getElementById("popup-title");
  const popupImg = document.getElementById("popup-img");
  const popupArea = document.getElementById("popup-area");
  const popupInstructions = document.getElementById("popup-instructions");

  popupTitle.innerText = recipe.title;
  popupImg.src = recipe.img;
  popupImg.alt = recipe.title;
  popupArea.innerText = recipe.area ? `Origin: ${recipe.area}` : "";
  popupInstructions.innerText = recipe.instructions;

  popup.classList.remove("hidden");
  popup.classList.add("flex");
}

// Function to close the modal
function closePopup() {
  const popup = document.getElementById("recipe-popup");
  popup.classList.add("hidden");
  popup.classList.remove("flex");
}

// Close popup when clicking outside the modal content
window.addEventListener("click", function (e) {
  const popup = document.getElementById("recipe-popup");
  const content = document.getElementById("popup-content");
  if (e.target === popup) {
    closePopup();
  }
});

// Close popup on pressing ESC key
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closePopup();
  }
});
