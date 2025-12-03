import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 24 }}>Profile Screen</Text>

      <Button 
        title="Back to Home"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}