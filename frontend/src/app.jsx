import { useState, useEffect } from 'react';
import { PipelineToolbar } from './features/pipeline/pipeline-toolbar';
import { PipelineUI } from './features/pipeline/pipeline-ui';
import { SubmitButton } from './features/pipeline/submit-button';
import { Moon, Sun } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-200 font-sans">
      <div className="flex items-center justify-between bg-card px-6 border-b border-border shadow-sm z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="font-bold text-primary-foreground">VS</span>
            </div>
            <h1 className="font-bold text-lg tracking-tight hidden sm:block">VectorShift</h1>
          </div>
          <div className="h-6 w-px bg-border mx-2" />
          <PipelineToolbar />
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-muted transition-colors border border-transparent hover:border-border text-muted-foreground hover:text-foreground outline-none focus:ring-2 focus:ring-primary/50"
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>
      
      <div className="flex-1 relative overflow-hidden">
        <PipelineUI />
      </div>
      
      <div className="z-20">
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
