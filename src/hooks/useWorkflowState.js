import { useState, useCallback, useRef } from 'react';
import {
    createInitialWorkflow,
    addNode,
    deleteNode,
    updateNodeLabel,
    cloneWorkflow,
    serializeWorkflow
} from '../utils/workflowModel';

/**
 * Custom hook for managing workflow state with undo/redo functionality
 */
export const useWorkflowState = () => {
    const [workflow, setWorkflow] = useState(() => createInitialWorkflow());

    // History management for undo/redo
    const historyRef = useRef([cloneWorkflow(workflow)]);
    const historyIndexRef = useRef(0);
    const maxHistorySize = 50;

    /**
     * Adds a new state to history
     */
    const addToHistory = useCallback((newWorkflow) => {
        // Remove any future states if we're not at the end
        historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);

        // Add new state
        historyRef.current.push(cloneWorkflow(newWorkflow));

        // Limit history size
        if (historyRef.current.length > maxHistorySize) {
            historyRef.current.shift();
        } else {
            historyIndexRef.current++;
        }

        setWorkflow(newWorkflow);
    }, []);

    /**
     * Adds a new node to the workflow
     */
    const addWorkflowNode = useCallback((parentId, newNode, branchType) => {
        const newWorkflow = addNode(workflow, parentId, newNode, branchType);
        addToHistory(newWorkflow);
    }, [workflow, addToHistory]);

    /**
     * Deletes a node from the workflow
     */
    const deleteWorkflowNode = useCallback((nodeId) => {
        const newWorkflow = deleteNode(workflow, nodeId);
        addToHistory(newWorkflow);
    }, [workflow, addToHistory]);

    /**
     * Updates a node's label
     */
    const updateWorkflowNodeLabel = useCallback((nodeId, newLabel) => {
        const newWorkflow = updateNodeLabel(workflow, nodeId, newLabel);
        addToHistory(newWorkflow);
    }, [workflow, addToHistory]);

    /**
     * Undo the last action
     */
    const undo = useCallback(() => {
        if (historyIndexRef.current > 0) {
            historyIndexRef.current--;
            setWorkflow(cloneWorkflow(historyRef.current[historyIndexRef.current]));
        }
    }, []);

    /**
     * Redo the last undone action
     */
    const redo = useCallback(() => {
        if (historyIndexRef.current < historyRef.current.length - 1) {
            historyIndexRef.current++;
            setWorkflow(cloneWorkflow(historyRef.current[historyIndexRef.current]));
        }
    }, []);

    /**
     * Saves the workflow (logs to console)
     */
    const saveWorkflow = useCallback(() => {
        const serialized = serializeWorkflow(workflow);
        console.log('=== WORKFLOW SAVED ===');
        console.log(serialized);
        console.log('=====================');
        return serialized;
    }, [workflow]);

    /**
     * Resets the workflow to initial state
     */
    const resetWorkflow = useCallback(() => {
        const initial = createInitialWorkflow();
        historyRef.current = [cloneWorkflow(initial)];
        historyIndexRef.current = 0;
        setWorkflow(initial);
    }, []);

    return {
        workflow,
        addNode: addWorkflowNode,
        deleteNode: deleteWorkflowNode,
        updateNodeLabel: updateWorkflowNodeLabel,
        undo,
        redo,
        canUndo: historyIndexRef.current > 0,
        canRedo: historyIndexRef.current < historyRef.current.length - 1,
        saveWorkflow,
        resetWorkflow
    };
};
