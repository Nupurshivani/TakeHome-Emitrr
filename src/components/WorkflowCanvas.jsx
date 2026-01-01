import { BranchType } from '../utils/workflowModel';
import WorkflowNode from './WorkflowNode';
import './WorkflowCanvas.css';

const WorkflowCanvas = ({ workflow, onAddNode, onDeleteNode, onUpdateLabel }) => {
    const renderNode = (node) => {
        if (!node) return null;

        const hasChildren = Object.values(node.children).some(child => child !== null);
        const isBranchNode = node.children[BranchType.TRUE] !== undefined;

        return (
            <div className="workflow-branch-container" key={node.id}>
                <WorkflowNode
                    node={node}
                    onAddNode={onAddNode}
                    onDeleteNode={onDeleteNode}
                    onUpdateLabel={onUpdateLabel}
                />

                {hasChildren && (
                    <>
                        {isBranchNode ? (
                            <div className="workflow-branches">
                                {/* True Branch */}
                                <div className="workflow-branch">
                                    <div className="branch-indicator true">✓ TRUE</div>
                                    {node.children[BranchType.TRUE] ? (
                                        renderNode(node.children[BranchType.TRUE])
                                    ) : (
                                        <div className="empty-branch">No steps</div>
                                    )}
                                </div>

                                {/* False Branch */}
                                <div className="workflow-branch">
                                    <div className="branch-indicator false">✗ FALSE</div>
                                    {node.children[BranchType.FALSE] ? (
                                        renderNode(node.children[BranchType.FALSE])
                                    ) : (
                                        <div className="empty-branch">No steps</div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            /* Regular sequential flow */
                            <div className="workflow-tree">
                                {renderNode(node.children[BranchType.DEFAULT])}
                            </div>
                        )}
                    </>
                )}
            </div>
        );
    };

    return (
        <div className="workflow-canvas">
            <div className="workflow-container">
                <div className="workflow-tree">
                    {renderNode(workflow)}
                </div>
            </div>
        </div>
    );
};

export default WorkflowCanvas;
