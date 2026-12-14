interface TicketPageProps {
  params: {
    ticketId: string;
  };
}

export default async function TicketNumber({ params }: TicketPageProps) {
  const { ticketId } = await params;
  return <h2 className="text-6xl">Ticket {ticketId} </h2>;
}
