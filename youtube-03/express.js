import express from 'express'


const app = express()

app.get('/', (req, res) => {
  res.send('Home page')
})
app.get('/about', (req, res) => {
  res.send('about page')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})