
import { gql } from '@apollo/client';

export const INSERT_MESSAGE = gql`
  mutation InsertMessage($chat_id: uuid!, $content: String!, $sender: String!) {
    insert_messages_one(object: {chat_id: $chat_id, content: $content, sender: $sender}) {
      id
      content
    }
  }
`;

export const CREATE_CHAT = gql`
  mutation CreateChat($title: String!) {
    insert_chats_one(object: {title: $title}) {
      id
      title
    }
  }
`;

// Hasura Action - sendMessage should be configured in Hasura to call n8n
export const SEND_MESSAGE_ACTION = gql`
  mutation SendMessageAction($chat_id: uuid!, $content: String!) {
    sendMessage(chat_id: $chat_id, content: $content) {
      reply
    }
  }
`;
