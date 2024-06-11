import { tryCastNumber } from './utils';

interface BmiParameters {
  heightCm: number;
  weightKg: number;
}

const calculateBmi = ({ heightCm, weightKg }: BmiParameters): string => {
  if (heightCm <= 0 || weightKg <= 0)
    throw new Error('Please give valid parameters!');

  const heightM = heightCm / 100;
  const bmi = weightKg / heightM ** 2;

  //console.log(bmi)

  if (bmi < 16) return 'Underweight (Severe thinness)';
  if (bmi < 17) return 'Underweight (Moderate thinness)';
  if (bmi < 18.5) return 'Underweight (Mild thinness)';
  if (bmi < 25) return 'Normal (healthy weight)';
  if (bmi < 30) return 'Overweight (Pre-obese)';
  if (bmi < 35) return 'Obese (Class I)';
  if (bmi < 40) return 'Obese (Class II)';

  return 'Obese (Class III)';
};

const parseArguments = (args: string[]): BmiParameters => {
  if (args.length < 4) throw new Error('Not enough arguments');
  if (args.length > 4) throw new Error('Too many arguments');

  const heightCm = tryCastNumber(args[2]);
  if (heightCm === null) throw new Error('Provide a valid number for height!');
  const weightKg = tryCastNumber(args[3]);
  if (weightKg === null) throw new Error('Provide a valid number for weight!');

  return {
    heightCm,
    weightKg,
  };
};

try {
  console.log(calculateBmi(parseArguments(process.argv)));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: ';
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}
