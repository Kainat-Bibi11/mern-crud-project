require('dotenv').config()
const express = require('express')
const cors = require('cors')
const getConnection = require('./utils/getConnection')
const errorHandler = require('./middleware/errorHandler')
const productRoutes = require('./routes/product')
const path = require('path')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use('/images', express.static(path.join(__dirname , 'images')))
app.use('/product' , productRoutes)

app.use(errorHandler)

getConnection()

app.listen(process.env.PORT , ()=>console.log(`server is running on port: ${process.env.PORT}`))