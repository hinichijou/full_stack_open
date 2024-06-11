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

const evalueExercise = (
  averageExerciseHours: number
): { rating: ExerciseRating; ratingDescription: string } => {
  if (averageExerciseHours < 1)
    return { rating: 1, ratingDescription: exerciseComment1 };
  if (averageExerciseHours <= 2)
    return { rating: 2, ratingDescription: exerciseComment2 };

  return { rating: 3, ratingDescription: exerciseComment3 };
};

const calculateExercises = ({
  dailyExerciseHours,
  targetHours,
}: ExerciseParameters): ExerciseValues => {
  if (dailyExerciseHours.length < 1)
    throw new Error('Incorrect number of exercise hours!');
  if (targetHours < 0) throw new Error('Incorrect target value!');
  if (dailyExerciseHours.filter((h) => h < 0).length != 0)
    throw new Error("Exercise hours can't be negative!");

  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter((h) => h > 0).length;
  const sumHours = dailyExerciseHours.reduce((a, b) => a + b, 0);
  const averageHours = sumHours <= 0 ? 0 : sumHours / periodLength;
  const { rating, ratingDescription } = evalueExercise(averageHours);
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

const parseArguments = (args: string[]): ExerciseParameters => {
  if (args.length < 4) throw new Error('Not enough arguments');

  const targetHours = tryCastNumber(args[2]);
  if (targetHours === null) throw new Error('Provide a valid target value!');

  const dailyExerciseHours: number[] = [];
  for (let i = 3; i < args.length; i++) {
    const dailyHours = tryCastNumber(args[i]);
    if (dailyHours === null)
      throw new Error('Make sure all daily exercise hours are valid numbers!');
    dailyExerciseHours.push(dailyHours);
  }

  return {
    dailyExerciseHours,
    targetHours,
  };
};

try {
  console.log(calculateExercises(parseArguments(process.argv)));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: ';
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}
