/**
 * @file src/seo/config/courseSchemaData.ts
 * @description Editable business data for Schema.org Course offers and instances.
 *
 * TODO: REPLACE ALL MOCK VALUES BELOW WITH REAL CMS/BUSINESS DATA.
 * The values are intentionally centralized in this file so they can be updated
 * without touching the schema generation logic. Do not rely on the current
 * prices or dates for marketing/legal purposes until they are verified.
 */

import { COURSE_FEES_INR } from "@/constants/courseFees";
import type { CourseInstance, CourseOffer } from "./schemaExamples";

export interface CourseSchemaData {
  offer: CourseOffer;
  courseInstance: CourseInstance;
}

export const courseSchemaData: Record<string, CourseSchemaData> = {
  // TODO: Add the real CFE course price and batch dates.
  "/cfe-curriculum": {
    offer: {
      price: COURSE_FEES_INR.cfe,
      priceCurrency: "INR",
      category: "Paid",
      url: "https://aia.in.net/enroll-now",
    },
    courseInstance: {
      courseMode: "online",
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      courseWorkload: "PT60H",
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 12,
        duration: "PT2H",
      },
    },
  },

  // TODO: Add the real CIA course price and batch dates.
  "/cia-curriculum": {
    offer: {
      price: COURSE_FEES_INR.cia,
      priceCurrency: "INR",
      category: "Paid",
      url: "https://aia.in.net/enroll-now",
    },
    courseInstance: {
      courseMode: "online",
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      courseWorkload: "PT80H",
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 16,
        duration: "PT2H",
      },
    },
  },

  // TODO: Add the real CIA Challenge course price and batch dates.
  "/cia-challenge-curriculum": {
    offer: {
      price: COURSE_FEES_INR.ciaChallenge,
      priceCurrency: "INR",
      category: "Paid",
      url: "https://aia.in.net/enroll-now",
    },
    courseInstance: {
      courseMode: "online",
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      courseWorkload: "PT40H",
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 8,
        duration: "PT2H",
      },
    },
  },

  // TODO: Add the real CAMS course price and batch dates.
  "/cams": {
    offer: {
      price: COURSE_FEES_INR.cams,
      priceCurrency: "INR",
      category: "Paid",
      url: "https://aia.in.net/enroll-now",
    },
    courseInstance: {
      courseMode: "online",
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      courseWorkload: "PT50H",
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 10,
        duration: "PT2H",
      },
    },
  },

  // TODO: Add the real CISA course price and batch dates.
  "/cisa": {
    offer: {
      price: COURSE_FEES_INR.cisa,
      priceCurrency: "INR",
      category: "Paid",
      url: "https://aia.in.net/enroll-now",
    },
    courseInstance: {
      courseMode: "online",
      startDate: "2026-12-01",
      endDate: "2027-02-28",
      courseWorkload: "PT60H",
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "Weekly",
        repeatCount: 12,
        duration: "PT2H",
      },
    },
  },
};
