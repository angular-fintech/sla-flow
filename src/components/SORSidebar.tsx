import React from 'react';
import { Application } from '@/types';
import { isApplicationComplete } from '@/lib/activity-utils';
import { cn } from '@/lib/utils';

interface SORSidebarProps {
  sors: Application[];
  selectedSORId: string | null;
  onSelectSOR: (sorId: string) => void;
}

export default function SORSidebar({ sors, selectedSORId, onSelectSOR }: SORSidebarProps) {
  return (
    <div className="w-80 border-r bg-card border-border h-screen overflow-y-auto">
      <div className="p-4 border-b bg-muted/50 sticky top-0 z-10 border-border">
        <h2 className="text-xl font-bold text-foreground mb-1">Capital Markets SORs</h2>
        <p className="text-sm text-muted-foreground">{sors.length} Systems of Record</p>
      </div>
      
      <div className="p-2">
        {sors.map((sor) => {
          const isComplete = isApplicationComplete(sor);
          const isSelected = selectedSORId === sor.id;
          const inProgressCount = sor.activities.filter(a => a.status === 'in_progress').length;
          const doneCount = sor.activities.filter(a => a.status === 'done').length;
          
          return (
            <button
              key={sor.id}
              onClick={() => onSelectSOR(sor.id)}
              className={cn(
                "w-full text-left p-4 mb-2 rounded-lg border-2 transition-all",
                "hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:hover:border-blue-500",
                isSelected && "border-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-500 shadow-md",
                isComplete && "bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-600",
                !isSelected && !isComplete && "border-border bg-card"
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className={cn(
                  "font-semibold text-sm",
                  isSelected && "text-blue-900 dark:text-blue-300",
                  !isSelected && "text-foreground"
                )}>
                  {sor.name}
                </h3>
                {isComplete && (
                  <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full font-medium">
                    Complete
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{doneCount}/{sor.activities.length} Done</span>
                {inProgressCount > 0 && (
                  <span className="text-blue-600 dark:text-blue-400 font-medium">{inProgressCount} In Progress</span>
                )}
              </div>
              
              <div className="mt-2 flex gap-1">
                {sor.activities.map((activity) => {
                  const color = activity.status === 'done'
                    ? activity.slaStatus === 'missed'
                      ? 'bg-red-500'
                      : 'bg-green-500'
                    : activity.status === 'in_progress'
                    ? 'bg-blue-500'
                    : 'bg-gray-400';
                  
                  return (
                    <div
                      key={activity.id}
                      className={cn("h-1.5 flex-1 rounded", color)}
                      title={`${activity.name}: ${activity.status}`}
                    />
                  );
                })}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

