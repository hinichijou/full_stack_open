import { tryCastNumber } from './utils';

interface BmiParameters {
  heightCm: number;
  weightKg: number;
}

export interface BmiArguments {
  height: string;
  weight: string;
}

const calculateBmi = ({ heightCm, weightKg }: BmiParameters): string => {
  if (heightCm <= 0 || weightKg <= 0)
    throw new Error(
      'malformatted parameters. Height and weight need to be larger than zero!'
    );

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

const getBmiParameters = (height: string, weight: string): BmiParameters => {
  const heightCm = tryCastNumber(height);
  if (heightCm === null)
    throw new Error(
      'malformatted parameters. Provide a valid number for height!'
    );
  const weightKg = tryCastNumber(weight);
  if (weightKg === null)
    throw new Error(
      'malformatted parameters. Provide a valid number for weight!'
    );

  return {
    heightCm,
    weightKg,
  };
};

export const getBmi = ({ height, weight }: BmiArguments) => {
  return calculateBmi(getBmiParameters(height, weight));
};
