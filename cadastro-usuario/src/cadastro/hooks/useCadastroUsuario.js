import { useState } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useCadastroUsuario() {
  const [codigo, setCodigo] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validar = () => {
    if (isNaN(codigo) || Number(codigo) <= 0) {
      Alert.alert("Erro", "O código deve ser maior que 0");
      return false;
    }
    if (!nome.trim()) {
      Alert.alert("Erro", "O nome é obrigatório");
      return false;
    }
    if (!emailRegex.test(email)) {
      Alert.alert("Erro", "E-mail inválido");
      return false;
    }
    if (senha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas não conferem");
      return false;
    }
    if (
      senha.length < 5 ||
      !/[A-Z]/.test(senha) ||
      !/[0-9]/.test(senha)
    ) {
      Alert.alert(
        "Erro",
        "A senha deve ter pelo menos 5 caracteres, 1 letra maiúscula e 1 número"
      );
      return false;
    }
    return true;
  };

  const salvar = async () => {
    if (!validar()) return;

    const usuario = { codigo, nome, email, senha };

    try {
      await AsyncStorage.setItem("@usuario", JSON.stringify(usuario));
      Alert.alert("Sucesso", "Usuário salvo com sucesso!");
    } catch {
      Alert.alert("Erro", "Não foi possível salvar o usuário");
    }
  };

  const carregar = async () => {
    try {
      const data = await AsyncStorage.getItem("@usuario");
      if (data) {
        const usuario = JSON.parse(data);
        setCodigo(usuario.codigo);
        setNome(usuario.nome);
        setEmail(usuario.email);
        setSenha(usuario.senha);
        setConfirmarSenha(usuario.senha);
        Alert.alert("Sucesso", "Usuário carregado com sucesso!");
      } else {
        Alert.alert("Info", "Nenhum usuário salvo");
      }
    } catch {
      Alert.alert("Erro", "Não foi possível carregar o usuário");
    }
  };

  const limpar = async () => {
    setCodigo("");
    setNome("");
    setEmail("");
    setSenha("");
    setConfirmarSenha("");
    try {
      await AsyncStorage.removeItem("@usuario");
      Alert.alert("Sucesso", "Dados limpos!");
    } catch {
      Alert.alert("Erro", "Não foi possível limpar os dados");
    }
  };

  return {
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
  };
}
