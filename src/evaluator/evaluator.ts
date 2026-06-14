export function evaluateAnswer(correctAnswer: string, userAnswer: string): boolean {
  return correctAnswer.trim().toLowerCase() === userAnswer.trim().toLowerCase();
}
