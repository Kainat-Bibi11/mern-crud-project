const Product = require('../models/product')

const addProduct = async(req , res , next)=>{
    const {name,price,stock,detail} = req.body
    try {
    
        const newProduct = new Product({
            name,
            price,
            stock,
            detail,
            image:req.file.path
        })

        await newProduct.save()

        res.status(201).json({message:'product saved successfully' , status:true})

    } catch (error) {
        next(error)
    }
}
module.exports = addProduct