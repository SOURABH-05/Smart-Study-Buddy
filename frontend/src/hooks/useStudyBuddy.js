import { useState } from 'react';
import { generateStudyMaterial } from '../utils/api';

const SUBJECTS = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'History',
  'Geography',
  'English',
];

const CLASSES = ['6', '7', '8', '9', '10', '11', '12'];

/**
 * useStudyBuddy — custom hook encapsulating all form + API logic
 */
export function useStudyBuddy() {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const isFormValid = selectedClass && selectedSubject && topic.trim().length >= 2;

  async function handleGenerate() {
    if (!isFormValid) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await generateStudyMaterial({
        class: selectedClass,
        subject: selectedSubject,
        topic: topic.trim(),
      });
      setResult(data);
      // Scroll to results after a short paint delay
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      const isNetworkError = err instanceof TypeError && err.message.includes('fetch');
      setError(
        isNetworkError
          ? 'Could not connect to the server. Please make sure the backend is running and try again.'
          : err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setSelectedClass('');
    setSelectedSubject('');
    setTopic('');
    setResult(null);
    setError('');
    setLoading(false);
  }

  return {
    // form state
    selectedClass, setSelectedClass,
    selectedSubject, setSelectedSubject,
    topic, setTopic,
    // actions
    handleGenerate,
    handleReset,
    // status
    loading,
    result,
    error,
    isFormValid,
    // constants
    SUBJECTS,
    CLASSES,
  };
}
