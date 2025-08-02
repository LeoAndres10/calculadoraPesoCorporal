import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  imc: string;
  categoria: string;
};

export default function ResultadoIMC({ imc, categoria }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.imcText}>IMC: {imc}</Text>
      <Text style={styles.categoriaText}>Categoría: {categoria}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    alignItems: 'center',
  },
  imcText: {
    fontSize: 22,
    fontWeight: '600',
  },
  categoriaText: {
    fontSize: 20,
    color: '#666',
    marginTop: 5,
  },
});