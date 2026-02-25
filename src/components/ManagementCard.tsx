import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../theme/colors';

interface ManagementCardProps {
  title: string;
  icon: string;
  color?: string;
  iconType?: 'material' | 'font-awesome' | 'ionicons';
  onPress?: () => void;
}

const ManagementCard: React.FC<ManagementCardProps> = ({ 
  title, 
  icon, 
  color, 
  iconType = 'material',
  onPress 
}) => {
  const renderIcon = () => {
    switch (iconType) {
      case 'font-awesome':
        return <FontAwesome name={icon} size={32} color={color || Colors.secondary} />;
      case 'ionicons':
        return <Ionicons name={icon} size={32} color={color || Colors.secondary} />;
      default:
        return <Icon name={icon} size={36} color={color || Colors.secondary} />;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardIconContainer}>
        {renderIcon()}
      </View>
      <Text style={styles.cardText}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 15,
    width: '31%',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardIconContainer: {
    marginBottom: 10,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
});

export default ManagementCard;
