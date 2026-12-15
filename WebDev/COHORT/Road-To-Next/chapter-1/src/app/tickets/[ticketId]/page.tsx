import { initialTickets } from "@/data";

interface TicketPageProps {
  params: {
    ticketId: string;
  };
}

export default async function TicketNumber({ params }: TicketPageProps) {
  const { ticketId } = await params;
  const ticket = initialTickets.find(
    (ticket) => ticket.id === Number(ticketId),
  );

  if (!ticket) return <div className="text-6xl">Ticket not found!</div>;

  return (
    <div>
      <h2 className="text-lg">{ticket?.title}</h2>
      <p className="text-sm">{ticket?.content}</p>
    </div>
  );
}
