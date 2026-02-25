import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import JobCard from '../components/JobCard';
import BottomNavigation from '../components/BottomNavigation';

const JobsListScreen = ({ onTabPress }: { onTabPress: (tab: string) => void }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const jobs = [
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

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => onTabPress('home')}>
          <Ionicons name="chevron-back" size={28} color="#0D47A1" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Jobs List (1)</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Icon name="format-list-bulleted-square" size={24} color="#0D47A1" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#B0BEC5" style={styles.searchIcon} />
          <TextInput
            placeholder="Search Jobs"
            placeholderTextColor="#B0BEC5"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
        {/* Add some padding at the bottom to avoid bottom nav overlap */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={24} color="#FFF" />
        <Text style={styles.fabText}>Add Job</Text>
      </TouchableOpacity>

      <BottomNavigation activeTab="jobs" onTabPress={onTabPress} />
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
  filterButton: {
    padding: 5,
    borderRadius: 8,
    backgroundColor: '#F0F4F8',
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 45,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#263238',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: '#0D47A1',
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
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});

export default JobsListScreen;
