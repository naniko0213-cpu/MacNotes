import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { Menu } from 'lucide-react';
import { Button } from '../UI/Button';

interface MainSplitProps {
    sidebar: React.ReactNode;
    content: React.ReactNode;
}

export const MainSplit: React.FC<MainSplitProps> = ({ sidebar, content }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-mac-bg">
            {/* Mobile Toggle */}
            <div className="fixed left-4 top-4 z-50 md:hidden">
                <Button variant="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                    <Menu size={20} />
                </Button>
            </div>

            {/* Sidebar */}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-40 w-64 transform border-r border-mac-border bg-mac-sidebar backdrop-blur-xl transition-transform duration-300 ease-in-out md:relative md:translate-x-0',
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                {sidebar}
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden bg-white">
                {content}
            </main>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};
