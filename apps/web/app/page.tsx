import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Camera,
  MapPin,
  Shield,
  Clock,
  Users,
  FileText,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'

const features = [
  {
    icon: Camera,
    title: 'Assignment Scanner',
    description:
      'Capture photo evidence of your assignments with server-verified timestamps, GPS coordinates, and digital watermarks.',
  },
  {
    icon: MapPin,
    title: 'Exam Check-in/out',
    description:
      'Create a digital alibi for exam attendance with GPS-verified check-in, booklet serial tracking, and post-exam selfies.',
  },
  {
    icon: Users,
    title: 'Class Rep Mode',
    description:
      'Class reps can batch-scan student QR codes to create verified custody chains for assignment collection.',
  },
  {
    icon: FileText,
    title: 'Dispute Reports',
    description:
      'Generate formal PDF reports with all your evidence for the Dean of Students - timestamps, GPS, custody logs.',
  },
  {
    icon: Shield,
    title: 'Immutable Evidence',
    description:
      'Once evidence is locked, it cannot be edited or deleted. SHA-256 hashes verify photo integrity forever.',
  },
  {
    icon: Clock,
    title: 'Offline-First',
    description:
      'Capture evidence even without internet. Data syncs automatically when campus Wi-Fi is detected.',
  },
]

const stats = [
  { value: '560,000+', label: 'University Students' },
  { value: '90%', label: 'Affected by Missing Marks' },
  { value: '100%', label: 'Evidence Integrity' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-9 w-9 rounded-lg bg-navy flex items-center justify-center">
              <span className="text-gold font-bold text-xl">M</span>
            </div>
            <span className="text-xl font-bold text-navy">MarkTrace</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gold text-navy hover:bg-gold-600">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy py-20 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-600 to-maroon opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Your Academic{' '}
              <span className="text-gold">Insurance Policy</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-navy-100 sm:text-xl">
              Never lose a mark again. Create undeniable, timestamped, and geo-tagged proof of your
              assignment submissions and exam attendance.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="bg-gold text-navy hover:bg-gold-600 w-full sm:w-auto">
                  Start Protecting Your Marks
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gold">{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">
              The Missing Marks Epidemic
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              In Kenya, a "Missing Mark" is not just a clerical error—it's a life-altering crisis.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border bg-cream p-6">
              <div className="text-3xl font-bold text-maroon">90%</div>
              <div className="mt-2 text-navy font-medium">Students Affected</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Estimates suggest up to 90% of public university students experience missing marks
                at least once.
              </p>
            </div>
            <div className="rounded-lg border bg-cream p-6">
              <div className="text-3xl font-bold text-maroon">Zero</div>
              <div className="mt-2 text-navy font-medium">Proof Available</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Currently, students have zero proof of submission. It's their word against the
                institution's.
              </p>
            </div>
            <div className="rounded-lg border bg-cream p-6">
              <div className="text-3xl font-bold text-maroon">Years</div>
              <div className="mt-2 text-navy font-medium">Delayed Graduation</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Students are forced to retake units, pay extra fees, or face delayed graduation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">
              How MarkTrace Protects You
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your personal "Black Box" for academic life—creating evidence that stands up to
              scrutiny.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy">
                  <feature.icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-navy sm:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three simple steps to protect your academic record
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-2xl font-bold text-gold">
                1
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">Capture Evidence</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Take a photo of your assignment or check in for an exam. GPS and timestamp are
                automatically recorded.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-2xl font-bold text-gold">
                2
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">Secure Storage</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Evidence is encrypted, watermarked, and stored with SHA-256 hash verification for
                integrity.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy text-2xl font-bold text-gold">
                3
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy">Generate Reports</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                If a mark goes missing, generate a formal dispute report with all evidence for the
                Dean.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Protect Your Academic Future?
            </h2>
            <p className="mt-4 text-lg text-navy-100">
              Join thousands of Kenyan university students who are taking control of their academic
              records.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/register">
                <Button size="lg" className="bg-gold text-navy hover:bg-gold-600">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-navy-200">
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-gold" />
                Free to start
              </div>
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-4 w-4 text-gold" />
                No credit card required
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between sm:flex-row">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-navy flex items-center justify-center">
                <span className="text-gold font-bold">M</span>
              </div>
              <span className="text-lg font-bold text-navy">MarkTrace</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground sm:mt-0">
              &copy; {new Date().getFullYear()} MarkTrace. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
