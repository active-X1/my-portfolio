import type { Review } from "@/types";

/**
 * Optional hand-curated reviews from people I have actually worked with.
 * Reviews submitted through the site live in Supabase (see supabase/schema.sql).
 *
 * `rating` is optional on purpose: leave it out when the person did not give a star rating,
 * so none is invented. Reviews without a rating are not counted in the rating summary.
 * The `id` is also the key that likes and comments are stored under, so never change it once published.
 */
export const staticReviews: Review[] = [
  {
    id: "courage-scottyhub-homehub",
    name: "Courage Maposa",
    role: "Founder",
    // Courage gave 4.5 out of 5 stars.
    rating: 4.5,
    organization: "ScottyHub",
    message:
      "Working with Cyrus on HomeHub was an impressive experience. He took my ideas and vision and transformed them into something far beyond what I initially expected. The final product was genuinely impressive, and I was surprised by how well he brought the concept to life. He understood what I wanted to build and translated that imagination into a working platform. I\u2019m really pleased with the outcome.",
    // Courage's feedback was given in conversation. This is a polished write-up of it, not a word-for-word quote.
    note: "Written up from Courage\u2019s feedback after we built HomeHub together.",
    // Date this review was added to the site.
    date: "2026-11-28",
    projectSlug: "homehub",
  },
];
