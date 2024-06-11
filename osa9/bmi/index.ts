import express, { Request } from 'express';

import { getBmi, BmiArguments } from './bmiCalculator';

const app = express();

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get(
  '/bmi',
  async (
    request: Request<unknown, unknown, unknown, BmiArguments>,
    response
  ) => {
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

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
