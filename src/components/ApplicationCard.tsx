'use client';

import React from 'react';
import { Application } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ActivityFlow from '@/components/ActivityFlow';
import { isApplicationComplete, calculateSLAStatus, getActivityStatusColor } from '@/lib/activity-utils';
import { cn } from '@/lib/utils';

interface ApplicationCardProps {
  application: Application;
}

export default function ApplicationCard({ application }: ApplicationCardProps) {
  const isComplete = isApplicationComplete(application);
  
  return (
    <Card className={cn(
      "mb-6 transition-all",
      isComplete && "border-green-500 bg-green-50/50"
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className={cn(
            isComplete && "text-green-700"
          )}>
            {application.name}
          </CardTitle>
          {isComplete && (
            <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium">
              Complete
            </span>
          )}
        </div>
        <CardDescription>
          {application.activities.length} activities • Status: {isComplete ? 'All Done' : 'In Progress'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ActivityFlow application={application} />
        
        <div className="mt-4 grid grid-cols-4 gap-4">
          {application.activities.map((activity) => {
            const slaStatus = activity.slaStatus || (activity.status === 'done' 
              ? calculateSLAStatus(activity)
              : undefined);
            
            const colorClasses = getActivityStatusColor(activity.status, slaStatus);

            return (
              <div
                key={activity.id}
                className={cn(
                  "p-3 rounded-lg border-2 text-white text-sm",
                  colorClasses
                )}
              >
                <div className="font-semibold mb-1">{activity.name}</div>
                <div className="text-xs capitalize mb-1">
                  {activity.status.replace('_', ' ')}
                </div>
                {activity.status === 'done' && slaStatus && (
                  <div className="text-xs font-medium">
                    SLA: {slaStatus === 'met' ? '✓ Met' : '✗ Missed'}
                  </div>
                )}
                {activity.status === 'in_progress' && activity.sla.startTime && (
                  <div className="text-xs mt-1">
                    Target: {activity.sla.targetTime}h
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

