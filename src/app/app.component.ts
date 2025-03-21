import {Component, computed, effect, EffectRef, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {NumberGenerator} from "./helpers/number-generator";
import {Calculations} from "./helpers/calculations";

export const MAX_INDEX: number = 2;
export const NEXT_QUESTION_DELAY: number = 1500;
export const TIMER_MAX: number = 30;
export const ANSWER_OPTIONS: Array<number> = [2,3,4];
export const TERMS_IN_YEARS: Array<number> = [10, 20, 30];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, NgIf, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  public initialNumber: WritableSignal<number> = signal(0);
  public selectedTerm: WritableSignal<number> = signal(TERMS_IN_YEARS[0]);
  public optionsIndex: WritableSignal<number> = signal(NumberGenerator.generateRandomAnswersIndex(MAX_INDEX));
  public answer: Signal<number> = computed(() =>  Calculations.calculateCompoundInterest(this.initialNumber(), this.percentages[this.optionsIndex()], this.selectedTerm()));
  // public logger: EffectRef = effect(() => console.log("Initial number has been updated", this.initialNumber()));
  // public logger2: EffectRef = effect(() => console.log("Compound interest over 20 years at 4% is ", Calculations.calculateCompoundInterest(this.initialNumber(), 4, this.term())));

  public percentages: Array<number> = ANSWER_OPTIONS;
  public termsInYears: Array<number> = TERMS_IN_YEARS;

  public answerGiven: boolean = false;
  public awaitingTurn: boolean = false;
  public lastAnswerCorrect: boolean = false;
  public score: number = 0;
  public highScore: number = 0;
  public timeRemaining: number = TIMER_MAX;
  public gameOver: boolean = false;

  public ngOnInit(): void {
    this.setNewQuestion();
    this.startCounter();
  }

  public setNewQuestion(): void {
    this.setInitialNumber();
  }

  public selectPercentageAsAnswer(index: number): void {
    this.answerGiven = true;
    if (this.isAnswerCorrect(index)) {
      this.score++;

      if (this.score > this.highScore) {
        this.highScore++;
      }

      this.lastAnswerCorrect = true;
    } else {
      this.lastAnswerCorrect = false;
    }

    this.moveToNextQuestion();
  }

  public restartGame() : void {
    this.setNewQuestion();
    this.timeRemaining = TIMER_MAX;
    this.answerGiven = false;
    this.gameOver = false;
    this.score = 0;
  }

  private setInitialNumber(): void {
    let newInitialNumber: number;

    do {
      newInitialNumber = NumberGenerator.generateRandomInitialNumber(3, 1000);
    } while (this.initialNumber() === newInitialNumber);

    this.initialNumber.set(newInitialNumber);
    this.optionsIndex.set(NumberGenerator.generateRandomAnswersIndex(MAX_INDEX))
  }

  private isAnswerCorrect(answerIndex: number): boolean {
    return this.answer() === Calculations.calculateCompoundInterest(this.initialNumber(), this.percentages[answerIndex], this.selectedTerm());
  }

  public setTermInYears(index: number): void {
    this.selectedTerm.set(TERMS_IN_YEARS[index]);
  }

  private moveToNextQuestion(): void {
    this.awaitingTurn = true;

    setTimeout(() => {
      if (!this.gameOver) {
        this.setNewQuestion();
      }

      this.awaitingTurn = false;
      this.answerGiven = false;
    }, NEXT_QUESTION_DELAY);
  }

  private startCounter(): void {
    setInterval(() => {
      if (this.timeRemaining > 0) {
        this.timeRemaining--;
      } else {
        this.gameOver = true;
      }
    }, 1000)
  }
}
