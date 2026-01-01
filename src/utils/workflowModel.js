// Node Types
export const NodeType = {
  START: 'START',
  ACTION: 'ACTION',
  BRANCH: 'BRANCH',
  END: 'END'
};

// Branch Types for conditional nodes
export const BranchType = {
  TRUE: 'TRUE',
  FALSE: 'FALSE',
  DEFAULT: 'DEFAULT'
};

let nodeIdCounter = 1;

/**
 * Generates a unique node ID
 */
export const generateNodeId = () => {
  return `node_${nodeIdCounter++}`;
};

/**
 * Creates a new workflow node
 * @param {string} type - Node type (START, ACTION, BRANCH, END)
 * @param {string} label - Display label for the node
 * @param {Object} options - Additional options
 */
export const createNode = (type, label, options = {}) => {
  const node = {
    id: generateNodeId(),
    type,
    label,
    children: {},
    metadata: {
      createdAt: Date.now(),
      ...options.metadata
    }
  };

  // Initialize children based on node type
  switch (type) {
    case NodeType.START:
    case NodeType.ACTION:
      node.children[BranchType.DEFAULT] = null;
      break;
    case NodeType.BRANCH:
      node.children[BranchType.TRUE] = null;
      node.children[BranchType.FALSE] = null;
      break;
    case NodeType.END:
      // End nodes have no children
      break;
    default:
      break;
  }

  return node;
};

/**
 * Creates the initial workflow with a START node
 */
export const createInitialWorkflow = () => {
  return createNode(NodeType.START, 'Start', {
    metadata: { isRoot: true }
  });
};

/**
 * Finds a node in the workflow tree by ID
 * @param {Object} root - Root node of the workflow
 * @param {string} nodeId - ID of the node to find
 * @returns {Object|null} - Found node or null
 */
export const findNode = (root, nodeId) => {
  if (!root) return null;
  if (root.id === nodeId) return root;

  for (const branchType in root.children) {
    const child = root.children[branchType];
    if (child) {
      const found = findNode(child, nodeId);
      if (found) return found;
    }
  }

  return null;
};

/**
 * Finds the parent of a node and the branch type
 * @param {Object} root - Root node of the workflow
 * @param {string} nodeId - ID of the child node
 * @returns {Object|null} - { parent, branchType } or null
 */
export const findParent = (root, nodeId) => {
  if (!root) return null;

  for (const branchType in root.children) {
    const child = root.children[branchType];
    if (child) {
      if (child.id === nodeId) {
        return { parent: root, branchType };
      }
      const found = findParent(child, nodeId);
      if (found) return found;
    }
  }

  return null;
};

/**
 * Adds a child node to a parent node at the specified branch
 * @param {Object} root - Root node of the workflow
 * @param {string} parentId - ID of the parent node
 * @param {Object} newNode - New node to add
 * @param {string} branchType - Branch type to add to
 * @returns {Object} - New root with the node added
 */
export const addNode = (root, parentId, newNode, branchType) => {
  const clonedRoot = cloneWorkflow(root);
  const parent = findNode(clonedRoot, parentId);

  if (!parent) {
    console.error('Parent node not found');
    return root;
  }

  // Check if parent can have children at this branch
  if (!(branchType in parent.children)) {
    console.error(`Invalid branch type ${branchType} for parent ${parent.type}`);
    return root;
  }

  // If there's already a child, insert the new node before it
  const existingChild = parent.children[branchType];
  if (existingChild) {
    // New node takes the place, and existing child becomes new node's child
    if (BranchType.DEFAULT in newNode.children) {
      newNode.children[BranchType.DEFAULT] = existingChild;
    }
  }

  parent.children[branchType] = newNode;
  return clonedRoot;
};

/**
 * Deletes a node and reconnects its children to its parent
 * @param {Object} root - Root node of the workflow
 * @param {string} nodeId - ID of the node to delete
 * @returns {Object} - New root with the node deleted
 */
export const deleteNode = (root, nodeId) => {
  // Cannot delete the root node
  if (root.id === nodeId) {
    console.error('Cannot delete the root node');
    return root;
  }

  const clonedRoot = cloneWorkflow(root);
  const parentInfo = findParent(clonedRoot, nodeId);

  if (!parentInfo) {
    console.error('Node not found or has no parent');
    return root;
  }

  const { parent, branchType } = parentInfo;
  const nodeToDelete = parent.children[branchType];

  // Reconnect logic: take the first available child of the deleted node
  let replacementChild = null;
  for (const childBranchType in nodeToDelete.children) {
    if (nodeToDelete.children[childBranchType]) {
      replacementChild = nodeToDelete.children[childBranchType];
      break;
    }
  }

  parent.children[branchType] = replacementChild;
  return clonedRoot;
};

/**
 * Updates a node's label
 * @param {Object} root - Root node of the workflow
 * @param {string} nodeId - ID of the node to update
 * @param {string} newLabel - New label for the node
 * @returns {Object} - New root with the node updated
 */
export const updateNodeLabel = (root, nodeId, newLabel) => {
  const clonedRoot = cloneWorkflow(root);
  const node = findNode(clonedRoot, nodeId);

  if (!node) {
    console.error('Node not found');
    return root;
  }

  node.label = newLabel;
  return clonedRoot;
};

/**
 * Deep clones the workflow tree
 * @param {Object} node - Node to clone
 * @returns {Object} - Cloned node
 */
export const cloneWorkflow = (node) => {
  if (!node) return null;

  const cloned = {
    ...node,
    children: {},
    metadata: { ...node.metadata }
  };

  for (const branchType in node.children) {
    cloned.children[branchType] = cloneWorkflow(node.children[branchType]);
  }

  return cloned;
};

/**
 * Serializes the workflow to JSON
 * @param {Object} root - Root node of the workflow
 * @returns {string} - JSON string representation
 */
export const serializeWorkflow = (root) => {
  return JSON.stringify(root, null, 2);
};

/**
 * Validates the workflow structure
 * @param {Object} root - Root node of the workflow
 * @returns {Object} - { valid: boolean, errors: string[] }
 */
export const validateWorkflow = (root) => {
  const errors = [];

  const validate = (node, path = []) => {
    if (!node) return;

    // Check if node has required properties
    if (!node.id) errors.push(`Node at ${path.join('→')} missing id`);
    if (!node.type) errors.push(`Node at ${path.join('→')} missing type`);
    if (!node.label) errors.push(`Node at ${path.join('→')} missing label`);

    // Validate children structure
    for (const branchType in node.children) {
      validate(node.children[branchType], [...path, node.label]);
    }
  };

  validate(root);

  return {
    valid: errors.length === 0,
    errors
  };
};
