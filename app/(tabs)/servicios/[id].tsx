// 📁 app/(tabs)/servicios/[id].tsx
// ✅ Detalle de servicio SIN teléfono y con botón Contactar → chat interno

import { mockServicios } from '@/mocks/mockServicios'; // Mock ya sin teléfono
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DetalleServicioScreen() {
  // 🧭 Obtenemos el id de la ruta: /servicios/[id]
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // 🔎 Busca el servicio por ID (en los mocks)
  const servicio = mockServicios.find((s) => s.id === id);

  // ❌ Si no se encuentra, mostramos un estado de error
  if (!servicio) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Servicio no encontrado.</Text>
      </View>
    );
  }

  // ✅ Render de detalle (sin mostrar teléfono)
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{servicio.nombre}</Text>

      <Text style={styles.label}>Descripción:</Text>
      <Text style={styles.body}>{servicio.descripcion}</Text>

      {/* 🔕 Eliminamos cualquier campo de teléfono/“contacto” en UI */}

      <Text style={styles.label}>Calificación:</Text>
      <Text style={styles.body}>{servicio.calificacion} ⭐</Text>

      <Text style={styles.label}>Reseña:</Text>
      <Text style={styles.body}>{servicio.resena}</Text>

      {/* 📨 CTA principal: ir a mensajes con el contexto del servicio */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/(tabs)/mensajes',
            params: {
              source: 'servicio',                     // de dónde viene la conversación
              servicioId: servicio.id,                // para que mensajes pueda referenciar el servicio
              toId: servicio.proveedorId,             // ID del proveedor (para crear/abrir chat)
              toName: servicio.proveedorNombre,       // Nombre a mostrar en el chat/título
            },
          })
        }
      >
        <Text style={styles.buttonText}>Contactar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#0a2540',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 6,
    color: '#0a2540',
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 10,
    marginTop: 24,
    alignItems: 'center',
    elevation: 1,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 50,
  },
});
