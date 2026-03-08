'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { Loader2, Mail } from 'lucide-react'

interface VerifyFormProps {
  email?: string
}

export function VerifyForm({ email }: VerifyFormProps) {
  const [isResending, setIsResending] = useState(false)
  const [resent, setResent] = useState(false)
  const router = useRouter()

  const handleResend = async () => {
    if (!email) return

    setIsResending(true)
    const supabase = createClient()
    
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })

    if (!error) {
      setResent(true)
    }
    setIsResending(false)
  }

  const handleCheckVerification = () => {
    router.push('/login')
  }

  return (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <div className="h-16 w-16 rounded-full bg-navy/10 flex items-center justify-center">
          <Mail className="h-8 w-8 text-navy" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          We sent a verification link to
        </p>
        <p className="font-medium text-navy">{email || 'your email address'}</p>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleCheckVerification}
          className="w-full bg-navy hover:bg-navy-600"
        >
          I've verified my email
        </Button>

        {resent ? (
          <p className="text-sm text-green-600">
            Verification email sent! Check your inbox.
          </p>
        ) : (
          <Button
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={isResending || !email}
          >
            {isResending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Resend verification email
          </Button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Didn't receive the email? Check your spam folder or make sure you signed up with the
        correct email address.
      </p>
    </div>
  )
}
