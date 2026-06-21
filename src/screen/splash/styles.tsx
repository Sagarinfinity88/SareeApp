import { StyleSheet } from 'react-native';
import { Colors } from '../../common/theme/colors';
import {
  moderateScale,
  scale,
  verticalScale,
} from '../../common/theme/responsive';
import { fonts } from '../../common/theme/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black[14],
  },
  sareeImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: scale(110),
    height: scale(110),
    borderRadius: scale(55),
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(20),

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  logo: {
    width: scale(70),
    height: scale(70),
  },
  title: {
    fontSize: moderateScale(30),
    fontFamily: fonts.bold,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  subTitle: {
    fontSize: moderateScale(18),
    fontFamily: fonts.medium,
    color: Colors.yellow[10],
    marginTop: verticalScale(6),
    letterSpacing: 1,
  },
});
