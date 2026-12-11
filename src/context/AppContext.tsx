import React, { createContext, useState, useContext, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export type Appointment = {
  id: string;
  patientName: string;
  time: string;
  status: 'In Queue' | 'With Nurse' | 'Confirmed' | 'Completed';
  reason: string;
  waitTime?: string;
  category: 'waiting' | 'upcoming';
  initials: string;
  date?: string;
  createdAt?: any;
};

type AppContextType = {
  appointments: Appointment[];
  addAppointment: (app: Omit<Appointment, 'id' | 'createdAt'>) => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    // Listen to real-time updates from Firestore
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const appsData: Appointment[] = [];
      snapshot.forEach((doc) => {
        appsData.push({ id: doc.id, ...doc.data() } as Appointment);
      });
      setAppointments(appsData);
    }, (error) => {
      console.error("Firestore Error:", error);
    });

    return () => unsubscribe();
  }, []);

  const addAppointment = async (app: Omit<Appointment, 'id' | 'createdAt'>) => {
    try {
      await addDoc(collection(db, 'appointments'), {
        ...app,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{ appointments, addAppointment }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
