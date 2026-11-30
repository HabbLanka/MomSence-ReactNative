import type { QuestionSchema } from './api';

// Profile questions the app no longer asks, to keep the Risk Profile short
// (20 -> 15). The model still needs a value for every field, so each skipped
// question is sent with a fixed default instead:
//  - Education Level is sent as 'Unknown', a real category the model was
//    trained on (respondents who left it blank).
//  - The other four use the most common answer in the 800-respondent
//    training dataset (shares in the comments). That is an assumption, not
//    the user's real answer, so these four contribute a typical value to
//    the prediction rather than personal information.
export const SKIPPED_QUESTION_DEFAULTS: Record<string, string | number> = {
  'Education Level': 'Unknown',
  'Total children': 'One', // 65% of respondents
  'Number of household members': '2 to 5', // 66%
  'Number of the latest pregnancy': 1, // 56%
  'Pregnancy length': '9 months', // 55%
};

export const isSkippedQuestion = (key: string) => key in SKIPPED_QUESTION_DEFAULTS;

export const visibleQuestions = (questions: QuestionSchema[]) =>
  questions.filter(q => !isSkippedQuestion(q.key));
