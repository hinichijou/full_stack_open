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

const evalueExercise = (
  averageExerciseHours: number
): { rating: ExerciseRating; ratingDescription: string } => {
  if (averageExerciseHours < 1)
    return { rating: 1, ratingDescription: exerciseComment1 };
  if (averageExerciseHours <= 2)
    return { rating: 2, ratingDescription: exerciseComment2 };

  return { rating: 3, ratingDescription: exerciseComment3 };
};

const calculateExercises = (
  dailyExerciseHours: number[],
  targetHours: number
): ExerciseValues => {
  if (dailyExerciseHours === null || dailyExerciseHours.length != 7)
    throw new Error('Incorrect arguments!');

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

try {
  console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: ';
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}
