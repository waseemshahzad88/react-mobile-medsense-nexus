import * as React from 'react';
import {MedicationViewModel} from '@app/shared/Medication/model';
import {TimeAndQuantityEntryCard} from './TimeAndQuantityEntryCard';
import {
  transformMedicationViewModelToEvents,
  DosageEvent,
  dosageEventLabelFactory,
  transformDosageEventToMedicationDosageTime,
} from './model';

type EnterTimesPerDayProps = {
  medication: MedicationViewModel;
  onPressNext(updatedMedication: MedicationViewModel): void;
  onPressBack(): void;
};

const DEFAULT_TIME: DosageEvent = {
  time: new Date(),
  quantity: {
    type: 'preselected',
    value: 1,
  },
};

export const TimesPerDayCard: React.FC<EnterTimesPerDayProps> = ({
  onPressBack,
  onPressNext,
  medication,
}) => {
  const [timeIndex, setTimeIndex] = React.useState<number>(0);
  const [times, setTimes] = React.useState<DosageEvent[]>(
    transformMedicationViewModelToEvents(medication) ?? [DEFAULT_TIME],
  );

  const onPressNextFromTimeAndQuantity = React.useCallback(() => {
    if (timeIndex !== null && timeIndex + 1 === times.length) {
      onPressNext({
        ...medication,
        dosageTimes: transformDosageEventToMedicationDosageTime(times),
      });
    } else {
      setTimeIndex(timeIndex! + 1);
    }
  }, [times, timeIndex, onPressNext, medication]);

  const onPressBackFromTimeAndQuantity = React.useCallback(() => {
    if (timeIndex && timeIndex > 1) {
      setTimeIndex(timeIndex - 1);
    } else {
      onPressBack();
    }
  }, [timeIndex, onPressBack]);

  const getDosageEventLabel = React.useMemo((): ((
    dosageEvent: DosageEvent,
  ) => string) => {
    return dosageEventLabelFactory(medication);
  }, [medication]);

  const currentDosageEvent = React.useMemo(() => {
    return times[timeIndex];
  }, [times, timeIndex]);

  const onChangeDosageEvent = React.useCallback(
    (dosageEvent: DosageEvent) => {
      const newTimes = [...times];

      newTimes[timeIndex!] = dosageEvent;

      setTimes(newTimes);
    },
    [times, timeIndex, setTimes],
  );

  return (
    <TimeAndQuantityEntryCard
      timeIndex={timeIndex!}
      getDosageEventLabel={getDosageEventLabel}
      onPressNext={onPressNextFromTimeAndQuantity}
      onPressBack={onPressBackFromTimeAndQuantity}
      currentDosageEvent={currentDosageEvent}
      onChangeDosageEvent={onChangeDosageEvent}
      key={`time-${timeIndex}`}
    />
  );
};
