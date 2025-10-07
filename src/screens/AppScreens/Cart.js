import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {add, empty, decrease} from '../../redux/slices/cartSlice';
import {ApiService} from '../../api/apiHandler';

const CartScreen = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.cartItems);

  const getTotal = () => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0,
    );
  };

  const handleIncrease = item => {
    dispatch(add({...item, qty: (item.qty || 1) + 1}));
  };

  const handleDecrease = item => {
    dispatch(decrease(item.id));
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      Alert.alert('Cart is empty');
      return;
    }
    placeOrderAPI();
  };

  const placeOrderAPI = async () => {
    const orderData = {
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.qty,
      })),
    };
    const res = await ApiService.placeOrder(orderData);
    console.log(res);
    if (res.success) {
      Alert.alert('Order placed successfully!');
      dispatch(empty());
    } else {
      Alert.alert(res.message || 'Failed to place order. Please try again.');
    }
  };

  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure you want to empty your cart?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Clear', onPress: () => dispatch(empty()), style: 'destructive'},
    ]);
  };

  const renderItem = ({item}) => (
    <View style={styles.itemCard}>
      <Image source={{uri: item.image}} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₹{item.price}</Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={() => handleDecrease(item)}
            style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.qty || 1}</Text>
          <TouchableOpacity
            onPress={() => handleIncrease(item)}
            style={styles.qtyButton}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.brandTitle}>DERMATOUCH</Text>
      <Text style={styles.title}>Your Cart</Text>
      {cartItems.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClearCart}>
          <Text style={styles.clearButtonText}>Empty Cart</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        }
        contentContainerStyle={{paddingBottom: 100}}
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Total: ₹{getTotal()}</Text>
          <TouchableOpacity
            style={styles.orderButton}
            onPress={handlePlaceOrder}>
            <Text style={styles.orderButtonText}>Place Order</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 40,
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
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
    fontSize: 16,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {width: 0, height: 3},
    elevation: 2,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: '#1ab69d',
    fontWeight: '600',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  qtyButton: {
    backgroundColor: '#1ab69d',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  qtyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  qtyValue: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopColor: '#eee',
    borderTopWidth: 1,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  orderButton: {
    backgroundColor: '#1ab69d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#d9534f',
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
