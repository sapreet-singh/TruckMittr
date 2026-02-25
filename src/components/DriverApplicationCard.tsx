import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { Colors } from '../theme/colors';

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
        color={isVerified ? Colors.success : Colors.error} 
      />
      <Text style={styles.verificationLabel}>{label}</Text>
    </View>
  );

  return (
    <View style={[styles.card, { borderColor: driver.isTrusted ? '#9C27B0' : Colors.primary }]}>
      <View style={styles.cardHeader}>
        <View style={styles.profileSection}>
          <View style={styles.imageContainer}>
            <View style={styles.profileImagePlaceholder}>
              <Ionicons name="person" size={30} color={Colors.textLight} />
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
                  color={Colors.warning} 
                  style={{ marginRight: 2 }}
                />
              ))}
            </View>
          </View>
        </View>

        {(driver.isTrusted || driver.isVerified) && (
          <View style={[styles.trustBadge, { backgroundColor: driver.isTrusted ? '#9C27B0' : Colors.primary }]}>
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
          <Icon name="close-circle" size={18} color={Colors.white} />
          <Text style={styles.actionBtnText}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.acceptBtn]}>
          <Icon name="check-circle" size={18} color={Colors.white} />
          <Text style={styles.actionBtnText}>Accept</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.viewDetailsBtn}>
        <Icon name="account-circle-outline" size={20} color={Colors.primary} />
        <Text style={styles.viewDetailsText}>View Driver Details</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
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
    borderColor: Colors.warning,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  percentageBadge: {
    position: 'absolute',
    bottom: -5,
    left: 10,
    backgroundColor: Colors.warning,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: Colors.white,
  },
  percentageText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: 'bold',
  },
  driverInfo: {
    justifyContent: 'center',
  },
  driverName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  driverId: {
    fontSize: 12,
    color: Colors.textMuted,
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
    color: Colors.white,
    fontSize: 9,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  detailsSection: {
    marginBottom: 15,
  },
  detailRow: {
    fontSize: 13,
    color: Colors.text,
    marginBottom: 4,
  },
  verificationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  verificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: 8,
  },
  verificationLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 10,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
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
    backgroundColor: Colors.error,
  },
  acceptBtn: {
    backgroundColor: Colors.success,
  },
  actionBtnText: {
    color: Colors.white,
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 14,
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 10,
    marginTop: 5,
  },
  viewDetailsText: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 14,
  },
});

export default React.memo(DriverApplicationCard);
