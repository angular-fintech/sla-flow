import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import SORSidebar from '@/components/SORSidebar';
import SORDetailView from '@/components/SORDetailView';
import ThemeToggle from '@/components/ThemeToggle';
import { mockSORs } from '@/data/mock-data';
import { Application } from '@/types';

function App() {
  const [selectedSORId, setSelectedSORId] = useState<string | null>(null);
  const [selectedSOR, setSelectedSOR] = useState<Application | null>(null);

  // Set first SOR as selected by default
  useEffect(() => {
    if (mockSORs.length > 0 && !selectedSORId) {
      setSelectedSORId(mockSORs[0].id);
    }
  }, [selectedSORId]);

  // Update selected SOR when selection changes
  useEffect(() => {
    if (selectedSORId) {
      const sor = mockSORs.find(s => s.id === selectedSORId);
      setSelectedSOR(sor || null);
    } else {
      setSelectedSOR(null);
    }
  }, [selectedSORId]);

  return (
    <ThemeProvider>
      <div className="flex h-screen overflow-hidden bg-background text-foreground">
        <ThemeToggle />
        <SORSidebar
          sors={mockSORs}
          selectedSORId={selectedSORId}
          onSelectSOR={setSelectedSORId}
        />
        <SORDetailView sor={selectedSOR} />
      </div>
    </ThemeProvider>
  );
}

export default App;

