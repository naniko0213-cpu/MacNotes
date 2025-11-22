import React, { useEffect } from 'react';
import { MainSplit } from './components/Layout/MainSplit';
import { SidebarItem } from './components/Sidebar/SidebarItem';
import { NoteList } from './components/Sidebar/NoteList';
import { Editor } from './components/Editor/Editor';
import { useFolderStore } from './store/useFolderStore';
import { useNoteStore } from './store/useNoteStore';
import { Folder, Trash2, Plus, SquarePen } from 'lucide-react';
import { Button } from './components/UI/Button';
import { Input } from './components/UI/Input';

function App() {
  const { folders, activeFolderId, setActiveFolder, addFolder } = useFolderStore();
  const {
    notes,
    activeNoteId,
    loadNotes,
    createNote,
    updateNote,
    setSearchQuery,
    searchQuery
  } = useNoteStore();

  // Load notes when folder changes
  useEffect(() => {
    loadNotes(activeFolderId);
  }, [activeFolderId, loadNotes]);

  // Get active note
  const activeNote = notes.find((n) => n.id === activeNoteId);

  // Auto-save handler
  const handleEditorChange = (content: string, title: string) => {
    if (activeNoteId) {
      updateNote(activeNoteId, { content, title });
    }
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="p-4 pb-2">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-bold text-gray-500 text-xs uppercase tracking-wider">Folders</span>
          <Button variant="ghost" size="sm" onClick={() => addFolder('New Folder')}><Plus size={14} /></Button>
        </div>
        <div className="space-y-1">
          {folders.map((folder) => (
            <SidebarItem
              key={folder.id}
              icon={folder.id === 'trash' ? <Trash2 size={18} /> : <Folder size={18} />}
              label={folder.name}
              active={activeFolderId === folder.id}
              onClick={() => setActiveFolder(folder.id)}
            />
          ))}
        </div>
      </div>

      {/* Note List Header */}
      <div className="flex-1 flex flex-col border-t border-mac-border bg-white/50">
        <div className="p-3 border-b border-mac-border flex gap-2">
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="icon" onClick={() => createNote(activeFolderId)}>
            <SquarePen size={18} className="text-mac-yellow" />
          </Button>
        </div>
        <div className="flex-1 overflow-hidden">
          <NoteList />
        </div>
      </div>
    </div>
  );

  const MainContent = (
    <div className="h-full w-full bg-white">
      {activeNote ? (
        <div className="h-full flex flex-col">
          <div className="text-xs text-gray-400 text-center py-2 border-b border-gray-50">
            {new Date(activeNote.updatedAt).toLocaleString()}
          </div>
          <div className="flex-1 overflow-hidden">
            <Editor
              key={activeNote.id}
              content={activeNote.content}
              onChange={handleEditorChange}
            />
          </div>
        </div>
      ) : (
        <div className="flex h-full items-center justify-center text-gray-400">
          <div className="text-center">
            <p>Select a note to view</p>
            <p className="text-sm">or create a new one</p>
          </div>
        </div>
      )}
    </div>
  );

  return <MainSplit sidebar={SidebarContent} content={MainContent} />;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 text-red-500">
          <h1>Something went wrong.</h1>
          <pre>{this.state.error?.toString()}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

export default AppWrapper;
