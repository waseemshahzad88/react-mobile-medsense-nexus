import {Layout} from '@app/appearance/layout';
import * as React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {MedicationViewModel} from '@app/shared/Medication/model';
import {ApplianceWizardSteps} from '../model';
import {MedicationSummary} from './ApplianceSummary';
import {ApplianceWizardContent} from './ApplianceWizardContent';
import {MedicationContainer, MedicationTypeModel} from '@app/models/medication';
import {FreeBeaconModel} from '@app/models/beacon';

type ApplianceWizardProps = {
  medication: MedicationViewModel;
  medicationTypes: MedicationTypeModel[];
  containerTypes: MedicationContainer[];
  freeBeacons: FreeBeaconModel[];
  onPressScanMore(): void;
  startOnSummary: boolean;
  onPressDelete: (() => void) | null;
  onSave(medication: MedicationViewModel, isEditing: boolean): void;
  onPressBack(): void;
  skipContainerSelection: boolean;
  isEditing: boolean;
};

export const ApplianceWizard: React.FC<ApplianceWizardProps> = ({
  medicationTypes,
  containerTypes,
  medication: initialMedication,
  startOnSummary,
  freeBeacons,
  onPressDelete,
  onPressBack,
  onSave,
  onPressScanMore,
  skipContainerSelection,
  isEditing,
}) => {
  const [medication, setMedication] =
    React.useState<MedicationViewModel>(initialMedication);
  const isOrganizer = React.useMemo(() => {
    return medication.container?.id === 1;
  }, [medication]);

  const steps: ApplianceWizardSteps[] = React.useMemo(() => {
    return (
      [
        'container',
        'beacon',
        'name',
        'photo',
        'reminders',
        'schedule',
        'timesPerDay',
      ] as ApplianceWizardSteps[]
    ).filter((step: ApplianceWizardSteps) => {
      if (isOrganizer && step === 'beacon') {
        return false;
      }

      if (skipContainerSelection && step === 'container') {
        return false;
      }

      return true;
    });
  }, [isOrganizer, skipContainerSelection]);

  const [stepIndex, setStepIndex] = React.useState(
    startOnSummary ? steps.length : 0,
  );
  const [isEditingPreviousStep, setIsEditingPreviousStep] =
    React.useState(false);
  const onUpdate = React.useCallback(
    (newMedication: MedicationViewModel) => {
      setMedication(newMedication);
      const currentStep = steps[stepIndex];
      if (isEditingPreviousStep && !['schedule'].includes(currentStep)) {
        setStepIndex(steps.length);
      } else {
        setStepIndex(stepIndex + 1);
      }
    },
    [stepIndex, steps, setStepIndex, setMedication, isEditingPreviousStep],
  );

  const onPressBackWrapped = React.useCallback(() => {
    if (stepIndex === 0) {
      onPressBack();
      return;
    }

    setStepIndex(stepIndex > 1 ? stepIndex - 1 : 0);
  }, [stepIndex, setStepIndex, onPressBack]);

  const isFinished = stepIndex === steps.length;

  const onPressGoBackToStep = React.useCallback(
    (step: ApplianceWizardSteps) => {
      const newStepIndex = steps.findIndex(s => s === step);
      setStepIndex(newStepIndex);
      setIsEditingPreviousStep(true);
    },
    [steps, setIsEditingPreviousStep, setStepIndex],
  );

  const onPressSave = React.useCallback(() => {
    onSave(medication, isEditing);
  }, [onSave, medication, isEditing]);

  return (
    <ScrollView contentContainerStyle={styles.scrollView}>
      {isFinished ? (
        <MedicationSummary
          goBackToStep={onPressGoBackToStep}
          medication={medication}
          onPressSave={onPressSave}
          onPressDelete={onPressDelete}
        />
      ) : (
        <ApplianceWizardContent
          medication={medication}
          onUpdate={onUpdate}
          steps={steps}
          stepIndex={stepIndex}
          onPressBack={onPressBackWrapped}
          medicationTypes={medicationTypes}
          containerTypes={containerTypes}
          freeBeacons={freeBeacons}
          onPressScanMore={onPressScanMore}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    paddingHorizontal: Layout.standardSpacing.p2,
  },
});
