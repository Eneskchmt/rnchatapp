import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  Divider,
  FAB,
  List,
  Portal,
  TextInput,
} from "react-native-paper";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  where,
  query,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import firebase from "firebase/app";
import { useNavigation } from "@react-navigation/native";

const ChatList = () => {
  // Firestore ve Auth referansları
  const db = getFirestore();
  const auth = getAuth();
  const [visible, setVisible] = useState(false);
  const [isDialogVisible, setIsDialogVisible] = useState(false); // yeni sohbet
  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState("");
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setEmail(user?.email ?? "");
    });

    return unsubscribe;
  }, []);

  const [isLoading, setIsLoading] = useState(false);

  const navigation = useNavigation();
  const createChat = async () => {
    if (!email || !userEmail) return;
    setIsLoading(true);

    try {
      const db = getFirestore();
      const response = await addDoc(collection(db, "chats"), {
        users: [email, userEmail],
      });

      setIsLoading(false);
      setIsDialogVisible(false);
      navigation.navigate("Chat", { chatId: response.id });
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  };
  const [chats, setChats] = useState([]);
  useEffect(() => {
    const db = getFirestore();
    const chatsRef = collection(db, "chats");
    const q = query(chatsRef, where("users", "array-contains", email));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setChats(querySnapshot.docs);
    });

    return () => unsubscribe();
  }, [email]);

  return (
    <View style={{ flex: 1 }}>
      {chats.map((chat) => (
        <React.Fragment key={chat.id}>
          <List.Item
            title={chat.data().users.find((x) => x !== email)}
            description="hi ı will waiting for you"
            left={() => (
              <Avatar.Text
                label={chat
                  .data()
                  .users.find((x) => x !== email)
                  .split(" ")
                  .reduce((prev, current) => prev + current[0], "")}
                size={50}
              />
            )}
            onPress={() => navigation.navigate("Chat", { chatId: chat.id })}
          />
          <Divider inset />
        </React.Fragment>
      ))}

      {/* Yeni sohbet giriş diyalogu */}
      <Portal>
        <Dialog
          visible={isDialogVisible}
          onDismiss={() => setIsDialogVisible(false)}
        >
          <Dialog.Title>New Chat</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Enter User Email"
              value={userEmail}
              onChangeText={(text) => setUserEmail(text)}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setIsDialogVisible(false)}>Cancel</Button>
            <Button onPress={createChat} loading={isLoading}>
              Save
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Yeni sohbet başlatma butonu */}
      <FAB
        icon="plus"
        style={{ position: "absolute", bottom: 16, right: 16 }}
        onPress={() => setIsDialogVisible(true)}
      />
    </View>
  );
};

export default ChatList;
