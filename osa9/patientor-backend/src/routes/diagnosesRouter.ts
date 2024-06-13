import express from 'express';
import diaryService from '../services/diagnoseService';

const router = express.Router();

router.get('/', (_req, res) => {
  res.send(diaryService.getDiagnoses());
});

router.post('/', (_req, res) => {
  res.send('Saving a diagnosis!');
});

export default router;
