
import { useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const recipes = [
    { name: 'Masala Dosa', description: 'A crispy South Indian breakfast favourite.' },
    { name: 'Veg Fried Rice', description: 'A simple and delicious rice dish.' },
    { name: 'Chocolate Cake', description: 'A sweet treat for chocolate lovers.' }
  ]

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return (
    <div>
      <nav>
        <h2>RecipeHub 🍽️</h2>
        <div>
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">Add Recipe</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Discover Delicious Recipes</h1>
        <p>Find your favourite recipes and share your cooking ideas.</p>
        <input
          type="text"
          placeholder="Search for recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button>Search</button>
      </section>

      <section className="recipes">
        <h2>Popular Recipes</h2>

        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <div className="recipe-card" key={recipe.name}>
              <h3>{recipe.name}</h3>
              <p>{recipe.description}</p>
            </div>
          ))
        ) : (
          <p>No recipes found. Try another search!</p>
        )}
      </section>

      <footer>
        <p>© 2026 RecipeHub. Made with ❤️ for food lovers.</p>
      </footer>
    </div>
  )
}

export default App

