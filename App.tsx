// import React from 'react';
// import {StatusBar} from 'react-native';
// import {SafeAreaProvider} from 'react-native-safe-area-context';
// import RootNavigator from './src/navigation/RootNavigator';

// const GlobalStatusBar = () => {
//   return (
//     <StatusBar
//       translucent={true}
//       backgroundColor="transparent"
//       barStyle={'light-content'}
//     />
//   );
// };

// function App() {
//   return (
//     <SafeAreaProvider>
//       <GlobalStatusBar />
//       <RootNavigator />
//     </SafeAreaProvider>
//   );
// }

// export default App;
import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {enableScreens} from 'react-native-screens';
import RootNavigator from './src/navigation/RootNavigator';

enableScreens();

const App = () => {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle="light-content"
        />
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});

export default App;
