import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const scale = (size: number) => (SCREEN_WIDTH / guidelineBaseWidth) * size;

const verticalScale = (size: number) => (SCREEN_HEIGHT / guidelineBaseHeight) * size;

const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

const horizontalScale = (size: number) => (SCREEN_WIDTH / guidelineBaseWidth) * size;

export { scale, verticalScale, moderateScale, horizontalScale, SCREEN_WIDTH, SCREEN_HEIGHT };