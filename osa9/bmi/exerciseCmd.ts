import { getExercises, ExerciseArguments } from './exerciseCalculator';

const parseCmdArguments = (args: string[]): ExerciseArguments => {
  if (args.length < 4) throw new Error('Not enough arguments');

  return {
    target: args[2],
    daily_exercises: args.slice(3),
  };
};

try {
  console.log(getExercises(parseCmdArguments(process.argv)));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: ';
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}
