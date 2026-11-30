export function summarizeQueue(tickets) {
  const summary = { open: 0, awaitingTeam: 0, awaitingCustomer: 0, closed: 0 };
  for (const ticket of tickets) {
    switch (ticket.status) {
      case 'awaiting-team':
        summary.open++;
        summary.awaitingTeam++;
        break;
      case 'awaiting-customer':
        summary.open++;
        summary.awaitingCustomer++;
        break;
      case 'closed':
        summary.closed++;
        break;
      default:
        throw new RangeError('Unknown ticket status.');
    }
  }
  return summary;
}

