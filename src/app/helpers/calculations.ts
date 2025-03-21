export class Calculations {
  public static calculatePercentage(number: number, percentage: number): number {
    return 1;
  }

  public static calculateCompoundInterest(startingAmount: number, percentage: number, termInYears: number): number {
    // const answer = P * (1 + (R / 100)) ** t;

    return parseInt((startingAmount * ((1 + (percentage / 100)) ** termInYears)).toFixed(2));
  }
}
