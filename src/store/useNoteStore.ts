import { create } from 'zustand';
import { db, type Note } from '../db';
import { useFolderStore } from './useFolderStore';

interface NoteState {
    notes: Note[];
    activeNoteId: string | null;
    searchQuery: string;
    isLoading: boolean;

    // Actions
    loadNotes: (folderId: string) => Promise<void>;
    createNote: (folderId: string) => Promise<string>;
    updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    setActiveNote: (id: string | null) => void;
    setSearchQuery: (query: string) => void;
}

export const useNoteStore = create<NoteState>((set, get) => ({
    notes: [],
    activeNoteId: null,
    searchQuery: '',
    isLoading: false,

    loadNotes: async (folderId) => {
        set({ isLoading: true });
        try {
            let collection;

            if (folderId === 'all') {
                collection = db.notes.orderBy('updatedAt').reverse();
            } else if (folderId === 'trash') {
                // For now, we don't have a 'deleted' flag, so we'll just show nothing or implement soft delete later.
                // MVP: Trash is empty for now or we can add a 'isDeleted' field later.
                // Let's assume 'trash' folder is just a placeholder for now in MVP or we filter by folderId='trash' if we move them there.
                // For MVP simplicity: We won't support Trash fully yet, or we treat it as a folder.
                collection = db.notes.where('folderId').equals('trash');
            } else {
                collection = db.notes.where('folderId').equals(folderId);
            }

            const notes = await collection.toArray();
            // Sort in memory if needed for complex queries, but Dexie orderBy is good.
            // If using 'where', we need to sort manually or use compound index.
            // For MVP, manual sort is fine for small datasets.
            notes.sort((a, b) => b.updatedAt - a.updatedAt);

            set({ notes, isLoading: false });
        } catch (error) {
            console.error('Failed to load notes:', error);
            set({ isLoading: false });
        }
    },

    createNote: async (folderId) => {
        const id = crypto.randomUUID();
        const now = Date.now();
        const newNote: Note = {
            id,
            folderId: folderId === 'all' ? 'general' : folderId, // Default to 'general' if in 'All'
            title: '',
            content: '',
            createdAt: now,
            updatedAt: now,
        };

        await db.notes.add(newNote);

        // Refresh list
        const currentNotes = get().notes;
        set({
            notes: [newNote, ...currentNotes],
            activeNoteId: id
        });

        return id;
    },

    updateNote: async (id, updates) => {
        await db.notes.update(id, { ...updates, updatedAt: Date.now() });

        set((state) => ({
            notes: state.notes.map((n) =>
                n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
            )
        }));
    },

    deleteNote: async (id) => {
        await db.notes.delete(id);
        set((state) => ({
            notes: state.notes.filter((n) => n.id !== id),
            activeNoteId: state.activeNoteId === id ? null : state.activeNoteId
        }));
    },

    setActiveNote: (id) => set({ activeNoteId: id }),
    setSearchQuery: (query) => set({ searchQuery: query }),
}));
