const tips = [
  "Chop onions evenly for better cooking",
  "Use fresh herbs for more flavor",
  "Preheat your oven for even baking",
  "Salt pasta water to enhance taste",
  "Rest meat after cooking for juiciness",
  // Add 10-20 more tips here for variety
];

function loadDailyRecipes() {
  const today = new Date().toDateString();
  const storedDate = localStorage.getItem("recipeDate");
  if (storedDate !== today) {
    fetch(`https://api.spoonacular.com/recipes/random?number=5&apiKey=aa563e80a0eb4523befa31de60c7dd9a`)
      .then(response => {
        if (!response.ok) throw new Error("API limit reached or error");
        return response.json();
      })
      .then(data => {
        const recipeList = document.getElementById("recipeList");
        recipeList.innerHTML = "";
        data.recipes.forEach(recipe => {
          const col = document.createElement("div");
          col.className = "col-md-6 recipe-card";
          col.innerHTML = `
            <div class="card">
              <img src="${recipe.image || 'https://via.placeholder.com/300x200?text=Recipe+Image'}" alt="${recipe.title}">
              <div class="card-body">
                <h5>${recipe.title}</h5>
                <h6>Ingredients:</h6>
                <ul>${recipe.extendedIngredients.slice(0, 5).map(ing => `<li>${ing.original}</li>`).join('')}</ul>
                <h6>Instructions:</h6>
                <p>${recipe.instructions ? recipe.instructions.slice(0, 200) + '...' : 'See full recipe'}</p>
                <button onclick="saveRecipe('${recipe.id}', '${recipe.title}')">Save</button>
              </div>
            </div>
          `;
          recipeList.appendChild(col);
        });
        localStorage.setItem("recipeDate", today);
      })
      .catch(error => {
        console.error(error);
        document.getElementById("recipeList").innerHTML = "<p>Recipes unavailable (API limit? Try tomorrow)</p>";
      });
  } else {
    // Optional: Load cached if available, but for freshness, refetch or show message
    document.getElementById("recipeList").innerHTML = "<p>Today's recipes already loaded. Refresh tomorrow!</p>";
  }
  // Daily tip
  const tipIndex = Math.floor(Math.random() * tips.length);
  document.getElementById("cookingTip").textContent = tips[tipIndex];
}

function saveRecipe(id, title) {
  let saved = JSON.parse(localStorage.getItem("savedRecipes") || "[]");
  if (!saved.some(r => r.id === id)) {
    saved.push({ id, title });
    localStorage.setItem("savedRecipes", JSON.stringify(saved));
    alert("Recipe saved!");
  } else {
    alert("Already saved!");
  }
}

window.onload = loadDailyRecipes;