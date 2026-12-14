import { initialTickets } from "@/data";

export default function TicketsPage() {
  return (
    <div>
      {initialTickets.map((ticket) => (
        <div key={ticket.id}>
          <h2>{ticket.title}</h2>
        </div>
      ))}
    </div>
  );
}
