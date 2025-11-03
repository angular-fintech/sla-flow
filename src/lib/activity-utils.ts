import { Activity, Application, ActivityStatus, SLABreachStatus } from '@/types';

export function calculateSLAStatus(activity: Activity): SLABreachStatus {
  if (!activity.sla.startTime || !activity.sla.endTime || activity.status !== 'done') {
    return 'met'; // Default to met if not completed
  }

  const actualDuration = (activity.sla.endTime.getTime() - activity.sla.startTime.getTime()) / (1000 * 60 * 60); // in hours
  return actualDuration <= activity.sla.targetTime ? 'met' : 'missed';
}

export function getActivityStatusColor(status: ActivityStatus, slaStatus?: SLABreachStatus): string {
  if (status === 'done') {
    return slaStatus === 'missed' 
      ? 'bg-red-500 border-red-600' 
      : 'bg-green-500 border-green-600';
  }
  if (status === 'in_progress') {
    return 'bg-blue-500 border-blue-600';
  }
  return 'bg-gray-400 border-gray-500';
}

export function isApplicationComplete(application: Application): boolean {
  return application.activities.every(activity => activity.status === 'done');
}

export function canStartActivity(activity: Activity, application: Application): boolean {
  if (!activity.dependsOn || activity.dependsOn.length === 0) {
    return activity.status === 'not_started';
  }
  
  const dependencies = application.activities.filter(a => activity.dependsOn?.includes(a.id));
  return dependencies.every(dep => dep.status === 'done');
}

