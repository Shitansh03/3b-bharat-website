import { request } from "./api";

/**
 * Presentation Service
 * Handles API calls for the "Our Approach" / Presentation module
 */

/**
 * Fetch active presentation with its slides and documents
 * GET /server/presentation/active (or ?wph_id=:wphId)
 * 
 * @param {number|string} [wphId] - Optional presentation ID
 * @returns {Promise<Object>} Presentation payload containing header, slides, and documents
 */
export const getActivePresentation = async (wphId = null) => {
  const query = wphId ? `?wph_id=${encodeURIComponent(wphId)}` : "";
  return request(`/presentation/active${query}`, {
    method: "GET",
  });
};

/**
 * Fetch presentation by ID
 * GET /server/presentation/:wphId
 * 
 * @param {number|string} wphId - Presentation ID
 * @returns {Promise<Object>}
 */
export const getPresentationById = async (wphId) => {
  return request(`/presentation/${encodeURIComponent(wphId)}`, {
    method: "GET",
  });
};

/**
 * Fetch list of all active presentation IDs currently published in the database
 * GET /server/presentation/active-ids
 * @returns {Promise<Object>} { activeIds: number[] }
 */
export const getActivePresentationIds = async () => {
  return request("/presentation/active-ids", {
    method: "GET",
  });
};

/**
 * Fetch active presentation category cards
 * GET /server/presentation/cards?type=1&domain=road (or ?domain=bridge, ?type=2)
 * @param {number|string} type - 1 for Technical, 2 for Marketing (formerly Non-Technical)
 * @param {string|null} [domain] - Optional domain sub-category (e.g. "road", "bridge")
 * @returns {Promise<Object>} { cards: Array, count: number }
 */
export const getCategoryCards = async (type = 1, domain = null) => {
  const params = new URLSearchParams({ type: String(type) });
  if (domain) {
    params.set("domain", domain);
  }
  return request(`/presentation/cards?${params.toString()}`, {
    method: "GET",
  });
};
