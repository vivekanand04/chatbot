
// import { ApolloClient, InMemoryCache, split, HttpLink } from '@apollo/client';
// import { WebSocketLink } from '@apollo/client/link/ws';
// import { getMainDefinition } from '@apollo/client/utilities';
// import nhost from './nhost';
// import { NhostApolloProvider } from '@nhost/react'

// const httpUrl = process.env.REACT_APP_HASURA_HTTP || 'https://your-hasura/v1/graphql';
// const wsUrl = process.env.REACT_APP_HASURA_WS || 'wss://your-hasura/v1/graphql';

// const httpLink = new HttpLink({
//   uri: httpUrl,
//   headers: () => {
//     const token = nhost.auth.getAccessToken();
//     return {
//       authorization: token ? `Bearer ${token}` : ''
//     };
//   }
// });

// const wsLink = new WebSocketLink({
//   uri: wsUrl,
//   options: {
//     reconnect: true,
//     connectionParams: async () => {
//       const token = nhost.auth.getAccessToken();
//       return { headers: { authorization: token ? `Bearer ${token}` : '' } };
//     }
//   }
// });

// const splitLink = split(
//   ({ query }) => {
//     const def = getMainDefinition(query);
//     return def.kind === 'OperationDefinition' && def.operation === 'subscription';
//   },
//   wsLink,
//   httpLink
// );

// // export const apolloClient = new ApolloClient({
// //   link: splitLink,
// //   cache: new InMemoryCache()
// // });
// export const apolloClient = new ApolloClient({
//   link: nhost.graphql.getLink(),
//   cache: new InMemoryCache()
// })

import { ApolloClient, InMemoryCache, split, HttpLink } from '@apollo/client'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import { getMainDefinition } from '@apollo/client/utilities'
import nhost from './nhost'

const httpLink = new HttpLink({
  uri: nhost.graphql.httpUrl,
  headers: async () => {
    const token = await nhost.auth.getAccessToken()
    const user = nhost.auth.getUser() // get logged in user
    return {
      authorization: token ? `Bearer ${token}` : '',
      'x-hasura-role': 'user',
      'x-hasura-user-id': user?.id || ''
    }
  }
})

const wsLink = new GraphQLWsLink(
  createClient({
    url: nhost.graphql.wsUrl,
    connectionParams: async () => {
      const token = await nhost.auth.getAccessToken()
      const user = nhost.auth.getUser()
      return {
        headers: {
          authorization: token ? `Bearer ${token}` : '',
          'x-hasura-role': 'user',
          'x-hasura-user-id': user?.id || ''
        }
      }
    }
  })
)

const splitLink = split(
  ({ query }) => {
    const def = getMainDefinition(query)
    return def.kind === 'OperationDefinition' && def.operation === 'subscription'
  },
  wsLink,
  httpLink
)

export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache()
})
