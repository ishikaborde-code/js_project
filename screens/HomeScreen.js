import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 24 }}>Home Screen</Text>

      <Button 
        title="Go to Profile"
        onPress={() => navigation.navigate("Profile")}
      />

      <Button 
        title="Go to About"
        onPress={() => navigation.navigate("About")}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}