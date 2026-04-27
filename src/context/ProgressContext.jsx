import React, { createContext, useState, useEffect, useContext } from 'react';
import { db } from '../firebase';
import { collection, query, onSnapshot, doc, updateDoc, setDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const ProgressContext = createContext();

export const useProgress = () => useContext(ProgressContext);

export const ProgressProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Default courses to initialize if user has no data
  const defaultCourses = [
    { id: '1', title: 'Advanced React Architecture', progress: 65, instructor: 'Dr. Sarah Smith', history: [40, 45, 50, 55, 60, 62, 65] },
    { id: '2', title: 'UI/UX Design Masterclass', progress: 30, instructor: 'Alex Rivera', history: [10, 15, 20, 22, 25, 28, 30] },
    { id: '3', title: 'Fullstack Node.js Backend', progress: 85, instructor: 'James Wilson', history: [60, 70, 75, 78, 80, 82, 85] },
    { id: '4', title: 'Data Science with Python', progress: 15, instructor: 'Emily Chen', history: [0, 5, 8, 10, 12, 14, 15] }
  ];

  useEffect(() => {
    if (!currentUser) {
      setCourses([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, `users/${currentUser.uid}/courses`));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const coursesData = [];
      querySnapshot.forEach((doc) => {
        coursesData.push({ ...doc.data(), id: doc.id });
      });

      if (coursesData.length === 0) {
        // Initialize with default courses if empty
        defaultCourses.forEach(async (course) => {
          await setDoc(doc(db, `users/${currentUser.uid}/courses`, course.id), course);
        });
      } else {
        setCourses(coursesData);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, [currentUser]);

  const updateProgress = async (id, newProgress) => {
    if (!currentUser) return;
    
    const courseRef = doc(db, `users/${currentUser.uid}/courses`, id);
    const course = courses.find(c => c.id === id);
    if (!course) return;

    const newHistory = [...course.history.slice(1), newProgress];
    
    try {
      await updateDoc(courseRef, {
        progress: newProgress,
        history: newHistory
      });
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  };

  const value = {
    courses,
    updateProgress,
    loading
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};