/** Correct the retired short SEC URL still stored in the original Sanity article. */
export function resolveSourceUrl(url: string): string {
  return url === 'https://www.sec.gov/newsroom/press-releases/2026-73'
    ? 'https://www.sec.gov/newsroom/press-releases/2026-73-sec-charges-private-fund-adviser-adit-ventures-management-its-ceo-affiliated-general-partners'
    : url
}
