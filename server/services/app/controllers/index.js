if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}

const { comparePassword } = require("../helpers/bcrypt")
const { signToken } = require("../helpers/jwt")
const {User, Category, Post, Tag} = require("../models")

class Controller {

    static async adminRegister(req, res) {
        try {
            const { username, email, password, phoneNumber, address } = req.body
            await User.create({ username, email, password, phoneNumber, address })
            res.status(201).json({ message: `success register ${email}` })
        } catch (error) {
            if (error.name === 'SequelizeValidationError'){
                res.status(400).json({ message : error.errors[0].message})
               } else if (error.name === 'SequelizeUniqueConstraintError'){
                res.status(400).json({ message : error.errors[0].message})
               } else {
                res.status(500).json({message : "Internal server error"})
               }
        }
    }

    static async adminLogin(req, res) {
        try {
            const { email, password } = req.body

            if (!email || !password) {
                throw { name: "EmailPasswordNull" }
            }

            const user = await User.findOne({
                where: {
                    email
                }
            })
            if (!user) {
                throw { name: "UserNotFound" }
            }
            const isPasswordValid = comparePassword(password, user.password)
            if (!isPasswordValid) {
                throw { name: "Invalid" }
            }
            const token = signToken({ id: user.id, email: user.email })
            res.status(200).json({
                access_token: token
            })

        } catch (error) {
            if (error.name === 'EmailPasswordNull'){
                res.status(400).json({message: "Email and Password cannot be null"})
               } else if (error.name === 'Invalid' || error.name ==='UserNotFound'){
                res.status(401).json({message : "Invalid email/password"})
               } else {
                res.status(500).json({message : "Internal server error"})
               }
        }
    }

    static async handleShowPost(req,res) {
        try {
            const post = await Post.findAll({
                include : [Tag,Category]
            })
            res.status(200).json(post)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleCreatePost(req,res) {
        
        try {
            const {title,content,imgUrl,categoryId, UserMongoId, tag} = req.body
            const post = await Post.create({title,content,imgUrl,categoryId, UserMongoId})
            await Tag.create({name:tag , postId : post.id})
            res.status(201).json(post)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleDeletePost(req,res){
        try {
            const {id} = req.params
            await Post.destroy({
                where : {
                    id : id
                }
            })
            res.status(200).json({message : "Post success to delete"})
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleUpdatePost(req,res){
        try {
            const id = req.params.id
            const {title,content,imgUrl,categoryId} = req.body

            const post = await Post.update({title,content,imgUrl,categoryId},{
                where : {
                    id
                }
            })
            res.status(201).json({message : "success edit Post"})
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleDetailPost(req,res){
        try {
            const post = await Post.findByPk(req.params.id,{
                include: [Category, Tag],
            })
            res.status(200).json(post)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleShowCategories(req,res) {
        try {
            const category = await Category.findAll()
            res.status(200).json(category)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleCreateCategories(req,res) {
        try {
            const {name} = req.body
            const category = await Category.create({name})
            res.status(201).json(category)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleDeleteCategory(req,res){
        try {
            const {id} = req.params
            await Category.destroy({
                where : {
                    id : id
                }
            })
            res.status(200).json({message : "Category success to delete"})
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

    static async handleShowTags(req,res){
        try {
            
            const id = req.params.id
            const tag = await Tag.findAll({
                where : {
                    postId : id
                }
            })
            // console.log(tag)
            res.status(200).json(tag)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal server error"})
        }
    }

}

module.exports = Controller