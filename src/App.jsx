import { useState, useEffect } from 'react';
import { useWorkflowState } from './hooks/useWorkflowState';
import WorkflowCanvas from './components/WorkflowCanvas';
import Toolbar from './components/Toolbar';
import './App.css';

function App() {
  const {
    workflow,
    addNode,
    deleteNode,
    updateNodeLabel,
    undo,
    redo,
    canUndo,
    canRedo,
    saveWorkflow,
    resetWorkflow
  } = useWorkflowState();

  const [toast, setToast] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    saveWorkflow();
    showToast('success', 'Workflow Saved', 'Check the browser console for the JSON output');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the workflow? This cannot be undone.')) {
      resetWorkflow();
      showToast('info', 'Workflow Reset', 'Started fresh with a new workflow');
    }
  };

  useEffect(() => {
    // Show welcome message on first load
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
    if (!hasSeenWelcome) {
      setTimeout(() => {
        showToast('info', 'Welcome! 👋', 'Press ? or click the help button to learn how to use the workflow builder');
        localStorage.setItem('hasSeenWelcome', 'true');
      }, 1000);
    }

    // Keyboard shortcut for help
    const handleKeyDown = (e) => {
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShowHelp(true);
      }
      if (e.key === 'Escape') {
        setShowHelp(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="app">
      <Toolbar
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={undo}
        onRedo={redo}
        onSave={handleSave}
        onReset={handleReset}
      />

      <div className="app-content">
        <WorkflowCanvas
          workflow={workflow}
          onAddNode={addNode}
          onDeleteNode={deleteNode}
          onUpdateLabel={updateNodeLabel}
        />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          <div className="toast-icon">
            {toast.type === 'success' ? '✓' : 'ℹ'}
          </div>
          <div className="toast-content">
            <div className="toast-title">{toast.title}</div>
            <div className="toast-message">{toast.message}</div>
          </div>
          <button
            className="toast-close"
            onClick={() => setToast(null)}
            aria-label="Close notification"
          >
            ✕
          </button>
        </div>
      )}

      {/* Help Button */}
      <button
        className="help-button"
        onClick={() => setShowHelp(true)}
        title="Show help"
        aria-label="Show help"
      >
        ?
      </button>

      {/* Help Modal */}
      {showHelp && (
        <div className="help-modal-backdrop" onClick={() => setShowHelp(false)}>
          <div className="help-modal" onClick={(e) => e.stopPropagation()}>
            <div className="help-modal-header">
              <h2 className="help-modal-title">How to Use Workflow Builder</h2>
              <button
                className="toast-close"
                onClick={() => setShowHelp(false)}
                aria-label="Close help"
              >
                ✕
              </button>
            </div>

            <div className="help-modal-content">
              <h3>🎯 Node Types</h3>
              <ul>
                <li><strong>Start:</strong> The beginning of your workflow (cannot be deleted)</li>
                <li><strong>Action:</strong> A single sequential step with one output</li>
                <li><strong>Branch:</strong> A conditional decision with TRUE/FALSE paths</li>
                <li><strong>End:</strong> Marks the completion of a workflow path</li>
              </ul>

              <h3>✏️ Editing Nodes</h3>
              <ul>
                <li><strong>Add Node:</strong> Click the "+ Add Step" button on any non-End node</li>
                <li><strong>Edit Label:</strong> Double-click on a node's label to edit it</li>
                <li><strong>Delete Node:</strong> Hover over a node and click the ✕ button</li>
              </ul>

              <h3>⌨️ Keyboard Shortcuts</h3>
              <ul>
                <li><code>Cmd/Ctrl + Z</code> - Undo last action</li>
                <li><code>Cmd/Ctrl + Shift + Z</code> - Redo last action</li>
                <li><code>Cmd/Ctrl + S</code> - Save workflow to console</li>
                <li><code>?</code> - Show this help dialog</li>
                <li><code>Esc</code> - Close dialogs</li>
              </ul>

              <h3>💡 Tips</h3>
              <ul>
                <li>When you delete a node, its children automatically reconnect to the parent</li>
                <li>Branch nodes allow you to create complex conditional logic</li>
                <li>Use the Save button to export your workflow as JSON to the console</li>
                <li>Your workflow history is saved for undo/redo operations</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
