import type { FC } from 'react';
import { GlassInputModal } from './GlassInputModal';

interface AddTopicModalProps {
  isOpen: boolean;
  existingTopicNames: string[];
  onAddTopic: (topicName: string) => void;
  onClose: () => void;
}

export const AddTopicModal: FC<AddTopicModalProps> = ({
  isOpen,
  existingTopicNames,
  onAddTopic,
  onClose,
}) => {
  const validateTopic = (trimmedName: string): string | null => {
    const normalized = trimmedName.toLowerCase();
    const isDuplicate = existingTopicNames.some(
      (name) => name.trim().toLowerCase() === normalized,
    );
    if (isDuplicate) {
      return 'A topic with this name already exists in this domain.';
    }
    return null;
  };

  return (
    <GlassInputModal
      isOpen={isOpen}
      title="Add New Topic"
      placeholder="Enter topic name"
      submitLabel="Add"
      validate={validateTopic}
      onSubmit={onAddTopic}
      onClose={onClose}
    />
  );
};
