import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../theme/colors';

interface ScreenHeaderProps {
  title: string;
  onBackPress?: () => void;
  rightIcon?: string;
  onRightIconPress?: () => void;
}

const ScreenHeader: React.FC<ScreenHeaderProps> = ({ 
  title, 
  onBackPress, 
  rightIcon, 
  onRightIconPress 
}) => {
  return (
    <View style={styles.header}>
      {onBackPress ? (
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Ionicons name="chevron-back" size={28} color={Colors.primary} />
        </TouchableOpacity>
      ) : <View style={styles.placeholder} />}
      
      <Text style={styles.headerTitle}>{title}</Text>
      
      {rightIcon ? (
        <TouchableOpacity style={styles.filterButton} onPress={onRightIconPress}>
          <Icon name={rightIcon} size={24} color={Colors.primary} />
        </TouchableOpacity>
      ) : <View style={styles.placeholder} />}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: Colors.white,
  },
  backButton: {
    padding: 5,
    borderRadius: 20,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  filterButton: {
    padding: 5,
    borderRadius: 8,
    backgroundColor: Colors.background,
  },
  placeholder: {
    width: 40,
  },
});

export default React.memo(ScreenHeader);
