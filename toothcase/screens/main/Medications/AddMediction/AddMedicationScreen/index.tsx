import {MedsenseScreen} from '@app/components/Screen';
import * as React from 'react';
import {
  useMedicationTaxonomiesAPI,
  useSaveMedicationAPI,
} from '@app/shared/Medication/hooks';
import {AddMedicationStackScreenProps} from '../types';
import {ApplianceWizard} from '../../../../../shared/Appliance/ApplianceWizard';
import {MedicationViewModel} from '@app/shared/Medication/model';
import {Alert, Linking} from 'react-native';
import {
  DosageTypeModel,
  MedicationTypeModel,
  RETAINER_CONTAINER_ID,
} from '@app/models/medication';

type AddMedicationScreenProps = AddMedicationStackScreenProps<'AddMedication'>;

type InitialMedicationState = {
  key: number;
  medication: MedicationViewModel;
};

const initialAppliance = (
  dosageTypes: DosageTypeModel[],
  types: MedicationTypeModel[],
): MedicationViewModel => {
  return {
    container: null,
    name: '',
    medicationType: types[0],
    notificationType: null,
    scheduleFrequencyInterval: null,
    dosageQuantity: '',
    dosageType: dosageTypes[0],
    dosageTimes: null,
  };
};

export const AddMedicationScreen: React.FC<AddMedicationScreenProps> = ({
  navigation,
}) => {
  const {loading, data} = useMedicationTaxonomiesAPI();
  const [initialMedication, setInitialMedication] = React.useState<
    InitialMedicationState | undefined
  >(undefined);
  React.useEffect(() => {
    if (!initialMedication && data) {
      setInitialMedication({
        medication: initialAppliance(data.dosageTypes, data.medicationTypes),
        key: 0,
      });
    }
  }, [data, initialMedication]);

  const {saveMedication, loading: saving} = useSaveMedicationAPI(
    null,
    (showAddAnotherPopup, savedMedication) => {
      if (showAddAnotherPopup) {
        Alert.alert(
          'Would you like to add another medication to the weekly pill organizer?',
          '',
          [
            {
              text: 'No',
              onPress: () => {
                navigation.goBack();
              },
            },
            {
              text: 'Yes',
              onPress: () => {
                const newMed = initialAppliance(
                  data!.dosageTypes,
                  data!.medicationTypes,
                );

                newMed.container = data?.containerTypes.find(
                  c => c.isPillOrganizer,
                )!;
                setInitialMedication({
                  key: initialMedication!.key + 1,
                  medication: newMed,
                });
              },
            },
          ],
        );
      } else {
        navigation.goBack();
      }

      if (savedMedication.container?.id !== RETAINER_CONTAINER_ID) {
        Alert.alert(
          'You are selecting an appliance that is different than your ToothCase Smart Retainer Case. Would you like to purchase an additional ToothCase Sensor to accommodate this feature or would you like to receive notifications and manually log usage in app?',
          '',
          [
            {
              text: 'Purchase Smart Sensor',
              onPress: async () => {
                // navigation.goBack();
                await Linking.openURL('https://google.com');
                navigation.goBack();
              },
            },
            {
              text: 'Regular Reminder',
              onPress: () => {
                navigation.goBack();
              },
            },
          ],
        );
      }
    },
  );

  return (
    <MedsenseScreen
      showLoadingOverlay={loading || saving}
      includeSpacing={false}>
      {!loading && data && initialMedication && (
        <ApplianceWizard
          medicationTypes={data.medicationTypes}
          containerTypes={data.containerTypes}
          medication={initialMedication.medication}
          startOnSummary={false}
          onPressDelete={null}
          onSave={saveMedication}
          freeBeacons={data.beacons}
          isEditing={false}
          onPressBack={() => navigation.goBack()}
          onPressScanMore={() => navigation.replace('QRScan')}
          key={initialMedication.key}
          skipContainerSelection={initialMedication.key > 0}
        />
      )}
    </MedsenseScreen>
  );
};
