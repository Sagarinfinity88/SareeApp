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
  formContainer: {
    paddingHorizontal: scale(20),
    marginTop: verticalScale(20),
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: scale(14),
    paddingHorizontal: scale(15),
    height: verticalScale(55),
    fontFamily: fonts.medium,
    color: Colors.text,
    elevation: 2,
  },
  uploadBtn: {
    backgroundColor: '#8E44AD',
    borderRadius: scale(12),
    paddingVertical: verticalScale(14),
    marginTop: verticalScale(16),
    alignItems: 'center',
  },
  uploadText: {
    color: Colors.white,
    fontFamily: fonts.semibold,
    fontSize: moderateScale(14),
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
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: scale(20),
    marginTop: verticalScale(14),
    borderRadius: scale(16),
    padding: scale(12),
    elevation: 3,
  },

  sareeImage: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(12),
    marginRight: scale(12),
  },

  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },

  sareeName: {
    fontSize: moderateScale(16),
    fontFamily: fonts.bold,
    color: Colors.black[14],
  },

  designBtn: {
    backgroundColor: '#3498DB',
    marginTop: verticalScale(8),
    paddingVertical: verticalScale(6),
    paddingHorizontal: scale(12),
    borderRadius: scale(10),
    alignSelf: 'flex-start',
  },
  designBtnText: {
    color: Colors.white,
    fontFamily: fonts.medium,
    fontSize: moderateScale(12),
  },
  deleteBtn: {
    paddingHorizontal: scale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    color: Colors.red,
    fontFamily: fonts.semibold,
    fontSize: moderateScale(13),
  },
});
