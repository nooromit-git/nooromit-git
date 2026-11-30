const tidy = value => String(value ?? '').trim().replace(/\s+/g, ' ');

export function formatBrief({ goal, audience, outcome, timeline, budget }, locale = 'fa') {
  const fields = locale === 'en'
    ? [['Goal', goal], ['Audience', audience], ['Expected outcome', outcome], ['Timeline', timeline], ['Budget', budget]]
    : [['هدف', goal], ['کاربران', audience], ['خروجی مورد انتظار', outcome], ['زمان', timeline], ['بودجه', budget]];
  const values = fields.map(([label, value]) => [label, tidy(value)]);
  if (!values[0][1] || !values[2][1]) throw new TypeError('Goal and expected outcome are required.');
  return values.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n');
}

