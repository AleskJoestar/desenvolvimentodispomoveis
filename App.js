import React from 'react';
import { View } from 'react-native';
import CalculadoraSoma from './components/CalculadoraSoma';

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <CalculadoraSoma />
    </View>
  );
};

export default App;