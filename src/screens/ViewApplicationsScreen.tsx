import React, { useCallback, useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DriverApplicationCard from '../components/DriverApplicationCard';
import BottomNavigation from '../components/BottomNavigation';
import ScreenHeader from '../components/ScreenHeader';
import { Colors } from '../theme/colors';

// Mock data moved outside component
const MOCK_DRIVERS = [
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

const FilterTab = React.memo(({ label, isActive, onPress }: { label: string; isActive: boolean; onPress: (label: string) => void }) => (
  <TouchableOpacity 
    style={[styles.filterTab, isActive && styles.activeFilterTab]}
    onPress={() => onPress(label)}
  >
    <Text style={[styles.filterTabText, isActive && styles.activeFilterTabText]}>
      {label}
    </Text>
  </TouchableOpacity>
));

const ViewApplicationsScreen = ({ onTabPress }: { onTabPress: (tab: string) => void }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredDrivers = useMemo(() => {
    if (activeFilter === 'All') return MOCK_DRIVERS;
    // Mock logic for other filters
    return MOCK_DRIVERS; 
  }, [activeFilter]);

  const handleFilterPress = useCallback((label: string) => {
    setActiveFilter(label);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      <ScreenHeader 
        title="View Applications" 
        onBackPress={() => onTabPress('home')}
      />

      {/* Job Info Banner */}
      <View style={styles.jobBanner}>
        <View style={styles.jobBannerContent}>
          <Text style={styles.jobBannerTitle}>🚨 ₹28,000–₹30,000 तक कमाई | 14Ft C...</Text>
          <Text style={styles.jobBannerMeta}>Job ID: TMJB00686 • 20 Applicants</Text>
        </View>
        <Icon name="chevron-up" size={24} color={Colors.white} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <FilterTab label="All" isActive={activeFilter === 'All'} onPress={handleFilterPress} />
        <FilterTab label="Accepted" isActive={activeFilter === 'Accepted'} onPress={handleFilterPress} />
        <FilterTab label="Rejected" isActive={activeFilter === 'Rejected'} onPress={handleFilterPress} />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredDrivers.map(driver => (
          <DriverApplicationCard key={driver.id} driver={driver} />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      <BottomNavigation activeTab="history" onTabPress={onTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  jobBanner: {
    backgroundColor: Colors.primary,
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
    color: Colors.white,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  jobBannerMeta: {
    color: Colors.primaryLight,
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
    backgroundColor: Colors.background,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeFilterTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterTabText: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterTabText: {
    color: Colors.white,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  bottomSpacer: {
    height: 100,
  },
});

export default ViewApplicationsScreen;
