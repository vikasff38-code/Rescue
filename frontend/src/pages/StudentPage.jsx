import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  searchStudents,
  updateStudent,
} from '../api/studentApi.js';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Loader from '../components/Loader.jsx';
import Pagination from '../components/Pagination.jsx';
import SearchBar from '../components/SearchBar.jsx';
import StudentForm from '../components/StudentForm.jsx';
import StudentTable from '../components/StudentTable.jsx';
import Toast from '../components/Toast.jsx';

const PAGE_SIZE = 10;

export default function StudentPage() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ pageNumber: 0, totalPages: 0, pageSize: PAGE_SIZE });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const firstLoad = useRef(true);

  const fetchStudents = useCallback(async (requestedPage) => {
    setLoading(true);
    setError('');

    const search = searchTerm.trim();
    const fetchPage = (page) => search
      ? searchStudents(search, page, pagination.pageSize)
      : getAllStudents(page, pagination.pageSize, 'id', 'asc');

    try {
      let response = await fetchPage(requestedPage);
      if (response.totalPages > 0 && requestedPage >= response.totalPages) {
        response = await fetchPage(response.totalPages - 1);
      }

      setStudents(Array.isArray(response.content) ? response.content : []);
      setPagination({
        pageNumber: response.totalPages > 0 ? response.pageNumber : 0,
        totalPages: response.totalPages || 0,
        pageSize: response.pageSize || pagination.pageSize,
      });
      return true;
    } catch (requestError) {
      setStudents([]);
      setError(requestError?.message || 'Students could not be loaded. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  }, [pagination.pageSize, searchTerm]);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      fetchStudents(0);
      return undefined;
    }

    const timer = window.setTimeout(() => fetchStudents(0), 300);
    return () => window.clearTimeout(timer);
  }, [fetchStudents]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function openCreateForm() {
    setEditingStudent(null);
    setShowForm(true);
  }

  function openEditForm(student) {
    setEditingStudent(student);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  async function handleSave(data) {
    setSubmitting(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, data);
      } else {
        await createStudent(data);
      }

      const wasEditing = Boolean(editingStudent);
      closeForm();
      setToast({
        message: wasEditing ? 'Student details updated.' : 'Student added successfully.',
        type: 'success',
      });
      await fetchStudents(pagination.pageNumber);
    } finally {
      setSubmitting(false);
    }
  }

  function askToDelete(student) {
    setDeletingStudent(student);
    setShowConfirm(true);
  }

  function closeConfirm() {
    if (deleting) {
      return;
    }
    setShowConfirm(false);
    setDeletingStudent(null);
  }

  async function handleDelete() {
    if (!deletingStudent) {
      return;
    }

    setDeleting(true);
    try {
      await deleteStudent(deletingStudent.id);
      const deletedName = deletingStudent.name;
      setShowConfirm(false);
      setDeletingStudent(null);
      setToast({ message: `${deletedName} was deleted.`, type: 'success' });
      await fetchStudents(pagination.pageNumber);
    } catch (requestError) {
      setToast({
        message: requestError?.message || 'The student could not be deleted. Please try again.',
        type: 'error',
      });
    } finally {
      setDeleting(false);
    }
  }

  function changeSearch(value) {
    setSearchTerm(value);
    setPagination((current) => ({ ...current, pageNumber: 0 }));
  }

  return (
    <main className="page-shell">
      <div className="page-content">
        <header className="page-header">
          <div className="brand-block">
            <div className="brand-mark" aria-hidden="true">🎓</div>
            <div>
              <p className="eyebrow">CAMPUS DIRECTORY</p>
              <h1>Student Management System</h1>
              <p className="header-subtitle">Keep student records organized and up to date.</p>
            </div>
          </div>
          <button className="btn btn-primary add-student-button" type="button" onClick={openCreateForm}>
            <span aria-hidden="true">＋</span> Add Student
          </button>
        </header>

        <section className="list-section" aria-labelledby="student-list-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DIRECTORY</p>
              <h2 id="student-list-heading">Students</h2>
            </div>
            <span className="student-count" aria-live="polite">
              {loading ? 'Updating list' : `${pagination.totalPages ? 'Page ' : ''}${students.length} shown`}
            </span>
          </div>

          <div className="toolbar">
            <SearchBar
              value={searchTerm}
              onChange={changeSearch}
              onClear={() => changeSearch('')}
            />
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <div>
                <strong>Unable to load students</strong>
                <p>{error}</p>
              </div>
              <button
                className="btn btn-ghost retry-button"
                type="button"
                onClick={() => fetchStudents(pagination.pageNumber)}
                disabled={loading}
              >
                Try again
              </button>
            </div>
          )}

          <div className="table-card" aria-busy={loading}>
            <StudentTable
              students={students}
              onEdit={openEditForm}
              onDelete={askToDelete}
              loading={loading}
            />
            {loading && students.length > 0 && (
              <div className="loading-overlay">
                <Loader label="Refreshing students" />
              </div>
            )}
          </div>

          <Pagination
            pageNumber={pagination.pageNumber}
            totalPages={pagination.totalPages}
            onPrev={() => fetchStudents(Math.max(0, pagination.pageNumber - 1))}
            onNext={() => fetchStudents(pagination.pageNumber + 1)}
          />
        </section>

        <footer className="page-footer">Student records · Manage your directory with confidence</footer>
      </div>

      {showForm && (
        <StudentForm
          key={editingStudent ? `edit-${editingStudent.id}` : 'new-student'}
          initialData={editingStudent}
          onSubmit={handleSave}
          onCancel={closeForm}
          submitting={submitting}
        />
      )}

      {showConfirm && deletingStudent && (
        <ConfirmDialog
          title="Delete student?"
          message={`This will permanently remove ${deletingStudent.name}'s student record.`}
          onConfirm={handleDelete}
          onCancel={closeConfirm}
          loading={deleting}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}
