import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { styles } from "./cadastroStyles";
import useCadastroUsuario from "./hooks/useCadastroUsuario";

export default function CadastroUsuario() {
  /// Lucas Araujo dos Santos
  /// 081210009
  /// EC10
  const {
    codigo,
    setCodigo,
    nome,
    setNome,
    email,
    setEmail,
    senha,
    setSenha,
    confirmarSenha,
    setConfirmarSenha,
    salvar,
    carregar,
    limpar,
  } = useCadastroUsuario();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro de Usuário</Text>

      <Text style={styles.label}>Código</Text>
      <TextInput
        style={styles.input}
        value={codigo}
        onChangeText={setCodigo}
        keyboardType="numeric"
        placeholder="Digite o código"
      />

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite seu nome"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholder="Digite seu e-mail"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        placeholder="Digite sua senha"
      />

      <Text style={styles.label}>Confirmar Senha</Text>
      <TextInput
        style={styles.input}
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
        secureTextEntry
        placeholder="Confirme sua senha"
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.save]} onPress={salvar}>
          <Text style={styles.buttonText}>Salvar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.load]} onPress={carregar}>
          <Text style={styles.buttonText}>Carregar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.clear]} onPress={limpar}>
          <Text style={styles.buttonText}>Limpar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
