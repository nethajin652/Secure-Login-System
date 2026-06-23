import { createFileRoute, Link } from '@tanstack/react-router'
import { ShieldCheck, Lock, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="flex justify-center mb-6">
          <ShieldCheck className="w-20 h-20 text-primary" />
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          SecureAuth
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A demonstration of trust-focused design, robust authentication, and secure data handling using modern web technologies.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button asChild size="lg" className="rounded-full px-8">
            <Link to="/auth">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full px-8">
            <Link to="/auth">Sign In</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 pt-16 text-left">
          <FeatureCard 
            icon={<Lock className="w-8 h-8 text-primary" />}
            title="Hashed Passwords"
            description="Your passwords are never stored in plaintext. We use industry-standard bcrypt hashing."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-8 h-8 text-primary" />}
            title="Validated Input"
            description="Strict client and server-side validation ensures that only safe data is processed."
          />
          <FeatureCard 
            icon={<Database className="w-8 h-8 text-primary" />}
            title="Safe Queries"
            description="SQL-injection-safe queries and Row Level Security protect your data at the database layer."
          />
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
      <div className="p-3 bg-primary/10 w-fit rounded-lg">
        {icon}
      </div>
      <h3 className="font-semibold text-xl">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
