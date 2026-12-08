
import { useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState(null)
  const [editRecipeName, setEditRecipeName] = useState('')
  const [editRecipeDescription, setEditRecipeDescription] = useState('')
  const [recipeList, setRecipeList] = useState([
    { name: 'Masala Dosa', description: 'A crispy South Indian breakfast favourite.' },
    { name: 'Veg Fried Rice', description: 'A simple and delicious rice dish.' },
    { name: 'Chocolate Cake', description: 'A sweet treat for chocolate lovers.' }
  ])
  const [newRecipeName, setNewRecipeName] = useState('')
  const [newIngredients, setNewIngredients] = useState('')
  const [newInstructions, setNewInstructions] = useState('')
  const recipes = recipeList

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  const handleAddRecipe = () => {
    if (
      newRecipeName.trim() === '' ||
      newIngredients.trim() === '' ||
      newInstructions.trim() === ''
    ) {
      alert('Please fill in all fields!')
      return
    }

    const newRecipe = {
      name: newRecipeName,
      description: `Ingredients: ${newIngredients}. Instructions: ${newInstructions}`
    }

    setRecipeList([...recipeList, newRecipe])

    setNewRecipeName('')
    setNewIngredients('')
    setNewInstructions('')
    setShowAddForm(false)
  }
  const handleEditRecipe = () => {
    if (
      editRecipeName.trim() === '' ||
      editRecipeDescription.trim() === ''
    ) {
      alert('Please fill in all fields!')
      return
    }

    setRecipeList(recipeList.map((recipe) =>
      recipe === editingRecipe
        ? {
          ...recipe,
          name: editRecipeName,
          description: editRecipeDescription
        }
        : recipe
    ))

    setEditingRecipe(null)
  }
  const handleDeleteRecipe = (recipeToDelete) => {
    const updatedRecipes = recipeList.filter(
      (recipe) => recipe !== recipeToDelete
    )

    setRecipeList(updatedRecipes)
  }
  return (
    <div>
      <nav>
        <h2>RecipeHub 🍽️</h2>
        <div>
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#" onClick={() => setShowAddForm(true)}>Add Recipe</a>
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
      {showAddForm && (
        <section className="add-recipe">
          <h2>Add a New Recipe</h2>
          <input
            type="text"
            placeholder="Enter recipe name"
            value={newRecipeName}
            onChange={(e) => setNewRecipeName(e.target.value)}
          />
          <textarea
            placeholder="Enter ingredients"
            value={newIngredients}
            onChange={(e) => setNewIngredients(e.target.value)}
          />
          <textarea
            placeholder="Enter cooking instructions"
            value={newInstructions}
            onChange={(e) => setNewInstructions(e.target.value)}
          />
          <button onClick={handleAddRecipe}>Add Recipe</button>
        </section>
      )}
      {editingRecipe && (
        <section className="add-recipe">
          <h2>Edit Recipe</h2>

          <input
            type="text"
            placeholder="Enter recipe name"
            value={editRecipeName}
            onChange={(e) => setEditRecipeName(e.target.value)}
          />

          <textarea
            placeholder="Enter recipe description"
            value={editRecipeDescription}
            onChange={(e) => setEditRecipeDescription(e.target.value)}
          />

          <button onClick={handleEditRecipe}>Save Changes</button>

          <button onClick={() => setEditingRecipe(null)}>Cancel</button>
        </section>
      )}

      <section className="recipes">
        <h2>Popular Recipes</h2>

        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <div className="recipe-card" key={recipe.name}>
              <h3>{recipe.name}</h3>
              <p>{recipe.description}</p>

              <button onClick={() => {
                setEditingRecipe(recipe)
                setEditRecipeName(recipe.name)
                setEditRecipeDescription(recipe.description)
                setShowAddForm(false)
              }}>
                Edit
              </button>
              <button onClick={() => handleDeleteRecipe(recipe)}>
                Delete
              </button>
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

