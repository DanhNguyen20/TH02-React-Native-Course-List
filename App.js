
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  ActivityIndicator,
  FlatList,
  Button,
  StyleSheet
} from 'react-native';

export default function App() {

  // Khai bao cac state
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Ham tai du lieu tu API
  const loadCourses = async () => {

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=10'
      );

      if (!response.ok) {
        throw new Error('Loi tai du lieu');
      }

      const data = await response.json();

      // Chuan hoa du lieu JSON
      const courseList = data.map(item => ({
        id: item.id,
        title: item.title,
        desc: item.body
      }));

      setCourses(courseList);

    } catch (err) {
      setError('Loi ket noi mang! Vui long thu lai.');
    } finally {
      setIsLoading(false);
    }
  };

  // Tu dong tai du lieu khi mo ung dung
  useEffect(() => {
    loadCourses();
  }, []);

  // Tim kiem khoa hoc
  const filteredCourses = courses.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        DANH SACH KHOA HOC
      </Text>

      {/* O nhap tim kiem */}
      <TextInput
        style={styles.input}
        placeholder="Nhap ten khoa hoc can tim..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Nut tai du lieu */}
      <Button
        title="Tai danh sach"
        onPress={loadCourses}
      />

      {/* Hien thi trang thai tai */}
      {isLoading ? (

        <View style={styles.center}>
          <ActivityIndicator size="large" color="blue" />
          <Text>Dang tai du lieu...</Text>
        </View>

      ) : error !== '' ? (

        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Button title="Thu lai" onPress={loadCourses} />
        </View>

      ) : (

        <FlatList
          data={filteredCourses}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (

            <View style={styles.card}>
              <Text style={styles.courseTitle}>
                {item.title}
              </Text>

              <Text>{item.desc}</Text>
            </View>

          )}
          ListEmptyComponent={
            <Text style={styles.center}>
              Khong tim thay khoa hoc!
            </Text>
          }
        />

      )}

    </View>
  );
}

// Dinh dang giao dien
const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    backgroundColor: 'white'
  },

  center: {
    alignItems: 'center',
    marginTop: 20
  },

  error: {
    color: 'red',
    marginBottom: 10
  },

  card: {
    backgroundColor: 'white',
    padding: 15,
    marginTop: 10,
    borderRadius: 8
  },

  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5
  }

});
