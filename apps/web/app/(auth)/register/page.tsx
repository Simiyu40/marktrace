import Link from 'next/link'
import { RegisterForm } from '@/components/auth/register-form'

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center space-x-2">
              <div className="h-10 w-10 rounded-lg bg-navy flex items-center justify-center">
                <span className="text-gold font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold text-navy">MarkTrace</span>
            </Link>
            <h1 className="mt-6 text-2xl font-bold text-navy">Create your account</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Start protecting your academic records today
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <RegisterForm />
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-gold font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
