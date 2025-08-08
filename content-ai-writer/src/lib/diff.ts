import * as Diff from 'diff';
import { DiffPart } from '@/types/optimization';
import { stripMarkdown, wrapPlainText } from './markdown';

export function createStyledComparison(original: string, optimized: string) {
  const originalClean = stripMarkdown(original);
  const optimizedClean = stripMarkdown(optimized);

  const wordDiff = Diff.diffWords(originalClean, optimizedClean, { ignoreCase: false });

  const createPlainTextComparison = (diffParts: Diff.Change[], isOriginal: boolean) => {
    let result = '';
    diffParts.forEach((part: DiffPart) => {
      if (part.added && isOriginal) return;
      if (part.removed && !isOriginal) return;
      if (part.added && !isOriginal) {
        result += `<span class="added-word bg-green-900/40 text-green-200 px-1 py-0.5 rounded border border-green-600/30">${part.value}</span>`;
      } else if (part.removed && isOriginal) {
        result += `<span class="removed-word bg-red-900/40 text-red-200 px-1 py-0.5 rounded border border-red-600/30 line-through">${part.value}</span>`;
      } else {
        result += part.value;
      }
    });
    return result;
  };

  const originalPlainHighlighted = createPlainTextComparison(wordDiff, true);
  const optimizedPlainHighlighted = createPlainTextComparison(wordDiff, false);

  return {
    original: wrapPlainText(originalPlainHighlighted),
    optimized: wrapPlainText(optimizedPlainHighlighted),
  };
}


