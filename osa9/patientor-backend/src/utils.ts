import { NewPatientEntry, Gender, Entry } from './types';

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
};

const isEntry = (entry: unknown): entry is Entry => {
  return (
    entry != null &&
    entry != undefined &&
    typeof entry === 'object' &&
    'id' in entry &&
    'description' in entry &&
    'date' in entry &&
    'specialist' in entry &&
    'type' in entry &&
    isString(entry.id) &&
    isString(entry.description) &&
    isString(entry.date) &&
    isDate(entry.date) &&
    isString(entry.specialist) &&
    isString(entry.type)
  );
};

const isEntryArray = (array: unknown): array is Entry[] => {
  if (!Array.isArray(array)) return false;

  if (array.some((v) => !isEntry(v))) return false;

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

const toNewPatientEntry = (object: unknown): NewPatientEntry => {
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

export default toNewPatientEntry;
