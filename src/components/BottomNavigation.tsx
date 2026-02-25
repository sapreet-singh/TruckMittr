import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../theme/colors';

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
          color={activeTab === 'home' ? Colors.white : Colors.tabInactive} 
        />
        <Text style={[styles.navText, { color: activeTab === 'home' ? Colors.white : Colors.tabInactive }]}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('history')}
      >
        <Icon 
          name="briefcase-clock" 
          size={24} 
          color={activeTab === 'history' ? Colors.white : Colors.tabInactive} 
        />
        <Text style={[styles.navText, { color: activeTab === 'history' ? Colors.white : Colors.tabInactive }]}>Applications</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('megaphone')}
      >
        <View style={styles.megaphoneContainer}>
          <Icon name="megaphone" size={32} color={Colors.warning} />
        </View>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('jobs')}
      >
        <Icon 
          name="briefcase" 
          size={24} 
          color={activeTab === 'jobs' ? Colors.white : Colors.tabInactive} 
        />
        <Text style={[styles.navText, { color: activeTab === 'jobs' ? Colors.white : Colors.tabInactive }]}>Jobs</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.navItem} 
        onPress={() => onTabPress?.('profile')}
      >
        <Ionicons 
          name={activeTab === 'profile' ? "person" : "person-outline"} 
          size={24} 
          color={activeTab === 'profile' ? Colors.white : Colors.tabInactive} 
        />
        <Text style={[styles.navText, { color: activeTab === 'profile' ? Colors.white : Colors.tabInactive }]}>Profile</Text>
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
    backgroundColor: Colors.primary,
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
    fontWeight: '600',
    marginTop: 4,
  },
  megaphoneContainer: {
    backgroundColor: Colors.white,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
});

export default React.memo(BottomNavigation);
