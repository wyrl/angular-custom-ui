import { InputEnabled } from './interfaces';
import { Verdict } from './types';

export class Spyware {
  public name: InputEnabled;
  public verdict: Verdict;
  public analysis: InputEnabled;
  public screenshots: InputEnabled;
  public dataTypes: InputEnabled;
  public summary: InputEnabled;

  constructor() {
    this.name = { input: '', enabled: true };
    this.verdict = 'unknown';
    this.analysis = { input: '', enabled: true };
    this.screenshots = { input: '', enabled: true };
    this.dataTypes = { input: [] as string[], enabled: true };
    this.summary = { input: '', enabled: true };
  }

  public getName() {
    return this.name.enabled ? this.name.input : 'N/A';
  }

  public getVerdict(): String{
    return this.verdict.charAt(0).toUpperCase() + this.verdict.slice(1);
  }

  public getAnalysis() {
    return this.analysis.enabled ? this.analysis.input : 'N/A';
  }

  public getScreenshots() {
    return this.screenshots.enabled ? this.screenshots.input : 'N/A';
  }

  public getDataTypes() {
    return this.dataTypes.enabled ? this.dataTypes.input.join(', ') : 'N/A';
  }
  public getSummary() {
    return this.summary.enabled ? this.summary.input : 'N/A';
  }

  public toString(): string {
    return `Name: ${this.getName()}
Verdict: ${this.getVerdict()}
Analysis: ${this.getAnalysis()}
Screenshots: ${this.getScreenshots()}
Data Types: ${this.getDataTypes()}
Summary: ${this.getSummary()}`;
  }
}
