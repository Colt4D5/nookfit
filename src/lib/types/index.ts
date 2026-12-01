import type { ChoiceQuestion, ChoiceResponse } from "@typesafe-ai/sdk";

export type JEVCriterion = string;
export type JEVCriteria = readonly JEVCriterion[];

export type JEVChoiceCriteria = Record<string, null>;
export type JEVChoiceQuestion = ChoiceQuestion<JEVChoiceCriteria>;
export type JEVChoiceAnswer = ChoiceResponse<JEVChoiceCriteria>;

export interface JEVClassificationInput {
	title: string;
	story: string;
	summary: string;
	genres: JEVCriteria;
	subgenres: JEVCriteria;
}

export interface JEVClassificationResult {
	genre: JEVChoiceAnswer;
	subgenre: JEVChoiceAnswer;
}