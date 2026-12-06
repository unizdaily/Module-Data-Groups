// Predict and explain first...
/* I predict that the title and serves will log correctly, but the
ingredients won't, because ${recipe} is the whole object. */

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

/* I was right: it logs [object Object] instead of the ingredients,
because an object is turned into that text inside a template string.
I use recipe.ingredients to get the array, and join("\n")
to put each ingredient on a new line. */

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:
${recipe.ingredients.join("\n")}`);
