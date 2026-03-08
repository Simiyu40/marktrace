import { Suspense } from 'react'
import { AssignmentScanner } from '@/components/assignments/assignment-scanner'

export default function NewAssignmentPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <AssignmentScanner />
    </Suspense>
  )
}
