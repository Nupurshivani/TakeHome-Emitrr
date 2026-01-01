import { useState, useRef, useEffect } from 'react';
import { NodeType, BranchType, createNode } from '../utils/workflowModel';
import AddNodeMenu from './AddNodeMenu';
import './WorkflowNode.css';

const NodeIcons = {
    [NodeType.START]: '🎬',
    [NodeType.ACTION]: '⚡',
    [NodeType.BRANCH]: '🔀',
    [NodeType.END]: '🏁'
};

const NodeDescriptions = {
    [NodeType.START]: 'Beginning of workflow',
    [NodeType.ACTION]: 'Execute a single action',
    [NodeType.BRANCH]: 'Conditional decision point',
    [NodeType.END]: 'Workflow completion'
};

const WorkflowNode = ({ node, onAddNode, onDeleteNode, onUpdateLabel }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [label, setLabel] = useState(node.label);
    const [showAddMenu, setShowAddMenu] = useState(null); // null or branchType
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleLabelDoubleClick = () => {
        setIsEditing(true);
    };

    const handleLabelBlur = () => {
        setIsEditing(false);
        if (label.trim() && label !== node.label) {
            onUpdateLabel(node.id, label.trim());
        } else {
            setLabel(node.label);
        }
    };

    const handleLabelKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleLabelBlur();
        } else if (e.key === 'Escape') {
            setLabel(node.label);
            setIsEditing(false);
        }
    };

    const handleDelete = (e) => {
        e.stopPropagation();
        if (node.metadata?.isRoot) {
            alert('Cannot delete the Start node');
            return;
        }
        onDeleteNode(node.id);
    };

    const handleAddNodeClick = (branchType) => {
        setShowAddMenu(branchType);
    };

    const handleNodeTypeSelect = (nodeType, branchType) => {
        const newNode = createNode(nodeType, getDefaultLabel(nodeType));
        onAddNode(node.id, newNode, branchType);
        setShowAddMenu(null);
    };

    const getDefaultLabel = (type) => {
        switch (type) {
            case NodeType.ACTION:
                return 'New Action';
            case NodeType.BRANCH:
                return 'New Condition';
            case NodeType.END:
                return 'End';
            default:
                return 'New Node';
        }
    };

    const nodeClass = `workflow-node node-${node.type.toLowerCase()}`;
    const canDelete = !node.metadata?.isRoot;

    return (
        <div className={nodeClass}>
            <div className="node-header">
                <div className="node-type-badge">
                    <span className="node-icon">{NodeIcons[node.type]}</span>
                    <span>{node.type}</span>
                </div>
                <div className="node-actions">
                    {canDelete && (
                        <button
                            className="node-action-btn delete"
                            onClick={handleDelete}
                            title="Delete node"
                            aria-label="Delete node"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    className="node-label-input"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    onBlur={handleLabelBlur}
                    onKeyDown={handleLabelKeyDown}
                />
            ) : (
                <div
                    className="node-label"
                    onDoubleClick={handleLabelDoubleClick}
                    title="Double-click to edit"
                >
                    {node.label}
                </div>
            )}

            <div className="node-description">{NodeDescriptions[node.type]}</div>

            {node.type !== NodeType.END && (
                <div className="node-add-buttons">
                    {node.type === NodeType.BRANCH ? (
                        <>
                            <div style={{ position: 'relative' }}>
                                <button
                                    className="node-add-btn"
                                    onClick={() => handleAddNodeClick(BranchType.TRUE)}
                                >
                                    <span className="branch-label true">TRUE</span>
                                    <span>Add Step</span>
                                    <span>+</span>
                                </button>
                                {showAddMenu === BranchType.TRUE && (
                                    <AddNodeMenu
                                        onSelect={(type) => handleNodeTypeSelect(type, BranchType.TRUE)}
                                        onClose={() => setShowAddMenu(null)}
                                    />
                                )}
                            </div>
                            <div style={{ position: 'relative' }}>
                                <button
                                    className="node-add-btn"
                                    onClick={() => handleAddNodeClick(BranchType.FALSE)}
                                >
                                    <span className="branch-label false">FALSE</span>
                                    <span>Add Step</span>
                                    <span>+</span>
                                </button>
                                {showAddMenu === BranchType.FALSE && (
                                    <AddNodeMenu
                                        onSelect={(type) => handleNodeTypeSelect(type, BranchType.FALSE)}
                                        onClose={() => setShowAddMenu(null)}
                                    />
                                )}
                            </div>
                        </>
                    ) : (
                        <div style={{ position: 'relative' }}>
                            <button
                                className="node-add-btn"
                                onClick={() => handleAddNodeClick(BranchType.DEFAULT)}
                            >
                                <span>Add Next Step</span>
                                <span>+</span>
                            </button>
                            {showAddMenu === BranchType.DEFAULT && (
                                <AddNodeMenu
                                    onSelect={(type) => handleNodeTypeSelect(type, BranchType.DEFAULT)}
                                    onClose={() => setShowAddMenu(null)}
                                />
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default WorkflowNode;
