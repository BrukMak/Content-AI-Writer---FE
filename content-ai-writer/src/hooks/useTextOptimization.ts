import { useCallback, useMemo, useState } from 'react';
import OpenAI from 'openai';

export function useTextOptimization() {
  const [optimizedText, setOptimizedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const openai = useMemo(() => {
    return new OpenAI({
      apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
      baseURL: process.env.NEXT_PUBLIC_OPENAI_BASE_URL,
      dangerouslyAllowBrowser: true,
    });
  }, []);

  const optimize = useCallback(
    async (inputText: string) => {
      if (!inputText.trim()) {
        setError('Please enter some text to optimize');
        return '';
      }

      setIsLoading(true);
      setError('');
      setOptimizedText('');

      try {
        const completion = await openai.chat.completions.create({
          model: 'zee/gemini-2.0-flash',
          messages: [
            {
              role: 'system',
              content:
                `You are an expert SEO content optimizer. Your task is to optimize the given text for search engines while maintaining readability and the original meaning.\n\nPlease optimize the text by:\n1. Improving keyword density and placement\n2. Enhancing readability and flow\n3. Adding semantic keywords and related terms\n4. Improving meta descriptions if applicable\n5. Optimizing headings and structure\n6. Ensuring proper keyword distribution\n7. Making it more engaging for readers\n8. Using markdown formatting (**bold**, *italic*, ### headings, etc.) to enhance structure and readability\n\nUse markdown formatting to:\n- Make important keywords **bold**\n- Emphasize key points with *italics*\n- Structure content with proper ### headings\n- Create lists when appropriate\n- Enhance overall visual hierarchy\n\nReturn ONLY the optimized text with markdown formatting, without any explanations, prefixes, or additional commentary.`,
            },
            { role: 'user', content: `Please optimize this text for SEO:\n\n${inputText}` },
          ],
          temperature: 0.7,
          max_tokens: 2000,
        });

        const result = completion.choices[0]?.message?.content || '';
        const trimmed = result.trim();
        setOptimizedText(trimmed);
        return trimmed;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to optimize text. Please try again.';
        setError(message);
        return '';
      } finally {
        setIsLoading(false);
      }
    },
    [openai]
  );

  return { optimizedText, setOptimizedText, isLoading, error, setError, optimize };
}


