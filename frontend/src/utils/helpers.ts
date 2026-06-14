// Minimal clsx-style class merger (no extra dependency needed)
export function cn(...classes: (string | undefined | null | false | 0)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })
}

export function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date() 
}

export function priorityLabel(p: string): string {
  return { low:'Low', medium:'Medium', high:'High', critical:'Critical' }[p] ?? p
}

export function statusLabel(s: string): string {
  return { pending:'Pending', 'in-progress':'In Progress', completed:'Completed', cancelled:'Cancelled' }[s] ?? s
}

export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function getInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2)
}

export function roleEmoji(role: string): string {
  const map: Record<string,string> = {
    Student:'🎓', Teacher:'👩‍🏫', Professor:'👨‍🏫',
    'Home Manager':'🏠', Employee:'💼', 'Business Owner':'🏢', Other:'👤',
  }
  return map[role] ?? '👤'
}
