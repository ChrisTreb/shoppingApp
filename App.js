import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainContainer from './navigation/MainContainer';
import { initDatabase } from './database/functions/DatabaseConnect';

function App() {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <SafeAreaProvider>
      <MainContainer />
    </SafeAreaProvider>
  );
}

export default App;
