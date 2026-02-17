import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Product } from '@/app/Product';
import { Home } from '@/app/Home';

export type StackRoutesList = {
  home: undefined
  product: undefined | { id: string }
}

export type StackRoutesProps<T extends keyof StackRoutesList> = NativeStackScreenProps<StackRoutesList, T>

const Stack = createNativeStackNavigator<StackRoutesList>()

export function StackRoutes() {
  return (
    // screenOptions: A nível de navigator, aplica para todas as telas.
    <Stack.Navigator initialRouteName='home' screenOptions={{ headerShown: false }}>
      {/* screenOptions: A nível de screen, aplica apenas para aquela tela específica. */}
      <Stack.Screen name="home" component={Home} />
      <Stack.Screen name="product" component={Product} />
    </Stack.Navigator>
  )
}