import { Stack } from 'expo-router';
export default function RootLayout(){
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: 'red' },
        headerTintColor: 'white',
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }} >
    <Stack.Screen name="index" options={{ title:'Homepage'}}/>
    <Stack.Screen name="orders" options={{ title:'Orders' }} />
    </Stack>
  );}