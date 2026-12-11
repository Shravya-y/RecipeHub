const dns = require('dns')
dns.setServers(['8.8.8.8', '1.1.1.1'])
require('dotenv').config()
const cors = require('cors')
const express = require('express')
const connectDB = require('./db')
const Recipe = require('./models/Recipe')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 5000

app.get('/', (req, res) => {
    res.send('Welcome to RecipeHub Backend!')
})
app.get('/api/recipes', async (req, res) => {
    try {
        const recipes = await Recipe.find()
        res.json(recipes)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

app.post('/api/recipes', async (req, res) => {
    try {
        const newRecipe = new Recipe({
            name: req.body.name,
            ingredients: req.body.ingredients,
            instructions: req.body.instructions
        })

        const savedRecipe = await newRecipe.save()

        res.status(201).json(savedRecipe)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
app.put('/api/recipes/:id', async (req, res) => {
    try {
        const updatedRecipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                ingredients: req.body.ingredients,
                instructions: req.body.instructions
            },
            { new: true, runValidators: true }
        )

        if (!updatedRecipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }

        res.json(updatedRecipe)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
app.delete('/api/recipes/:id', async (req, res) => {
    try {
        const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id)

        if (!deletedRecipe) {
            return res.status(404).json({ message: 'Recipe not found' })
        }

        res.json({ message: 'Recipe deleted successfully!' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

connectDB()

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})