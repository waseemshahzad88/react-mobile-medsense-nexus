import {margin} from '@app/appearance/layout';
import {ListToggle} from '@app/components/ListToggle';
import * as React from 'react';
import {MedicationFormCard} from '@app/shared/Medication/FormCard';
import {MedicationContainer} from '@app/models/medication';
import {MedicationViewModel} from '@app/shared/Medication/model';
import {Pressable} from 'react-native';
import {MedsenseText} from '@app/components/Text';
import {FreeBeaconModel} from '@app/models/beacon';

type MedicationContainerSelectionProps = {
  medication: MedicationViewModel;
  onPressNext(updatedMedication: MedicationViewModel): void;
  onPressBack(): void;
  onPressScanMore(): void;
  containerTypes: MedicationContainer[];
  freeBeacons: FreeBeaconModel[];
};

const copy = {
  heading: 'What container type is this appliance in?',
  subheading:
    'Below you can select what container type you use with this appliance.',
  selectLabel: 'Select container type',
};

export const MedicationContainerSelection: React.FC<
  MedicationContainerSelectionProps
> = ({
  onPressBack,
  onPressNext,
  onPressScanMore,
  containerTypes,
  medication,
}) => {
  const [selectedContainer, setSelectedContainer] =
    React.useState<MedicationContainer | null>(medication.container);

  const onPressNextWrapped = React.useCallback(() => {
    if (selectedContainer) {
      onPressNext({
        ...medication,
        container: selectedContainer,
      });
    }
  }, [selectedContainer, onPressNext, medication]);

  return (
    <MedicationFormCard
      heading={copy.heading}
      subheading={copy.subheading}
      disableNextButton={!selectedContainer}
      belowButtonsContent={
        <Pressable onPress={onPressScanMore} style={margin('top', 'p4')}>
          <MedsenseText flavor="accent" align="center">
            Scan Additional QR Codes
          </MedsenseText>
        </Pressable>
      }
      onPressNext={onPressNextWrapped}
      onPressBack={onPressBack}>
      <ListToggle<MedicationContainer>
        label={copy.selectLabel}
        selectedValues={selectedContainer ? [selectedContainer] : []}
        options={containerTypes}
        getLabelForOption={container => container.name}
        getKeyForOption={container => `${container.id}`}
        emptyText="Tap to see options..."
        onPressOption={setSelectedContainer}
        style={margin('bottom', 'p2')}
        closeOnSelect={true}
      />
    </MedicationFormCard>
  );
};
