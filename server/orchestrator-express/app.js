const express = require('express')
const app = express()
const cors = require('cors')
const Controller = require('./controller')
const port = 4000

app.use(cors())
app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 

app.get('/posts', Controller.HandleShowPost)
app.get('/posts/:id', Controller.HandleDetailPost)
app.post('/posts', Controller.HandleCreatePost)
app.put('/posts/:id', Controller.HandleEditPost)
app.delete('/posts/:id', Controller.HandleDeletePost)

app.get('/users', Controller.HandleShowUser)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})