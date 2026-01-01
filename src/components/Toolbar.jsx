import { useEffect } from 'react';
import './Toolbar.css';

const Toolbar = ({
    canUndo,
    canRedo,
    onUndo,
    onRedo,
    onSave,
    onReset
}) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Cmd/Ctrl + Z for undo
            if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                if (canUndo) onUndo();
            }
            // Cmd/Ctrl + Shift + Z for redo
            else if ((e.metaKey || e.ctrlKey) && e.key === 'z' && e.shiftKey) {
                e.preventDefault();
                if (canRedo) onRedo();
            }
            // Cmd/Ctrl + S for save
            else if ((e.metaKey || e.ctrlKey) && e.key === 's') {
                e.preventDefault();
                onSave();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [canUndo, canRedo, onUndo, onRedo, onSave]);

    return (
        <div className="workflow-toolbar">
            <div className="toolbar-title">
                <span>⚙️</span>
                <span>Workflow Builder</span>
            </div>

            <div className="toolbar-divider" />

            <div className="toolbar-section">
                <button
                    className="toolbar-btn"
                    onClick={onUndo}
                    disabled={!canUndo}
                    title="Undo last action"
                    aria-label="Undo"
                >
                    <span className="toolbar-btn-icon">↶</span>
                    <span>Undo</span>
                    <span className="keyboard-hint">⌘Z</span>
                </button>

                <button
                    className="toolbar-btn"
                    onClick={onRedo}
                    disabled={!canRedo}
                    title="Redo last action"
                    aria-label="Redo"
                >
                    <span className="toolbar-btn-icon">↷</span>
                    <span>Redo</span>
                    <span className="keyboard-hint">⌘⇧Z</span>
                </button>
            </div>

            <div className="toolbar-divider" />

            <div className="toolbar-section">
                <button
                    className="toolbar-btn success"
                    onClick={onSave}
                    title="Save workflow to console"
                    aria-label="Save workflow"
                >
                    <span className="toolbar-btn-icon">💾</span>
                    <span>Save</span>
                    <span className="keyboard-hint">⌘S</span>
                </button>

                <button
                    className="toolbar-btn"
                    onClick={onReset}
                    title="Reset workflow"
                    aria-label="Reset workflow"
                >
                    <span className="toolbar-btn-icon">🔄</span>
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};

export default Toolbar;
