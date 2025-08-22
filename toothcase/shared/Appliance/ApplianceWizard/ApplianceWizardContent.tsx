import * as React from 'react';
import {MedicationNameCard} from '../AddApplianceSteps/MedicationNameCard';
import {MedicationRemindersCard} from '../AddApplianceSteps/MedicationRemindersCard';
import {MedicationPhotoCard} from '../AddApplianceSteps/MedicationPhotoCard';
import {MedicationContainerSelection} from '../AddApplianceSteps/MedicationContainerSelection';
import {MedicationScheduleFrequencySelectionCard} from '../AddApplianceSteps/MedicationScheduleFrequencySelectionCard';
import {MedicationViewModel} from '@app/shared/Medication/model';
import {ApplianceWizardSteps} from '../model';
import {MedicationContainer, MedicationTypeModel} from '@app/models/medication';
import {MedicationBeaconSelection} from '../AddApplianceSteps/MedicationBeaconSelection';
import {FreeBeaconModel} from '@app/models/beacon';
import {TimesPerDayCard} from '../AddApplianceSteps/TimesPerDayCard';

type AddApplianceWizardContentProps = {
  medication: MedicationViewModel;
  steps: ApplianceWizardSteps[];
  stepIndex: number;
  medicationTypes: MedicationTypeModel[];
  containerTypes: MedicationContainer[];
  onUpdate(newMedication: MedicationViewModel): void;
  freeBeacons: FreeBeaconModel[];
  onPressBack(): void;
  onPressScanMore(): void;
};

export const ApplianceWizardContent: React.FC<
  AddApplianceWizardContentProps
> = ({
  onPressBack,
  medication,
  onUpdate,
  steps,
  stepIndex,
  containerTypes,
  freeBeacons,
  onPressScanMore,
}) => {
  const step = steps[stepIndex];

  switch (step) {
    case 'container':
      return (
        <MedicationContainerSelection
          onPressBack={onPressBack}
          medication={medication}
          onPressNext={onUpdate}
          containerTypes={containerTypes}
          onPressScanMore={onPressScanMore}
          freeBeacons={freeBeacons}
        />
      );
    case 'name':
      return (
        <MedicationNameCard
          onPressBack={onPressBack}
          medication={medication}
          onPressNext={onUpdate}
        />
      );
    case 'reminders':
      return (
        <MedicationRemindersCard
          onPressBack={onPressBack}
          medication={medication}
          onPressNext={onUpdate}
        />
      );
    case 'schedule':
      return (
        <MedicationScheduleFrequencySelectionCard
          onPressBack={onPressBack}
          medication={medication}
          onPressNext={onUpdate}
        />
      );
    case 'beacon':
      return (
        <MedicationBeaconSelection
          medication={medication}
          onPressBack={onPressBack}
          onPressNext={onUpdate}
          freeBeacons={freeBeacons}
        />
      );
    case 'timesPerDay':
      return (
        <TimesPerDayCard
          medication={medication}
          onPressBack={onPressBack}
          onPressNext={onUpdate}
        />
      );
    case 'photo':
      return (
        <MedicationPhotoCard
          medication={medication}
          onPressBack={onPressBack}
          onPressNext={onUpdate}
        />
      );
  }
};
