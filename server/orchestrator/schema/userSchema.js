const axios = require("axios");
const Redis = require("ioredis");
const { hashPassword } = require("../helpers/bcrypt");

const BASE_URL_USERS = "http://user-service:4001/users";

const redis = new Redis({
    port: 14130,
    host: "redis-14130.c295.ap-southeast-1-1.ec2.cloud.redislabs.com",
    username: "default",
    password: "Wa84p0hFy0gWMNTBWvo1kQDGYQ6B5B9j",
  });

  const typeDefs = `#graphql

  type User {
      _id: Int
      email: String
    }

    type ResponseMessage {
      message : String
    }

    input NewUser {
        username : String
        email : String!
        password : String!
        phoneNumber : String
        address : String
    }

  type Query {
      findUsers: [User]
      findUserDetail(id:ID): User
  }

  type Mutation {
      createUser(NewUser: NewUser) : User
      deleteUser(id:ID) : ResponseMessage
  }
  
  `;

const resolvers = {
Query: {
  findUsers: async () => {
    try {
        const userCache = await redis.get("users:users");

        if (userCache) {
            const data = JSON.parse(userCache);
        return data;
      } else {
        const { data } = await axios.get(BASE_URL_USERS);
        await redis.set("users:users", JSON.stringify(data));
        return data;
      }
    } catch (error) {
      console.log(error);
      throw error
    }
  },
  findUserDetail: async (_,args) => {
    try {
    
        const {id} = args
        const { data } = await axios({
          method : "GET",
          url : BASE_URL_USERS + "/" + id
        });

        return data
      
    } catch (error) {
      console.log(error)
      throw error
    }
  }
},    
Mutation: {
  createUser : async (_, args) => {
      try {
          const {username, email, password, phoneNumber, address} = args.NewUser
          const userPassword = hashPassword(password)
          const newUser = {
            username,email, userPassword,phoneNumber,address,role : "admin"
            }

          const { data } = await axios({
              method : "POST",
              url : BASE_URL_USERS,
              data : newUser
            });
      
            await redis.del("users:users")
            
           return data

      } catch (error) {
          console.log(error)
          throw error
      }
  },
  deleteUser : async (_,args) => {
      try {
          const {id} = args
          const { data } = await axios({
            method : "DELETE",
            url : BASE_URL_USERS + "/" + id
          });
    
          await redis.del("users:users")
    
          return data
        } catch (error) {
          console.log(error);
          throw error
        }
  }
}
};

module.exports = {
  typeDefs, resolvers
}