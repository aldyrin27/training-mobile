const { hashPassword } = require('../helpers/bcrypt')
const User = require('../models/user')

class Controller {
    
    static async handleShowUser(req,res){
        try {
            const users = await User.findAll()
            res.status(200).json(users)
        } catch (error) {
            res.status(500).json({message : "Internal Server Error"})
        }
    }

    static async handleShowUserId(req,res){
        try {
            const {id} = req.params
            const user = await User.findById(id)
            res.status(200).json(user)
        } catch (error) {
            res.status(500).json({message : "Internal Server Error"})
        }
    }

    static async handleCreateUser(req,res){
        try {
            const {username, email, password, phoneNumber, address} = req.body
            const userPassword = hashPassword(password)
            const user = await User.createUser({username, email, password : userPassword, role : "admin", phoneNumber, address})
            res.status(201).json(user)
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal Server Error"})
        }
    }

    static async handleDeleteUser(req,res) {
        try {
            const {id} = req.params
            await User.deleteUser(id)
            res.status(200).json({message : `success delete email with ${id}`})
        } catch (error) {
            console.log(error)
            res.status(500).json({message : "Internal Server Error"})
        }
    }

}

module.exports = Controller