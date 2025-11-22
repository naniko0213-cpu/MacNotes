import Dexie, { type Table } from 'dexie';

export interface Note {
    id: string;
    folderId: string;
    title: string;
    content: string; // HTML content
    createdAt: number;
    updatedAt: number;
}

export interface Folder {
    id: string;
    name: string;
    type: 'system' | 'user';
    createdAt: number;
}

export class MacNotesDB extends Dexie {
    notes!: Table<Note>;
    folders!: Table<Folder>;

    constructor() {
        super('MacNotesDB');
        this.version(1).stores({
            notes: 'id, folderId, updatedAt', // Indexes
            folders: 'id, createdAt'
        });
    }
}

export const db = new MacNotesDB();
