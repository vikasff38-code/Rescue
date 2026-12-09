import Loader from './Loader.jsx';

export default function StudentTable({ students, onEdit, onDelete, loading }) {
  const rows = Array.isArray(students) ? students : [];

  return (
    <div className="table-scroll" aria-busy={loading}>
      <table className="student-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Age</th>
            <th scope="col">Course</th>
            <th scope="col" className="actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="empty-cell" colSpan="5">
                {loading ? (
                  <div className="empty-loading"><Loader label="Loading students" /></div>
                ) : (
                  <div className="empty-state">
                    <span className="empty-icon" aria-hidden="true">📚</span>
                    <p>No students found. Click 'Add Student' to get started.</p>
                  </div>
                )}
              </td>
            </tr>
          ) : rows.map((student) => (
            <tr key={student.id}>
              <td data-label="Name">
                <span className="student-name">{student.name}</span>
              </td>
              <td data-label="Email" className="email-cell">{student.email}</td>
              <td data-label="Age">{student.age}</td>
              <td data-label="Course">{student.course}</td>
              <td data-label="Actions" className="row-actions">
                <button
                  className="btn btn-ghost btn-icon"
                  type="button"
                  onClick={() => onEdit(student)}
                  aria-label={`Edit ${student.name}`}
                  title="Edit student"
                >
                  <span aria-hidden="true">✏️</span>
                </button>
                <button
                  className="btn btn-ghost btn-icon delete-icon"
                  type="button"
                  onClick={() => onDelete(student)}
                  aria-label={`Delete ${student.name}`}
                  title="Delete student"
                >
                  <span aria-hidden="true">🗑️</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
