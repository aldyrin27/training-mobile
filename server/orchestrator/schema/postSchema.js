const axios = require("axios");
const Redis = require("ioredis");

const BASE_URL_POSTS = "http://app-services:4002/posts";
const BASE_URL_USERS = "http://user-service:4001/users";

const redis = new Redis({
  port: 14130,
  host: "redis-14130.c295.ap-southeast-1-1.ec2.cloud.redislabs.com",
  username: "default",
  password: "Wa84p0hFy0gWMNTBWvo1kQDGYQ6B5B9j",
});

const typeDefs = `#graphql

    type Post {
        id : ID
        title : String
        content : String
        imgUrl : String
        categoryId : Int
        UserMongoId : String
        Category : Category
        User : User
        Tags : [Tags]
    }

    type User {
        _id: Int
        email: String
      }

      type Category {
        id: Int
        name: String
      }

      type Tags {
        id: Int
        name: String
      }

      type ResponseMessage {
        message : String
      }

      input NewPost {
        title : String!
            content : String!
            imgUrl : String!
            categoryId : Int!
            tag:String!
      }
      input UpdatePost {
        id : ID!
        title : String
            content : String
            imgUrl : String
            categoryId : Int
      }

    type Query {
        findPosts: [Post]
        findPostDetail(id:ID): Post
    }

    type Mutation {
        createPost(NewPost: NewPost) : Post
        editPost(UpdatePost:UpdatePost) : ResponseMessage
        deletePost(id:ID) : ResponseMessage
    }

`;

const resolvers = {
  Query: {
    findPosts: async () => {
      try {
        const postCache = await redis.get("app:posts");

        if (postCache) {
          const data = JSON.parse(postCache);
          return data;
        } else {
          const { data } = await axios.get(BASE_URL_POSTS);

          await redis.set("app:posts", JSON.stringify(data));
          return data;
        }
      } catch (error) {
        console.log(error);
        throw error
      }
    },
    findPostDetail: async (_,args) => {
      try {
      
          const {id} = args
          const { data : post } = await axios({
            method : "GET",
            url : BASE_URL_POSTS + "/" + id
          });
  
          const {data : user} = await axios.get(BASE_URL_USERS  + "/" + post.UserMongoId)
  
          post.User = user
          
          return post
        
      } catch (error) {
        console.log(error)
        throw error
      }
    }
  },    
  Mutation: {
    createPost : async (_, args) => {
        try {
            const { title,content,imgUrl,categoryId, tag} = args.NewPost

            const newPost = {
                title,content,imgUrl,categoryId,UserMongoId : "654dadb98d548f7a2d411057", tag
            }

            const { data } = await axios({
                method : "POST",
                url : BASE_URL_POSTS,
                data : newPost
              });
        
              await redis.del("app:posts")
              
             return data

        } catch (error) {
            console.log(error)
            throw error
        }
    },
    editPost : async (_, args) => {
        try {
            const { id,title,content,imgUrl,categoryId} = args.UpdatePost

            const updatePost = {
                title,content,imgUrl,categoryId
            }

            const { data } = await axios({
                method : "PUT",
                url : BASE_URL_POSTS + "/" + id,
                data : updatePost
              });
        
              await redis.del("app:posts")
              
             return data

        } catch (error) {
            console.log(error)
            throw error
        }
    },
    deletePost : async (_,args) => {
        try {
            const {id} = args
            const { data } = await axios({
              method : "DELETE",
              url : BASE_URL_POSTS + "/" + id
            });
      
            await redis.del("app:posts")
      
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