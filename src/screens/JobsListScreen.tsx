import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import JobCard from '../components/JobCard';
import BottomNavigation from '../components/BottomNavigation';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import { Colors } from '../theme/colors';

// Static mock data moved outside the component
const MOCK_JOBS = [
  {
    id: '1',
    title: '₹28,000–₹30,000 तक कमाई | 14Ft Container Driver | Rajpura',
    jobId: 'TMJB00686',
    date: '14 Feb 2026',
    salary: '20000-25000',
    location: 'Rajpura',
    driversCount: 5,
    expiryDate: '10 Mar 2026',
    status: 'Active' as const,
    approval: 'Approved' as const,
    isStandard: true,
  },
];

const JobsListScreen = ({ onTabPress }: { onTabPress: (tab: string) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.jobId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      <ScreenHeader 
        title={`Jobs List (${filteredJobs.length})`} 
        onBackPress={() => onTabPress('home')}
        rightIcon="format-list-bulleted-square"
      />

      <SearchBar 
        placeholder="Search Jobs" 
        value={searchQuery} 
        onChangeText={setSearchQuery} 
      />

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredJobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={24} color={Colors.white} />
        <Text style={styles.fabText}>Add Job</Text>
      </TouchableOpacity>

      <BottomNavigation activeTab="jobs" onTabPress={onTabPress} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  bottomSpacer: {
    height: 100,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  fabText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default JobsListScreen;
