import { useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import * as windowApi from '@tauri-apps/api/window';
import './App.css';

export function App() {

  useEffect(() => {
    invoke('plugin:wallpaper|attach'); 
  }, []);

  const handleClose = () => {
    windowApi.appWindow.close();
  };

  return (
    <div className="widget-container">
      <div className="title-bar" data-tauri-drag-region>
        <h3>My To-Do List</h3>
        <button className="close-button" onClick={handleClose}>X</button>
      </div>
      <div className="todo-list-content">
        <p>My Widget Works!</p>
      </div>
    </div>
  );
}

// export default App;