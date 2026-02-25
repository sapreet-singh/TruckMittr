import React, { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import JobsListScreen from './src/screens/JobsListScreen';
import ViewApplicationsScreen from './src/screens/ViewApplicationsScreen';

function App() {
  const [currentTab, setCurrentTab] = useState('home');

  const renderScreen = () => {
    switch (currentTab) {
      case 'home':
        return <HomeScreen onTabPress={setCurrentTab} />;
      case 'jobs':
        return <JobsListScreen onTabPress={setCurrentTab} />;
      case 'history':
        return <ViewApplicationsScreen onTabPress={setCurrentTab} />;
      default:
        return <HomeScreen onTabPress={setCurrentTab} />;
    }
  };

  return renderScreen();
}

export default App;
