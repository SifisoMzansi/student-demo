import { useEffect, useState } from 'react'
import './App.css'
import { fetchStudents } from './services/appsync'
import StudentsTable from './components/StudentsTable'
import type { Student } from './types/student'

function App() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchStudents()
      .then(setStudents)
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : String(err))
      )
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Records</h1>
        <p className="subtitle">Pulled live from AWS AppSync</p>
      </header>

      <main className="app-main">
        {loading && (
          <div className="state-box">
            <span className="spinner" />
            <p>Loading students...</p>
          </div>
        )}

        {error && (
          <div className="state-box error">
            <p>&#9888; {error}</p>
          </div>
        )}

        {!loading && !error && students.length === 0 && (
          <div className="state-box">
            <p>No student records found.</p>
          </div>
        )}

        {!loading && !error && students.length > 0 && (
          <>
            <p className="record-count">
              {students.length} record{students.length !== 1 ? 's' : ''} found
            </p>
            <StudentsTable students={students} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
