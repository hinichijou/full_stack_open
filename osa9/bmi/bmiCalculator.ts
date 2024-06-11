const calculateBmi = (heightCm: number, weightKg: number) : string => {
  if(heightCm <= 0 || weightKg <= 0 )
    throw new Error('Please give valid parameters!');

  const heightM = heightCm / 100
  const bmi = weightKg / heightM ** 2

  //console.log(bmi)

  if(bmi < 16)
    return 'Underweight (Severe thinness)'
  if(bmi < 17)
    return 'Underweight (Moderate thinness)'
  if(bmi < 18.5)
    return 'Underweight (Mild thinness)'
  if(bmi < 25)
    return 'Normal (healthy weight)'
  if(bmi < 30)
    return 'Overweight (Pre-obese)'
  if(bmi < 35)
    return 'Obese (Class I)'
  if(bmi < 40)
    return 'Obese (Class II)'

  return 'Obese (Class III)'
}

try {
  console.log(calculateBmi(180, 74));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong: '
  if (error instanceof Error) {
    errorMessage += error.message;
  }
  console.log(errorMessage);
}