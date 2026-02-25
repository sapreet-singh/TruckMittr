import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import BottomNavigation from '../components/BottomNavigation';
import ManagementCard from '../components/ManagementCard';
import ManagementSection from '../components/ManagementSection';
import { Colors } from '../theme/colors';

const HomeScreen = ({ onTabPress }: { onTabPress: (tab: string) => void }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.primaryLight} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Header Section */}
        <View style={styles.headerBackground}>
          <View style={styles.userInfo}>
            <View>
              <Text style={styles.userName}>Hi, Madan Dhillon 👋</Text>
              <Text style={styles.userId}>TM2602HRTR29206</Text>
              <Text style={styles.userRole}>Transporter Pro</Text>
            </View>
            <View style={styles.profileWrapper}>
              <View style={styles.profileCircle}>
                <Ionicons name="person" size={40} color={Colors.secondary} />
              </View>
              <View style={styles.progressBadge}>
                <Text style={styles.progressText}>60%</Text>
              </View>
            </View>
          </View>

          {/* Banner Area */}
          <View style={styles.bannerOuter}>
            <View style={styles.bannerInner}>
              <View style={styles.bannerTextContainer}>
                <Text style={styles.bannerHindiTitle}>Time बचेगा, Money बढ़ेगा</Text>
                <Text style={styles.bannerSubTitle}>Jobs Post करें Drivers Fast Hire करें</Text>
                <TouchableOpacity style={styles.postJobBtn} onPress={() => onTabPress('jobs')}>
                  <Text style={styles.postJobBtnText}>POST JOB NOW</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.bannerImagePlaceholder}>
                <Icon name="clock-outline" size={60} color="#333" style={styles.bannerClock} />
                <Icon name="account-tie" size={70} color="#555" style={styles.bannerPerson} />
              </View>
            </View>
          </View>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <TextInput
              placeholder="Search Drivers"
              style={styles.searchInput}
              placeholderTextColor="#999"
            />
            <Ionicons name="search" size={22} color={Colors.secondary} />
          </View>
        </View>

        {/* Quick Buttons */}
        <View style={styles.quickButtonsContainer}>
          <TouchableOpacity style={[styles.quickBtn, styles.dashboardBtn]}>
            <View style={styles.quickBtnLeft}>
              <View style={styles.quickBtnIconBg}>
                <Icon name="view-dashboard" size={18} color={Colors.white} />
              </View>
              <Text style={styles.quickBtnText}>Dashboard</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.white} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.quickBtn, styles.whatsappBtn]}>
            <View style={styles.quickBtnLeft}>
              <View style={styles.quickBtnIconBg}>
                <FontAwesome name="whatsapp" size={18} color={Colors.white} />
              </View>
              <Text style={styles.quickBtnText}>Join WhatsApp</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* Sections */}
        <ManagementSection title="Jobs Management" icon="briefcase">
          <ManagementCard title="Add Jobs" icon="briefcase-plus" />
          <ManagementCard title="View Jobs" icon="account-search" onPress={() => onTabPress('jobs')} />
          <ManagementCard title="View Applications" icon="handshake" onPress={() => onTabPress('history')} />
        </ManagementSection>

        <ManagementSection title="Driver Management" icon="account-group">
          <ManagementCard title="Add Driver" icon="account-plus" />
          <ManagementCard title="Driver List" icon="format-list-bulleted" />
          <ManagementCard title="Get Your Driver Verified" icon="account-check" color={Colors.success} />
        </ManagementSection>

        <ManagementSection title="Vehicle Verification" icon="car">
          <ManagementCard title="RC Check" icon="car-info" />
          <ManagementCard title="Challan Check" icon="file-document-outline" />
        </ManagementSection>

        <ManagementSection title="Communication" icon="message-text">
          <ManagementCard title="Invite Driver for a Job" icon="email-send-outline" />
          <ManagementCard title="Video Interview Invitation" icon="video-plus-outline" />
        </ManagementSection>

        <View style={styles.comingSoonSection}>
          <View style={styles.sectionHeader}>
            <Icon name="clock-outline" size={22} color={Colors.secondary} style={styles.sectionIcon} />
            <Text style={styles.sectionTitle}>Coming Soon</Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <BottomNavigation activeTab="home" onTabPress={onTabPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerBackground: {
    backgroundColor: Colors.primaryLight,
    paddingTop: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingBottom: 40,
  },
  userInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.primaryDark,
  },
  userId: {
    fontSize: 14,
    color: Colors.primaryDark,
    opacity: 0.8,
    fontWeight: '600',
  },
  userRole: {
    fontSize: 12,
    color: Colors.primaryDark,
    opacity: 0.6,
    fontWeight: '500',
  },
  profileWrapper: {
    position: 'relative',
  },
  profileCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  progressBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  progressText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  bannerOuter: {
    marginTop: 20,
  },
  bannerInner: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerHindiTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  bannerSubTitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: 15,
  },
  postJobBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  postJobBtnText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  bannerImagePlaceholder: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bannerClock: {
    position: 'absolute',
    top: 0,
    right: 0,
    opacity: 0.2,
  },
  bannerPerson: {
    opacity: 0.8,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: -25,
  },
  searchBar: {
    backgroundColor: Colors.white,
    borderRadius: 15,
    paddingHorizontal: 20,
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  quickButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  quickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '48%',
    padding: 12,
    borderRadius: 15,
  },
  dashboardBtn: {
    backgroundColor: '#3949AB',
  },
  whatsappBtn: {
    backgroundColor: '#2E7D32',
  },
  quickBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickBtnIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  quickBtnText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  comingSoonSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionIcon: {
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  bottomSpacer: {
    height: 100,
  },
});

export default HomeScreen;
