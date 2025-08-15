// 📁 app/(tabs)/servicios/index.tsx
import { mockServicios } from '@/mocks/mockServicios';
import { Servicio } from '@/types/Servicio';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function ServiciosScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filteredServicios, setFilteredServicios] = useState<Servicio[]>(mockServicios);

  // 🔎 Filtro local sobre el mock
  const handleSearch = (text: string) => {
    setSearch(text);
    const filtered = mockServicios.filter((servicio) =>
      servicio.nombre.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredServicios(filtered);
  };

  // 📨 Navega al chat con el contexto del servicio (SIN teléfono)
  const goToChat = (item: Servicio) => {
    router.push({
      pathname: '/(tabs)/mensajes',
      params: {
        source: 'servicio',                 // para que mensajes sepa de dónde vino
        servicioId: item.id,                // id del servicio
        toId: (item as any).proveedorId,    // si existe en tu mock
        toName: (item as any).proveedorNombre ?? item.nombre, // fallback
      },
    });
  };

  // 🧭 Navega al detalle del servicio
  const goToDetalle = (id: string) => {
    router.push(`/servicios/${id}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a Laburo</Text>

      {/* 🔍 Buscador */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Buscar servicios..."
          value={search}
          onChangeText={handleSearch}
          style={styles.input}
        />
      </View>

      {/* 📋 Lista de resultados (sin teléfono en UI) */}
      <FlatList
        data={filteredServicios.slice(0, 10)} // Muestra solo 10 por ahora
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Tocar el cuerpo abre el detalle */}
            <TouchableOpacity onPress={() => goToDetalle(item.id)} style={{ flex: 1 }}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.descripcion} numberOfLines={2}>
                {item.descripcion}
              </Text>
              {/* 🔕 Teléfono NO se muestra */}
            </TouchableOpacity>

            
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#007AFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
  },
  card: {
    backgroundColor: '#e6f0ff',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',        // texto + botón a la derecha
    alignItems: 'center',
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  descripcion: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  actions: {
    marginLeft: 12,
  },
});
