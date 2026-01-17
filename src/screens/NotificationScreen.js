import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContent: {
    padding: 0,
  },
  notificationItem: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkIcon: {
    color: '#4caf50',
  },
  personIcon: {
    color: '#2196f3',
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  date: {
    fontSize: 11,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

const mockNotifications = [
  {
    id: 1,
    title: 'Bước 1 Xác định nhu cầu khách hàng',
    description: 'Và Văn Hoàng sắp đến hạn ký tài khoản tại 01/08/2020 9:00',
    date: '20/08/2020, 06:00',
    type: 'check', // check hoặc person
  },
  {
    id: 2,
    title: 'Bạn có khách hàng mới!',
    description: 'Chúc mừng bạn, bạn có khách hàng mới. Hãy nhanh chóng liên hệ ngay.',
    date: '20/08/2020, 06:00',
    type: 'person',
  },
  {
    id: 3,
    title: 'Khách hàng được chia sẻ bị trừng',
    description:
      'Rất tiếc, khách hàng được chia sẻ đã bị lên tại trên hệ thống. Vui lòng chia sẻ khách hàng khác',
    date: '20/08/2020, 06:00',
    type: 'person',
  },
  {
    id: 4,
    title: 'Khách hàng được thêm bị trừng',
    description:
      'Rất tiếc, khách hàng được thêm đã tồn tại trên hệ thống. Vui lòng thêm khách hàng khác',
    date: '20/08/2020, 06:00',
    type: 'person',
  },
  {
    id: 5,
    title: 'Công việc sắp đến hạn trong hôm nay',
    description: 'Bạn có 17 công việc sắp đến hạn trong hôm nay',
    date: '20/08/2020, 06:00',
    type: 'check',
  },
  {
    id: 6,
    title: 'Công việc đã quá hạn',
    description:
      'Bạn có 17 công việc bị quá hạn. Hãy kiểm tra và lên kế hoạch hoàn thành công việc.',
    date: '20/08/2020, 06:00',
    type: 'check',
  },
];

export default function NotificationScreen() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const renderIcon = (type) => {
    if (type === 'check') {
      return <Ionicons name="checkmark-circle" size={24} style={styles.checkIcon} />;
    }
    return <Ionicons name="people" size={24} style={styles.personIcon} />;
  };

  const renderNotificationItem = ({ item }) => (
    <TouchableOpacity
      style={styles.notificationItem}
      activeOpacity={0.7}
      onPress={() => {
        console.log('Notification pressed:', item.id);
        // TODO: Xử lý khi bấm vào notification
      }}
    >
      {/* Icon */}
      <View style={styles.iconContainer}>
        {renderIcon(item.type)}
      </View>

      {/* Nội dung */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="notifications-off" size={48} color="#ccc" />
      <Text style={styles.emptyText}>Không có thông báo</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Thông báo</Text>
      </View>

      {/* FlatList */}
      <FlatList
        data={notifications}
        renderItem={renderNotificationItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
        ListEmptyComponent={renderEmptyList}
        showsVerticalScrollIndicator={true}
      />
    </SafeAreaView>
  );
}