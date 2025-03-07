import {Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgForOf, NgIf} from "@angular/common";

export const TIMER_MAX = 30;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'maths-game';
  public initialNumber: number = 0;
  public multipliers: Array<number> = [2,4,8];
  public answer: number = 0;
  public answerGiven: boolean = false;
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
    this.initialNumber = Math.floor(Math.random() * (100 - 1 + 1) + 1);
    const randomIndex = Math.floor(Math.random() * (2 + 1));
    this.answer = this.initialNumber * this.multipliers[randomIndex];
  }

  public selectMultiplierAsAnswer(index: number): void {
    this.answerGiven = true;
    if (this.answer === this.multipliers[index] * this.initialNumber) {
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

  private moveToNextQuestion(): void {
    setTimeout(() => {
      if (!this.gameOver) {
        this.setNewQuestion();
      }

      this.answerGiven = false;
    }, 1500)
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

  public restartGame() : void {
    this.setNewQuestion();
    this.timeRemaining = TIMER_MAX;
    this.answerGiven = false;
    this.gameOver = false;
    this.score = 0;
  }
}
