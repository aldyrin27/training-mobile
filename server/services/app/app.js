if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const express = require('express')
const app = express()
const PORT = Number(process.env.PORT) || 4002
// const PORT = 4002
const cors = require('cors')
const Controller = require('./controllers')

app.use(cors())

app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 

app.post('/login', Controller.adminLogin)
app.get('/user/posts', Controller.handleShowPost)
app.get('/user/posts/:id', Controller.handleDetailPost)
app.get('/user/tags/:id', Controller.handleShowTags)

app.post('/register', Controller.adminRegister)
app.get('/posts', Controller.handleShowPost)
app.post('/posts', Controller.handleCreatePost)
app.get('/posts/:id', Controller.handleDetailPost)
app.delete('/posts/:id', Controller.handleDeletePost)
app.put('/posts/:id', Controller.handleUpdatePost)
app.get('/categories', Controller.handleShowCategories)
app.post('/categories', Controller.handleCreateCategories)
app.delete('/categories/:id', Controller.handleDeleteCategory)
app.get('/tags/:id', Controller.handleShowTags)

app.listen(PORT, () => {
  console.log(`Example app listening on PORT ${PORT}`)
})