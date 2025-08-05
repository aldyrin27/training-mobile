const BASE_URL_USERS = "http://localhost:4001/users";
const BASE_URL_POSTS = "http://localhost:4002/posts";
const axios = require("axios");
const Redis = require("ioredis");

const redis = new Redis({
  port: 14130,
  host: "redis-14130.c295.ap-southeast-1-1.ec2.cloud.redislabs.com",
  username: "default",
  password: "Wa84p0hFy0gWMNTBWvo1kQDGYQ6B5B9j",
});

class Controller {
    
  static async HandleShowPost(req, res) {
    try {
      const postCache = await redis.get("app:posts");

      if (postCache) {
        const data = JSON.parse(postCache);
        res.status(200).json(data);
    } else {
        const { data : posts } = await axios.get(BASE_URL_POSTS);
        // data.UserMongoId
        const {data : user} = await axios.get(BASE_URL_USERS)

        // console.log(user)
        posts.User = user

        await redis.set("app:posts", JSON.stringify(posts));
        res.status(200).json(posts);
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  static async HandleDetailPost(req, res) {
    try {
      const postCacheId = await redis.get("app:postsId");
      if (postCacheId) {
        const data = JSON.parse(postCacheId);
        res.status(200).json(data);
      } else {
        const {id} = req.params
        const { data : post } = await axios({
          method : "GET",
          url : BASE_URL_POSTS + "/" + id
        });

        const {data : user} = await axios.get(BASE_URL_USERS  + "/" + post.UserMongoId)

        post.User = user
        
        await redis.set("app:postsId", JSON.stringify(post));
        res.status(200).json(post)
      }


    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  static async HandleDeletePost(req, res) {
    try {
      const {id} = req.params
      const { data } = await axios({
        method : "DELETE",
        url : BASE_URL_POSTS + "/" + id
      });

      await redis.del("app:posts")

      res.status(200).json({message : "success delete"})
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  static async HandleCreatePost(req,res){
    try {
      const {title,content,imgUrl,categoryId, tag} = req.body
      const { data } = await axios({
        method : "POST",
        url : BASE_URL_POSTS,
        data : {title,content,imgUrl,categoryId,UserMongoId : "654dadb98d548f7a2d411058", tag}
      });

      await redis.del("app:posts")

      res.status(200).json(data)
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }

  }

  static async HandleEditPost(req,res){
    try {
      const {id} = req.params
      const {title,content,imgUrl,categoryId, tag} = req.body
      const { data } = await axios({
        method : "PUT",
        url : BASE_URL_POSTS + "/" + id,
        data : {title,content,imgUrl,categoryId,UserMongoId : "654dadb98d548f7a2d411058", tag}
      });

      await redis.del("app:posts")

      res.status(200).json(data)
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }

  }

  static async HandleShowUser(req, res) {
    try {
      const userCache = await redis.get("users:users");

      if (userCache) {
        const data = JSON.parse(userCache);
        res.status(200).json(data);
    } else {
        const { data } = await axios.get(BASE_URL_USERS);
        await redis.set("users:users", JSON.stringify(data));
        res.status(200).json(data);
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}

module.exports = Controller;
