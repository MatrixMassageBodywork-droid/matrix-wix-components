import { locations } from '@wix/gbp';
import { auth } from '@wix/essentials';
import { Permissions, webMethod } from 'wix-web-module';

// Fixed, already-connected Matrix profile. No caller can select a location,
// cursor, endpoint, sorting rule, credential, reply action or cache bypass.
const MATRIX_LOCATION_ID = '18315870172772937410';
const GOOGLE_PROFILE_URL = 'https://maps.google.com/maps?cid=13922054554836148682';
const CACHE_TTL_SECONDS = 86400;
const PAGE_SIZE = 50;
const MAX_PAGES = 20;
const MAX_EXCERPT_WORDS = 25;

function excerptFromComment(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  const words = Array.from(text.matchAll(/\S+/g));
  if (words.length <= MAX_EXCERPT_WORDS) {
    return { excerpt: text, isExcerpt: false };
  }

  const lastWord = words[MAX_EXCERPT_WORDS - 1];
  const prefix = text.slice(0, lastWord.index + lastWord[0].length);
  // Prefer a complete sentence within the limit. Preserve its original text;
  // the renderer adds a visible Excerpt label, not a fabricated continuation.
  const ends = Array.from(prefix.matchAll(/[.!?…](?:["'”’\])]+)?(?=\s|$)/g));
  const sentence = ends.length ? ends[ends.length - 1] : null;
  const excerpt = sentence
    ? prefix.slice(0, sentence.index + sentence[0].length)
    : prefix;
  return { excerpt, isExcerpt: true };
}

function publicCard(review) {
  if (!review || !Number.isInteger(review.starRating)
      || review.starRating < 1 || review.starRating > 5) {
    throw new Error('INVALID_REVIEW');
  }
  const { excerpt, isExcerpt } = excerptFromComment(review.comment);
  const author = review.anonymousReviewer === true
    ? 'Google reviewer'
    : (typeof review.reviewerDisplayName === 'string' && review.reviewerDisplayName.trim()
      ? review.reviewerDisplayName
      : 'Google reviewer');
  return {
    author,
    rating: review.starRating,
    excerpt,
    isExcerpt,
    ratingOnly: excerpt.length === 0,
    date: typeof review.createTime === 'string' ? review.createTime : null,
    sourceUrl: GOOGLE_PROFILE_URL,
  };
}

async function readMatrixReviewCards() {
  const listReviews = auth.elevate(locations.listReviews);
  const cards = [];
  // Opaque IDs are used transiently to deduplicate pages and are never returned.
  const seenIds = new Set();
  const seenCursors = new Set();
  let cursor;
  let metrics;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const response = await listReviews(MATRIX_LOCATION_ID, {
      orderBy: 'NEWEST',
      paging: { limit: PAGE_SIZE, ...(cursor ? { cursor } : {}) },
    });
    if (!response || !Array.isArray(response.reviews)
        || typeof response.pagingMetadata?.hasNext !== 'boolean') {
      throw new Error('INVALID_REVIEW_RESPONSE');
    }
    if (!metrics) metrics = response.metrics;
    for (const review of response.reviews) {
      if (typeof review.reviewId !== 'string' || !review.reviewId) {
        throw new Error('MISSING_REVIEW_ID');
      }
      if (seenIds.has(review.reviewId)) continue;
      seenIds.add(review.reviewId);
      cards.push(publicCard(review));
    }

    if (!response.pagingMetadata.hasNext) {
      const averageRating = metrics?.averageRating;
      const totalReviewCount = metrics?.totalReviewCount;
      if (!Number.isFinite(averageRating) || averageRating < 0 || averageRating > 5
          || !Number.isInteger(totalReviewCount) || totalReviewCount < cards.length) {
        throw new Error('INVALID_REVIEW_METRICS');
      }
      const fetchedAt = new Date();
      return {
        schemaVersion: 1,
        sourceLabel: 'Google',
        sourceUrl: GOOGLE_PROFILE_URL,
        fetchedAt: fetchedAt.toISOString(),
        expiresAt: new Date(fetchedAt.getTime() + CACHE_TTL_SECONDS * 1000).toISOString(),
        averageRating,
        totalReviewCount,
        reviews: cards,
      };
    }

    const next = response.pagingMetadata.cursors?.next;
    if (typeof next !== 'string' || !next || seenCursors.has(next)) {
      throw new Error('INVALID_REVIEW_PAGING');
    }
    seenCursors.add(next);
    cursor = next;
  }
  throw new Error('REVIEW_PAGE_LIMIT');
}

// Only the projected public fields above are cached. Raw Google responses,
// review IDs, replies and connection/account data never enter this cache.
export const getGoogleReviewCards = webMethod(
  Permissions.Anyone,
  async function () {
    if (arguments.length !== 0) throw new Error('This method takes no arguments.');
    try {
      return await readMatrixReviewCards();
    } catch (_) {
      // No upstream payload or credential is logged or exposed to a visitor.
      throw new Error('Google reviews are temporarily unavailable.');
    }
  },
  { cache: { tags: ['matrix-home-google-review-cards-v1'], ttl: CACHE_TTL_SECONDS } },
);
