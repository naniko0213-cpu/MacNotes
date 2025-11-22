import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import { Table } from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import { Bold, Italic, Strikethrough, Heading1, Heading2, Heading3, Heading4, Heading5, List, ListOrdered, CheckSquare } from 'lucide-react';

interface EditorProps {
    content: string;
    onChange: (content: string, title: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ content, onChange }) => {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: true,
                orderedList: true,
                listItem: true,
                heading: {
                    levels: [1, 2, 3, 4, 5],
                },
            }),
            Placeholder.configure({
                placeholder: 'Start typing...',
            }),
            TaskList,
            TaskItem.configure({
                nested: true,
            }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: content,
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none max-w-none min-h-[500px] px-8 py-6',
            },
        },
        onUpdate: ({ editor }) => {
            const html = editor.getHTML();
            const text = editor.getText();
            const title = text.split('\n')[0].substring(0, 50) || 'New Note';
            onChange(html, title);
        },
    });

    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    if (!editor) {
        return null;
    }

    return (
        <div className="relative h-full w-full overflow-y-auto bg-white">
            {/* Floating Toolbar */}
            <div className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-gray-200 bg-white/80 backdrop-blur-sm p-2">
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('bold') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Bold (Ctrl+B)"
                >
                    <Bold size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('italic') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Italic (Ctrl+I)"
                >
                    <Italic size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('strike') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Strikethrough"
                >
                    <Strikethrough size={16} />
                </button>
                <div className="w-px bg-gray-300 mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('heading', { level: 1 }) ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Heading 1"
                >
                    <Heading1 size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('heading', { level: 2 }) ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Heading 2"
                >
                    <Heading2 size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('heading', { level: 3 }) ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Heading 3"
                >
                    <Heading3 size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('heading', { level: 4 }) ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Heading 4"
                >
                    <Heading4 size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('heading', { level: 5 }) ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Heading 5"
                >
                    <Heading5 size={16} />
                </button>
                <div className="w-px bg-gray-300 mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('bulletList') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Bullet List (Type: - or *)"
                >
                    <List size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('orderedList') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Numbered List (Type: 1.)"
                >
                    <ListOrdered size={16} />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleTaskList().run()}
                    className={`rounded p-2 hover:bg-gray-100 transition ${editor.isActive('taskList') ? 'bg-mac-yellow/20 text-mac-yellow' : 'text-gray-600'}`}
                    title="Task List (Type: [ ])"
                >
                    <CheckSquare size={16} />
                </button>
            </div>
            <EditorContent editor={editor} />
        </div>
    );
};
