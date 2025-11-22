import React from 'react';
import { useNoteStore } from '../../store/useNoteStore';
import { cn } from '../../utils/cn';
import { formatDistanceToNow } from 'date-fns';

export const NoteList: React.FC = () => {
    const { notes, activeNoteId, setActiveNote, searchQuery } = useNoteStore();

    const filteredNotes = notes.filter((note) => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        );
    });

    if (filteredNotes.length === 0) {
        return (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
                No notes found
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto">
            {filteredNotes.map((note) => (
                <div
                    key={note.id}
                    onClick={() => setActiveNote(note.id)}
                    className={cn(
                        'cursor-pointer border-b border-mac-border p-4 transition-colors hover:bg-black/5',
                        activeNoteId === note.id ? 'bg-mac-yellow/20' : 'bg-white'
                    )}
                >
                    <h3 className={cn('mb-1 truncate font-semibold text-sm', !note.title && 'text-gray-400 italic')}>
                        {note.title || 'New Note'}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>
                            {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
                        </span>
                        <span className="truncate max-w-[100px]">
                            {/* Simple preview: strip HTML tags (very basic) */}
                            {note.content.replace(/<[^>]*>?/gm, '').substring(0, 20)}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};
