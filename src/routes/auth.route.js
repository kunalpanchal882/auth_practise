const express = require('express')
const userModel = require('../models/user.model')
const routes = express.Router()
const jwt = require('jsonwebtoken')


routes.post('/register',async(req,res) =>{
   const {username,password} = req.body

   const isUserExcist = await userModel.findOne({
        username
   })

   if(isUserExcist){
    return res.status(409).json({
        message:"user already register"
    })
   }

   const user =await userModel.create({
    username,password
   })

   const token = jwt.sign({
    id:user._id
   },process.env.JWTSECRATE)
   
   res.cookie('token',token)
   
   res.status(201).json({
    message:"user resgister successfully",
    user
   })
})

routes.get('/user',async(req,res) => {
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"unautorized user adn invalid token"
        })
    }

   try {
     const decode = jwt.verify(token,process.env.JWTSECRATE)

    const user = await userModel.findOne({
        _id:decode.id
    })

    res.status(200).json({
        message:"user data fretched",
        user,
        token
    })

   } catch (error) {
        res.status(401).json({
            message:"unautorize invalid token"
        })
   }
})

routes.post('/login',async(req,res) => {
    const {username,password} = req.body

    const user = await userModel.findOne({
        username
    })

    if(!user){
        res.status(404).json({
            message:"user acound is not found"
        })
    }

    const isPassword = password===user.password

    if(!password){
        res.status(401).json({
            message:"invalid password"
        })
    }

    const token = jwt.sign({
        id:user._id
    },process.env.JWTSECRATE)

    res.cookie("token",token,{
        expires:new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
    })

    res.status(200).json({
        message:"user is logedin",
        user
    })

})

routes.post('/logout',(req,res) => {
    res.clearCookie("token")

    res.status(200).json({
        message:"user logedout sucessfully"
    })
})


module.exports = routes