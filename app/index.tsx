


import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import ResultadoIMC from '../componentes/componentehijo';

export default function Index() {
  const [peso, setPeso] = useState<number>(70);        
  const [altura, setAltura] = useState<number>(1.7);    
  const [imc, setImc] = useState<string>('0.00');
  const [categoria, setCategoria] = useState<string>('');

  useEffect(() => {
    const calcularIMC = () => {
      const resultado = peso / (altura * altura);
      const imcFormateado = resultado.toFixed(2);
      setImc(imcFormateado);

      if (resultado < 18.5) {
        setCategoria('Bajo peso');
      } else if (resultado < 25) {
        setCategoria('Peso normal');
      } else if (resultado < 30) {
        setCategoria('Sobrepeso');
      } else {
        setCategoria('Obesidad');
      }
    };

    calcularIMC();
  }, [peso, altura]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora Indice Masa Corporal</Text>

      <Text style={styles.label}>Peso: {peso} kg</Text>
      <View style={styles.row}>
        <Button title="+1 kg" onPress={() => setPeso(p => p + 1)} />
        <Button title="-1 kg" onPress={() => setPeso(p => Math.max(1, p - 1))} />
      </View>

      <Text style={styles.label}>Altura: {altura.toFixed(2)} m</Text>
      <View style={styles.row}>
        <Button title="+1 cm" onPress={() => setAltura(a => a + 0.01)} />
        <Button title="-1 cm" onPress={() => setAltura(a => Math.max(0.5, a - 0.01))} />
      </View>

      <ResultadoIMC imc={imc} categoria={categoria} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 20,
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
});
