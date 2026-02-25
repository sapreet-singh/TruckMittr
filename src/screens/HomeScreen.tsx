import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

// Reusable Management Card Component
const ManagementCard = ({ title, icon, color, iconType = 'material' }: { title: string; icon: string; color?: string, iconType?: 'material' | 'font-awesome' | 'ionicons' }) => {
  const renderIcon = () => {
    switch (iconType) {
      case 'font-awesome':
        return <FontAwesome name={icon} size={32} color={color || '#1A237E'} />;
      case 'ionicons':
        return <Ionicons name={icon} size={32} color={color || '#1A237E'} />;
      default:
        return <Icon name={icon} size={36} color={color || '#1A237E'} />;
    }
  };

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardIconContainer}>
        {renderIcon()}
      </View>
      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
};

// Reusable Management Section Component
const ManagementSection = ({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Icon name={icon} size={22} color="#1A237E" style={styles.sectionIcon} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <View style={styles.cardGrid}>
      {children}
    </View>
  </View>
);

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#B3E5FC" />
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
                <Ionicons name="person" size={40} color="#1A237E" />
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
                <TouchableOpacity style={styles.postJobBtn}>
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
            <Ionicons name="search" size={22} color="#1A237E" />
          </View>
        </View>

        {/* Quick Buttons */}
        <View style={styles.quickButtonsContainer}>
          <TouchableOpacity style={[styles.quickBtn, styles.dashboardBtn]}>
            <View style={styles.quickBtnLeft}>
              <View style={styles.quickBtnIconBg}>
                <Icon name="view-dashboard" size={18} color="#FFF" />
              </View>
              <Text style={styles.quickBtnText}>Dashboard</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#FFF" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.quickBtn, styles.whatsappBtn]}>
            <View style={styles.quickBtnLeft}>
              <View style={styles.quickBtnIconBg}>
                <FontAwesome name="whatsapp" size={18} color="#FFF" />
              </View>
              <Text style={styles.quickBtnText}>Join WhatsApp</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Sections */}
        <ManagementSection title="Jobs Management" icon="briefcase">
          <ManagementCard title="Add Jobs" icon="briefcase-plus" />
          <ManagementCard title="View Jobs" icon="account-search" />
          <ManagementCard title="View Applications" icon="handshake" />
        </ManagementSection>

        <ManagementSection title="Driver Management" icon="account-group">
          <ManagementCard title="Add Driver" icon="account-plus" />
          <ManagementCard title="Driver List" icon="format-list-bulleted" />
          <ManagementCard title="Get Your Driver Verified" icon="account-check" color="#4CAF50" />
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
            <Icon name="clock-outline" size={22} color="#1A237E" style={styles.sectionIcon} />
            <Text style={styles.sectionTitle}>Coming Soon</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#FFF" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="briefcase-clock" size={24} color="#90A4AE" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.megaphoneCircle}>
            <Icon name="megaphone" size={24} color="#FF9800" />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="briefcase" size={24} color="#90A4AE" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={24} color="#90A4AE" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerBackground: {
    backgroundColor: '#B3E5FC',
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
    color: '#01579B',
  },
  userId: {
    fontSize: 14,
    color: '#0277BD',
    fontWeight: '600',
  },
  userRole: {
    fontSize: 14,
    color: '#0277BD',
  },
  profileWrapper: {
    position: 'relative',
  },
  profileCircle: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFD600',
  },
  progressBadge: {
    position: 'absolute',
    bottom: -8,
    alignSelf: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4CAF50',
    elevation: 2,
  },
  progressText: {
    fontSize: 10,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  bannerOuter: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 150, // Large radius for oval shape
    overflow: 'hidden',
    marginTop: 10,
  },
  bannerInner: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTextContainer: {
    flex: 1,
    zIndex: 1,
  },
  bannerHindiTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000',
  },
  bannerSubTitle: {
    fontSize: 14,
    color: '#01579B',
    fontWeight: '700',
    marginVertical: 4,
  },
  postJobBtn: {
    backgroundColor: '#212121',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  postJobBtnText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bannerImagePlaceholder: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: 120,
    height: 100,
    justifyContent: 'center',
  },
  bannerClock: {
    position: 'absolute',
    left: 0,
    bottom: 10,
    opacity: 0.6,
  },
  bannerPerson: {
    zIndex: 2,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: -28,
  },
  searchBar: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 30,
    paddingHorizontal: 20,
    height: 56,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  quickButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'space-between',
  },
  quickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 12,
    width: (width - 50) / 2,
    elevation: 2,
  },
  dashboardBtn: {
    backgroundColor: '#0D47A1',
  },
  whatsappBtn: {
    backgroundColor: '#26D366',
  },
  quickBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickBtnIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  quickBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIcon: {
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1A237E',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    backgroundColor: '#FFF',
    width: (width - 64) / 3,
    aspectRatio: 0.95,
    borderRadius: 16,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: '#ECEFF1',
  },
  cardIconContainer: {
    marginBottom: 10,
  },
  cardText: {
    fontSize: 11,
    textAlign: 'center',
    color: '#263238',
    fontWeight: '700',
    lineHeight: 14,
  },
  comingSoonSection: {
    marginTop: 28,
    paddingHorizontal: 20,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 75,
    backgroundColor: '#0D47A1',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 15,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    color: '#FFF',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
  megaphoneCircle: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
