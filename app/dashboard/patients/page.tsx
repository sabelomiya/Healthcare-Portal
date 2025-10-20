'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, User, Calendar, Activity } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  email: string;
  age: number;
  condition: string;
  lastVisit: string;
  status: 'stable' | 'monitoring' | 'critical';
}

const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Sabelo Miya',
    email: 'sabzamiya@gmail.com',
    age: 34,
    condition: 'Hypertension',
    lastVisit: '2025-10-13',
    status: 'stable',
  },
  {
    id: '2',
    name: 'Robin Christian',
    email: 'robinchristian@offerzen.com',
    age: 39,
    condition: 'Diabetes Type 2',
    lastVisit: '2025-10-12',
    status: 'monitoring',
  },
  {
    id: '3',
    name: 'Michael Johnson',
    email: 'michael.j@digitaltwin.com',
    age: 58,
    condition: 'Heart Disease',
    lastVisit: '2024-10-11',
    status: 'critical',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@digitaltwin.co.za',
    age: 28,
    condition: 'Asthma',
    lastVisit: '2025-10-09',
    status: 'stable',
  },
  {
    id: '5',
    name: 'Robert Wilson',
    email: 'robert.w@nuraxi.co.za',
    age: 52,
    condition: 'Arthritis',
    lastVisit: '2025-10-08',
    status: 'monitoring',
  },
];

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = mockPatients.filter(
    patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'stable':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'monitoring':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'critical':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
          Patient Lookup
        </h1>
        <p className="text-muted-foreground mt-1">Search and view patient records</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, or condition..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 h-12 border-purple-200 dark:border-purple-800 focus-visible:ring-purple-500 cursor-text text-base"
          aria-label="Search patients"
        />
      </div>

      {/* Patient Count */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Activity className="h-4 w-4" />
        <span>
          {filteredPatients.length} {filteredPatients.length === 1 ? 'patient' : 'patients'} found
        </span>
      </div>

      {/* Patient List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPatients.map((patient) => (
          <Card 
            key={patient.id} 
            className="hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer border-l-4 border-l-purple-500 group"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{patient.name}</CardTitle>
                    <CardDescription className="text-xs">{patient.email}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Age
                </span>
                <span className="font-semibold">{patient.age} years</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  Condition
                </span>
                <span className="font-semibold text-right">{patient.condition}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-3 w-3" />
                  Last Visit
                </span>
                <span className="font-medium">
                  {new Date(patient.lastVisit).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-muted-foreground text-sm">Status</span>
                <Badge className={`${getStatusColor(patient.status)} font-medium cursor-pointer`}>
                  {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-16">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full flex items-center justify-center mb-4">
            <Search className="h-10 w-10 text-purple-500" />
          </div>
          <p className="text-muted-foreground text-lg">No patients found matching your search.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your search terms</p>
        </div>
      )}
    </div>
  );
}