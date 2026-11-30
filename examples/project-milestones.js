const steps = ['received', 'review', 'quoted', 'approved', 'building', 'delivered'];

export function milestones(current) {
  const position = steps.indexOf(current);
  if (position === -1) throw new RangeError('Unknown project stage.');
  return steps.map((stage, index) => ({
    stage,
    status: index < position ? 'done' : index === position ? 'current' : 'upcoming',
  }));
}

