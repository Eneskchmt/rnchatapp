import React, { useEffect, useState } from "react";
import { useRoute } from "@react-navigation/native";
import { GiftedChat } from "react-native-gifted-chat";

import { db, auth } from "../firebaseConfig";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const Chat = () => {
  const route = useRoute();

  const [messages, setMessages] = useState([]);
  const [uid, setUID] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUID(user.uid);
        setName(user.displayName || "İsimsiz Kullanıcı");
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const chatRef = doc(db, "chats", route.params.chatId);

    const unsubscribe = onSnapshot(chatRef, (snapshot) => {
      setMessages(snapshot.data()?.messages ?? []);
    });

    return unsubscribe;
  }, [route.params.chatId]);

  const onSend = async (m = []) => {
    const chatRef = doc(db, "chats", route.params.chatId);

    await setDoc(
      chatRef,
      {
        messages: GiftedChat.append(messages, m),
      },
      { merge: true }
    );
  };

  return (
    <GiftedChat
      messages={messages}
      onSend={(messages) => onSend(messages)}
      user={{
        _id: uid,
        name: name,
      }}
    />
  );
};

export default Chat;