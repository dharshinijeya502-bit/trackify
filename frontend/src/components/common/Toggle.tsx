interface ToggleProps { value: boolean; onChange: (v: boolean) => void }

export default function Toggle({ value, onChange }: ToggleProps) {
  return (
    <div
      onClick={() => onChange(!value)}
      className={`toggle-track ${value ? 'on' : ''}`}
    >
      <div className="toggle-thumb" />
    </div>
  )
}
