// mocks/mockUsuarios.ts
export const mockCurrentUser = { id: 'u1', nombre: 'Cliente Demo' };
export const mockProviders = [
  { id: 'p1', nombre: 'Juan Pérez' },
  { id: 'p2', nombre: 'Lucía Gómez' },
];

// mocks/mockServicios.ts (ajuste: reemplazar 'contacto' por providerId)
export const mockServicios = [
  { id: '1', nombre: 'Maestro Albañil', descripcion: '...', providerId: 'p1', calificacion: 4.8, resena: '...' },
  { id: '2', nombre: 'Electricista', descripcion: '...', providerId: 'p2', calificacion: 4.5, resena: '...' },
  // ...
];

// mocks/mockChats.ts
import type { Conversation, Message } from '@/types/Chat';

export let mockConversations: Conversation[] = [];
export let mockMessages: Message[] = [];

export function upsertConversation(conv: Conversation) {
  const idx = mockConversations.findIndex(c => c.id === conv.id);
  if (idx >= 0) mockConversations[idx] = conv; else mockConversations.push(conv);
}

export function addMessage(msg: Message) {
  mockMessages.push(msg);
  const c = mockConversations.find(c => c.id === msg.conversationId);
  if (c) {
    c.lastMessage = msg.text;
    c.updatedAt = msg.createdAt;
  }
}
