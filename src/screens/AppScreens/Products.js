import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {ApiService} from '../../api/apiHandler';
import {logout} from '../../redux/slices/authSlice';
import {useDispatch} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';

const categories = [
  {id: 'c1', title: 'All'},
  {id: 'c2', title: 'Sunscreen'},
  {id: 'c3', title: 'Facewash'},
  {id: 'c4', title: 'Body Wash'},
  {id: 'c5', title: 'Serum'},
];

const {width} = Dimensions.get('window');
const CARD_MARGIN = 12;
const CARD_WIDTH = (width - CARD_MARGIN * 3) / 2;

const ProductsScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchText]);

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
      return () => {
        setProducts([]);
        setSelectedCategory('all');
        setSearchText('');
      };
    }, []),
  );

  const fetchProducts = async () => {
    const params = {
      search: searchText,
      ...(selectedCategory !== 'all' && {category: selectedCategory}),
    };
    const res = await ApiService.getProducts(params);
    console.log(res);

    if (res.success) {
      setProducts(res.data.products);
    } else {
      setProducts([]); // or handle error appropriately
    }
  };
  const handleLogout = async () => {
    dispatch(logout());
  };
  const renderProductItem = ({item}) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProductDescription', {product: item})}
      style={styles.productCard}>
      <Image source={{uri: item.image}} style={styles.productImage} />
      <Text style={styles.productName} numberOfLines={2}>
        {item.name}
      </Text>
      <View style={styles.priceQuantityRow}>
        <Text style={styles.productPrice}>{item.price}</Text>
        <Text style={styles.productQuantity}>Qty: {item.quantity}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({item}) => {
    const isSelected = selectedCategory === item.title.toLowerCase();
    return (
      <TouchableOpacity
        style={[styles.categoryItem, isSelected && styles.categoryItemSelected]}
        onPress={() => {
          const category = item.title.toLowerCase();
          setSearchText('');
          setSelectedCategory(category === selectedCategory ? 'all' : category);
        }}>
        <Text
          style={[
            styles.categoryText,
            isSelected && styles.categoryTextSelected,
          ]}>
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.headerContainer}>
        <Text style={styles.brandTitle}>DERMATOUCH</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Products</Text>
      <Text style={styles.subtitle}>Explore our skincare essentials</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#aaa"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          clearButtonMode="while-editing"
        />
      </View>

      {categories.length > 0 && (
        <View style={styles.categoriesContainer}>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingHorizontal: CARD_MARGIN}}
          />
        </View>
      )}

      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No products found.</Text>
        }
      />
    </View>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: CARD_MARGIN,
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
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginBottom: 24,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    height: 44,
    backgroundColor: '#f1f1f1',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },
  listContent: {
    paddingBottom: 20,
    paddingTop: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: CARD_MARGIN,
  },
  productCard: {
    backgroundColor: '#fff',
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: CARD_WIDTH,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#eee',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1ab69d',
    marginBottom: 4,
  },
  productQuantity: {
    fontSize: 14,
    color: '#888',
    fontWeight: '600',
  },
  priceQuantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
    fontSize: 16,
  },
  categoriesContainer: {
    height: 48, // fixed height to prevent tall empty space & clipping
    marginBottom: 5,
  },
  categoryItem: {
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 12,
    paddingHorizontal: 16,
    height: 36, // control height
    justifyContent: 'center', // center text vertically
  },
  categoryItemSelected: {
    backgroundColor: '#1ab69d',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
    lineHeight: 18, // set lineHeight close to fontSize + padding for vertical alignment
  },
  categoryTextSelected: {
    color: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1ab69d',
    backgroundColor: 'transparent',
  },

  logoutText: {
    color: '#1ab69d',
    fontSize: 12,
    fontWeight: '600',
  },
});
