const MAX_RESUME_CONTEXT_LENGTH = 5000;
const MAX_MATCHED_SNIPPETS = 6;

let resumeTextCache = new Map<string, Promise<string>>();
let pdfJsLoader: Promise<typeof import('pdfjs-dist')> | null = null;

const normalizeWhitespace = (value: string): string => value.replace(/\s+/g, ' ').trim();

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const extractSearchTerms = (message: string): string[] => {
  const stopWords = new Set([
    'about',
    'what',
    'which',
    'where',
    'when',
    'that',
    'with',
    'from',
    'this',
    'have',
    'your',
    'worked',
    'work',
    'know',
    'want',
    'tell',
    'more',
    'into',
    'their',
    'they',
    'them',
    'user'
  ]);

  return Array.from(
    new Set(
      message
        .toLowerCase()
        .match(/[a-z0-9.+#-]{3,}/g)
        ?.filter((term) => !stopWords.has(term)) ?? []
    )
  ).slice(0, 8);
};

const extractRelevantResumeContext = (resumeText: string, userMessage: string): string => {
  const normalizedResumeText = normalizeWhitespace(resumeText);

  if (!normalizedResumeText) {
    return '';
  }

  const searchTerms = extractSearchTerms(userMessage);

  if (!searchTerms.length) {
    return normalizedResumeText.slice(0, MAX_RESUME_CONTEXT_LENGTH);
  }

  const snippets = searchTerms.flatMap((term) => {
    const pattern = new RegExp(`[^.!?\\n]*\\b${escapeRegExp(term)}\\b[^.!?\\n]*[.!?]?`, 'gi');
    const matches = normalizedResumeText.match(pattern) ?? [];

    return matches.map(normalizeWhitespace).filter(Boolean);
  });

  const uniqueSnippets = Array.from(new Set(snippets)).slice(0, MAX_MATCHED_SNIPPETS);

  if (!uniqueSnippets.length) {
    return normalizedResumeText.slice(0, MAX_RESUME_CONTEXT_LENGTH);
  }

  const joinedSnippets = uniqueSnippets.join(' ');

  return joinedSnippets.length > MAX_RESUME_CONTEXT_LENGTH
    ? joinedSnippets.slice(0, MAX_RESUME_CONTEXT_LENGTH)
    : joinedSnippets;
};

const extractPdfText = async (cvDownloadPath: string): Promise<string> => {
  if (!pdfJsLoader) {
    pdfJsLoader = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    ]).then(([pdfjsLib, workerModule]) => {
      pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;
      return pdfjsLib;
    });
  }

  const pdfjsLib = await pdfJsLoader;
  const response = await fetch(cvDownloadPath);

  if (!response.ok) {
    throw new Error(`Failed to load resume PDF from ${cvDownloadPath}.`);
  }

  const buffer = await response.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer) }).promise;
  const pages: string[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');

    pages.push(normalizeWhitespace(pageText));
  }

  return pages.filter(Boolean).join('\n');
};

export const getResumeText = async (cvDownloadPath: string): Promise<string> => {
  const cached = resumeTextCache.get(cvDownloadPath);

  if (cached) {
    return cached;
  }

  const pendingText = extractPdfText(cvDownloadPath).catch((error: unknown) => {
    resumeTextCache.delete(cvDownloadPath);
    throw error;
  });

  resumeTextCache.set(cvDownloadPath, pendingText);

  return pendingText;
};

export const getResumePromptContext = async (
  cvDownloadPath: string,
  userMessage: string
): Promise<string> => {
  const resumeText = await getResumeText(cvDownloadPath);
  return extractRelevantResumeContext(resumeText, userMessage);
};
