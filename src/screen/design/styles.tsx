import {StyleSheet} from 'react-native';
import {Colors} from '../../common/theme/colors';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../common/theme/responsive';
import {fonts} from '../../common/theme/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    backgroundColor: Colors.black[14],
    paddingTop: verticalScale(55),
    paddingBottom: verticalScale(22),
    paddingHorizontal: scale(20),
    borderBottomLeftRadius: scale(25),
    borderBottomRightRadius: scale(25),
  },
  headerTitle: {
    fontSize: moderateScale(24),
    fontFamily: fonts.bold,
    color: Colors.white,
  },
  sareeText: {
    color: '#DDD',
    marginTop: verticalScale(8),
    fontFamily: fonts.medium,
  },
  formContainer: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(20),
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: scale(14),
    paddingHorizontal: scale(15),
    height: verticalScale(55),
    marginBottom: verticalScale(15),
    fontFamily: fonts.medium,
    elevation: 2,
  },
  uploadBtn: {
    backgroundColor: '#8E44AD',
    borderRadius: scale(12),
    paddingVertical: verticalScale(14),
    alignItems: 'center',
  },
  uploadText: {
    color: Colors.white,
    fontFamily: fonts.semibold,
  },
  previewImage: {
    width: '100%',
    height: verticalScale(180),
    borderRadius: scale(15),
    marginTop: verticalScale(18),
  },
  addBtn: {
    backgroundColor: '#27AE60',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(18),
  },
  addBtnText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
  },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: scale(20),
    marginTop: verticalScale(18),
    borderRadius: scale(16),
    padding: scale(12),
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  designImage: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(12),
    marginRight: scale(14),
  },
  designName: {
    fontSize: moderateScale(16),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  butaText: {
    marginTop: verticalScale(10),
    fontFamily: fonts.medium,
    color: Colors.gray,
  },
  deleteText: {
    color: Colors.red,
    fontFamily: fonts.semibold,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  cameraBtn: {
    flex: 1,
    backgroundColor: '#3498db',
    padding: 14,
    borderRadius: 12,
    marginRight: 5,
    alignItems: 'center',
  },

  galleryBtn: {
    flex: 1,
    backgroundColor: '#9b59b6',
    padding: 14,
    borderRadius: 12,
    marginLeft: 5,
    alignItems: 'center',
  },

  btnText: {
    color: Colors.white,
    fontFamily: fonts.medium,
    fontSize: 14,
  },

  totalBox: {
    backgroundColor: '#E8F8F5',
    padding: 12,
    borderRadius: 12,
    marginTop: 15,
  },

  grandTotalBox: {
    backgroundColor: '#D5F5E3',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  grandTotalText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: '#27AE60',
  },
  totalText: {
    fontSize: moderateScale(14),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },
  qtyText: {
    fontSize: 16,
    fontFamily: fonts.medium,
  },

  totalCardText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: 'green',
    marginTop: 5,
  },

  deleteBtn: {
    alignSelf: 'flex-end',
    marginTop: 10,
    // right: 0,
  },
  shareBtn: {
    backgroundColor: '#25D366',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  shareText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
  },
});
