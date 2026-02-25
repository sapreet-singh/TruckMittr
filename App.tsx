import React, { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import JobsListScreen from './src/screens/JobsListScreen';
import ViewApplicationsScreen from './src/screens/ViewApplicationsScreen';

function App() {
  const [currentTab, setCurrentTab] = useState('home');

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
}

export default App;

