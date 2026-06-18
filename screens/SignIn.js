import { View, Text } from "react-native";
import React, { useState } from "react";
import { Button, TextInput, Subheading,HelperText } from "react-native-paper";
// Sadece modüler fonksiyonları kullanıyoruz

import { useNavigation } from "@react-navigation/native";
import firebase from "firebase/app"
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
const SignIn = () => {
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const auth = getAuth(); // Firebase auth örneğini alıyoruz
const navigation = useNavigation()
  const signIn = async () => {

    const auth = getAuth();
    setIsLoading(true);
    setError(""); // Hatayı sıfırla

    try {
     await signInWithEmailAndPassword(auth, email, password);

      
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
        label="Email"
        value={email}
        mode="outlined"
        style={{ marginTop: 12 }}
        onChangeText={(text) => setEmail(text)}
        autoCapitalize="none"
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
        <Button compact onPress={() => navigation.navigate("SignUp")}>Sign Up</Button>
        <Button 
          mode="contained" 
          onPress={signIn}
          loading={isLoading}
          disabled={isLoading}
        >
          Sign In
        </Button>
      </View>
    </View>
  );
};

export default SignIn;
