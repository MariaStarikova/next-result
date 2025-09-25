import { useRouter } from 'next/router';
import { EventForm } from '@/shared/ui/form';

export default function CreateEvent() {
  const router = useRouter();

  const handleSuccess = (newEventId?: number) => {
    if (newEventId) {
      router.push(`/events/${newEventId}`);
    } else {
      router.push('/');
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Создать мероприятие</h1>
      <EventForm mode="create" onSuccess={id => handleSuccess(id)} onCancel={handleCancel} />
    </div>
  );
}
