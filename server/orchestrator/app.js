const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const {typeDefs : postTypeDefs,resolvers : postResolvers} = require('./schema/postSchema')
const {typeDefs : userTypeDefs,resolvers : userResolvers} = require('./schema/userSchema')


const server = new ApolloServer({
  typeDefs: [postTypeDefs, userTypeDefs],
  resolvers: [postResolvers, userResolvers],
  introspection: true,
});

startStandaloneServer(server, {
  listen: {  port: process.env.PORT || 4000  },
})
  .then(({ url }) => {
    console.log(`🚀  Server ready at: ${url}`);
  })
  .catch(console.log);
