/**
 * api.js — Centralized API utility for Smart Study Buddy
 */

// In local dev, Vite's proxy rewrites '/api' → 'http://localhost:5000/api'.
// In production (Vercel), set VITE_API_URL to your Render backend URL.
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

/**
 * Generate study material from the backend
 * @param {{ class: string, subject: string, topic: string }} payload
 * @returns {Promise<object>} study material data
 */
export async function generateStudyMaterial(payload) {
  const response = await fetch(`${BASE_URL}/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || 'Failed to generate study material. Please try again.');
  }

  return json.data;
}
