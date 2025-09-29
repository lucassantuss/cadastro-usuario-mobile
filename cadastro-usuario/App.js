import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import CadastroUsuario from './src/cadastro/cadastroUsuario';

export default function App() {
  return (
    /// Lucas Araujo dos Santos
    /// 081210009
    /// EC10
    <View style={styles.container}>
      <CadastroUsuario />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
