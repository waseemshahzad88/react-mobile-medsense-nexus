import {MedsenseDateInput} from '@app/components/DateInput';
import * as React from 'react';
import {MedicationFormCard} from '@app/shared/Medication/FormCard';
import {
  isQuantitySelectionSubmittable,
  TIME_FORMAT,
  getHeader,
  DosageEvent,
} from './model';

type TimeAndQuantityEntryCardProps = {
  currentDosageEvent: DosageEvent;
  onChangeDosageEvent(updatedDosageEvent: DosageEvent): void;
  getDosageEventLabel: (dosageEvent: DosageEvent) => string;
  timeIndex: number;
  onPressNext(): void;
  onPressBack(): void;
};

export const TimeAndQuantityEntryCard: React.FC<
  TimeAndQuantityEntryCardProps
> = ({onPressBack, onPressNext, currentDosageEvent, onChangeDosageEvent}) => {
  const copy = React.useMemo(() => {
    return getHeader();
  }, []);

  const time = React.useMemo(
    () => currentDosageEvent.time,
    [currentDosageEvent],
  );
  const selectedQuantity = React.useMemo(
    () => currentDosageEvent.quantity,
    [currentDosageEvent],
  );
  const areTimeAndQuantityValid = React.useMemo(() => {
    return (
      time !== null &&
      selectedQuantity !== null &&
      isQuantitySelectionSubmittable(selectedQuantity)
    );
  }, [selectedQuantity, time]);

  const onPressNextWrapped = React.useCallback(() => {
    if (!time || !selectedQuantity) {
      return;
    }

    onPressNext();
  }, [time, selectedQuantity, onPressNext]);

  const setTime = React.useCallback(
    (newTime: Date) => {
      onChangeDosageEvent({
        time: newTime,
        quantity: currentDosageEvent.quantity,
      });
    },
    [onChangeDosageEvent, currentDosageEvent],
  );

  return (
    <MedicationFormCard
      heading={copy.heading}
      subheading={copy.subheading}
      disableNextButton={!areTimeAndQuantityValid}
      onPressNext={onPressNextWrapped}
      onPressBack={onPressBack}>
      <MedsenseDateInput
        label={copy.timeLabel}
        emptyText={copy.timePlaceholder}
        value={time}
        onChange={setTime}
        dateFormat={TIME_FORMAT}
        datePickerMode="time"
        defaultValue={new Date()}
      />
    </MedicationFormCard>
  );
};
