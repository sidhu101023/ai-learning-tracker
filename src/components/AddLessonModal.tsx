import type { FC } from 'react';
import { GlassInputModal } from './GlassInputModal';

interface AddLessonModalProps {
  isOpen: boolean;
  onAddLesson: (lessonName: string) => void;
  onClose: () => void;
}

export const AddLessonModal: FC<AddLessonModalProps> = ({
  isOpen,
  onAddLesson,
  onClose,
}) => {
  return (
    <GlassInputModal
      isOpen={isOpen}
      title="Add New Lesson"
      placeholder="Enter lesson name"
      submitLabel="Add"
      onSubmit={onAddLesson}
      onClose={onClose}
    />
  );
};
