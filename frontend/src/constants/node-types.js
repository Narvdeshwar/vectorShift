import {
    LogIn,
    LogOut,
    Cpu,
    Type,
    Database,
    Image as ImageIcon,
    StickyNote,
    Filter,
    Webhook
} from 'lucide-react';

export const NODE_TYPES = [
    { type: 'customInput', label: 'Input', icon: LogIn },
    { type: 'llm', label: 'LLM', icon: Cpu },
    { type: 'customOutput', label: 'Output', icon: LogOut },
    { type: 'text', label: 'Text', icon: Type },
    { type: 'api', label: 'API', icon: Webhook },
    { type: 'database', label: 'Database', icon: Database },
    { type: 'image', label: 'Image', icon: ImageIcon },
    { type: 'note', label: 'Note', icon: StickyNote },
    { type: 'filter', label: 'Filter', icon: Filter },
];
