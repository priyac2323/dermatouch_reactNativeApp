import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Image,
} from 'react-native';
import {ApiService} from '../../api/apiHandler';
import {useFocusEffect} from '@react-navigation/native';

const fetchOrders = async () => {
  const res = await ApiService.getOrder();
  console.log(res);
  if (res.success) {
    return {status: true, orders: res.data.orders};
  } else {
    Alert.alert(res.message || 'Failed to place order. Please try again.');
  }
};

const PastOrdersScreen = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useFocusEffect(
    useCallback(() => {
      fetchOrders().then(response => {
        if (response.status) {
          setOrders(response.orders);
          console.log(response.orders);
        }
        setLoading(false);
      });
    }, []),
  );

  const renderOrderItem = ({item}) => (
    <View style={styles.itemCard}>
      <Image
        source={{uri: item.image}}
        style={styles.itemImage}
        resizeMode="contain"
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.itemQty}>Qty: {item.quantity}</Text>
        <Text style={styles.itemPrice}>₹{item.itemTotal}</Text>
      </View>
    </View>
  );

  const renderOrder = ({item}) => {
    const displayDate = new Date(item.createdAt).toLocaleString();
    return (
      <View style={styles.orderCard}>
        <View style={styles.orderRow}>
          <Text style={styles.orderId}>Order ID: {item.id}</Text>
          <Text style={styles.orderDate}>{displayDate}</Text>
        </View>

        <FlatList
          data={item.items}
          keyExtractor={item => item.productId?.toString()}
          renderItem={renderOrderItem}
          scrollEnabled={false}
          contentContainerStyle={{marginTop: 12}}
        />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Order Total:</Text>
          <Text style={styles.totalValue}>₹{item.total}</Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#1ab69d" />
        <Text style={{marginTop: 12, fontSize: 16, color: '#666'}}>
          Loading orders...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.brandTitle}>DERMATOUCH</Text>
      <Text style={styles.title}>Past Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={renderOrder}
        ListEmptyComponent={
          <Text style={styles.emptyText}>You have no past orders.</Text>
        }
        contentContainerStyle={{paddingBottom: 20}}
      />
    </View>
  );
};

export default PastOrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    color: '#1ab69d',
    letterSpacing: 1,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 3},
    elevation: 2,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderDate: {
    fontSize: 14,
    color: '#666',
  },
  orderId: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1ab69d',
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  itemDetails: {
    marginLeft: 12,
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  itemQty: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1ab69d',
    marginTop: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#444',
    marginRight: 8,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1ab69d',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
    fontSize: 16,
  },
});
