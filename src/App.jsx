import React, { useRef } from 'react';
import Editor from '@monaco-editor/react';
import SpeechControl from './SpeechControl';

function App() {
  const editorRef = useRef(null);

  // This runs when the editor is fully loaded on the screen
  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  // This is the "Brain" that receives commands from SpeechControl.jsx
  const executeCommand = (type, payload) => {
    if (!editorRef.current) return;
    const editor = editorRef.current;

    if (type === 'LOG') {
      // Clean up the payload (e.g., remove unwanted spaces)
      const cleanText = payload.trim();
      
      // The "type" command simulates a user typing at the current cursor position
      editor.trigger('keyboard', 'type', { 
        text: `console.log("${cleanText}");\n` 
      });
    } 
    
    else if (type === 'FUNCTION') {
      const funcName = payload.replace(/\s/g, ''); // Remove spaces for valid variable name
      editor.trigger('keyboard', 'type', { 
        text: `function ${funcName}() {\n  // logic here\n}\n` 
      });
    }

    else if (type === 'CLEAR') {
      editor.setValue('');
    }
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      backgroundColor: '#1e1e1e' 
    }}>
      {/* Top Bar for Microphone Controls */}
      <header style={{ 
        borderBottom: '1px solid #333', 
        padding: '10px',
        zIndex: 10 
      }}>
        <SpeechControl onCommand={executeCommand} />
      </header>

      {/* Main Code Editor Area */}
      <main style={{ flex: 1 }}>
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// Click 'Start Listening' and say 'print hello world'"
          theme="vs-dark"
          onMount={handleEditorDidMount}
          options={{
            fontSize: 18,
            minimap: { enabled: false },
            automaticLayout: true,
            padding: { top: 20 }
          }}
        />
      </main>
    </div>
  );
}

export default App;