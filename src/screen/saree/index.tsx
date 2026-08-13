// import React, {useEffect, useState, useCallback} from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   TouchableOpacity,
//   FlatList,
//   TextInput,
//   Image,
//   Alert,
//   RefreshControl,
//   ActivityIndicator,
// } from 'react-native';
// import {launchImageLibrary} from 'react-native-image-picker';
// import {Colors} from '../../common/theme/colors';
// import {verticalScale} from '../../common/theme/responsive';
// import {Images} from '../../common/theme/images';
// import {styles} from './styles';
// import {supabase} from '../../config/supabase';
// import {useBackHandler} from '../../common/hooks/useBackHandler';

// const SareeMasterScreen = ({navigation}: any) => {
//   const [sareeName, setSareeName] = useState('');
//   const [image, setImage]: any = useState(null);
//   const [sareeList, setSareeList]: any = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);

//   useBackHandler(() => {
//     navigation.navigate('Dashboard');
//     return true;
//   });

//   useEffect(() => {
//     getSarees();
//   }, []);

//   const getSarees = async () => {
//     try {
//       const {data, error} = await supabase
//         .from('sarees')
//         .select('*')
//         .order('created_at', {ascending: false});

//       if (error) {
//         console.log(error);
//         return;
//       }

//       setSareeList(data || []);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setInitialLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     getSarees();
//   }, []);

//   const pickImage = async () => {
//     try {
//       const result = await launchImageLibrary({
//         mediaType: 'photo',
//         quality: 0.7,
//       });

//       if (result.assets?.length > 0) {
//         setImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.log('Pick Image Error => ', error);
//     }
//   };

//   const uploadImage = async (asset: any) => {
//     try {
//       const fileExt = asset.fileName?.split('.').pop();
//       const fileName = `${Date.now()}.${fileExt}`;

//       const response = await fetch(asset.uri);
//       const arrayBuffer = await response.arrayBuffer();

//       const {error} = await supabase.storage
//         .from('sarees')
//         .upload(fileName, arrayBuffer, {
//           contentType: asset.type,
//           upsert: true,
//         });

//       if (error) {
//         console.log(error);
//         return '';
//       }

//       const {data: publicUrlData} = supabase.storage
//         .from('sarees')
//         .getPublicUrl(fileName);

//       return publicUrlData.publicUrl;
//     } catch (err) {
//       console.log(err);
//       return '';
//     }
//   };

//   const addSaree = async () => {
//     try {
//       if (!sareeName.trim()) {
//         Alert.alert('Please enter saree name');
//         return;
//       }

//       if (!image) {
//         Alert.alert('Please upload saree image');
//         return;
//       }

//       setLoading(true);

//       let imageUrl = '';

//       if (image) {
//         imageUrl = await uploadImage(image);
//       }

//       const {error} = await supabase.from('sarees').insert([
//         {
//           name: sareeName.trim(),
//           image: imageUrl,
//         },
//       ]);

//       if (error) {
//         Alert.alert(error.message);
//         return;
//       }

//       setSareeName('');
//       setImage(null);
//       getSarees();
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteSaree = async (id: number) => {
//     try {
//       const {error} = await supabase.from('sarees').delete().eq('id', id);

//       if (error) {
//         Alert.alert(error.message);
//         return;
//       }

//       getSarees();
//     } catch (err) {
//       console.log(err);
//     }
//   };
//   const renderItem = ({item}: any) => {
//     return (
//       <View style={styles.card}>
//         <Image
//           source={item.image ? {uri: item.image} : Images.saree}
//           style={styles.sareeImage}
//           resizeMode="cover"
//         />

//         <View style={styles.cardContent}>
//           <Text style={styles.sareeName}>{item.name}</Text>

//           <TouchableOpacity
//             style={styles.designBtn}
//             onPress={() =>
//               navigation.navigate('DesignMasterScreen', {
//                 saree: item,
//               })
//             }>
//             <Text style={styles.designBtnText}>Add Design</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={styles.deleteBtn}
//           onPress={() => deleteSaree(item.id)}>
//           <Text style={styles.deleteText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

//       {/* HEADER */}
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Saree Master</Text>
//       </View>

//       {/* FORM */}
//       <View style={styles.formContainer}>
//         <TextInput
//           placeholder="Enter Saree Name"
//           placeholderTextColor={Colors.placeholder}
//           style={styles.input}
//           value={sareeName}
//           onChangeText={setSareeName}
//         />

//         <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
//           <Text style={styles.uploadText}>Upload Saree Image</Text>
//         </TouchableOpacity>

//         {image?.uri && (
//           <Image source={{uri: image.uri}} style={styles.previewImage} />
//         )}

//         <TouchableOpacity
//           style={[
//             styles.addBtn,
//             (!sareeName || !image || loading) && {opacity: 0.5},
//           ]}
//           disabled={!sareeName || !image || loading}
//           onPress={addSaree}>
//           <Text style={styles.addBtnText}>
//             {loading ? 'Adding...' : 'Add Saree'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* LIST */}
//       {initialLoading ? (
//         <View style={{marginTop: 40, alignItems: 'center'}}>
//           <ActivityIndicator size="large" color={Colors.black[14]} />
//         </View>
//       ) : (
//         <FlatList
//           data={sareeList}
//           keyExtractor={item => item.id.toString()}
//           renderItem={renderItem}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{
//             paddingBottom: verticalScale(30),
//           }}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }
//         />
//       )}
//     </View>
//   );
// };

// export default SareeMasterScreen;
import React, {useEffect, useState, useCallback} from 'react';

import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  FlatList,
  TextInput,
  Image,
  Alert,
  RefreshControl,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
  BackHandler,
} from 'react-native';
import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {Images} from '../../common/theme/images';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
const SareeMasterScreen = ({navigation}: any) => {
  const [sareeName, setSareeName] = useState('');
  const [image, setImage]: any = useState(null);
  const [sareeList, setSareeList]: any = useState([]);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [quantity, setQuantity] = useState('');
  useBackHandler(() => {
    BackHandler.exitApp();
    return true;
  });

  useEffect(() => {
    getSarees();
  }, []);

  const getSarees = async () => {
    try {
      const {data, error} = await supabase
        .from('sarees')
        .select('*')
        .order('created_at', {ascending: false});

      if (error) {
        console.log(error);
        return;
      }

      setSareeList(data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setInitialLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getSarees();
  }, []);

  const pickImage = () => {
    Alert.alert('Select Image', 'Choose image source', [
      {
        text: 'Camera',
        onPress: async () => {
          const hasPermission = await requestCameraPermission();

          if (!hasPermission) {
            Alert.alert('Camera permission denied');
            return;
          }

          const result = await launchCamera({
            mediaType: 'photo',
            quality: 0.5,
            maxWidth: 1200,
            maxHeight: 1200,
          });

          console.log('Camera Result =>', result);

          if (result.assets?.length) {
            setImage(result.assets[0]);
          }
        },
      },
      {
        text: 'Gallery',
        onPress: async () => {
          const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0.6,
            maxWidth: 1000,
            maxHeight: 1000,
          });

          if (result.assets?.length) {
            setImage(result.assets[0]);
          }
        },
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };
  const uploadImage = async (asset: any) => {
    try {
      const fileExt = asset.fileName?.split('.').pop() || 'jpg';
      const fileName = `${Date.now()}.${fileExt}`;

      const response = await fetch(asset.uri);
      const arrayBuffer = await response.arrayBuffer();

      const {error} = await supabase.storage
        .from('sarees')
        .upload(fileName, arrayBuffer, {
          contentType: asset.type,
          upsert: true,
        });

      if (error) {
        console.log(error);
        return null;
      }

      const {data} = supabase.storage.from('sarees').getPublicUrl(fileName);

      return {
        publicUrl: data.publicUrl,
        fileName,
      };
    } catch (err) {
      console.log(err);
      return null;
    }
  };
  const addSaree = async () => {
    try {
      if (!sareeName.trim()) {
        Alert.alert('Please enter saree name');
        return;
      }
      const qty = Number(quantity);

      if (!Number.isInteger(qty)) {
        Alert.alert('Please enter a whole number only');
        return;
      }
      if (!image) {
        Alert.alert('Please upload saree image');
        return;
      }
      if (!quantity || Number(quantity) <= 0) {
        Alert.alert('Please enter valid quantity greater than 0');
        return;
      }
      setLoading(true);
      let imageUrl = '';
      let imagePath = '';

      if (image) {
        const uploaded = await uploadImage(image);

        if (uploaded) {
          imageUrl = uploaded.publicUrl;
          imagePath = uploaded.fileName;
        }
      }
      const {error} = await supabase.from('sarees').insert([
        {
          name: sareeName.trim(),
          image: imageUrl,
          image_path: imagePath,
          quantity: Number(quantity || 0),
        },
      ]);
      if (error) {
        Alert.alert(error.message);
        return;
      }
      setSareeName('');
      setQuantity('');
      setImage(null);
      getSarees();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteSaree = async (item: any) => {
    console.log('Deleting Saree:', item);

    try {
      if (item.image_path) {
        const {data, error: storageError} = await supabase.storage
          .from('sarees')
          .remove([item.image_path]);

        console.log('Storage Delete Data:', data);
        console.log('Storage Delete Error:', storageError);
      }

      const {error} = await supabase.from('sarees').delete().eq('id', item.id);

      if (error) {
        Alert.alert(error.message);
        return;
      }

      getSarees();
    } catch (err) {
      console.log(err);
    }
  };
  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
  };
  const renderItem = ({item}: any) => {
    return (
      <View style={styles.card}>
        <Image
          source={item.image ? {uri: item.image} : Images.saree}
          style={styles.sareeImage}
          resizeMode="cover"
        />

        <View style={styles.cardContent}>
          <Text style={styles.sareeName}>{item.name}</Text>

          <Text
            style={{
              marginTop: 5,
              fontSize: 14,
              fontWeight: '600',
              color: '#333',
            }}>
            Stock : {item.quantity || 0}
          </Text>

          <TouchableOpacity
            style={[
              styles.designBtn,
              {
                marginTop: 10,
              },
            ]}
            onPress={() =>
              navigation.navigate('DesignMasterScreen', {
                saree: item,
              })
            }>
            <Text style={styles.designBtnText}>Add Design</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteSaree(item)}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Saree</Text>
      </View>
      <View
        style={{
          paddingHorizontal: 15,
          marginBottom: 10,
        }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '700',
            color: Colors.black[14],
          }}>
          Total Sarees : {sareeList.length}
        </Text>
      </View>
      {/* FORM */}
      <View style={styles.formContainer}>
        <TextInput
          placeholder="Enter Saree Name"
          placeholderTextColor={Colors.placeholder}
          style={styles.input}
          value={sareeName}
          onChangeText={setSareeName}
        />
        <TextInput
          placeholder="Enter Saree Quantity"
          placeholderTextColor={Colors.placeholder}
          style={[styles.input, {marginTop: 10}]}
          value={quantity}
          keyboardType="numeric"
          onChangeText={setQuantity}
        />
        <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
          <Text style={styles.uploadText}>Upload Saree Image</Text>
        </TouchableOpacity>

        {image?.uri && (
          <Image source={{uri: image.uri}} style={styles.previewImage} />
        )}

        <TouchableOpacity
          style={[
            styles.addBtn,
            (!sareeName || !image || !quantity || loading) && {opacity: 0.5},
          ]}
          disabled={!sareeName || !image || !quantity || loading}
          onPress={addSaree}>
          <Text style={styles.addBtnText}>
            {loading ? 'Adding...' : 'Add Saree'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      {initialLoading ? (
        <View style={{marginTop: 40, alignItems: 'center'}}>
          <ActivityIndicator size="large" color={Colors.black[14]} />
        </View>
      ) : (
        <FlatList
          data={sareeList}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: verticalScale(30),
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

export default SareeMasterScreen;
