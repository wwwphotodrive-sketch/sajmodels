'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const HOURS = [
  { day: 'Mon', hours: '09:00 am – 05:00 pm' },
  { day: 'Tue', hours: '09:00 am – 05:00 pm' },
  { day: 'Wed', hours: '09:00 am – 05:00 pm' },
  { day: 'Thu', hours: '09:00 am – 05:00 pm' },
  { day: 'Fri', hours: '09:00 am – 05:00 pm' },
  { day: 'Sat', hours: '09:00 am – 05:00 pm' },
  { day: 'Sun', hours: 'Closed' },
]

export function BusinessHours() {
  const [today, setToday] = useState<number | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setToday((new Date().getDay() + 6) % 7)
  }, [])

  const todayHours = today === null ? null : HOURS[today].hours
  const closed = todayHours === 'Closed'

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="hours-list"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-left"
      >
        <span className="text-muted-foreground">{closed ? 'Closed today' : 'Open today'}</span>
        {todayHours && !closed && <span className="text-foreground">{todayHours}</span>}
        <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open && (
        <table id="hours-list" className="mt-3 text-left">
          <caption className="sr-only">Business hours</caption>
          <tbody>
            {HOURS.map((row, i) => (
              <tr key={row.day} className={cn(today === i && 'font-bold')}>
                <th scope="row" className="py-1 pr-4 font-[inherit]">
                  {row.day}
                </th>
                <td className="py-1">{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
