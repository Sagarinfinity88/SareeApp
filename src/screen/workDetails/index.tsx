// import React, {useState, useCallback} from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   Image,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   RefreshControl,
//   ActivityIndicator,
// } from 'react-native';

// import Share from 'react-native-share';
// import {Colors} from '../../common/theme/colors';
// import {styles} from './styles';
// import {supabase} from '../../config/supabase';
// import {useBackHandler} from '../../common/hooks/useBackHandler';

// const WorkDetailsScreen = ({route, navigation}: any) => {
//   const data = route?.params?.item;

//   const [status, setStatus] = useState(data?.status);
//   const [refreshing, setRefreshing] = useState(false);
//   const [loading, setLoading] = useState(false);

//   useBackHandler(() => {
//     navigation.navigate('WorkListScreen');
//     return true;
//   });

//   // optional: refresh function (future proof)
//   const onRefresh = useCallback(async () => {
//     try {
//       setRefreshing(true);

//       // if you want latest data from DB
//       const {data: updated} = await supabase
//         .from('assignments')
//         .select('*')
//         .eq('id', data.id)
//         .single();

//       if (updated) {
//         setStatus(updated.status);
//       }
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setRefreshing(false);
//     }
//   }, []);

//   const shareWhatsApp = async () => {
//     try {
//       await Share.open({
//         title: 'Saree Work Details',
//         message: `
// 🧵 Saree Work Details

// 👤 Worker : ${data?.workers?.name}
// 👗 Saree : ${data?.sarees?.name}
// 🎨 Design : ${data?.designs?.design_name}
// 📦 Saree Qty : ${data?.saree_qty}
// ✨ Total Buta : ${data?.total_buta}
// 📌 Status : ${status}
//         `,
//         urls: [data?.designs?.image],
//       });
//     } catch (error) {
//       console.log('SHARE ERROR => ', error);
//     }
//   };

//   const deleteAssignment = async () => {
//     try {
//       setLoading(true);

//       const {error} = await supabase
//         .from('assignments')
//         .delete()
//         .eq('id', data.id);

//       if (!error) {
//         Alert.alert('Assignment Deleted');
//         navigation.goBack();
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateStatus = async () => {
//     try {
//       setLoading(true);

//       const {error} = await supabase
//         .from('assignments')
//         .update({status: 'Completed'})
//         .eq('id', data.id);

//       if (!error) {
//         setStatus('Completed');
//         Alert.alert('Work Completed');
//         navigation.goBack();
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Work Details</Text>
//       </View>

//       {loading && (
//         <ActivityIndicator
//           size="large"
//           color={Colors.black[14]}
//           style={{marginTop: 20}}
//         />
//       )}

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         }>
//         <Image source={{uri: data?.designs?.image}} style={styles.image} />

//         <View style={styles.content}>
//           <Text style={styles.saree}>{data?.sarees?.name}</Text>

//           <Text style={styles.detail}>
//             Design : {data?.designs?.design_name}
//           </Text>

//           <Text style={styles.detail}>Worker : {data?.workers?.name}</Text>

//           <Text style={styles.detail}>Saree Qty : {data?.saree_qty}</Text>

//           <Text style={styles.detail}>Total Buta : {data?.total_buta}</Text>

//           <View
//             style={[
//               styles.statusContainer,
//               {
//                 backgroundColor: status === 'Pending' ? '#E67E22' : '#27AE60',
//               },
//             ]}>
//             <Text style={styles.statusText}>{status}</Text>
//           </View>

//           {status === 'Pending' && (
//             <TouchableOpacity
//               style={styles.completeBtn}
//               onPress={updateStatus}
//               disabled={loading}>
//               <Text style={styles.completeText}>Mark Completed</Text>
//             </TouchableOpacity>
//           )}

//           <TouchableOpacity style={styles.shareBtn} onPress={shareWhatsApp}>
//             <Text style={styles.shareText}>Share WhatsApp</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.deleteBtn}
//             onPress={deleteAssignment}
//             disabled={loading}>
//             <Text style={styles.deleteText}>Delete Assignment</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default WorkDetailsScreen;
import React, {useState, useCallback, useEffect, useRef} from 'react';

import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import Share from 'react-native-share';
import {Colors} from '../../common/theme/colors';
import {styles} from './styles';
import {supabase} from '../../config/supabase';
import {useBackHandler} from '../../common/hooks/useBackHandler';
import RNFS from 'react-native-fs';
import {generatePDF} from 'react-native-html-to-pdf';
const WorkDetailsScreen = ({route, navigation}: any) => {
  const data = route?.params?.item;

  const [status, setStatus] = useState(data?.status);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [designs, setDesigns] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  useEffect(() => {
    fetchDesigns();
    return () => {};
  }, []);

  const fetchDesigns = async () => {
    try {
      const {data: designData, error} = await supabase
        .from('designs')
        .select('*')
        .eq('saree_id', data.saree_id);

      if (error) return;

      setDesigns(designData || []);

      const sareeQty = Number(data?.saree_qty || 0);

      let total = 0;

      designData?.forEach(item => {
        total += Number(item.design_qty || 0) * sareeQty;
      });

      setGrandTotal(total);
    } catch (err) {
      console.log(err);
    }
  };

  useBackHandler(() => {
    navigation.navigate('WorkListScreen');
    return true;
  });

  // optional: refresh function (future proof)
  const onRefresh = useCallback(async () => {
    try {
      setRefreshing(true);

      // if you want latest data from DB
      const {data: updated} = await supabase
        .from('assignments')
        .select('*')
        .eq('id', data.id)
        .single();

      if (updated) {
        setStatus(updated.status);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const fetchDesignPhoto = async () => {
    try {
      const {data: designData, error} = await supabase
        .from('designs')
        .select('*')
        .eq('saree_id', data.saree_id);

      if (error) return [];

      return designData || [];
    } catch (err) {
      console.log(err);
      return [];
    }
  };

  const downloadImage = async imageUrl => {
    console.log('DOWNLOADING =>', imageUrl);

    const fileName = `${Date.now()}.jpg`;
    const localPath = `${RNFS.CachesDirectoryPath}/${fileName}`;

    await RNFS.downloadFile({
      fromUrl: imageUrl,
      toFile: localPath,
    }).promise;

    return `file://${localPath}`;
  };

  const shareWhatsApp = async () => {
    try {
      const designs = await fetchDesignPhoto();
      const sareeQty = Number(data?.sarees?.quantity || 0);

      let grandTotal = 0;

      const sareeImage = await downloadImage(data?.sarees?.image);
      let designHtml = '';

      for (let i = 0; i < designs.length; i++) {
        const item = designs[i];

        const designQty = Number(item.design_qty || 0);
        const total = designQty * sareeQty;

        grandTotal += total;

        let images = [];

        try {
          images =
            typeof item.images === 'string'
              ? JSON.parse(item.images)
              : item.images || [];
        } catch {
          images = [];
        }

        const firstImage = images[0] ? await downloadImage(images[0]) : '';

        designHtml += `
    <div
      style="
        display:flex;
        align-items:center;
        margin-top:20px;
        margin-bottom:20px;
      "
    >
      ${
        firstImage
          ? `
          <img
            src="${firstImage}"
            width="300"
            height="300"
            style="margin-right:15px;"
          />
        `
          : ''
      }

      <div>
        <p> =  ${designQty}</p>
        <p><b>Total :</b>  ${total}</p>
      </div>
    </div>
  `;
      }

      const html = `
<html>
<body style="padding:20px;font-family:Arial">

  <div style="display:flex;align-items:center;margin-bottom:20px;">
    <img
      src="${sareeImage}"
      width="300"
      height="300"
      style="margin-right:20px;"
    />

    <div>
      <p> =  ${sareeQty}</p>
    </div>
  </div>

  <hr/>

  ${designHtml}

  <hr/>

  <h2>Grand Total : ${grandTotal}</h2>

</body>
</html>
`;

      const pdf = await generatePDF({
        html,
        fileName: `saree_assignment_${Date.now()}`,
        directory: 'Documents',
      });

      console.log('PDF =>', pdf);

      if (!pdf?.filePath) {
        throw new Error('PDF generation failed');
      }

      console.log('PDF PATH =>', pdf.filePath);

      const exists = await RNFS.exists(pdf.filePath);

      console.log('PDF EXISTS =>', exists);

      try {
        const sharePath = `${RNFS.CachesDirectoryPath}/saree_assignment.pdf`;

        await RNFS.copyFile(pdf.filePath, sharePath);

        await Share.open({
          url: `file://${sharePath}`,
          type: 'application/pdf',
        });
      } catch (e) {
        console.log('SHARE ERROR FULL =>', JSON.stringify(e, null, 2));
        console.log(e);
      }
    } catch (error) {
      console.log('PDF SHARE ERROR => ', error);
    }
  };
  // const shareWhatsApp = async () => {
  //   // const imageUrls = [
  //   //   data?.sarees?.image,
  //   //   ...designs.flatMap(item => {
  //   //     try {
  //   //       return JSON.parse(item.images || '[]');
  //   //     } catch {
  //   //       return [];
  //   //     }
  //   //   }),
  //   // ];
  //   // console.log(imageUrls);

  //   // const localImages = await Promise.all(imageUrls.map(downloadImage));

  //   // console.log(localImages);

  //   try {
  //     const designs = await fetchDesignPhoto();
  //     const sareeQty = Number(data?.sarees?.quantity || 0);

  //     let grandTotal = 0;

  //     let message = `
  //   👗 Saree : ${data?.sarees?.name}
  //   📦 Saree Qty : ${sareeQty}
  //   📌 Status : ${status}
  //   👤 Worker: ${data?.workers?.name}
  //   `;
  //     designs?.forEach((item, index) => {
  //       const designQty = Number(item.design_qty || 0);
  //       const total = designQty * sareeQty;
  //       grandTotal += total;
  //       message += `
  //   📦 Design Qty : ${designQty}
  //   🖼 Design Image : Design ${index + 1}
  //   🧮 Total : ${designQty} * ${sareeQty} = ${total}
  //   `;
  //     });
  //     message += `
  //   🔥 Grand Total Buta : ${grandTotal}
  //   `;
  //     const imageUrls = [
  //       data?.sarees?.image,
  //       ...designs.flatMap(item => {
  //         try {
  //           const imgs =
  //             typeof item.images === 'string'
  //               ? JSON.parse(item.images)
  //               : item.images;

  //           return Array.isArray(imgs) ? imgs : [imgs];
  //         } catch {
  //           return [];
  //         }
  //       }),
  //     ].filter(Boolean);

  //     console.log('IMAGE URLS =>', imageUrls);
  //     const localImages = await Promise.all(
  //       imageUrls.map(url => downloadImage(url)),
  //     );
  //     await Share.open({
  //       message,
  //       urls: localImages,
  //       type: 'image/*',
  //     });
  //   } catch (error) {
  //     console.log('SHARE ERROR => ', error);
  //   }
  // };

  const deleteAssignment = async () => {
    try {
      setLoading(true);

      const {error} = await supabase
        .from('assignments')
        .delete()
        .eq('id', data.id);

      if (!error) {
        Alert.alert('Assignment Deleted');
        navigation.goBack();
      }
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {
      setLoading(true);

      const {error} = await supabase
        .from('assignments')
        .update({status: 'Completed'})
        .eq('id', data.id);

      if (!error) {
        setStatus('Completed');
        Alert.alert('Work Completed');
        navigation.goBack();
      }
    } finally {
      setLoading(false);
    }
  };

  const viewRef = useRef(null);
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black[14]} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Work Details</Text>
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color={Colors.black[14]}
          style={{marginTop: 20}}
        />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Image source={{uri: data?.sarees?.image}} style={styles.image} />

        <View ref={viewRef} collapsable={false} style={styles.content}>
          <Text style={styles.saree}>{data?.sarees?.name}</Text>

          {/* <Text style={styles.detail}>
            Design : {data?.designs?.design_name}
          </Text> */}

          <Text style={styles.detail}>Worker : {data?.workers?.name}</Text>

          <Text style={styles.detail}>Saree Qty : {data?.saree_qty}</Text>
          {designs?.map((item: any, index) => {
            const total =
              Number(item.design_qty || 0) * Number(data?.saree_qty || 0);

            return (
              <View
                key={index}
                style={{
                  marginTop: 10,
                  padding: 10,
                  borderWidth: 1,
                  borderColor: '#ddd',
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Image
                  source={{uri: JSON.parse(item.images)[0]}}
                  style={{width: 100, height: 100, borderRadius: 8}}
                />
                <View style={{marginLeft: 15, flex: 1}}>
                  <Text style={styles.detail}>
                    Design Qty : {item.design_qty}
                  </Text>

                  <Text style={styles.detail}>Total Buta : {total}</Text>
                </View>
              </View>
            );
          })}

          <Text
            style={[
              styles.detail,
              {
                marginTop: 15,
              },
            ]}>
            Grand Total Buta : {grandTotal}
          </Text>
          {/* <Text style={styles.detail}>Total Buta : {data?.total_buta}</Text> */}

          <View
            style={[
              styles.statusContainer,
              {
                backgroundColor: status === 'Pending' ? '#E67E22' : '#27AE60',
              },
            ]}>
            <Text style={styles.statusText}>{status}</Text>
          </View>

          {status === 'Pending' && (
            <TouchableOpacity
              style={styles.completeBtn}
              onPress={updateStatus}
              disabled={loading}>
              <Text style={styles.completeText}>Mark Completed</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.shareBtn} onPress={shareWhatsApp}>
            <Text style={styles.shareText}>Share WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={deleteAssignment}
            disabled={loading}>
            <Text style={styles.deleteText}>Delete Assignment</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default WorkDetailsScreen;
