import React, { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import FoodItem from '../components/FoodItem';
import menuData from '../data/menuData.json';

const ITEMS_PER_PAGE = 10;

const MenuScreen = () => {
  const [data, setData] = useState(menuData.slice(0, ITEMS_PER_PAGE));
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const loadMoreItems = useCallback(() => {
    if (loading || data.length >= menuData.length) return;

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const newData = menuData.slice(startIndex, endIndex);

      setData(prevData => [...prevData, ...newData]);
      setCurrentPage(nextPage);
      setLoading(false);
    }, 1000);
  }, [loading, data.length, currentPage]);

  const renderFooter = () => {
    if (!loading) return null;

    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#e74c3c" />
        <Text style={styles.loadingText}>Loading more items...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => <FoodItem item={item} />}
        keyExtractor={item => item.id}
        onEndReached={loadMoreItems}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: 10,
    color: 'gray',
  },
});

export default MenuScreen;
