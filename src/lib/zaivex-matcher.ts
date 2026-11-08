import {
  ZAIVEX_KNOWLEDGE,
  KnowledgeEntry,
  validateKnowledgeBase,
} from "../data/zaivex-knowledge";

export interface MatchResult {
  entry: KnowledgeEntry | null;
  confidence: "high" | "medium" | "low";
  score: number;
  suggestions: KnowledgeEntry[];
}

/**
 * Normalizes text for robust matching:
 * - lowercase
 * - remove punctuation
 * - collapse whitespace
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tokenizes text into significant keywords, removing ultra-common stop words.
 */
const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "in", "on", "at", "to", "for", "of", "with", "by", "about", "as",
  "into", "through", "during", "before", "after", "above", "below",
  "from", "up", "down", "in", "out", "over", "under", "again", "further",
  "then", "once", "here", "there", "when", "where", "why", "how", "all",
  "any", "both", "each", "few", "more", "most", "other", "some", "such",
  "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very",
  "can", "will", "just", "should", "now", "i", "me", "my", "myself", "we",
  "our", "ours", "ourselves", "you", "your", "yours", "he", "him", "his",
  "himself", "she", "her", "hers", "herself", "it", "its", "itself", "they",
  "them", "their", "theirs", "do", "does", "did", "doing", "would", "could",
  "tell", "give", "show", "please", "want", "know", "information"
]);

export function tokenize(text: string): string[] {
  const norm = normalizeText(text);
  if (!norm) return [];
  return norm
    .split(" ")
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

/**
 * Computes Levenshtein edit distance between two strings.
 */
function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

/**
 * Fuzzy similarity ratio between 0 and 1.
 */
function fuzzyRatio(a: string, b: string): number {
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  const dist = levenshtein(a, b);
  return 1 - dist / maxLen;
}

/**
 * Core matching function that scores a query against a KnowledgeEntry.
 */
export function scoreEntry(query: string, entry: KnowledgeEntry): number {
  const normQuery = normalizeText(query);
  const normQuestion = normalizeText(entry.question);

  if (!normQuery) return 0;

  // 1. Exact match bonus
  if (normQuery === normQuestion) {
    return 100;
  }

  // 2. Query contains full question or question contains full query
  if (normQuestion.includes(normQuery) && normQuery.length > 5) {
    return 85 + (normQuery.length / normQuestion.length) * 10;
  }
  if (normQuery.includes(normQuestion)) {
    return 90;
  }

  let score = 0;
  const queryTokens = tokenize(query);

  // 3. Synonym / Alternative phrase matches
  for (const syn of entry.synonyms) {
    const normSyn = normalizeText(syn);
    if (normQuery === normSyn) {
      return 95;
    }
    if (normQuery.includes(normSyn) && normSyn.length > 4) {
      score = Math.max(score, 82);
    }
    if (fuzzyRatio(normQuery, normSyn) > 0.82) {
      score = Math.max(score, 78);
    }
  }

  // 4. Keyword matches
  if (queryTokens.length > 0) {
    let matchedKeywords = 0;
    const entryKeywordsNorm = entry.keywords.map(normalizeText);

    for (const token of queryTokens) {
      for (const kw of entryKeywordsNorm) {
        if (kw === token) {
          matchedKeywords += 1;
          break;
        } else if (kw.includes(token) || token.includes(kw)) {
          matchedKeywords += 0.75;
          break;
        } else if (token.length > 4 && kw.length > 4 && fuzzyRatio(token, kw) > 0.8) {
          matchedKeywords += 0.6;
          break;
        }
      }
    }

    const keywordRatio = matchedKeywords / Math.max(queryTokens.length, 1);
    score += keywordRatio * 55;
  }

  // 5. Question token overlap
  const questionTokens = tokenize(entry.question);
  if (queryTokens.length > 0 && questionTokens.length > 0) {
    let qMatches = 0;
    for (const qTok of queryTokens) {
      if (questionTokens.some((tok) => tok === qTok || fuzzyRatio(tok, qTok) > 0.85)) {
        qMatches++;
      }
    }
    const qRatio = qMatches / queryTokens.length;
    score += qRatio * 35;
  }

  // 6. Direct category boost if user mentioned the category keywords
  const normCategory = normalizeText(entry.category);
  if (normQuery.includes("medmaster") && entry.category === "MEDMASTER AI") {
    score += 15;
  }
  if (normQuery.includes("arven") && entry.category === "ARVÉN") {
    score += 15;
  }
  if (normQuery.includes("umbralea") && entry.category === "SOCIAL UMBRALEA") {
    score += 15;
  }
  if (normQuery.includes("shopify") && entry.category === "SHOPIFY AND ECOMMERCE") {
    score += 15;
  }
  if ((normQuery.includes("contact") || normQuery.includes("email") || normQuery.includes("linkedin")) && entry.category === "CONTACT AND SOCIAL MEDIA") {
    score += 12;
  }

  return Math.min(score, 100);
}

/**
 * Intelligent question matching engine.
 * High confidence: >= 60
 * Medium confidence: 35 - 59 (presents top 2-3 suggestions)
 * Low confidence: < 35 (unknown question fallback)
 */
export function matchQuestion(query: string): MatchResult {
  const norm = normalizeText(query);
  if (!norm) {
    return {
      entry: null,
      confidence: "low",
      score: 0,
      suggestions: ZAIVEX_KNOWLEDGE.slice(0, 3),
    };
  }

  // Rank all entries
  const scored = ZAIVEX_KNOWLEDGE.map((entry) => ({
    entry,
    score: scoreEntry(query, entry),
  })).sort((a, b) => b.score - a.score);

  const topMatch = scored[0];
  const topSuggestions = scored.slice(0, 3).map((s) => s.entry);

  if (topMatch && topMatch.score >= 58) {
    return {
      entry: topMatch.entry,
      confidence: "high",
      score: topMatch.score,
      suggestions: getRelatedEntries(topMatch.entry),
    };
  }

  if (topMatch && topMatch.score >= 32) {
    return {
      entry: topMatch.entry,
      confidence: "medium",
      score: topMatch.score,
      suggestions: topSuggestions,
    };
  }

  return {
    entry: null,
    confidence: "low",
    score: topMatch ? topMatch.score : 0,
    suggestions: [
      getEntryById("about-01")!,
      getEntryById("services-01")!,
      getEntryById("contact-01")!,
    ].filter(Boolean),
  };
}

/**
 * Retrieves full KnowledgeEntry by ID.
 */
export function getEntryById(id: string): KnowledgeEntry | undefined {
  return ZAIVEX_KNOWLEDGE.find((item) => item.id === id);
}

/**
 * Retrieves related entries based on an entry's relatedQuestions IDs.
 */
export function getRelatedEntries(entry: KnowledgeEntry): KnowledgeEntry[] {
  return entry.relatedQuestions
    .map((id) => getEntryById(id))
    .filter((e): e is KnowledgeEntry => Boolean(e))
    .slice(0, 3);
}

export { validateKnowledgeBase };
