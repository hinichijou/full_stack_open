import {
  NewPatientEntry,
  Gender,
  Entry,
  EntryWithoutId,
  DiagnoseEntry,
  EntryType,
  HealthCheckRating,
  HospitalEntry,
  HealthCheckEntry,
  OccupationalHealthcareEntry,
  SickLeave,
  Discharge,
} from './types';

/**
 * Helper function for exhaustive type checking
 */
export const assertNever = (value: never): never => {
  throw new Error(
    `Unhandled discriminated union member: ${JSON.stringify(value)}`
  );
};

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
};

const isNumber = (number: unknown): number is number => {
  return typeof number === 'number' || number instanceof Number;
};

const isObject = (obj: unknown): obj is object => {
  return obj != null && obj != undefined && typeof obj === 'object';
};

const includesBaseEntryFields = (
  entry: object
): entry is object &
  Record<'description', unknown> &
  Record<'date', unknown> &
  Record<'specialist', unknown> &
  Record<'type', unknown> => {
  return (
    'description' in entry &&
    'date' in entry &&
    'specialist' in entry &&
    'type' in entry
  );
};

const isEntry = (entry: object): entry is EntryWithoutId => {
  return (
    includesBaseEntryFields(entry) &&
    isString(entry.description) &&
    isString(entry.date) &&
    isDate(entry.date) &&
    isString(entry.specialist) &&
    isString(entry.type) &&
    isEntryType(entry.type)
  );
};

const isExistingEntry = (entry: unknown): entry is Entry => {
  return (
    isObject(entry) && isEntry(entry) && 'id' in entry && isString(entry.id)
  );
};

const isEntryArray = (array: unknown): array is Entry[] => {
  if (!Array.isArray(array)) return false;

  if (array.some((v) => !isExistingEntry(v))) return false;

  return true;
};

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const isGender = (param: string): param is Gender => {
  return Object.values(Gender)
    .map((v) => v.toString())
    .includes(param);
};

const isEntryType = (param: string): param is EntryType => {
  return Object.values(EntryType)
    .map((v) => v.toString())
    .includes(param);
};

const isHealthCheckRating = (param: number): param is HealthCheckRating => {
  return Object.values(HealthCheckRating).includes(param);
};

const isSickLeave = (param: object): param is SickLeave => {
  return (
    'startDate' in param &&
    'endDate' in param &&
    isString(param.startDate) &&
    isString(param.endDate) &&
    isDate(param.startDate) &&
    isDate(param.endDate)
  );
};

const isDischarge = (param: object): param is Discharge => {
  return (
    'date' in param &&
    'criteria' in param &&
    isString(param.date) &&
    isString(param.criteria) &&
    isDate(param.date)
  );
};

const parseString = (input: unknown, message: string): string => {
  if (!isString(input)) {
    throw new Error(message);
  }

  return input;
};

const parseDate = (date: unknown): string => {
  if (!isString(date) || !isDate(date)) {
    throw new Error('Incorrect or missing date: ' + date);
  }
  return date;
};

const parseGender = (gender: unknown): Gender => {
  if (!isString(gender) || !isGender(gender)) {
    throw new Error('Incorrect or missing gender: ' + gender);
  }
  return gender;
};

const parseEntryArray = (array: unknown, message: string): Entry[] => {
  if (!isEntryArray(array)) {
    throw new Error(message);
  }
  return array;
};

const parseDiagnosisCodes = (object: unknown): Array<DiagnoseEntry['code']> => {
  if (!object || typeof object !== 'object' || !('diagnosisCodes' in object)) {
    // we will just trust the data to be in correct form
    return [] as Array<DiagnoseEntry['code']>;
  }

  return object.diagnosisCodes as Array<DiagnoseEntry['code']>;
};

const parseEntryType = (type: unknown): EntryType => {
  if (!isString(type) || !isEntryType(type)) {
    throw new Error('Incorrect or missing entry type: ' + type);
  }
  return type;
};

const parseHealthCheckRating = (type: unknown): HealthCheckRating => {
  if (!isNumber(type) || !isHealthCheckRating(type)) {
    throw new Error('Incorrect or missing healthCheckRating: ' + type);
  }
  return type;
};

const parseSickLeave = (sickLeave: unknown): SickLeave => {
  if (!isObject(sickLeave) || !isSickLeave(sickLeave)) {
    throw new Error('Incorrect or missing sickLeave');
  }
  return sickLeave;
};

const parseDischarge = (discharge: unknown): Discharge => {
  if (!isObject(discharge) || !isDischarge(discharge)) {
    throw new Error('Incorrect or missing discharge');
  }
  return discharge;
};

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  if (!object || typeof object !== 'object') {
    throw new Error('Incorrect or missing data');
  }

  if (
    'name' in object &&
    'dateOfBirth' in object &&
    'ssn' in object &&
    'gender' in object &&
    'occupation' in object &&
    'entries' in object
  ) {
    const newEntry: NewPatientEntry = {
      name: parseString(object.name, 'Incorrect or missing name'),
      dateOfBirth: parseDate(object.dateOfBirth),
      ssn: parseString(object.ssn, 'Incorrect or missing ssn'),
      gender: parseGender(object.gender),
      occupation: parseString(
        object.occupation,
        'Incorrect or missing occupation'
      ),
      entries: parseEntryArray(object.entries, 'Incorrect or missing entries'),
    };

    return newEntry;
  }

  throw new Error('Incorrect data: some fields are missing');
};

export const toNewEntry = (object: unknown): EntryWithoutId => {
  if (!object || typeof object !== 'object') {
    throw new Error('Incorrect or missing data');
  }

  if (includesBaseEntryFields(object)) {
    const baseEntry = {
      description: parseString(
        object.description,
        'Incorrect or missing description'
      ),
      date: parseDate(object.date),
      specialist: parseString(
        object.specialist,
        'Incorrect or missing specialist'
      ),
      type: parseEntryType(object.type),
      diagnosisCodes: parseDiagnosisCodes(object),
    };

    let newEntry = undefined;
    switch (baseEntry.type) {
      case EntryType.Hospital:
        if ('discharge' in object) {
          newEntry = {
            ...baseEntry,
            discharge: parseDischarge(object.discharge),
          } as Omit<HospitalEntry, 'id'>;
        } else throw new Error('Incorrect data: discharge missing');
        break;
      case EntryType.OccupationalHealthcare:
        if ('employerName' in object) {
          newEntry = {
            ...baseEntry,
            employerName: parseString(
              object.employerName,
              'Incorrect or missing employerName'
            ),
            sickLeave:
              'sickLeave' in object ? parseSickLeave(object.sickLeave) : null,
          } as Omit<OccupationalHealthcareEntry, 'id'>;
        } else
          throw new Error(
            'Incorrect data: OccupationalHealthcare fields are missing'
          );
        break;
      case EntryType.HealthCheck:
        if ('healthCheckRating' in object) {
          newEntry = {
            ...baseEntry,
            healthCheckRating: parseHealthCheckRating(object.healthCheckRating),
          } as Omit<HealthCheckEntry, 'id'>;
        } else throw new Error('Incorrect data: healthCheckRating missing');
        break;
      default:
        assertNever(baseEntry.type);
        break;
    }

    if (!newEntry) throw new Error('Something went wrong');

    return newEntry;
  }

  throw new Error('Incorrect data: some fields are missing');
};
