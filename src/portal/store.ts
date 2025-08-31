import { create } from 'zustand';
import { nanoid } from 'nanoid/non-secure';
import { JSX } from 'react';

type ModalOptions = {
  zIndex?: number;
  dismissOnBackdrop?: boolean;
  backgroundColor?: string;
  maxHeight?: number;
  borderRadius?: number;
  paddingHorizontal?: number;
  paddingTop?: number;
  minHeight?: number;
  shadowColor?: string;
  shadowOpacity?: number;
  elevation?: number;
  handleColor?: string;
  overlayColor?: string;
};

type ModalItem = {
  id: string;
  factory: (closeModal?: () => void) => JSX.Element;
  onClose: () => void;
  options?: ModalOptions;
};

type ToastItem = {
  id: string;
  message: string;
  duration: number;
};

type PortalState = {
  activeModals: ModalItem[];
  modalQueue: ModalItem[];
  toasts: ToastItem[];
  loaderVisible: boolean;
  showModal: (modal: Omit<ModalItem, 'id'>) => void;
  hideModal: (id: string) => void;
  showToast: (message: string, duration?: number) => void;
  showLoader: () => void;
  hideLoader: () => void;
};

export const usePortalStore = create<PortalState>((set, get) => ({
  activeModals: [],
  modalQueue: [],
  toasts: [],
  loaderVisible: false,

  showModal: modal => {
    const id = nanoid();
    const modalItem: ModalItem = { ...modal, id };

    set(state => {
      if (state.activeModals.length < 10) {
        return { activeModals: [...state.activeModals, modalItem] };
      } else {
        return { modalQueue: [...state.modalQueue, modalItem] };
      }
    });
  },

  hideModal: id => {
    set(state => {
      const filtered = state.activeModals.filter(m => m.id !== id);
      let nextActive = [...filtered];

      if (state.modalQueue.length > 0 && nextActive.length < 10) {
        const slots = 10 - nextActive.length;
        const toAdd = state.modalQueue.slice(0, slots);
        nextActive = [...nextActive, ...toAdd];
      }

      const newQueue = state.modalQueue.slice(
        Math.min(state.modalQueue.length, 10 - filtered.length),
      );

      return {
        activeModals: nextActive,
        modalQueue: newQueue,
      };
    });
  },

  showToast: (message, duration = 2500) => {
    const id = nanoid();
    const toast: ToastItem = { id, message, duration };
    set(state => ({ toasts: [...state.toasts, toast] }));

    setTimeout(() => {
      set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
    }, duration);
  },

  showLoader: () => set({ loaderVisible: true }),
  hideLoader: () => set({ loaderVisible: false }),
}));
