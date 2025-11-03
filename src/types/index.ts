export type ActivityStatus = 'not_started' | 'in_progress' | 'done';

export type SLABreachStatus = 'met' | 'missed';

export interface Activity {
  id: string;
  name: string;
  status: ActivityStatus;
  sla: {
    targetTime: number; // in hours
    startTime?: Date;
    endTime?: Date;
  };
  slaStatus?: SLABreachStatus;
  dependsOn?: string[]; // IDs of activities this depends on
}

export interface Application {
  id: string;
  name: string;
  activities: Activity[];
  isComplete: boolean;
}

