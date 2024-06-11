import express, { Request } from 'express';

import { getBmi, BmiArguments } from './bmiCalculator';
import { getExercises, ExerciseArguments } from './exerciseCalculator';

const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get(
  '/bmi',
  (request: Request<unknown, unknown, unknown, BmiArguments>, response) => {
    if (request.query.weight && request.query.height) {
      try {
        const bmi = getBmi(request.query);
        response.json({
          weight: request.query.weight,
          height: request.query.height,
          bmi,
        });
      } catch (error: unknown) {
        if (error instanceof Error) {
          response.status(400).json({ error: error.message });
        }
      }
    } else
      response.status(400).json({
        error:
          'The request needs the "height" and "weight" parameters, example: /bmi?height=180&weight=72',
      });
  }
);

app.post(
  '/exercises',
  (
    request: Request<unknown, unknown, ExerciseArguments, unknown>,
    response
  ) => {
    const body = request.body;
    if (body.daily_exercises && body.target) {
      try {
        const exercises = getExercises(request.body);
        response.json({
          exercises,
        });
      } catch (error: unknown) {
        if (error instanceof Error) {
          response.status(400).json({ error: error.message });
        }
      }
    } else
      response.status(400).json({
        error:
          'parameters missing. Request body needs to have the parameters "daily_exercises" and "target"',
      });
  }
);

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
