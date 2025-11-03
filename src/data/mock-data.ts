import { Application } from '@/types';
import { calculateSLAStatus, isApplicationComplete } from '@/lib/activity-utils';

// Helper function to update activity SLA statuses
function updateActivitySLAStatuses(app: Application): Application {
  const updatedActivities = app.activities.map(activity => {
    if (activity.status === 'done' && !activity.slaStatus) {
      return {
        ...activity,
        slaStatus: calculateSLAStatus(activity),
      };
    }
    return activity;
  });

  return {
    ...app,
    activities: updatedActivities,
    isComplete: isApplicationComplete({ ...app, activities: updatedActivities }),
  };
}

const rawApplications: Application[] = [
  {
    id: 'sor-1',
    name: 'Equity Trading SOR',
    isComplete: false,
    activities: [
      {
        id: 'act-1-1',
        name: 'Trade Data Collection',
        status: 'done',
        sla: {
          targetTime: 2,
          startTime: new Date('2024-01-15T09:00:00'),
          endTime: new Date('2024-01-15T10:30:00'),
        },
        slaStatus: 'met',
      },
      {
        id: 'act-1-2',
        name: 'Position Reconciliation',
        status: 'done',
        sla: {
          targetTime: 1.5,
          startTime: new Date('2024-01-15T10:30:00'),
          endTime: new Date('2024-01-15T12:30:00'),
        },
        slaStatus: 'missed',
        dependsOn: ['act-1-1'],
      },
      {
        id: 'act-1-3',
        name: 'PNL Calculation',
        status: 'in_progress',
        sla: {
          targetTime: 3,
          startTime: new Date('2024-01-15T12:30:00'),
        },
        dependsOn: ['act-1-2'],
      },
      {
        id: 'act-1-4',
        name: 'PNL Reporting',
        status: 'not_started',
        sla: {
          targetTime: 1,
        },
        dependsOn: ['act-1-3'],
      },
    ],
  },
  {
    id: 'sor-2',
    name: 'Fixed Income SOR',
    isComplete: true,
    activities: [
      {
        id: 'act-2-1',
        name: 'Trade Data Collection',
        status: 'done',
        sla: {
          targetTime: 2,
          startTime: new Date('2024-01-14T09:00:00'),
          endTime: new Date('2024-01-14T10:45:00'),
        },
        slaStatus: 'met',
      },
      {
        id: 'act-2-2',
        name: 'Position Reconciliation',
        status: 'done',
        sla: {
          targetTime: 1.5,
          startTime: new Date('2024-01-14T10:45:00'),
          endTime: new Date('2024-01-14T11:30:00'),
        },
        slaStatus: 'met',
        dependsOn: ['act-2-1'],
      },
      {
        id: 'act-2-3',
        name: 'PNL Calculation',
        status: 'done',
        sla: {
          targetTime: 3,
          startTime: new Date('2024-01-14T11:30:00'),
          endTime: new Date('2024-01-14T14:00:00'),
        },
        slaStatus: 'met',
        dependsOn: ['act-2-2'],
      },
      {
        id: 'act-2-4',
        name: 'PNL Reporting',
        status: 'done',
        sla: {
          targetTime: 1,
          startTime: new Date('2024-01-14T14:00:00'),
          endTime: new Date('2024-01-14T14:45:00'),
        },
        slaStatus: 'met',
        dependsOn: ['act-2-3'],
      },
    ],
  },
  {
    id: 'sor-3',
    name: 'Derivatives SOR',
    isComplete: false,
    activities: [
      {
        id: 'act-3-1',
        name: 'Trade Data Collection',
        status: 'done',
        sla: {
          targetTime: 2,
          startTime: new Date('2024-01-16T08:00:00'),
          endTime: new Date('2024-01-16T09:30:00'),
        },
        slaStatus: 'met',
      },
      {
        id: 'act-3-2',
        name: 'Position Reconciliation',
        status: 'done',
        sla: {
          targetTime: 1.5,
          startTime: new Date('2024-01-16T09:30:00'),
          endTime: new Date('2024-01-16T10:30:00'),
        },
        slaStatus: 'met',
        dependsOn: ['act-3-1'],
      },
      {
        id: 'act-3-3',
        name: 'PNL Calculation',
        status: 'not_started',
        sla: {
          targetTime: 3,
        },
        dependsOn: ['act-3-2'],
      },
      {
        id: 'act-3-4',
        name: 'PNL Reporting',
        status: 'not_started',
        sla: {
          targetTime: 1,
        },
        dependsOn: ['act-3-3'],
      },
    ],
  },
  {
    id: 'sor-4',
    name: 'FX Trading SOR',
    isComplete: false,
    activities: [
      {
        id: 'act-4-1',
        name: 'Trade Data Collection',
        status: 'in_progress',
        sla: {
          targetTime: 2,
          startTime: new Date('2024-01-17T08:00:00'),
        },
      },
      {
        id: 'act-4-2',
        name: 'Position Reconciliation',
        status: 'not_started',
        sla: {
          targetTime: 1.5,
        },
        dependsOn: ['act-4-1'],
      },
      {
        id: 'act-4-3',
        name: 'PNL Calculation',
        status: 'not_started',
        sla: {
          targetTime: 3,
        },
        dependsOn: ['act-4-2'],
      },
      {
        id: 'act-4-4',
        name: 'PNL Reporting',
        status: 'not_started',
        sla: {
          targetTime: 1,
        },
        dependsOn: ['act-4-3'],
      },
    ],
  },
  {
    id: 'sor-5',
    name: 'Commodities SOR',
    isComplete: false,
    activities: [
      {
        id: 'act-5-1',
        name: 'Trade Data Collection',
        status: 'done',
        sla: {
          targetTime: 2,
          startTime: new Date('2024-01-17T07:00:00'),
          endTime: new Date('2024-01-17T08:30:00'),
        },
        slaStatus: 'met',
      },
      {
        id: 'act-5-2',
        name: 'Position Reconciliation',
        status: 'done',
        sla: {
          targetTime: 1.5,
          startTime: new Date('2024-01-17T08:30:00'),
          endTime: new Date('2024-01-17T10:00:00'),
        },
        slaStatus: 'met',
        dependsOn: ['act-5-1'],
      },
      {
        id: 'act-5-3',
        name: 'PNL Calculation',
        status: 'in_progress',
        sla: {
          targetTime: 3,
          startTime: new Date('2024-01-17T10:00:00'),
        },
        dependsOn: ['act-5-2'],
      },
      {
        id: 'act-5-4',
        name: 'PNL Reporting',
        status: 'not_started',
        sla: {
          targetTime: 1,
        },
        dependsOn: ['act-5-3'],
      },
    ],
  },
];

// Process applications to calculate SLA statuses and completion status
export const mockApplications: Application[] = rawApplications.map(updateActivitySLAStatuses);

// Export as SORs for clarity
export const mockSORs = mockApplications;

