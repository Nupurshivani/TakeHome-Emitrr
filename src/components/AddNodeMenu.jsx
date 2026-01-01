import { useEffect, useRef } from 'react';
import { NodeType } from '../utils/workflowModel';
import './AddNodeMenu.css';

const nodeOptions = [
    {
        type: NodeType.ACTION,
        icon: '⚡',
        label: 'Action',
        description: 'Execute a single sequential step'
    },
    {
        type: NodeType.BRANCH,
        icon: '🔀',
        label: 'Branch',
        description: 'Add conditional logic (if/else)'
    },
    {
        type: NodeType.END,
        icon: '🏁',
        label: 'End',
        description: 'Mark workflow completion'
    }
];

const AddNodeMenu = ({ onSelect, onClose }) => {
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    return (
        <>
            <div className="menu-backdrop" />
            <div className="add-node-menu" ref={menuRef}>
                <div className="add-node-menu-title">Select Node Type</div>
                <div className="add-node-menu-options">
                    {nodeOptions.map((option) => (
                        <button
                            key={option.type}
                            className="menu-option"
                            onClick={() => onSelect(option.type)}
                        >
                            <div className="menu-option-icon">{option.icon}</div>
                            <div className="menu-option-content">
                                <div className="menu-option-label">{option.label}</div>
                                <div className="menu-option-description">{option.description}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
};

export default AddNodeMenu;
