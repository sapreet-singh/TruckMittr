import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface DriverApplicationCardProps {
  driver: {
    id: string;
    name: string;
    driverId: string;
    profilePic: string;
    matchPercentage: number;
    rating: number;
    location: string;
    licenseType: string;
    licenseNo: string;
    licenseExp: string;
    isTrusted?: boolean;
    isVerified?: boolean;
    verificationStatus: {
      id: boolean;
      face: boolean;
      court: boolean;
      digitalAddress: boolean;
    };
  };
}

const DriverApplicationCard: React.FC<DriverApplicationCardProps> = ({ driver }) => {
  const renderVerificationItem = (label: string, isVerified: boolean) => (
    <View style={styles.verificationItem}>
      <Icon 
        name={isVerified ? "check-circle" : "close-circle"} 
        size={14} 
        color={isVerified ? "#4CAF50" : "#F44336"} 
      />
      <Text style={styles.verificationLabel}>{label}</Text>
    </View>
  );

  return (
    <View style={[styles.card, { borderColor: driver.isTrusted ? '#9C27B0' : '#2196F3' }]}>
      <View style={styles.cardHeader}>
        <View style={styles.profileSection}>
          <View style={styles.imageContainer}>
            <View style={styles.profileImagePlaceholder}>
              <Ionicons name="person" size={30} color="#B0BEC5" />
            </View>
            <View style={styles.percentageBadge}>
              <Text style={styles.percentageText}>{driver.matchPercentage}%</Text>
            </View>
          </View>
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{driver.name}</Text>
            <Text style={styles.driverId}>{driver.driverId}</Text>
            <View style={styles.ratingRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <FontAwesome 
                  key={star} 
                  name={star <= driver.rating ? "star" : "star-o"} 
                  size={14} 
                  color="#FFB300" 
                  style={{ marginRight: 2 }}
                />
              ))}
            </View>
          </View>
        </View>

        {(driver.isTrusted || driver.isVerified) && (
          <View style={[styles.trustBadge, { backgroundColor: driver.isTrusted ? '#9C27B0' : '#2196F3' }]}>
            <View style={styles.trustBadgeTop}>
               <Icon name="crown" size={12} color="#FFD700" />
            </View>
            <Text style={styles.trustBadgeText}>
              {driver.isTrusted ? 'Trusted' : 'Verified'}
              {'\n'}Driver
            </Text>
          </View>
        )}
      </View>

      <View style={styles.detailsSection}>
        <Text style={styles.detailRow}>Location: {driver.location}</Text>
        <Text style={styles.detailRow}>License: {driver.licenseType}</Text>
        <Text style={styles.detailRow}>License No.: {driver.licenseNo}</Text>
        <Text style={styles.detailRow}>License Exp: {driver.licenseExp}</Text>
      </View>

      <View style={styles.verificationGrid}>
        {renderVerificationItem('ID', driver.verificationStatus.id)}
        {renderVerificationItem('Face', driver.verificationStatus.face)}
        {renderVerificationItem('Court', driver.verificationStatus.court)}
        {renderVerificationItem('Digital Address', driver.verificationStatus.digitalAddress)}
      </View>

      <View style={styles.divider} />

      <View style={styles.actionButtons}>
        <TouchableOpacity style={[styles.actionBtn, styles.rejectBtn]}>
          <Icon name="close-circle" size={18} color="#FFF" />
          <Text style={styles.actionBtnText}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.acceptBtn]}>
          <Icon name="check-circle" size={18} color="#FFF" />
          <Text style={styles.actionBtnText}>Accept</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.viewDetailsBtn}>
        <Icon name="account-circle-outline" size={20} color="#0D47A1" />
        <Text style={styles.viewDetailsText}>View Driver Details</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    borderWidth: 2,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  profileSection: {
    flexDirection: 'row',
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  profileImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#FFB300',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  percentageBadge: {
    position: 'absolute',
    bottom: -5,
    left: 10,
    backgroundColor: '#FFB300',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: '#FFF',
  },
  percentageText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  driverInfo: {
    justifyContent: 'center',
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
  },
  driverId: {
    fontSize: 12,
    color: '#78909C',
    marginVertical: 2,
  },
  ratingRow: {
    flexDirection: 'row',
  },
  trustBadge: {
    padding: 8,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
  },
  trustBadgeTop: {
    marginBottom: 2,
  },
  trustBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  detailsSection: {
    marginBottom: 15,
  },
  detailRow: {
    fontSize: 14,
    color: '#546E7A',
    marginBottom: 4,
  },
  verificationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  verificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    marginBottom: 8,
  },
  verificationLabel: {
    fontSize: 12,
    color: '#78909C',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    width: '48%',
  },
  rejectBtn: {
    backgroundColor: '#EF5350',
  },
  acceptBtn: {
    backgroundColor: '#43A047',
  },
  actionBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  viewDetailsText: {
    color: '#0D47A1',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default DriverApplicationCard;
