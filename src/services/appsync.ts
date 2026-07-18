import type { Student, ListStudentsResponse } from "../types/student";

const ENDPOINT = import.meta.env.VITE_APPSYNC_ENDPOINT as string;
const API_KEY = import.meta.env.VITE_APPSYNC_API_KEY as string;

const LIST_STUDENTS_QUERY = /* GraphQL */ `
  query ListStudents {
    listStudents {
      items {
        student_id
        first_name
        last_name
        issue_date
        qualification
      }
      nextToken
    }
  }
`;

export async function fetchStudents(): Promise<Student[]> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({ query: LIST_STUDENTS_QUERY }),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const json: ListStudentsResponse = await response.json();

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join(", "));
  }

  const payload = json.data?.listStudents;
  if (!payload) {
    throw new Error("No data returned from listStudents");
  }

  // Handle both array and { items: [...] } response shapes
  if (Array.isArray(payload)) {
    return payload;
  }

  return payload.items ?? [];
}
