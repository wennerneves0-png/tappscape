
export enum GameStatus {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER',
  ACHIEVEMENTS = 'ACHIEVEMENTS'
}

export enum GameMode {
  PRINCIPIANTE = 'PRINCIPIANTE',
  CAOTICO = 'CAOTICO',
  EXPERT = 'EXPERT'
}

export interface Position {
  x: number;
  y: number;
}

export interface ButtonState {
  id: number;
  position: Position;
  isCorrect: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockedAt: number;
  score: number;
}
