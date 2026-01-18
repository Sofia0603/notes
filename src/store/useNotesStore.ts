import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Note {
  id: string;
  title: string;
  createdAt: string;
}

interface NotesStore {
  notes: Note[];
  addNote: (title: string) => void;
  removeNote: (id: string) => void;
  clearNotes: () => void;
}

export const useNotesStore = create<NotesStore>()(
  persist(
    (set) => ({
      notes: [],

      addNote: (title: string) => {
        const newNote: Note = {
          id: crypto.randomUUID(),
          title,
          createdAt: new Date().getTime(),
        };
        set((state) => ({
          notes: [...state.notes, newNote],
        }));
      },

      changeNote: (title: string, itemId: string) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === itemId ? { ...note, title } : note
          ),
        })),

      removeNote: (itemId) =>
        set((state) => ({
          notes: state.notes.filter((item) => item.id !== itemId),
        })),

      clearNotes: () =>
        set({
          notes: [],
        }),
    }),
    {
      name: 'notes',
      getStorage: () => localStorage,
    }
  )
);
