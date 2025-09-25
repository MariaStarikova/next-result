'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { trpc, CreateEventSchema } from '@/shared/api';

type FormValues = {
  title: string;
  description?: string | null;
  date: string;
};

type EventFormProps = {
  mode: 'create' | 'edit';
  event?: {
    id: number;
    title: string;
    description: string | null;
    date: Date;
  };
  onSuccess: (newEventId?: number) => void;
  onCancel: () => void;
};

export const EventForm = ({ mode, event, onSuccess, onCancel }: EventFormProps) => {
  const defaultValues: Partial<FormValues> = event
    ? {
        title: event.title,
        description: event.description || '',
        date: event.date.toISOString().split('T')[0]
      }
    : {};

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(CreateEventSchema) as any,
    mode: 'onChange',
    defaultValues
  });

  const updateMutation = trpc.event.update.useMutation({
    onSuccess: (data, variables, context) => {
      onSuccess();
    },
    onError: error => alert(error.message)
  });

  const createMutation = trpc.event.create.useMutation({
    onSuccess: (data, variables, context) => {
      onSuccess(data.id);
    },
    onError: error => alert(error.message)
  });

  const submitHandler = (data: FormValues) => {
    const payload = {
      title: data.title,
      description: data.description || undefined,
      date: new Date(data.date)
    };

    if (mode === 'edit' && event) {
      updateMutation.mutate({ id: event.id, ...payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-900">
          Название
        </label>
        <input
          id="title"
          type="text"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 sm:text-sm"
          {...register('title')}
        />
        {errors.title && <p className="mt-2 text-sm text-red-500">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-900">
          Описание
        </label>
        <textarea
          id="description"
          rows={3}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 sm:text-sm"
          {...register('description')}
        />
        {errors.description ? (
          <p className="mt-2 text-sm text-red-500">{errors.description.message}</p>
        ) : (
          <p className="mt-2 text-sm text-gray-600">
            Напишите несколько предложений о предстоящем мероприятии
          </p>
        )}
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-900">
          Дата проведения
        </label>
        <input
          id="date"
          type="date"
          className="mt-1 block w-auto min-w-[140px] rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 sm:text-sm"
          {...register('date')}
        />
        {errors.date && <p className="mt-2 text-sm text-red-500">{errors.date.message}</p>}
      </div>

      <div className="flex justify-end gap-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          Отмена
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-indigo-600 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-600 disabled:opacity-50"
        >
          {mode === 'edit' ? 'Обновить' : 'Создать'}
        </button>
      </div>
    </form>
  );
};
