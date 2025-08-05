import {
  ApolloClient,
  InMemoryCache,
} from "@apollo/client";

const client = new ApolloClient({
  uri: "https://docker.aldyrinaldi.online/",
  cache: new InMemoryCache(),
});

export default client;
