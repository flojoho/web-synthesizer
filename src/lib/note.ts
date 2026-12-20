import { OscillatorNote } from './oscillatorNote.js';
import type { Timbre } from './timbre.svelte.js';

const gainBalanceFactors: Record<OscillatorType, number> = {
  square: 1,
  sawtooth: 1.5,
  triangle: 2.5,
  sine: 2,
  custom: 1
};

interface INote {
  start: () => void;
  stop: () => void;
  changePitch: (offset: number) => void;
}

export class Note {
  private noteNumber;
  private note: INote;
  
  constructor(noteNumber: number, timbre: Timbre) {
    switch(timbre) {
      case 'sawtooth':
        this.note = new OscillatorNote(noteNumber, 'sawtooth');
        break;
      case 'sine':
        this.note = new OscillatorNote(noteNumber, 'sine');
        break;
      case 'square':
        this.note = new OscillatorNote(noteNumber, 'square');
        break;
      case 'triangle':
        this.note = new OscillatorNote(noteNumber, 'triangle');
        break;
    }
    
    this.noteNumber = noteNumber;
  }

  public start() {
    this.note.start();
  }

  public stop() {
    this.note.stop();
  }

  public changePitch(offset: number) {
    this.note.changePitch(offset);
  }
}

const frequencyFromNoteNumber = (noteNumber: number) => {
  return 440 * 2**(noteNumber / 12);
}
