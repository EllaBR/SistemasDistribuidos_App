import * as WebBrowser from "expo-web-browser";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { View } from "react-native";

import { auth } from "./auth/firebaseConfig";
import { Home } from "./components/pages/Home/Home.page";
import { Loading } from "./components/pages/Loading/Loading.page";
import LoginPage from "./components/pages/Login";

WebBrowser.maybeCompleteAuthSession();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (user) {
    return <Home userEmail={user.email || ""} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <LoginPage />
    </View>
  );
}
