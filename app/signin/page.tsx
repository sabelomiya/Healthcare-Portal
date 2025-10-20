'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, Key } from 'lucide-react';
import { LoadingScreen, LoadingSpinner } from '@/components/LoadingSpinner';

export default function SignInPage() {
  const { user, signInWithGoogle, loading } = useAuth();
  const router = useRouter();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError('Failed to sign in. Please try again.');
      console.error(err);
    } finally {
      setIsSigningIn(false);
    }
  };

  if (loading) {
    return <LoadingScreen message="Initializing..." />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 p-4">
      <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      
      <Card className="w-full max-w-md relative z-10 shadow-2xl border-purple-100 dark:border-purple-900/50">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-2xl w-fit">
            <HeartPulse className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Nuraxi Healthcare Portal
          </CardTitle>
          <CardDescription className="text-base">
            We care about your life, We put you first
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="p-4 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              {error}
            </div>
          )}
          <Button
            onClick={handleSignIn}
            disabled={isSigningIn}
            className="w-full h-12 text-base font-medium shadow-lg hover:shadow-xl transition-all cursor-pointer bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed"
            size="lg"
          >
            {isSigningIn ? (
              <div className="flex items-center gap-2">
                <LoadingSpinner size="sm" />
                <span>Signing in...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                Sign in with Google
              </div>
            )}
          </Button>
          
          <div className="pt-4 text-center space-y-2">
            <p>
                By signing in, you agree to our{" "}
                <a href="/terms" className="text-blue-600 hover:underline">
                  <b>Terms of Service</b>
                </a>
            </p>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-green-500 animate-pulse"></span>
              Secured authentication powered by Firebase
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}