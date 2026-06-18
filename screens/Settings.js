import { View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Avatar, Button, Subheading, Title } from 'react-native-paper';
// 1. Sadece ihtiyacımız olan modüler fonksiyonları içe aktarıyoruz
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';

const Settings = () => {
  const [name, setName] = useState("")
  const [email,setEmail] = useState("")
  
   //Kullanıcı verilerini Firebase'den getirme
   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user ) => {
      if ( user ) {
        setName(user.displayName || "İsim yok")
        setEmail(user.email || "")
      }
    })
    return unsubscribe
   },[])
  const auth = getAuth();
  const user = auth.currentUser; // Mevcut kullanıcı bilgilerine erişim

  const handleSignOut = async () => {
    try {
      
      await signOut(auth);
    } catch (error) {
      console.log("Çıkış hatası:", error.message);
    }
  };
  
  const initials = name
  ? name.split(" ").reduce((prev,current) => prev + current, "").toUpperCase() : "??"
  return (
    <View style={{ alignItems: "center", marginTop: 16 }}>
      {/* Kullanıcı adının baş harflerini dinamik alabilirsiniz */}
      <Avatar.Text label={initials} />
      <Title>{name}</Title>
      <Subheading>{email}</Subheading>
      
      <Button 
        mode="contained" 
        onPress={handleSignOut}
        style={{ marginTop: 16 }}
      >
        Sign Out
      </Button>
    </View>
  );
};

export default Settings;