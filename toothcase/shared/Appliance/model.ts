import {NotificationType} from '@app/shared/Medication/model';

export type ApplianceWizardSteps =
  | 'container'
  | 'name'
  | 'beacon'
  | 'reminders'
  | 'schedule'
  | 'timesPerDay'
  | 'photo';

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  'every-dose': 'Every use',
  'when-i-forget': 'When I forget',
};
