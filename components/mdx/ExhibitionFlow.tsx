interface ExhibitionFlowProps {
  variant: 'experience' | 'delivery'
}

const experience = [
  { title: 'Gesture-controlled display', steps: ['Stand at the Leap Motion station', 'Use on-screen gesture cues', 'Open menus and switch topics', 'Explore location and property content'] },
  { title: 'Physical model + three screens', steps: ['Approach the architectural model', 'Choose content with physical buttons', 'Watch the related animated presentation'] },
]
const delivery = [
  { title: 'Define & review', steps: ['Gather client requirements', 'Design flows, gestures, and UI', 'Review with my manager', 'Refine with client feedback'] },
  { title: 'Implement & deliver', steps: ['Hand off specifications to engineers', 'Coordinate implementation details', 'Test and debug on site as a team', 'Iterate and support final delivery'] },
]

export function ExhibitionFlow({ variant }: ExhibitionFlowProps) {
  const groups = variant === 'experience' ? experience : delivery
  return (
    <div className="not-prose my-8 grid gap-4 sm:grid-cols-2" role="group" aria-label={variant === 'experience' ? 'Two distinct showroom interaction paths' : 'Design-to-delivery workflow'}>
      {groups.map((group, index) => (
        <div key={group.title} className="rounded-lg border border-border bg-muted/30 p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{variant === 'experience' ? 'Installation' : 'Phase'} 0{index + 1}</p>
          <h3 className="mt-3 font-display text-2xl leading-tight">{group.title}</h3>
          <ol className="mt-5 space-y-4">
            {group.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="font-mono text-muted-foreground">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

const gestures = [
  { name: 'Main Menu', image: 'main-menu', description: 'Move the palm upward to bring up the main navigation.' },
  { name: 'Switch', image: 'switch', description: 'Move the hand left or right to switch the view.' },
  { name: 'Sub Menu', image: 'sub-menu', description: 'Move the palm downward to access the next level of content.' },
  { name: 'Confirm', image: 'confirm', description: 'Close the hand to confirm the current selection.' },
]

export function ExhibitionGestures() {
  return (
    <div className="not-prose my-8 grid grid-cols-2 gap-4" role="group" aria-label="Four original Leap Motion gesture designs">
      {gestures.map((gesture) => (
        <figure key={gesture.name} className="overflow-hidden rounded-lg border border-border">
          <img src={`/work/tian-he-yi-pin/gesture-${gesture.image}.webp`} alt={`Original ${gesture.name} gesture illustration`} width={194} height={178} loading="lazy" className="m-0 block w-full bg-[#302a27] object-contain" />
          <figcaption className="p-4 md:p-5">
            <h3 className="font-display text-xl">{gesture.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{gesture.description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
