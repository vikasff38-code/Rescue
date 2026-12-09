import { useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emptyValues() {
  return { name: '', email: '', age: '', course: '' };
}

function valuesFromStudent(student) {
  if (!student) {
    return emptyValues();
  }

  return {
    name: student.name ?? '',
    email: student.email ?? '',
    age: student.age === null || student.age === undefined ? '' : String(student.age),
    course: student.course ?? '',
  };
}

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const course = values.course.trim();
  const ageText = values.age.trim();
  const age = Number(ageText);

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Name must be between 2 and 100 characters.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > 150) {
    errors.email = 'Enter a valid email address (up to 150 characters).';
  }

  if (!ageText) {
    errors.age = 'Age is required.';
  } else if (!Number.isInteger(age) || age < 16 || age > 100) {
    errors.age = 'Age must be a whole number from 16 to 100.';
  }

  if (!course) {
    errors.course = 'Course is required.';
  } else if (course.length < 2 || course.length > 100) {
    errors.course = 'Course must be between 2 and 100 characters.';
  }

  return errors;
}

export default function StudentForm({ initialData, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState(() => valuesFromStudent(initialData));
  const [errors, setErrors] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
    setFormError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setFieldErrors({});
    setFormError('');

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      age: Number(values.age),
      course: values.course.trim(),
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      const returnedErrors = error?.fieldErrors && typeof error.fieldErrors === 'object'
        ? error.fieldErrors
        : {};
      setFieldErrors(returnedErrors);
      if (Object.keys(returnedErrors).length === 0) {
        setFormError(error?.message || 'The student could not be saved. Please try again.');
      }
    }
  }

  const unknownFieldErrors = Object.entries(fieldErrors)
    .filter(([field]) => !['name', 'email', 'age', 'course'].includes(field));

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !submitting) onCancel();
    }}>
      <section
        className="modal-card student-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-form-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">STUDENT RECORD</p>
            <h2 id="student-form-title">{initialData ? 'Edit student' : 'Add a student'}</h2>
          </div>
          <button
            className="modal-close"
            type="button"
            onClick={onCancel}
            disabled={submitting}
            aria-label="Close form"
          >
            ✕
          </button>
        </div>

        <p className="modal-description">
          Enter the student details below. All fields are required.
        </p>

        {formError && <div className="form-alert" role="alert">{formError}</div>}
        {unknownFieldErrors.length > 0 && (
          <div className="form-alert" role="alert">
            {unknownFieldErrors.map(([field, message]) => (
              <div key={field}>{field}: {message}</div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field form-field-wide">
              <label htmlFor="student-name">Name</label>
              <input
                id="student-name"
                name="name"
                value={values.name}
                onChange={handleChange}
                minLength="2"
                maxLength="100"
                autoComplete="name"
                aria-invalid={Boolean(errors.name || fieldErrors.name)}
                aria-describedby={errors.name || fieldErrors.name ? 'student-name-error' : undefined}
              />
              {(errors.name || fieldErrors.name) && (
                <span className="field-error" id="student-name-error">
                  {errors.name || fieldErrors.name}
                </span>
              )}
            </div>

            <div className="form-field form-field-wide">
              <label htmlFor="student-email">Email</label>
              <input
                id="student-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                maxLength="150"
                autoComplete="email"
                aria-invalid={Boolean(errors.email || fieldErrors.email)}
                aria-describedby={errors.email || fieldErrors.email ? 'student-email-error' : undefined}
              />
              {(errors.email || fieldErrors.email) && (
                <span className="field-error" id="student-email-error">
                  {errors.email || fieldErrors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="student-age">Age</label>
              <input
                id="student-age"
                name="age"
                type="number"
                value={values.age}
                onChange={handleChange}
                min="16"
                max="100"
                step="1"
                inputMode="numeric"
                aria-invalid={Boolean(errors.age || fieldErrors.age)}
                aria-describedby={errors.age || fieldErrors.age ? 'student-age-error' : undefined}
              />
              {(errors.age || fieldErrors.age) && (
                <span className="field-error" id="student-age-error">
                  {errors.age || fieldErrors.age}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="student-course">Course</label>
              <input
                id="student-course"
                name="course"
                value={values.course}
                onChange={handleChange}
                minLength="2"
                maxLength="100"
                aria-invalid={Boolean(errors.course || fieldErrors.course)}
                aria-describedby={errors.course || fieldErrors.course ? 'student-course-error' : undefined}
              />
              {(errors.course || fieldErrors.course) && (
                <span className="field-error" id="student-course-error">
                  {errors.course || fieldErrors.course}
                </span>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn btn-ghost" type="button" onClick={onCancel} disabled={submitting}>
              Cancel
            </button>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : initialData ? 'Save changes' : 'Add student'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
