import React from 'react';
import { Application } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ActivityFlow from '@/components/ActivityFlow';
import { isApplicationComplete, calculateSLAStatus, getActivityStatusColor } from '@/lib/activity-utils';
import { cn } from '@/lib/utils';

interface SORDetailViewProps {
  sor: Application | null;
}

export default function SORDetailView({ sor }: SORDetailViewProps) {
  if (!sor) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-muted-foreground mb-2">No SOR Selected</h2>
          <p className="text-muted-foreground">Select a SOR from the sidebar to view its activity flow</p>
        </div>
      </div>
    );
  }

  const isComplete = isApplicationComplete(sor);

  return (
    <div className="flex-1 overflow-y-auto bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-foreground">{sor.name}</h1>
            {isComplete && (
              <span className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-medium">
                ✓ All Activities Complete
              </span>
            )}
          </div>
          <p className="text-muted-foreground">
            {sor.activities.length} activities • Status: {isComplete ? 'Complete' : 'In Progress'}
          </p>
        </div>

        <Card className={cn(
          "mb-6 transition-all",
          isComplete && "border-green-500 dark:border-green-600 bg-green-50/50 dark:bg-green-900/20"
        )}>
          <CardHeader>
            <CardTitle className={cn(
              isComplete && "text-green-700 dark:text-green-300"
            )}>
              Activity Flow
            </CardTitle>
            <CardDescription>
              Visual representation of activity dependencies and current status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityFlow application={sor} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity Details</CardTitle>
            <CardDescription>
              Detailed view of all activities with SLA status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sor.activities.map((activity, index) => {
                const slaStatus = activity.slaStatus || (activity.status === 'done' 
                  ? calculateSLAStatus(activity)
                  : undefined);
                
                const colorClasses = getActivityStatusColor(activity.status, slaStatus);

                return (
                  <div
                    key={activity.id}
                    className={cn(
                      "p-4 rounded-lg border-2 text-white",
                      colorClasses
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded">
                        Activity {index + 1}
                      </span>
                      {activity.dependsOn && activity.dependsOn.length > 0 && (
                        <span className="text-xs opacity-75">
                          Depends on: {activity.dependsOn.length}
                        </span>
                      )}
                    </div>
                    
                    <div className="font-semibold mb-2 text-base">{activity.name}</div>
                    
                    <div className="text-xs capitalize mb-2 pb-2 border-b border-white/20">
                      Status: {activity.status.replace('_', ' ')}
                    </div>
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="opacity-90">SLA Target:</span>
                        <span className="font-medium">{activity.sla.targetTime}h</span>
                      </div>
                      
                      {activity.status === 'done' && slaStatus && (
                        <div className="flex justify-between mt-2 pt-2 border-t border-white/20">
                          <span className="opacity-90">SLA Status:</span>
                          <span className="font-bold">
                            {slaStatus === 'met' ? '✓ Met' : '✗ Missed'}
                          </span>
                        </div>
                      )}
                      
                      {activity.status === 'in_progress' && activity.sla.startTime && (
                        <div className="text-xs mt-2 pt-2 border-t border-white/20">
                          <div className="opacity-90">Started:</div>
                          <div className="font-medium">
                            {activity.sla.startTime.toLocaleTimeString()}
                          </div>
                        </div>
                      )}
                      
                      {activity.status === 'done' && activity.sla.endTime && activity.sla.startTime && (
                        <div className="text-xs mt-2 pt-2 border-t border-white/20">
                          <div className="opacity-90">Duration:</div>
                          <div className="font-medium">
                            {((activity.sla.endTime.getTime() - activity.sla.startTime.getTime()) / (1000 * 60 * 60)).toFixed(2)}h
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-card rounded-lg border border-border shadow-sm">
          <h2 className="text-lg font-semibold mb-3 text-foreground">Legend</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-400 border border-gray-500 rounded"></div>
              <span className="text-sm text-foreground">Not Started</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 border border-blue-600 rounded"></div>
              <span className="text-sm text-foreground">In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 border border-green-600 rounded"></div>
              <span className="text-sm text-foreground">Done (SLA Met)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 border border-red-600 rounded"></div>
              <span className="text-sm text-foreground">Done (SLA Missed)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

