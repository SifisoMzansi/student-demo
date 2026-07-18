import type { Student } from "../types/student";

interface Props {
  students: Student[];
}

const COLUMNS: { key: keyof Student; label: string }[] = [
  { key: "student_id", label: "Student ID" },
  { key: "first_name", label: "First Name" },
  { key: "last_name", label: "Last Name" },
  { key: "qualification", label: "Qualification" },
  { key: "issue_date", label: "Issue Date" },
];

export default function StudentsTable({ students }: Props) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.student_id}>
              {COLUMNS.map((col) => (
                <td key={col.key}>{s[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
