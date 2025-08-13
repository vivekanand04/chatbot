
import React, { useState, useEffect } from 'react';
import { ApolloProvider, useQuery, useMutation, useSubscription } from '@apollo/client';
import { apolloClient } from './apollo';
// import { nhost } from './nhost';
import nhost from './nhost'; // no curly braces

import { GET_CHATS, GET_MESSAGES } from './graphql/queries';
import { CREATE_CHAT, INSERT_MESSAGE, SEND_MESSAGE_ACTION } from './graphql/mutations';
import { MESSAGES_SUB } from './graphql/subscriptions';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  async function signIn() {
    const res = await nhost.auth.signIn({ email, password });
    if (res.error) alert(res.error.message);
    else window.location.reload();
  }
  async function signUp() {
    const res = await nhost.auth.signUp({ email, password });
    if (res.error) alert(res.error.message);
    else alert('Check email to confirm, then sign in');
  }
  return (
    <div style={{padding:20}}>
      <h3>Sign in</h3>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br />
      <input placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} type="password" /><br />
      <button onClick={signIn}>Sign In</button>
      <button onClick={signUp}>Sign Up</button>
    </div>
  );
}

function ChatList({ selectChat }) {
  const { data, loading } = useQuery(GET_CHATS);
  const [createChat] = useMutation(CREATE_CHAT, { refetchQueries: [{ query: GET_CHATS }] });
  const [title, setTitle] = useState('New chat');
  if (loading) return <div>Loading chats...</div>;
  return (
    <div className="sidebar">
      <h4>Chats</h4>
      <div>
        <input value={title} onChange={e=>setTitle(e.target.value)} />
        <button onClick={()=>createChat({ variables: { title } })}>Create</button>
      </div>
      <ul>
        {data?.chats?.map(c => (
          <li key={c.id}><button onClick={()=>selectChat(c.id)}>{c.title}</button></li>
        ))}
      </ul>
    </div>
  );
}

function ChatView({ chatId }) {
  const { data } = useSubscription(MESSAGES_SUB, { variables: { chat_id: chatId } });
  const [content, setContent] = useState('');
  const [insertMessage] = useMutation(INSERT_MESSAGE);
  const [sendAction] = useMutation(SEND_MESSAGE_ACTION);
  async function send() {
    if (!content) return;
    await insertMessage({ variables: { chat_id: chatId, content, sender: 'user' } });
    // call Hasura Action which triggers n8n
    await sendAction({ variables: { chat_id: chatId, content } });
    setContent('');
  }
  return (
    <div className="main">
      <h4>Chat</h4>
      <div className="chat-window">
        {data?.messages?.map(m => (
          <div key={m.id} className={'message ' + (m.sender === 'user' ? 'user' : 'bot')}>
            <div><strong>{m.sender}</strong>: {m.content}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop:8}}>
        <input style={{width:'70%'}} value={content} onChange={e=>setContent(e.target.value)} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [chatId, setChatId] = useState(null);

  useEffect(()=>{
    const sub = nhost.auth.onAuthStateChanged((evt) => {
      setUser(nhost.auth.getUser());
    });
    setUser(nhost.auth.getUser());
    return ()=> sub?.unsubscribe?.();
  },[]);

  if (!user) return <div className="app"><Login /></div>;

  return (
    <ApolloProvider client={apolloClient}>
      <div className="app">
        <div className="header">
          <h2>Chatbot App</h2>
          <div>
            {user.email}
            <button onClick={()=>nhost.auth.signOut().then(()=>window.location.reload())}>Sign out</button>
          </div>
        </div>
        <div className="container">
          <ChatList selectChat={setChatId} />
          {chatId ? <ChatView chatId={chatId} /> : <div className="main"><p>Select a chat</p></div>}
        </div>
      </div>
    </ApolloProvider>
  );
}
