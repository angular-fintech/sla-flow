import React, { useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  MarkerType,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Application } from '@/types';
import { getActivityStatusColor, calculateSLAStatus } from '@/lib/activity-utils';
import { cn } from '@/lib/utils';

interface ActivityFlowProps {
  application: Application;
}

const horizontalSpacing = 250;

export default function ActivityFlow({ application }: ActivityFlowProps) {
  const nodes = useMemo(() => {
    return application.activities.map((activity, index) => {
      const slaStatus = activity.slaStatus || (activity.status === 'done' ? calculateSLAStatus(activity) : undefined);
      const colorClasses = getActivityStatusColor(activity.status, slaStatus);
      
      return {
        id: activity.id,
        type: 'default',
        position: { x: index * horizontalSpacing, y: 0 },
        data: {
          label: (
            <div className={cn("p-3 rounded-lg border-2 min-w-[150px] text-center", colorClasses)}>
              <div className="font-semibold text-white mb-1">{activity.name}</div>
              <div className="text-xs text-white/90 capitalize">
                {activity.status.replace('_', ' ')}
              </div>
              {slaStatus && (
                <div className="text-xs mt-1 font-medium">
                  SLA: {slaStatus === 'met' ? '✓ Met' : '✗ Missed'}
                </div>
              )}
            </div>
          ),
        },
        style: {
          background: 'transparent',
          border: 'none',
        },
      } as Node;
    });
  }, [application]);

  const edges = useMemo(() => {
    const edgeList: Edge[] = [];
    
    application.activities.forEach((activity, index) => {
      if (index > 0) {
        const prevActivity = application.activities[index - 1];
        edgeList.push({
          id: `${prevActivity.id}-${activity.id}`,
          source: prevActivity.id,
          target: activity.id,
          type: 'smoothstep',
          animated: activity.status === 'in_progress',
          markerEnd: {
            type: MarkerType.ArrowClosed,
          },
          style: {
            strokeWidth: 2,
            stroke: activity.status === 'in_progress' ? '#3b82f6' : '#6b7280',
          },
        });
      }
    });

    return edgeList;
  }, [application]);

  return (
    <div className="w-full h-[400px] border rounded-lg bg-muted/30 border-border">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={true}
          zoomOnScroll={true}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}

