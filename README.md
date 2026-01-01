# Workflow Builder UI

An interactive visual workflow builder built with React. Create and manage complex workflows with different node types, branching logic, and more.

🔗 **[GitHub Repository](https://github.com/Nupurshivani/TakeHome-Emitrr)**

![Workflow Builder](https://img.shields.io/badge/React-19.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff.svg)

## Features

- **Visual Canvas** - Build workflows visually with a clean dark theme interface
- **Multiple Node Types**:
  - 🎬 Start - Beginning of the workflow
  - ⚡ Action - Sequential steps
  - 🔀 Branch - Conditional logic with TRUE/FALSE paths
  - 🏁 End - Workflow completion
- **Add & Delete Nodes** - Click to add new nodes, hover to delete (with automatic reconnection)
- **Edit Node Labels** - Double-click any label to edit
- **Undo/Redo** - Full history support with Ctrl+Z / Ctrl+Shift+Z
- **Save Workflow** - Export as JSON (Ctrl+S logs to console)
- **Keyboard Shortcuts** - Quick actions for better workflow

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/Nupurshivani/TakeHome-Emitrr.git
cd TakeHome-Emitrr

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Usage

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl + Z` | Undo |
| `Ctrl + Shift + Z` | Redo |
| `Ctrl + S` | Save to console |
| `?` | Show help |
| `Esc` | Close menus/cancel edit |
| `Enter` | Confirm label edit |

### How to Use

1. Start with the default Start node
2. Click the "+ Add Next Step" button
3. Choose a node type (Action, Branch, or End)
4. Double-click labels to edit them
5. Hover over nodes to see the delete button (× icon)
6. Use Ctrl+S to save your workflow to the console

## Project Structure

```
src/
├── components/
│   ├── WorkflowCanvas.jsx      # Main canvas
│   ├── WorkflowNode.jsx         # Individual nodes
│   ├── AddNodeMenu.jsx          # Node selector menu
│   └── Toolbar.jsx              # Top toolbar
├── hooks/
│   └── useWorkflowState.js      # State management hook
├── utils/
│   └── workflowModel.js         # Data model functions
├── App.jsx
├── index.css                    # Global styles
└── main.jsx
```

## Data Model

Each node follows this structure:

```javascript
{
  id: "node_1",
  type: "ACTION" | "BRANCH" | "START" | "END",
  label: "Node Label",
  children: {
    DEFAULT: <Node> | null,    // For ACTION/START
    TRUE: <Node> | null,       // For BRANCH
    FALSE: <Node> | null       // For BRANCH
  },
  metadata: {
    createdAt: timestamp,
    isRoot: boolean
  }
}
```

## Technical Details

### State Management
- Custom `useWorkflowState` hook handles all state
- Maintains history of up to 50 states for undo/redo
- All updates are immutable (deep cloning)

### Node Operations
- **Add**: Inserts new node and connects it properly
- **Delete**: Removes node and reconnects children to parent
- **Update**: Changes label and creates new history snapshot

### Constraints
| Node Type | Outputs | Can Delete? |
|-----------|---------|-------------|
| START     | 1       | No          |
| ACTION    | 1       | Yes         |
| BRANCH    | 2       | Yes         |
| END       | 0       | Yes         |

## Deployment

### Deploy to Vercel
```bash
npm run build
# Upload dist/ folder to Vercel or use Vercel CLI
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## Dependencies

- `react` - UI library
- `react-dom` - React DOM renderer
- `vite` - Build tool

No external UI libraries or workflow libraries were used. Everything is built from scratch with pure React and CSS.

## What I Learned

This project helped me understand:
- Complex state management in React
- Tree data structures and traversal
- Undo/redo implementation
- CSS animations without libraries
- Component composition patterns

## Contributing

This is a personal project for a take-home assignment, but feel free to fork and modify as you like.

## License

MIT

## Author

**Nupur Shivani**  
Created as a frontend development take-home assignment.

##  Acknowledgments

- Design inspired by modern workflow tools
- Color scheme influenced by dark mode best practices
