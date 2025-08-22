import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {MainNavigator, OnboardingNavigator} from './screens';
import {
  AuthenticationProvider,
  useAuthenticationStatus,
} from '@app/stores/auth';
import {ThemeProvider} from '@app/stores/theme';
import {HubSettingsProvider} from '@app/stores/hub';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {lightTheme, darkTheme} from './appearance/themes';
import {ITenantContext, TenantContext} from '@app/contexts/tenant';
import {WifiSettingsProvider} from '@app/stores/wifi';

const RootNavigator = () => {
  const {isInitializing, isLoggedIn} = useAuthenticationStatus();

  if (isInitializing) {
    return (
      <View style={styles.initContainer}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!isLoggedIn ? <OnboardingNavigator /> : <MainNavigator />}
    </NavigationContainer>
  );
};

const TENANT: ITenantContext = {tenant: 'toothcase'};

export default function App() {
  return (
    <TenantContext.Provider value={TENANT}>
      <AuthenticationProvider>
        <HubSettingsProvider>
          <WifiSettingsProvider>
            <ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme}>
              <RootNavigator />
            </ThemeProvider>
          </WifiSettingsProvider>
        </HubSettingsProvider>
      </AuthenticationProvider>
    </TenantContext.Provider>
  );
}

const styles = StyleSheet.create({
  initContainer: {flex: 1, alignItems: 'center', justifyContent: 'center'},
});
