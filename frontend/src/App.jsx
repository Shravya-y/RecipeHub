
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  useEffect(() => {
    fetch('http://localhost:5000/api/recipes')
      .then((response) => response.json())
      .then((data) => setRecipeList(data))
      .catch((error) => console.log('Error fetching recipes:', error))
  }, [])
  const [showAddForm, setShowAddForm] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [editingRecipe, setEditingRecipe] = useState(null)
  const [editRecipeName, setEditRecipeName] = useState('')
  const [editIngredients, setEditIngredients] = useState('')
  const [editInstructions, setEditInstructions] = useState('')
  const [recipeList, setRecipeList] = useState([])
  const [newRecipeName, setNewRecipeName] = useState('')
  const [newIngredients, setNewIngredients] = useState('')
  const [newInstructions, setNewInstructions] = useState('')
  const recipes = recipeList

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddRecipe = async () => {
    if (
      newRecipeName.trim() === '' ||
      newIngredients.trim() === '' ||
      newInstructions.trim() === ''
    ) {
      alert('Please fill in all fields!')
      return
    }

    try {
      const response = await fetch('http://localhost:5000/api/recipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: newRecipeName,
          ingredients: newIngredients,
          instructions: newInstructions
        })
      })

      const savedRecipe = await response.json()

      if (!response.ok) {
        throw new Error(savedRecipe.message || 'Failed to add recipe')
      }

      setRecipeList([...recipeList, savedRecipe])

      setNewRecipeName('')
      setNewIngredients('')
      setNewInstructions('')
      setShowAddForm(false)
      setCurrentPage('home')

      alert('Recipe added successfully!')
    } catch (error) {
      console.log('Error adding recipe:', error)
      alert('Could not add recipe. Please try again.')
    }
  }

  const handleEditRecipe = async () => {
    if (
      editRecipeName.trim() === '' ||
      editIngredients.trim() === '' ||
      editInstructions.trim() === ''
    ) {
      alert('Please fill in all fields!')
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/recipes/${editingRecipe._id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: editRecipeName,
            ingredients: editIngredients,
            instructions: editInstructions
          })
        }
      )

      const updatedRecipe = await response.json()

      if (!response.ok) {
        throw new Error(updatedRecipe.message || 'Failed to update recipe')
      }

      setRecipeList(recipeList.map((recipe) =>
        recipe._id === updatedRecipe._id ? updatedRecipe : recipe
      ))

      setEditingRecipe(null)
      alert('Recipe updated successfully!')
    } catch (error) {
      console.log('Error updating recipe:', error)
      alert('Could not update recipe. Please try again.')
    }
  }
  const handleDeleteRecipe = async (recipeToDelete) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/recipes/${recipeToDelete._id}`,
        {
          method: 'DELETE'
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message)
      }

      setRecipeList(currentRecipes =>
        currentRecipes.filter(
          recipe => recipe._id !== recipeToDelete._id
        )
      )

      alert('Recipe deleted successfully!')

    } catch (error) {
      console.log('Error deleting recipe:', error)
      alert('Could not delete recipe. Please try again.')
    }
  }
  return (
    <div>

      <nav>
        <h2>RecipeHub 🍽️</h2>
        <div>
          <a href="#" onClick={(e) => {
            e.preventDefault()
            setCurrentPage('home')
            setShowAddForm(false)
            setEditingRecipe(null)
          }}>Home</a>

          <a href="#" onClick={(e) => {
            e.preventDefault()
            setCurrentPage('explore')
            setShowAddForm(false)
            setEditingRecipe(null)
          }}>Explore</a>

          <a href="#" onClick={(e) => {
            e.preventDefault()
            setCurrentPage('add')
            setShowAddForm(true)
            setEditingRecipe(null)
          }}>Add Recipe</a>
        </div>
      </nav>



      {currentPage === 'home' && (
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
      )}

      {currentPage === 'add' && showAddForm && (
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
      {currentPage === 'home' && editingRecipe && (
        <section className="add-recipe">
          <h2>Edit Recipe</h2>

          <input
            type="text"
            placeholder="Enter recipe name"
            value={editRecipeName}
            onChange={(e) => setEditRecipeName(e.target.value)}
          />

          <textarea
            placeholder="Enter ingredients"
            value={editIngredients}
            onChange={(e) => setEditIngredients(e.target.value)}
          />

          <textarea
            placeholder="Enter cooking instructions"
            value={editInstructions}
            onChange={(e) => setEditInstructions(e.target.value)}
          />

          <button onClick={handleEditRecipe}>Save Changes</button>

          <button onClick={() => setEditingRecipe(null)}>Cancel</button>
        </section>
      )}


      {(currentPage === 'home' || currentPage === 'explore') && (
        <section className="recipes">
          <h2>{currentPage === 'home' ? 'Popular Recipes' : 'Explore Recipes'}</h2>

          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div className="recipe-card" key={recipe._id}>
                <h3>{recipe.name}</h3>
                <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                <p><strong>Instructions:</strong> {recipe.instructions}</p>

                <button onClick={() => {
                  setCurrentPage('home')
                  setEditingRecipe(recipe)
                  setEditRecipeName(recipe.name)
                  setEditIngredients(recipe.ingredients)
                  setEditInstructions(recipe.instructions)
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
      )}


      <footer>
        <p>© 2026 RecipeHub. Made with ❤️ for food lovers.</p>
      </footer>
    </div>
  )
}

export default App

