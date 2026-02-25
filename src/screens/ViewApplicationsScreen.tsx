import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DriverApplicationCard from '../components/DriverApplicationCard';
import BottomNavigation from '../components/BottomNavigation';

const ViewApplicationsScreen = ({ onTabPress }: { onTabPress: (tab: string) => void }) => {
  const [activeFilter, setActiveFilter] = React.useState('All');

  const drivers = [
    {
      id: '1',
      name: 'Divyajeet singh bagga',
      driverId: 'TM2602HRDR29481',
      profilePic: '',
      matchPercentage: 100,
      rating: 5,
      location: 'Haryana',
      licenseType: 'LMV',
      licenseNo: 'XXXXXXXXXXXX1914',
      licenseExp: '27 Oct 2045',
      isTrusted: true,
      verificationStatus: {
        id: false,
        face: false,
        court: false,
        digitalAddress: false,
      },
    },
    {
      id: '2',
      name: 'Harminder Singh',
      driverId: 'TM2602HRDR28964',
      profilePic: '',
      matchPercentage: 85,
      rating: 4,
      location: 'Haryana',
      licenseType: 'HMV',
      licenseNo: 'XXXXXXXXXXXX0325',
      licenseExp: '30 Jan 2027',
      isVerified: true,
      verificationStatus: {
        id: true,
        face: true,
        court: true,
        digitalAddress: true,
      },
    },
  ];

  const renderFilterTab = (label: string) => (
    <TouchableOpacity 
      style={[styles.filterTab, activeFilter === label && styles.activeFilterTab]}
      onPress={() => setActiveFilter(label)}
    >
      <Text style={[styles.filterTabText, activeFilter === label && styles.activeFilterTabText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => onTabPress('home')}>
          <Ionicons name="chevron-back" size={28} color="#0D47A1" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>View Applications</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Job Info Banner */}
      <View style={styles.jobBanner}>
        <View style={styles.jobBannerContent}>
          <Text style={styles.jobBannerTitle}>🚨 ₹28,000–₹30,000 तक कमाई | 14Ft C...</Text>
          <Text style={styles.jobBannerMeta}>Job ID: TMJB00686 • 20 Applicants</Text>
        </View>
        <Icon name="chevron-up" size={24} color="#FFF" />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {renderFilterTab('All')}
        {renderFilterTab('Accepted')}
        {renderFilterTab('Rejected')}
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {drivers.map(driver => (
          <DriverApplicationCard key={driver.id} driver={driver} />
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNavigation activeTab="history" onTabPress={onTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFF',
  },
  backButton: {
    padding: 5,
    borderRadius: 20,
    backgroundColor: '#F0F4F8',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263238',
  },
  jobBanner: {
    backgroundColor: '#0D47A1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 15,
    padding: 15,
    borderRadius: 10,
  },
  jobBannerContent: {
    flex: 1,
  },
  jobBannerTitle: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  jobBannerMeta: {
    color: '#B3E5FC',
    fontSize: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F4F8',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  activeFilterTab: {
    backgroundColor: '#0D47A1',
    borderColor: '#0D47A1',
  },
  filterTabText: {
    color: '#546E7A',
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterTabText: {
    color: '#FFF',
  },
  scrollContent: {
    paddingBottom: 20,
  },
});

export default ViewApplicationsScreen;
