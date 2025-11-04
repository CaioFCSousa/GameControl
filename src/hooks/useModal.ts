import { useState } from 'react';

export const useModal = <T = any>() => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState<T | null>(null);

  const openModal = (data?: T) => {
    if (data) setModalData(data);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => setModalData(null), 300); // Wait for animation
  };

  return { isOpen, modalData, openModal, closeModal };
};
