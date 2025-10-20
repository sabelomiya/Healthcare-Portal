'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BiometricChart } from '@/components/BioMetricChart';
import { Activity, Heart, Moon, TrendingUp } from 'lucide-react';

const generateMockData = (days: number) => {
  const data = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      heartRate: 65 + Math.random() * 20,
      steps: 5000 + Math.random() * 7000,
      sleep: 6 + Math.random() * 2.5,
    });
  }
  return data;
};

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<string>('7');
  const data = generateMockData(parseInt(dateRange));

  const latestData = data[data.length - 1];
  const avgHeartRate = Math.round(data.reduce((sum, d) => sum + d.heartRate, 0) / data.length);
  const totalSteps = Math.round(data.reduce((sum, d) => sum + d.steps, 0));
  const avgSleep = (data.reduce((sum, d) => sum + d.sleep, 0) / data.length).toFixed(1);

  return (
    <ProtectedRoute>
      <div className="container mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Healthcare Dashboard</h1>
          <p className="text-muted-foreground">Track your biometric data and trends</p>
        </div>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="14">Last 14 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
            <Heart className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(latestData.heartRate)} bpm</div>
            <p className="text-xs text-muted-foreground">
              Avg: {avgHeartRate} bpm
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Steps</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(latestData.steps).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total: {totalSteps.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sleep</CardTitle>
            <Moon className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestData.sleep.toFixed(1)} hrs</div>
            <p className="text-xs text-muted-foreground">
              Avg: {avgSleep} hrs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activity Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85</div>
            <p className="text-xs text-muted-foreground">
              +5% from last week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Heart Rate Trend</CardTitle>
            <CardDescription>Daily average heart rate over time</CardDescription>
          </CardHeader>
          <CardContent>
            <BiometricChart data={data} metric="heartRate" color="#ef4444" unit="bpm" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Steps Trend</CardTitle>
            <CardDescription>Daily step count</CardDescription>
          </CardHeader>
          <CardContent>
            <BiometricChart data={data} metric="steps" color="#3b82f6" unit="steps" />
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Sleep Pattern</CardTitle>
            <CardDescription>Hours of sleep per night</CardDescription>
          </CardHeader>
          <CardContent>
            <BiometricChart data={data} metric="sleep" color="#a855f7" unit="hours" />
          </CardContent>
        </Card>
      </div>
    </div>
    </ProtectedRoute>
  );
}