import { choice, TypeSafeClient } from "@typesafe-ai/sdk";
import { TYPESAFE_API_KEY } from "$app/env/private";
import type {
	JEVChoiceQuestion,
	JEVClassificationInput,
	JEVClassificationResult,
	JEVCriteria
} from "#lib/types/index.ts";

export const formulateQuestion = (
	text: string,
	criteria: JEVCriteria
): JEVChoiceQuestion =>
  choice(
    text,
    Object.fromEntries(criteria.map((c) => [c, null]))
  );

export const classifyChapter = async ({
	title,
	story,
	summary,
	genres,
	subgenres
}: JEVClassificationInput): Promise<JEVClassificationResult> => {
  if (!TYPESAFE_API_KEY) {
    throw new Error("TYPESAFE_API_KEY is not configured.");
  }

  const client = new TypeSafeClient({ apiKey: TYPESAFE_API_KEY });

  const response = await client.systemOne({
    state: {
      title,
      story,
      summary
    },
    questions: {
      genre: formulateQuestion(
        "What genre does this story primarily fit into?",
        genres
      ),
      subgenre: formulateQuestion(
        "What subgenre does this story primarily fit into?",
        subgenres
      )
    }
  });

  return response.answers;
};