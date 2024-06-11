import { getBmi, BmiArguments } from './bmiCalculator';

const parseCmdArguments = (args: string[]): BmiArguments => {
  if (args.length < 4) throw new Error('Not enough arguments');
  if (args.length > 4) throw new Error('Too many arguments');

  return {
    height: args[2],
    weight: args[3],
  };
};

try {
  console.log(getBmi(parseCmdArguments(process.argv)));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: ';
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}
