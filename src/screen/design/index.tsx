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
// import {fonts} from '../../common/theme/fonts';

// const DesignMasterScreen = ({route, navigation}: any) => {
//   const saree = route?.params?.saree;

//   const [designName, setDesignName] = useState('');
//   const [butaQty, setButaQty] = useState('');
//   const [image, setImage]: any = useState(null);
//   const [designList, setDesignList]: any = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);

//   useBackHandler(() => {
//     navigation.navigate('SareeMasterScreen');
//     return true;
//   });

//   useEffect(() => {
//     getDesigns();
//   }, []);

//   // 🔥 GET DESIGNS
//   const getDesigns = async () => {
//     try {
//       if (!saree?.id) return;

//       const {data, error} = await supabase
//         .from('designs')
//         .select('*')
//         .eq('saree_id', saree?.id)
//         .order('created_at', {ascending: false});

//       if (error) {
//         console.log(error);
//         return;
//       }

//       setDesignList(data || []);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setInitialLoading(false);
//       setRefreshing(false);
//     }
//   };

//   // 🔄 PULL TO REFRESH
//   const onRefresh = useCallback(() => {
//     setRefreshing(true);
//     getDesigns();
//   }, []);

//   const pickImage = async () => {
//     try {
//       const result: any = await launchImageLibrary({
//         mediaType: 'photo',
//         quality: 0.7,
//       });

//       if (result.assets?.length > 0) {
//         setImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const uploadImage = async (imageUri: string) => {
//     try {
//       const fileName = `${Date.now()}.jpg`;

//       const response = await fetch(imageUri);
//       const arrayBuffer = await response.arrayBuffer();

//       const {error} = await supabase.storage
//         .from('designs')
//         .upload(fileName, arrayBuffer, {
//           contentType: 'image/jpeg',
//           upsert: true,
//         });

//       if (error) {
//         console.log(error);
//         return '';
//       }

//       const {data: publicUrlData} = supabase.storage
//         .from('designs')
//         .getPublicUrl(fileName);

//       return publicUrlData.publicUrl;
//     } catch (err) {
//       console.log(err);
//       return '';
//     }
//   };

//   const addDesign = async () => {
//     try {
//       if (!designName.trim()) {
//         Alert.alert('Please enter design name');
//         return;
//       }

//       if (!butaQty.trim()) {
//         Alert.alert('Please enter buta quantity');
//         return;
//       }

//       if (!image) {
//         Alert.alert('Please upload design image');
//         return;
//       }

//       setLoading(true);

//       let imageUrl = '';

//       if (image?.uri) {
//         imageUrl = await uploadImage(image.uri);
//       }

//       const payload = {
//         saree_id: saree?.id,
//         design_name: designName.trim(),
//         buta_per_saree: Number(butaQty),
//         image: imageUrl,
//       };

//       const {error} = await supabase.from('designs').insert([payload]);

//       if (error) {
//         Alert.alert(error.message);
//         return;
//       }

//       setDesignName('');
//       setButaQty('');
//       setImage(null);

//       getDesigns();
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteDesign = async (id: number) => {
//     try {
//       const {error} = await supabase.from('designs').delete().eq('id', id);

//       if (error) {
//         console.log(error);
//         return;
//       }

//       getDesigns();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const renderItem = ({item}: any) => {
//     return (
//       <View style={styles.card}>
//         <Image
//           source={item.image ? {uri: item.image} : Images.saree}
//           style={styles.designImage}
//           resizeMode="cover"
//         />

//         <View style={{flex: 1}}>
//           <Text style={styles.designName}>{item.design_name}</Text>
//           <Text style={styles.butaText}>
//             Buta Per Saree : {item.buta_per_saree}
//           </Text>
//         </View>

//         <TouchableOpacity onPress={() => deleteDesign(item.id)}>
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
//         <Text style={styles.headerTitle}>Design Master</Text>
//         <Text style={styles.sareeText}>Saree : {saree?.name}</Text>
//       </View>

//       {/* FORM */}
//       <View style={styles.formContainer}>
//         <TextInput
//           placeholder="Enter Design Name"
//           placeholderTextColor={Colors.placeholder}
//           style={styles.input}
//           value={designName}
//           onChangeText={setDesignName}
//         />

//         <TextInput
//           placeholder="Enter Buta Per Saree"
//           placeholderTextColor={Colors.placeholder}
//           style={styles.input}
//           keyboardType="numeric"
//           value={butaQty}
//           onChangeText={setButaQty}
//         />

//         <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
//           <Text style={styles.uploadText}>Upload Design Image</Text>
//         </TouchableOpacity>

//         {image?.uri && (
//           <Image source={{uri: image.uri}} style={styles.previewImage} />
//         )}

//         <TouchableOpacity
//           style={[
//             styles.addBtn,
//             (loading || !designName.trim() || !butaQty.trim() || !image) && {
//               opacity: 0.5,
//             },
//           ]}
//           disabled={loading || !designName.trim() || !butaQty.trim() || !image}
//           onPress={addDesign}>
//           <Text style={styles.addBtnText}>
//             {loading ? 'Adding...' : 'Add Design'}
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
//           data={designList}
//           keyExtractor={item => item.id.toString()}
//           renderItem={renderItem}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{
//             paddingBottom: verticalScale(30),
//           }}
//           refreshControl={
//             <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//           }
//           ListEmptyComponent={() => (
//             <View style={{alignItems: 'center', marginTop: verticalScale(40)}}>
//               <Text
//                 style={{
//                   color: Colors.gray,
//                   fontSize: 16,
//                   fontFamily: fonts.medium,
//                 }}>
//                 No Designs Found
//               </Text>
//             </View>
//           )}
//         />
//       )}
//     </View>
//   );
// };

// export default DesignMasterScreen;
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
  Dimensions,
  PermissionsAndroid,
  Platform,
  ScrollView,
} from 'react-native';

import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

import {Colors} from '../../common/theme/colors';
import {verticalScale} from '../../common/theme/responsive';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import {fonts} from '../../common/theme/fonts';

const DesignMasterScreen = ({route, navigation}: any) => {
  const saree = route?.params?.saree;
  const [designQty, setDesignQty] = useState('');
  const [images, setImages] = useState<any[]>([]);

  const [designList, setDesignList]: any = useState([]);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useBackHandler(() => {
    navigation.navigate('SareeMasterScreen');
    return true;
  });

  useEffect(() => {
    getDesigns();
  }, []);

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs camera access to take photos',
            buttonPositive: 'OK',
            buttonNegative: 'Cancel',
          },
        );

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.log(err);
        return false;
      }
    }

    return true;
  };
  const pickFromGallery = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.6,
      maxWidth: 1000,
      maxHeight: 1000,
      selectionLimit: 0,
    });
    if (result.assets) {
      setImages(prev => [...prev, ...result.assets]);
    }
  };
  const pickFromCamera = async () => {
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
      saveToPhotos: true,
    });

    if (result.assets?.length) {
      setImages(prev => [...prev, ...result.assets]);
    }
  };
  // 🔥 GET DESIGNS
  const getDesigns = async () => {
    try {
      if (!saree?.id) return;

      const {data, error} = await supabase
        .from('designs')
        .select('*')
        .eq('saree_id', saree?.id)
        .order('created_at', {ascending: false});

      if (error) {
        console.log(error);
        return;
      }

      setDesignList(data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setInitialLoading(false);
      setRefreshing(false);
    }
  };

  // 🔄 PULL TO REFRESH
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDesigns();
  }, []);

  const uploadMultipleImages = async () => {
    const uploadPromises = images.map(async img => {
      const fileName = `${Date.now()}_${Math.random()}.jpg`;

      const response = await fetch(img.uri);
      const arrayBuffer = await response.arrayBuffer();

      const {error} = await supabase.storage
        .from('designs')
        .upload(fileName, arrayBuffer, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      if (error) throw error;

      const {data} = supabase.storage.from('designs').getPublicUrl(fileName);

      return data.publicUrl;
    });

    return await Promise.all(uploadPromises);
  };

  const addDesign = async () => {
    try {
      if (!designQty.trim() || Number(designQty) <= 0) {
        Alert.alert('Please enter valid Design Qty greater than 0');
        return;
      }
      if (images.length === 0) {
        Alert.alert('Select Images');
        return;
      }

      setLoading(true);

      const imageUrls = await uploadMultipleImages();

      const total = Number(saree.quantity) * Number(designQty);

      const payload = {
        saree_id: saree.id,
        design_qty: Number(designQty),
        total,
        images: imageUrls,
      };

      const {error} = await supabase.from('designs').insert([payload]);

      if (error) {
        Alert.alert(error.message);
        return;
      }

      setDesignQty('');
      setImages([]);

      getDesigns();
    } finally {
      setLoading(false);
    }
  };
  const deleteDesign = async (item: any) => {
    try {
      let imageList = [];

      if (Array.isArray(item.images)) {
        imageList = item.images;
      } else if (typeof item.images === 'string') {
        imageList = JSON.parse(item.images);
      }

      const filePaths = imageList.map((url: string) => {
        return url.split('/designs/')[1];
      });

      if (filePaths.length > 0) {
        const {error: storageError} = await supabase.storage
          .from('designs')
          .remove(filePaths);

        if (storageError) {
          console.log('Storage Delete Error =>', storageError);
        }
      }

      const {error} = await supabase.from('designs').delete().eq('id', item.id);

      if (error) {
        console.log(error);
        return;
      }

      getDesigns();
    } catch (err) {
      console.log(err);
    }
  };
  const renderItem = ({item}: any) => {
    const imageList = Array.isArray(item.images)
      ? item.images
      : typeof item.images === 'string'
      ? JSON.parse(item.images)
      : [];
    return (
      <View style={styles.card}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {imageList.map((img: string, index: number) => (
            <Image key={index} source={{uri: img}} style={styles.designImage} />
          ))}
          <View>
            <Text style={styles.qtyText}>Design Qty : {item.design_qty}</Text>

            <Text style={styles.totalCardText}>Total : {item.total}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteDesign(item)}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const grandTotal = designList.reduce(
    (sum: number, item: any) => sum + Number(item.total || 0),
    0,
  );
  const SCREEN_WIDTH = Dimensions.get('window').width;
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Design Master</Text>
        <Text style={styles.sareeText}>Saree : {saree?.name}</Text>
      </View>
      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* FORM */}
        <View style={styles.formContainer}>
          {/* <TextInput
          placeholder="Enter Design Name"
          placeholderTextColor={Colors.placeholder}
          style={styles.input}
          value={designName}
          onChangeText={setDesignName}
        />

        <TextInput
          placeholder="Enter Buta Per Saree"
          placeholderTextColor={Colors.placeholder}
          style={styles.input}
          keyboardType="numeric"
          value={butaQty}
          onChangeText={setButaQty}
        /> */}

          {/* <TouchableOpacity style={styles.uploadBtn} onPress={pickImage}>
          <Text style={styles.uploadText}>Upload Design Image</Text>
        </TouchableOpacity> */}
          <TextInput
            placeholder="Enter Design Qty"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={designQty}
            onChangeText={setDesignQty}
            style={styles.input}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cameraBtn} onPress={pickFromCamera}>
              <Text style={styles.btnText}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.galleryBtn}
              onPress={pickFromGallery}>
              <Text style={styles.btnText}>Gallery</Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              marginTop: 10,
            }}>
            <FlatList
              horizontal
              data={images}
              scrollEnabled={false}
              keyExtractor={(_, index) => index.toString()}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingRight: 20}}
              renderItem={({item}) => (
                <View style={{width: SCREEN_WIDTH}}>
                  <Image
                    source={{uri: item.uri}}
                    style={{
                      width: '100%',
                      height: 200,
                    }}
                  />
                </View>
              )}
            />
          </View>
          <View style={styles.totalBox}>
            <Text style={styles.totalText}>
              Total : {Number(saree.quantity) * Number(designQty || 0)}
            </Text>
          </View>

          <View style={styles.grandTotalBox}>
            <Text style={styles.grandTotalText}>
              Grand Total : {grandTotal}
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.addBtn,
              (!designQty ||
                Number(designQty) <= 0 ||
                images.length === 0 ||
                loading) && {opacity: 0.5},
            ]}
            disabled={
              !designQty ||
              Number(designQty) <= 0 ||
              images.length === 0 ||
              loading
            }
            onPress={addDesign}>
            <Text style={styles.addBtnText}>
              {loading ? 'Saving...' : 'Save Design'}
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
            data={designList}
            scrollEnabled={false}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: verticalScale(30),
            }}
            ListEmptyComponent={() => (
              <View
                style={{alignItems: 'center', marginTop: verticalScale(40)}}>
                <Text
                  style={{
                    color: Colors.gray,
                    fontSize: 16,
                    fontFamily: fonts.medium,
                  }}>
                  No Designs Found
                </Text>
              </View>
            )}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default DesignMasterScreen;
