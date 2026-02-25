import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface JobCardProps {
  job: {
    id: string;
    title: string;
    jobId: string;
    date: string;
    salary: string;
    location: string;
    driversCount: number;
    expiryDate: string;
    status: 'Active' | 'Inactive';
    approval: 'Approved' | 'Pending';
    isStandard: boolean;
  };
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const [isEnabled, setIsEnabled] = React.useState(true);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.titleSection}>
          <Text style={styles.jobTitle}>
            🚨 {job.title}
          </Text>
        </View>
        <View style={styles.rightSection}>
          {job.isStandard && (
            <View style={styles.standardBadge}>
              <Text style={styles.standardText}>STANDARD</Text>
            </View>
          )}
          <Switch
            trackColor={{ false: "#767577", true: "#0D47A1" }}
            thumbColor={isEnabled ? "#FFF" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
            style={styles.switch}
          />
        </View>
      </View>

      <View style={styles.metaSection}>
        <Text style={styles.jobTitleSuffix}>🚨</Text>
        <Text style={styles.jobMeta}>
          {job.jobId} • {job.date}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <View style={styles.iconContainer}>
            <FontAwesome name="rupee" size={16} color="#1A237E" />
          </View>
          <View>
            <Text style={styles.detailLabel}>Salary</Text>
            <Text style={styles.detailValue}>{job.salary}</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <View style={styles.iconContainer}>
            <Ionicons name="location-sharp" size={16} color="#1A237E" />
          </View>
          <View>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{job.location}</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <View style={styles.iconContainer}>
            <Ionicons name="person" size={16} color="#1A237E" />
          </View>
          <View>
            <Text style={styles.detailLabel}>No. of Driver's</Text>
            <Text style={styles.detailValue}>{job.driversCount}</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <View style={styles.iconContainer}>
            <Ionicons name="calendar-outline" size={16} color="#1A237E" />
          </View>
          <View>
            <Text style={styles.detailLabel}>Expiry Date</Text>
            <Text style={styles.detailValue}>{job.expiryDate}</Text>
          </View>
        </View>
      </View>

      <View style={styles.statusContainer}>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Job Status</Text>
          <View style={[styles.statusBadge, { backgroundColor: '#E8F5E9' }]}>
            <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
            <Text style={[styles.statusText, { color: '#4CAF50' }]}>{job.status}</Text>
          </View>
        </View>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Job Approval</Text>
          <View style={[styles.statusBadge, { backgroundColor: '#E8F5E9' }]}>
            <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
            <Text style={[styles.statusText, { color: '#4CAF50' }]}>{job.approval}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.inviteButton}>
        <Icon name="account-plus" size={20} color="#FFF" style={styles.inviteIcon} />
        <Text style={styles.inviteButtonText}>Invite Drivers</Text>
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
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  titleSection: {
    flex: 1,
    marginRight: 10,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  standardBadge: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 8,
  },
  standardText: {
    fontSize: 10,
    color: '#757575',
    fontWeight: '600',
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },
  metaSection: {
    marginBottom: 15,
  },
  jobTitleSuffix: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    lineHeight: 22,
  },
  jobMeta: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 15,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  detailItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#E8EAF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  detailLabel: {
    fontSize: 11,
    color: '#78909C',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#263238',
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statusItem: {
    width: '48%',
  },
  statusLabel: {
    fontSize: 11,
    color: '#78909C',
    marginBottom: 5,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  inviteButton: {
    backgroundColor: '#0D47A1',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  inviteIcon: {
    marginRight: 8,
  },
  inviteButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default JobCard;
