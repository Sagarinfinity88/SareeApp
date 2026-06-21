import { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import { fonts } from './fonts';
import { moderateScale, scale, verticalScale } from './responsive';

export const getCommonStyles = (colors: any) => ({
  m: (val: number) => ({ margin: scale(val) }),
  mt: (val: number) => ({ marginTop: verticalScale(val) }),
  mb: (val: number) => ({ marginBottom: verticalScale(val) }),
  ml: (val: number) => ({ marginLeft: scale(val) }),
  mr: (val: number) => ({ marginRight: scale(val) }),
  mh: (val: number) => ({ marginHorizontal: scale(val) }),
  mv: (val: number) => ({ marginVertical: verticalScale(val) }),
  p: (val: number) => ({ padding: scale(val) }),
  pt: (val: number) => ({ paddingTop: verticalScale(val) }),
  pb: (val: number) => ({ paddingBottom: verticalScale(val) }),
  pl: (val: number) => ({ paddingLeft: scale(val) }),
  pr: (val: number) => ({ paddingRight: scale(val) }),
  ph: (val: number) => ({ paddingHorizontal: scale(val) }),
  pv: (val: number) => ({ paddingVertical: verticalScale(val) }),
  flex: {
    flex: 1,
  },
  flexCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainTitle: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: colors.text,
  },
  icon: (size: number) =>
    ({
      width: scale(size),
      height: scale(size),
    } as ImageStyle),

  circleIcon: (size: number) =>
    ({
      width: scale(size),
      height: scale(size),
      borderRadius: scale(size) / 2,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    } as ViewStyle),
  text: (
    size: number,
    family: string = fonts.regular,
    color: string = colors.text,
  ) =>
    ({
      fontSize: moderateScale(size),
      fontFamily: family,
      color: color,
    } as TextStyle),
  screenContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  } as ViewStyle,
});
