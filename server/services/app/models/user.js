'use strict';
const {
  Model
} = require('sequelize');
const { hashPassword } = require('../helpers/bcrypt');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
    username: DataTypes.STRING,
    email: {
      allowNull : false,
      unique : {
        msg : 'email already exists'
      },
      type : DataTypes.STRING,
      validate : {
        notNull : { msg : "email cannot be null"},
        notEmpty : { msg : "email cannot be empty"},
        isEmail : { msg : "must be email"}
      }
    },
    password: {
      allowNull : false,
      type : DataTypes.STRING,
      validate : {
        notNull : { msg : "password cannot be null"},
        notEmpty : { msg : "password cannot be empty"}
      }
    },
    role: {
      type : DataTypes.STRING,
      defaultValue : "admin"
    },
    phoneNumber: DataTypes.STRING,
    address: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });
  User.beforeCreate(instance => {
    instance.password = hashPassword(instance.password)
  })
  return User;
};