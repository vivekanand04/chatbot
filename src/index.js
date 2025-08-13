
// import React from 'react';
// import { createRoot } from 'react-dom/client';
// import App from './App';
// import './styles.css';
// createRoot(document.getElementById('root')).render(<App />);


import React from 'react'
import { createRoot } from 'react-dom/client'
import { NhostProvider } from '@nhost/react'
import { ApolloProvider } from '@apollo/client'
import nhost from './nhost'
import { apolloClient } from './apollo'
import App from './App'

createRoot(document.getElementById('root')).render(
  <NhostProvider nhost={nhost}>
    <ApolloProvider client={apolloClient}>
      <App />
    </ApolloProvider>
  </NhostProvider>
)
