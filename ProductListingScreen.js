// frontend/screens/ProductListingScreen.js - With Category & Subcategory Prefill
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  Image, Alert, Modal, ActivityIndicator, StatusBar, ScrollView
} from 'react-native';
import { db } from '../config/firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

export default function ProductListingScreen({ route }) {
  const params = route.params || {};
  const routeCategory = params.category || null;
  const routeSubcategory = params.subcategory || null;
  
  const { isAdmin } = useAuth();
  const { addToCart } = useCart();
  const { colors } = useTheme();
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productImage, setProductImage] = useState('');
  const [productStock, setProductStock] = useState('');
  const [productCategory, setProductCategory] = useState(routeCategory || '');
  const [productSubcategory, setProductSubcategory] = useState(routeSubcategory || '');

  // ✅ Subcategory options based on selected category
  const getSubcategoryOptions = () => {
    switch(productCategory) {
      case 'Women':
        return ['Summer', 'Winter', 'Stitch', 'Unstitch'];
      case 'Men':
        return ['Summer', 'Winter', 'Stitch', 'Unstitch'];
      case 'Fragrance':
        return ['Male', 'Female'];
      case 'Sale':
        return ['Discounted Products'];
      default:
        return [];
    }
  };

  const subcategoryOptions = getSubcategoryOptions();

  // Default image if user doesn't provide URL
  const DEFAULT_IMAGE = 'https://img.freepik.com/free-vector/shopping-banner-template-with-megaphone_23-2149638816.jpg';

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = [];
      querySnapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() });
      });
      
      let filtered = [...productsData];
      
      if (routeCategory && routeCategory !== 'All' && routeCategory !== null) {
        filtered = filtered.filter(p => p.category === routeCategory);
      }
      if (routeSubcategory && routeSubcategory !== null) {
        filtered = filtered.filter(p => p.subcategory === routeSubcategory);
      }// arry say matching item nikalata hai 

      
      setProducts(filtered);// filter produucts ko state ma save karo
      setFilteredProducts(filtered);
    } catch (error) {
      console.error('Error fetching products:', error);
      Alert.alert('Error', 'Failed to load products');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  useEffect(() => {
    fetchProducts();
  }, [routeCategory, routeSubcategory]);

  const handleSaveProduct = async () => {//admin add 
    if (!productName || !productPrice || !productCategory) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    try {
      const finalImageUrl = productImage && productImage.trim() !== '' // trim extra space remove karo
        ? productImage 
        : DEFAULT_IMAGE;

      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), {//specific product doucment select karth hai
          name: productName,
          price: parseFloat(productPrice),
          image: finalImageUrl,
          stock: parseInt(productStock) || 10,
          category: productCategory,
          subcategory: productSubcategory,
        });
        Alert.alert('Success', 'Product updated!');
      } else {
        await addDoc(collection(db, 'products'), {
          name: productName,
          price: parseFloat(productPrice),
          image: finalImageUrl,
          stock: parseInt(productStock) || 10,
          category: productCategory,
          subcategory: productSubcategory,
          createdAt: new Date().toISOString()
        });
        Alert.alert('Success', 'Product added!');
      }
      resetModal();
      fetchProducts();
    } catch (error) {
      Alert.alert('Error', 'Failed to save product');
    }
  };

  const handleDeleteProduct = (product) => {
    Alert.alert('Delete', `Delete ${product.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteDoc(doc(db, 'products', product.id));
          fetchProducts();
        }
      }
    ]);
  };

  const resetModal = () => {
    setModalVisible(false);
    setEditingProduct(null);
    setProductName('');
    setProductPrice('');
    setProductImage('');
    setProductStock('');
    setProductCategory(routeCategory || '');
    setProductSubcategory(routeSubcategory || '');
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(String(product.price));
    setProductImage(product.image || '');
    setProductStock(String(product.stock || 10));
    setProductCategory(product.category);
    setProductSubcategory(product.subcategory || '');
    setModalVisible(true);
  };

  const renderProductCard = ({ item }) => (
    <View style={{ 
      width: '47%',
      backgroundColor: colors.surface, 
      borderRadius: 15, 
      padding: 12, 
      margin: 6, 
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      minHeight: 300,
      justifyContent: 'space-between',
    }}>
      <Image 
        source={{ uri: item.image || DEFAULT_IMAGE }} 
        style={{ width: '100%', height: 140, borderRadius: 12 }} 
        resizeMode="cover"
      />
      
      <Text style={{ fontSize: 14, fontWeight: 'bold', marginTop: 10, color: colors.text, numberOfLines: 1 }}>
        {item.name}
      </Text>
      <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors.primary, marginTop: 4 }}>
        Rs. {item.price}
      </Text>
      <Text style={{ fontSize: 11, color: item.stock > 0 ? colors.success : colors.danger, marginTop: 2 }}>
        {item.stock > 0 ? `✅ In Stock (${item.stock})` : '❌ Out of Stock'}
      </Text>
      {item.subcategory && (
        <Text style={{ fontSize: 10, color: colors.gray, marginTop: 2 }} numberOfLines={1}>
          📁 {item.subcategory}
        </Text>
      )}
      
      <View style={{ marginTop: 12, marginBottom: 4 }}>
        {isAdmin ? (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
            <TouchableOpacity 
              style={{ 
                flex: 1, 
                backgroundColor: colors.secondary, 
                paddingVertical: 10, 
                borderRadius: 10, 
                alignItems: 'center',
                minHeight: 42,
                justifyContent: 'center',
              }} 
              onPress={() => openEditModal(item)}
            >
              <Text style={{ color: '#FFF', fontSize: 12, fontWeight: 'bold' }}>✏️ Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={{ 
                flex: 1, 
                backgroundColor: colors.danger, 
                paddingVertical: 10, 
                borderRadius: 10, 
                alignItems: 'center',
                minHeight: 42,
                justifyContent: 'center',
              }} 
              onPress={() => handleDeleteProduct(item)}
            >
              <Text style={{ color: '#FFF', fontSize: 12, fontWeight: 'bold' }}>🗑️ Delete</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity 
            style={{ 
              backgroundColor: colors.primary, 
              paddingVertical: 10, 
              borderRadius: 10, 
              alignItems: 'center',
              minHeight: 42,
              justifyContent: 'center',
            }} 
            onPress={() => addToCart(item)}
          >
            <Text style={{ color: '#FFF', fontSize: 13, fontWeight: 'bold' }}>🛒 Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const getScreenTitle = () => {
    if (routeSubcategory && routeSubcategory !== null) return `${routeSubcategory} - ${routeCategory}`;
    if (routeCategory && routeCategory !== 'All' && routeCategory !== null) return `${routeCategory} Collection`;
    return '📦 All Products';
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar backgroundColor={colors.primary} />
      
      <View style={{ backgroundColor: colors.primary, paddingTop: 55, paddingBottom: 15, paddingHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
         
          <Text style={{ fontSize: 20, color: '#FFF', fontWeight: 'bold', flex: 1 }}>
            {getScreenTitle()}
          </Text>
        </View>
        
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 12, marginTop: 12, paddingHorizontal: 12 }}>
          <Text style={{ fontSize: 18, color: colors.gray }}>🔍</Text>
          <TextInput 
            style={{ flex: 1, padding: 10, fontSize: 14 }} 
            placeholder="Search products..." 
            value={searchQuery} 
            onChangeText={setSearchQuery} 
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={{ fontSize: 18, color: colors.gray }}>✖</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {isAdmin && (
        <TouchableOpacity 
          style={{ backgroundColor: colors.success, margin: 12, padding: 12, borderRadius: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' }} 
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ fontSize: 18, marginRight: 8 }}>➕</Text>
          <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 14 }}>Add New Product</Text>
        </TouchableOpacity>
      )}

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : filteredProducts.length === 0 ? (
        <View style={{ alignItems: 'center', marginTop: 50 }}>
          <Text style={{ fontSize: 60 }}>📦</Text>
          <Text style={{ fontSize: 18, color: colors.gray, marginTop: 10 }}>No products found</Text>
          {isAdmin && (
            <TouchableOpacity style={{ backgroundColor: colors.primary, padding: 12, borderRadius: 10, marginTop: 20 }} onPress={() => setModalVisible(true)}>
              <Text style={{ color: '#FFF', fontWeight: 'bold' }}>+ Add Your First Product</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList 
          data={filteredProducts} 
          renderItem={renderProductCard} 
          keyExtractor={(item) => item.id} 
          numColumns={2} 
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 8, paddingTop: 8 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {/* ✅ Modal with Category Prefill and Subcategory Suggestions */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <ScrollView style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ justifyContent: 'center', alignItems: 'center', padding: 20, minHeight: '100%' }}>
            <View style={{ backgroundColor: colors.surface, borderRadius: 20, padding: 20, width: '100%' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 15 }}>
                {editingProduct ? '✏️ Edit Product' : '➕ Add New Product'}
              </Text>
              
              <TextInput 
                placeholder="Product Name *" 
                placeholderTextColor={colors.gray}
                value={productName} 
                onChangeText={setProductName} 
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginTop: 10, color: colors.text }}
              />
              
              <TextInput 
                placeholder="Price *" 
                placeholderTextColor={colors.gray}
                value={productPrice} 
                onChangeText={setProductPrice} 
                keyboardType="numeric" 
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginTop: 10, color: colors.text }}
              />
              
              {/* ✅ Optional Image URL */}
              <View>
                <TextInput 
                  placeholder="Image URL (Optional)" 
                  placeholderTextColor={colors.gray}
                  value={productImage} 
                  onChangeText={setProductImage} 
                  style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginTop: 10, color: colors.text }}
                />
                <Text style={{ fontSize: 10, color: colors.gray, marginTop: 4, marginLeft: 8 }}>
                  💡 Leave empty to use default image
                </Text>
              </View>
              
              <TextInput 
                placeholder="Stock Quantity *" 
                placeholderTextColor={colors.gray}
                value={productStock} 
                onChangeText={setProductStock} 
                keyboardType="numeric" 
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginTop: 10, color: colors.text }}
              />
              
              {/* ✅ Category Dropdown Style */}
              <Text style={{ fontSize: 12, color: colors.primary, marginTop: 10, marginLeft: 5 }}>Select Category:</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
                {['Women', 'Men', 'Fragrance', 'Sale'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={{
                      backgroundColor: productCategory === cat ? colors.primary : colors.border,
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 20,
                      marginRight: 8,
                      marginBottom: 8,
                    }}
                    onPress={() => {
                      setProductCategory(cat);
                      setProductSubcategory(''); // Reset subcategory when category changes
                    }}
                  >
                    <Text style={{ color: productCategory === cat ? '#FFF' : colors.text, fontWeight: '500' }}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* ✅ Subcategory Dropdown Style (only if category selected and has options) */}
              {productCategory && subcategoryOptions.length > 0 && (
                <>
                  <Text style={{ fontSize: 12, color: colors.primary, marginTop: 15, marginLeft: 5 }}>Select Subcategory:</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
                    {subcategoryOptions.map((sub) => (
                      <TouchableOpacity
                        key={sub}
                        style={{
                          backgroundColor: productSubcategory === sub ? colors.secondary : colors.border,
                          paddingHorizontal: 16,
                          paddingVertical: 8,
                          borderRadius: 20,
                          marginRight: 8,
                          marginBottom: 8,
                        }}
                        onPress={() => setProductSubcategory(sub)}
                      >
                        <Text style={{ color: productSubcategory === sub ? '#FFF' : colors.text, fontWeight: '500' }}>
                          {sub}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              )}

              {/* Manual Subcategory Input (for custom or if no selection) */}
              <TextInput 
                placeholder="Or Type Subcategory Manually" 
                placeholderTextColor={colors.gray}
                value={productSubcategory} 
                onChangeText={setProductSubcategory} 
                style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginTop: 15, color: colors.text }}
              />
              
              <View style={{ flexDirection: 'row', marginTop: 20 }}>
                <TouchableOpacity onPress={resetModal} style={{ flex: 1, backgroundColor: colors.gray, padding: 12, borderRadius: 10, marginRight: 10 }}>
                  <Text style={{ color: '#FFF', textAlign: 'center' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSaveProduct} style={{ flex: 1, backgroundColor: colors.primary, padding: 12, borderRadius: 10 }}>
                  <Text style={{ color: '#FFF', textAlign: 'center' }}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </Modal>
    </View>
  );
}