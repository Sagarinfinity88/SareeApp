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
  label: {
    fontSize: moderateScale(14),
    fontFamily: fonts.semibold,
    color: Colors.black[14],
    marginBottom: verticalScale(10),
    marginTop: verticalScale(12),
  },
  dropdown: {
    height: verticalScale(55),
    backgroundColor: Colors.white,
    borderRadius: scale(14),
    paddingHorizontal: scale(15),
    elevation: 2,
  },
  placeholder: {
    color: Colors.placeholder,
    fontFamily: fonts.medium,
  },
  selectedText: {
    color: Colors.black[14],
    fontFamily: fonts.medium,
  },
  previewImage: {
    width: '100%',
    height: verticalScale(180),
    borderRadius: scale(15),
    marginTop: verticalScale(15),
  },
  input: {
    backgroundColor: Colors.white,
    borderRadius: scale(14),
    paddingHorizontal: scale(15),
    height: verticalScale(55),
    fontFamily: fonts.medium,
    elevation: 2,
  },
  totalCard: {
    backgroundColor: '#27AE60',
    borderRadius: scale(18),
    paddingVertical: verticalScale(24),
    marginTop: verticalScale(24),
    alignItems: 'center',
  },
  totalTitle: {
    fontSize: moderateScale(16),
    fontFamily: fonts.medium,
    color: Colors.white,
  },
  totalValue: {
    fontSize: moderateScale(36),
    fontFamily: fonts.bold,
    color: Colors.white,
    marginTop: verticalScale(6),
  },
  saveBtn: {
    backgroundColor: '#2980B9',
    borderRadius: scale(14),
    height: verticalScale(55),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(25),
  },
  saveText: {
    color: Colors.white,
    fontFamily: fonts.bold,
    fontSize: moderateScale(16),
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
