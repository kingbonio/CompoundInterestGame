export class NumberGenerator {
  public static generateRandomInitialNumber(max: number, multiplier: number): number {
    return Math.floor(Math.random() * (max - 1 + 1) + 1) * multiplier;
  }

  public static generateRandomAnswersIndex(max: number): number {
    return Math.floor(Math.random() * (max + 1))
  }
}
