// import 'react-native';
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-encrypted-storage', () => {
  return {
    clear: jest.fn(),
    setItem: jest.fn(),
    getItem: jest.fn(),
  };
});

// const mockedColorScheme = jest.fn()

// jest.mock("react-native/Libraries/Utilities/useColorScheme", ()=> ({
//   ...jest.requireActual("react-native/Libraries/Utilities/useColorScheme"),
//   useColorScheme: mockedColorScheme
// }))

jest.mock('react-native-vision-camera', () => {
  return {};
});
