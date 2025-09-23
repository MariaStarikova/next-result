import { EventCard } from '@/entities/event';
import { JoinEventButton } from '@/features/join-event';
import { trpc } from '@/shared/api';
import { LeaveEventButton } from '../features/leave-event';

export default function Home() {
  const { data, refetch } = trpc.event.findMany.useQuery();

  return (
    <ul>
      {data?.map(event => (
        <li key={event.id} className="mb-6">
          <EventCard
            {...event}
            action={
              event.isJoined ? (
                <LeaveEventButton eventId={event.id} onSuccess={refetch} />
              ) : (
                <JoinEventButton eventId={event.id} onSuccess={refetch} />
              )
            }
          />
        </li>
      ))}
    </ul>
  );
}
