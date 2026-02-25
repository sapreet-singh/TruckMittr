import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface BottomNavigationProps {
  activeTab?: string;
  onTabPress?: (tab: string) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab = 'home', onTabPress }) => {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('home')}
      >
        <Ionicons 
          name={activeTab === 'home' ? "home" : "home-outline"} 
          size={24} 
          color={activeTab === 'home' ? "#FFF" : "#90A4AE"} 
        />
        <Text style={[styles.navText, { color: activeTab === 'home' ? "#FFF" : "#90A4AE" }]}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('history')}
      >
        <Icon 
          name="briefcase-clock" 
          size={24} 
          color={activeTab === 'history' ? "#FFF" : "#90A4AE"} 
        />
        <Text style={[styles.navText, { color: activeTab === 'history' ? "#FFF" : "#90A4AE" }]}>View Applications</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('megaphone')}
      >
        <View style={styles.megaphoneContainer}>
          <Icon name="megaphone" size={32} color="#FF9800" />
        </View>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('jobs')}
      >
        <Icon 
          name="briefcase" 
          size={24} 
          color={activeTab === 'jobs' ? "#FFF" : "#90A4AE"} 
        />
        <Text style={[styles.navText, { color: activeTab === 'jobs' ? "#FFF" : "#90A4AE" }]}>Jobs</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('profile')}
      >
        <Ionicons 
          name={activeTab === 'profile' ? "person" : "person-outline"} 
          size={24} 
          color={activeTab === 'profile' ? "#FFF" : "#90A4AE"} 
        />
        <Text style={[styles.navText, { color: activeTab === 'profile' ? "#FFF" : "#90A4AE" }]}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 70,
    backgroundColor: '#0D47A1',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  navText: {
    fontSize: 10,
    marginTop: 2,
    fontWeight: '700',
  },
  megaphoneContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -20,
  },
});

export default BottomNavigation;
