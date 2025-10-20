'use client';

import { useState, useEffect } from 'react';

export type UserRole = 'patient' | 'clinician';

export function useRole() {
  const [role, setRoleState] = useState<UserRole>('patient');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedRole = localStorage.getItem('userRole') as UserRole;
    if (savedRole === 'patient' || savedRole === 'clinician') {
      setRoleState(savedRole);
    }
    setIsLoading(false);
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    localStorage.setItem('userRole', newRole);
  };

  return { role, setRole, isLoading };
}