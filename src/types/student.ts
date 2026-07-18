export interface Student {
  student_id: string;
  first_name: string;
  last_name: string;
  issue_date: string;
  qualification: string;
}

export interface ListStudentsResponse {
  data: {
    listStudents:
      | Student[]
      | {
          items: Student[];
          nextToken?: string | null;
        };
  };
  errors?: { message: string }[];
}
