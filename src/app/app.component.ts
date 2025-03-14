import {Component, computed, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgForOf, NgIf} from "@angular/common";

export const NEXT_QUESTION_DELAY = 100;
export const TIMER_MAX = 30;
export const ANSWER_OPTIONS: Array<number> = [2,4,8];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  public initialNumber: WritableSignal<number> = signal(0);
  public answer: Signal<number> = computed(() =>  this.getAnswer(this.initialNumber(), this.percentages[Math.floor(Math.random() * (2 + 1))]));

  public percentages: Array<number> = ANSWER_OPTIONS;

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
    let newInitialNumber: number = 0;

    do {
      newInitialNumber = Math.floor(Math.random() * (10 - 1 + 1) + 1) * 10;
    } while (this.initialNumber() === newInitialNumber);

    this.initialNumber.set(newInitialNumber);
  }

  private isAnswerCorrect(answerIndex: number): boolean {
    return this.answer() === this.getAnswer(this.initialNumber(), this.percentages[answerIndex]);
  }
  private getAnswer(initialNumber: number, percentage: number): number {
    return initialNumber + ((this.initialNumber() / 100) *  percentage);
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
