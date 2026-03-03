import express from "express"

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))



app.listen(PORT, () => {
    console.log(`Server funcionando en ${PORT}`)
})