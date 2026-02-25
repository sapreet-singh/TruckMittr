import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import JobsListScreen from './src/screens/JobsListScreen';
import ViewApplicationsScreen from './src/screens/ViewApplicationsScreen';

function App() {
  const [currentTab, setCurrentTab] = useState('home');

  const renderContent = () => {
    if (currentTab === 'home') {
      return <HomeScreen onTabPress={setCurrentTab} />;
    }
    if (currentTab === 'jobs') {
      return <JobsListScreen onTabPress={setCurrentTab} />;
    }
    if (currentTab === 'history') {
      return <ViewApplicationsScreen onTabPress={setCurrentTab} />;
    }
    return <HomeScreen onTabPress={setCurrentTab} />;
  };

  return (
    <SafeAreaProvider>
      {renderContent()}
    </SafeAreaProvider>
  );
}

export default App;


