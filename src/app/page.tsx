import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Master Learning with{" "}
              <span className="text-primary">Flashcards</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create, study, and master any subject with our intelligent flashcard system. 
              Track your progress and learn more efficiently.
            </p>
          </div>

          {/* Authenticated User Actions */}
          <SignedIn>
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground">
                Welcome back! Ready to continue your learning journey?
              </p>
              <div className="flex gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
                <Button variant="outline" size="lg">
                  Create New Set
                </Button>
              </div>
            </div>
          </SignedIn>

          {/* Unauthenticated User Actions */}
          <SignedOut>
            <div className="space-y-6">
              <div className="flex gap-4 justify-center">
                <SignUpButton mode="modal">
                  <Button size="lg" className="text-lg px-8 py-3 h-auto">
                    Get Started Free
                  </Button>
                </SignUpButton>
                <SignInButton mode="modal">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-3 h-auto">
                    Sign In
                  </Button>
                </SignInButton>
              </div>
              <p className="text-sm text-muted-foreground">
                Join thousands of learners improving their study habits
              </p>
            </div>
          </SignedOut>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our Flashcard App?
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful features to enhance your learning experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🧠</span>
                </div>
                <CardTitle>Smart Learning</CardTitle>
                <CardDescription>
                  Adaptive algorithms that focus on cards you need to practice most
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <CardTitle>Progress Tracking</CardTitle>
                <CardDescription>
                  Detailed analytics to monitor your learning progress over time
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎨</span>
                </div>
                <CardTitle>Custom Sets</CardTitle>
                <CardDescription>
                  Create personalized flashcard sets for any subject or topic
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <CardTitle>Fast & Responsive</CardTitle>
                <CardDescription>
                  Lightning-fast performance with instant feedback and smooth animations
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <CardTitle>Cross-Platform</CardTitle>
                <CardDescription>
                  Study anywhere, anytime with full mobile and desktop support
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔒</span>
                </div>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  Your learning data is protected with enterprise-grade security
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <SignedOut>
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join our community and start creating your first flashcard set today.
            </p>
            <SignUpButton mode="modal">
              <Button size="lg" className="text-lg px-8 py-3 h-auto">
                Start Learning Now
              </Button>
            </SignUpButton>
          </div>
        </div>
      </SignedOut>
    </div>
  );
}
