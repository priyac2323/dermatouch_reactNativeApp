import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {add} from '../../redux/slices/cartSlice';

const ProductDescriptionScreen = ({route, navigation}) => {
  const {product} = route.params;
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(add(product));
    Alert.alert('Cart Updated', 'Your item is added to cart');
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: 10,
          marginBottom: 25,
          marginTop: 10,
        }}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Image
            source={require('../../assets/back.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.brandTitle}>DERMATOUCH</Text>
        <View></View>
      </View>
      <Image source={{uri: product.image}} style={styles.productImage} />

      <View style={styles.content}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productTitle}>{product.title}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>₹{product.price}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Quantity:</Text>
          <Text style={styles.value}>{product.quantity}</Text>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>

        <Text style={styles.sectionTitle}>Ingredients</Text>
        <Text style={styles.description}>{product.ingredients}</Text>

        <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProductDescriptionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  productImage: {
    width: '100%',
    backgroundColor: '#eee',
    aspectRatio: 1,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
  },
  productName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  productTitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    color: '#444',
    fontWeight: '600',
    width: 100,
  },
  value: {
    fontSize: 16,
    color: '#1ab69d',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 20,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#1ab69d',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 20,
    paddingLeft: 15,
    zIndex: 10,
  },

  backIcon: {
    width: 24,
    height: 24,
    tintColor: '#333',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1ab69d',
    letterSpacing: 1,
  },
});
