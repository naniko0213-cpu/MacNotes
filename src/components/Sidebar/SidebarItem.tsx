import React from 'react';
import { cn } from '../../utils/cn';

interface SidebarItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    count?: number;
    onClick?: () => void;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
    icon,
    label,
    active,
    count,
    onClick,
}) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors',
                active
                    ? 'bg-black/10 text-mac-text'
                    : 'text-gray-600 hover:bg-black/5 hover:text-mac-text'
            )}
        >
            <div className="flex items-center gap-2">
                <span className={cn('text-lg', active ? 'text-mac-yellow' : 'text-gray-400')}>
                    {icon}
                </span>
                <span>{label}</span>
            </div>
            {count !== undefined && (
                <span className="text-xs text-gray-400">{count}</span>
            )}
        </button>
    );
};
