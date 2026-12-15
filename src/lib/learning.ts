export function checkCoefficient(value: string) {
  return value.trim() !== "" && Number(value) === 2;
}
export function checkPrecipitationAnswer(answer: string) {
  return answer === "A solid forms in solution";
}
