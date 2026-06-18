import { View, Text } from "react-native";
import React, { useState } from "react";
import { Button, TextInput, Subheading,HelperText } from "react-native-paper";
// Sadece modüler fonksiyonları kullanıyoruz
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useNavigation } from "@react-navigation/native";
const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const auth = getAuth(); // Firebase auth örneğini alıyoruz
const navigation = useNavigation()
  const createAccount = async () => {
    setIsLoading(true);
    setError(""); // Hatayı sıfırla

    try {
      //  auth nesnesini ilk parametre olarak gönderiyoruz 
      const response = await createUserWithEmailAndPassword(auth, email, password);

      //  Profil güncelleme fonksiyonu 
      await updateProfile(response.user, { 
        displayName: name 
      });

      console.log("Kullanıcı başarıyla oluşturuldu!");
     navigation.popToTop()
    } catch (e) {
      setIsLoading(false);
      setError(e.message); // Hata mesajını yakalıyoruz 
      console.log("Hata oluştu:", e.message);
    }
  };

  return (
    <View style={{ margin: 16 }}>
      { !!error  && (<Subheading style={{color:"red", textAlign:"center",marginBottom:16}}>{error}</Subheading>)}
      <TextInput
        label="Name"
        value={name}
        mode="outlined"
        onChangeText={(text) => setName(text)}
      />
      <TextInput
        label="Email"
        value={email}
        mode="outlined"
        style={{ marginTop: 12 }}
        onChangeText={(text) => setEmail(text)}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        label="Password"
        value={password}
        mode="outlined"
        style={{ marginTop: 12 }}
        onChangeText={(text) => setPassword(text)}
        secureTextEntry // Şifreyi gizle 
      />

      {/* Hata varsa ekranda göster  */}
        {error ? (
      <HelperText type="error" visible={!!error} style={{ marginBottom: 10 }}>
        {error}
      </HelperText>
    ) : null}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
        <Button compact onPress={() => navigation.navigate("SignIn")}>Sign In</Button>
        <Button 
          mode="contained" 
          onPress={createAccount}
          loading={isLoading}
          disabled={isLoading}
        >
          Sign Up
        </Button>
      </View>
    </View>
  );
};

export default SignUp;
