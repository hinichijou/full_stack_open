import { tryCastNumber } from './utils';

const exerciseComment1 = 'You can do better...';
const exerciseComment2 = 'Not too bad but could be better';
const exerciseComment3 = 'Excellent!';

type ExerciseRating = 1 | 2 | 3;

interface ExerciseValues {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: ExerciseRating;
  ratingDescription: string;
  target: number;
  average: number;
}

interface ExerciseParameters {
  dailyExerciseHours: number[];
  targetHours: number;
}

export interface ExerciseArguments {
  daily_exercises: string[];
  target: string;
}

const evalueExercise = (
  averageExerciseHours: number,
  targetHours: number
): { rating: ExerciseRating; ratingDescription: string } => {
  const proportionOfTarget = averageExerciseHours / targetHours;
  if (proportionOfTarget < 0.75)
    return { rating: 1, ratingDescription: exerciseComment1 };
  if (proportionOfTarget < 1)
    return { rating: 2, ratingDescription: exerciseComment2 };

  return { rating: 3, ratingDescription: exerciseComment3 };
};

const calculateExercises = ({
  dailyExerciseHours,
  targetHours,
}: ExerciseParameters): ExerciseValues => {
  if (dailyExerciseHours.length < 1)
    throw new Error(
      'malformatted parameters. Incorrect number of exercise hours!'
    );
  if (targetHours < 0)
    throw new Error("malformatted parameters. Target value can't be negative!");
  if (dailyExerciseHours.filter((h) => h < 0).length != 0)
    throw new Error(
      "malformatted parameters. Exercise hours can't be negative!"
    );

  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter((h) => h > 0).length;
  const sumHours = dailyExerciseHours.reduce((a, b) => a + b, 0);
  const averageHours = sumHours <= 0 ? 0 : sumHours / periodLength;
  const { rating, ratingDescription } = evalueExercise(
    averageHours,
    targetHours
  );
  const success = averageHours >= targetHours;
  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target: targetHours,
    average: averageHours,
  };
};

const getExerciseParameters = (
  daily_exercises: string[],
  target: string
): ExerciseParameters => {
  const targetHours = tryCastNumber(target);
  if (targetHours === null)
    throw new Error('malformatted parameters. Provide a valid target value!');

  const dailyExerciseHours: number[] = [];
  for (let i = 0; i < daily_exercises.length; i++) {
    const dailyHours = tryCastNumber(daily_exercises[i]);
    if (dailyHours === null)
      throw new Error(
        'malformatted parameters. Make sure all daily exercise hours are valid numbers!'
      );
    dailyExerciseHours.push(dailyHours);
  }

  return {
    dailyExerciseHours,
    targetHours,
  };
};

export const getExercises = ({
  daily_exercises,
  target,
}: ExerciseArguments) => {
  return calculateExercises(getExerciseParameters(daily_exercises, target));
};
