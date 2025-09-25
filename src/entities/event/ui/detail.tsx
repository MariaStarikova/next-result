import { RouterOutput } from '@/shared/api';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { EventForm } from '@/shared/ui/form';

type EventDetailProps = NonNullable<RouterOutput['event']['findUnique']>;

export const EventDetail = ({
  id,
  title,
  description,
  date,
  participations,
  authorId
}: EventDetailProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const { data: session } = useSession();
  const isAuthor = session?.user?.id === authorId;

  const handleEditSuccess = () => {
    setIsEditing(false);
    window.location.reload();
  };

  if (isEditing) {
    return (
      <div>
        <div className="px-4 sm:px-0 mb-6">
          <h3 className="text-base font-semibold leading-7 text-gray-900">Событие</h3>
        </div>
        <EventForm
          mode="edit"
          event={{ id, title, description, date }}
          onSuccess={handleEditSuccess}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }
  return (
    <div>
      <div className="px-4 sm:px-0">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold leading-7 text-gray-900">Информация о событии</h3>
          {isAuthor && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Редактировать событие
            </button>
          )}
        </div>
      </div>
      <div className="mt-6 border-t border-gray-100">
        <dl className="divide-y divide-gray-100">
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-900">Название</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">{title}</dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-900">Описание</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
              {description}
            </dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-900">Дата проведения</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
              {date.toLocaleDateString('ru-RU')}
            </dd>
          </div>
          <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
            <dt className="text-sm font-medium leading-6 text-gray-900">Участники</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-700 sm:col-span-2 sm:mt-0">
              {participations.map(({ user }) => user.name).join(', ')}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};
