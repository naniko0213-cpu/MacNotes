import { create } from 'zustand';

export interface Folder {
    id: string;
    name: string;
    type: 'system' | 'user';
}

interface FolderState {
    folders: Folder[];
    activeFolderId: string;
    addFolder: (name: string) => void;
    deleteFolder: (id: string) => void;
    setActiveFolder: (id: string) => void;
}

export const useFolderStore = create<FolderState>((set) => ({
    folders: [
        { id: 'all', name: 'All Notes', type: 'system' },
        { id: 'trash', name: 'Trash', type: 'system' },
    ],
    activeFolderId: 'all',
    addFolder: (name) =>
        set((state) => ({
            folders: [
                ...state.folders,
                { id: crypto.randomUUID(), name, type: 'user' },
            ],
        })),
    deleteFolder: (id) =>
        set((state) => ({
            folders: state.folders.filter((f) => f.id !== id),
        })),
    setActiveFolder: (id) => set({ activeFolderId: id }),
}));
