import type { CountryState, CrisisState } from '@/lib/state'
import { crisisDuration, hitLetters } from '@/components/shared/crisisText'

// The crises strip along the bottom of the display. Shows only crises on the
// board, and always shows all of them: badges wrap onto extra rows and the
// strip grows upward, taking height from the main area (the country cards
// shrink to fit), so the display never scrolls. With many crises the badges
// get a little tighter; crisis names stay at 24px or more.
export function CrisisStrip({
  crises,
  countries,
}: {
  crises: CrisisState[]
  countries: CountryState[]
}) {
  const onBoard = crises.filter(c => c.onBoard)
  const dense = onBoard.length > 6

  return (
    <div className="flex min-h-[76px] shrink-0 items-center gap-4 border-t border-ww-line bg-ww-panel px-6 py-2.5">
      {onBoard.length === 0 ? (
        <span className="font-mono text-[22px] uppercase tracking-[0.12em] text-ww-soft">No active crises</span>
      ) : (
        <>
          <span className="shrink-0 self-start py-1.5 font-mono text-[22px] uppercase tracking-[0.12em] text-ww-alert">
            Active crises
          </span>
          <div className={`flex min-w-0 flex-1 flex-wrap ${dense ? 'gap-2' : 'gap-x-3 gap-y-2'}`}>
            {onBoard.map(c => (
              <div
                key={c.id}
                className={[
                  'flex items-baseline whitespace-nowrap border border-l-4 border-ww-line border-l-ww-alert bg-ww-bg',
                  dense ? 'gap-3 px-3 py-0.5 text-[24px]' : 'gap-3.5 px-4 py-1 text-[26px]',
                ].join(' ')}
              >
                <span className="font-semibold">{c.name}</span>
                <span className="font-mono text-ww-soft">
                  {hitLetters(c, countries)} · {crisisDuration(c)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
