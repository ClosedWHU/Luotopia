import { DEEPLINK_ORIGIN } from "./site.mjs";

export const OPEN_DATA_ORIGIN = "https://data.whu.sb";
export const OPEN_DATA_V1_BASE = `${OPEN_DATA_ORIGIN}/v1`;
export const OPEN_DATA_DOCS_URL = `${OPEN_DATA_ORIGIN}/docs`;
export const OPEN_DATA_OPENAPI_URL = `${OPEN_DATA_ORIGIN}/openapi.json`;
export const OPEN_DATA_APP_KEY_DEEPLINK = `${DEEPLINK_ORIGIN}/settings/luotopia-auth/api-credentials`;

// Paths below are relative to OPEN_DATA_V1_BASE.
export const datasets = [
  {
    id: "dining",
    name: "openData.dining",
    icon: "restaurant",
    scopes: [
      {
        scope: "dining:read",
        requiresWhu: false,
        endpoints: [
          ["GET", "/dining/areas"],
          ["GET", "/dining/buildings"],
          ["GET", "/dining/buildings/{id}/floors"],
          ["GET", "/dining/floors/{id}/plan"],
          ["GET", "/dining/spots"],
          ["GET", "/dining/spots/{id}"],
          ["GET", "/dining/spots/{id}/aliases"],
          ["GET", "/dining/spots/{id}/menu"],
          ["GET", "/dining/spots/{id}/menu-groups"],
          ["GET", "/dining/spots/{id}/business-hours"],
          ["GET", "/dining/spots/{id}/schedule-exceptions"],
          ["GET", "/dining/spots/{id}/reviews"],
          ["GET", "/dining/menu-items/{id}/comments"],
          ["GET", "/dining/search"],
          ["GET", "/dining/recommendations"],
          ["GET", "/dining/spots/random"],
          ["GET", "/dining/snapshot"],
          ["GET", "/dining/submissions"],
          ["GET", "/dining/tags"],
        ],
      },
      {
        scope: "dining:write",
        requiresWhu: true,
        endpoints: [
          ["DELETE", "/dining/submissions/{id}"],
          ["POST", "/dining/submissions"],
          ["POST", "/dining/spots"],
          ["PATCH", "/dining/spots/{id}"],
          ["POST", "/dining/buildings"],
          ["PATCH", "/dining/buildings/{id}"],
          ["POST", "/dining/floors"],
          ["PATCH", "/dining/floors/{id}"],
          ["POST", "/dining/menu-groups"],
          ["PATCH", "/dining/menu-groups/{id}"],
          ["POST", "/dining/menu-items"],
          ["PATCH", "/dining/menu-items/{id}"],
          ["POST", "/dining/spots/{id}/menu-batch"],
        ],
      },
    ],
  },
  {
    id: "courses",
    name: "openData.courses",
    icon: "menu_book",
    scopes: [
      {
        scope: "courses:read",
        requiresWhu: false,
        endpoints: [
          ["GET", "/courses"],
          ["GET", "/courses/id/{id}"],
          ["GET", "/courses/{course_uid}"],
          ["GET", "/courses/{course_uid}/reviews"],
          ["GET", "/courses/{course_uid}/teachers"],
        ],
      },
    ],
  },
  {
    id: "teachers",
    name: "openData.teachers",
    icon: "school",
    scopes: [
      {
        scope: "teachers:read",
        requiresWhu: false,
        endpoints: [
          ["GET", "/teachers/{teacher_uid}/courses"],
          ["GET", "/teachers"],
          ["GET", "/teachers/{teacher_uid}"],
          ["GET", "/teachers/id/{id}"],
          ["GET", "/teachers/{teacher_uid}/profile"],
        ],
      },
    ],
  },
  {
    id: "reviews",
    name: "openData.reviews",
    icon: "rate_review",
    scopes: [
      {
        scope: "reviews:read",
        requiresWhu: false,
        endpoints: [
          ["GET", "/reviews"],
          ["GET", "/reviews/id/{id}"],
          ["GET", "/reviews/{review_uid}"],
          ["GET", "/reviews/stats"],
        ],
      },
    ],
  },
  {
    id: "search",
    name: "openData.search",
    icon: "search",
    scopes: [
      {
        scope: "search:read",
        requiresWhu: false,
        endpoints: [
          ["GET", "/random/courses"],
          ["GET", "/random/teachers"],
          ["GET", "/random/reviews"],
          ["GET", "/random/all"],
          ["GET", "/search/simple"],
          ["GET", "/search/courses"],
          ["GET", "/search/teachers"],
          ["GET", "/search/reviews"],
          ["GET", "/search/hot"],
        ],
      },
    ],
  },
] as const;

function example(path: string, method = "GET", body?: object) {
  const parts = [
    `curl${method === "GET" ? "" : ` -X ${method}`} "${OPEN_DATA_V1_BASE}${path}"`,
    '  -H "X-Api-Key: $LUOTOPIA_API_KEY"',
    '  -H "X-Api-Secret: $LUOTOPIA_API_SECRET"',
  ];
  if (body) {
    parts.push("  -H 'Content-Type: application/json'", `  -d '${JSON.stringify(body)}'`);
  }
  return parts.join(" \\\n");
}

export const exampleGroups = [
  {
    id: "discovery", label: "openData.discovery", icon: "explore",
    examples: [
      { label: "openData.catalog", code: `curl "${OPEN_DATA_V1_BASE}/datasets"` },
      { label: "openData.me", code: example("/me") },
    ],
  },
  {
    id: "read", label: "openData.diningRead", icon: "restaurant",
    examples: [
      { label: "openData.spots", code: example("/dining/spots") },
      { label: "openData.menu", code: example("/dining/spots/1/menu") },
      { label: "openData.snapshot", code: example("/dining/snapshot") },
    ],
  },
  {
    id: "edit", label: "openData.diningEdit", icon: "edit",
    examples: [
      { label: "openData.create", code: example("/dining/spots", "POST", {
        name: "Noodle House", area_id: 1, campus_scope: "off_campus", latitude: 30.54, longitude: 114.35,
      }) },
      { label: "openData.patch", code: example("/dining/menu-items/7", "PATCH", { price_cents: 600 }) },
      { label: "openData.batch", code: example("/dining/spots/1/menu-batch", "POST", {
        groups: ["Drinks"], items: [{ group_name: "Drinks", name: "Juice", price_cents: 400 }],
      }) },
    ],
  },
  {
    id: "audit", label: "openData.audit", icon: "history",
    examples: [
      { label: "openData.list", code: example("/dining/submissions") },
      { label: "openData.cancel", code: example("/dining/submissions/${SUBMISSION_ID:?}", "DELETE") },
    ],
  },
] as const;
