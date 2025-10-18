const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name:{type:String},
    price:{type:Number},
    stock:{type:Number},
    image:{type:String},
    detail:{type:String}
},{timestamps:true})

module.exports = mongoose.model('Product' , productSchema)