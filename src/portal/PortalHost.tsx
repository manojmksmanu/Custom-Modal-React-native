import React from 'react';
import { View } from 'react-native';
import { usePortalStore } from './store';
import CustomModal from './modals/CustomModal';
import ToastContainer from './toast/ToastContainer';
import Loader from './loader/Loader';

export default function PortalHost() {
  const { activeModals, toasts, loaderVisible, hideModal } = usePortalStore();

  return (
    <View
      style={{
        flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'box-none',
      }}
    >
      {activeModals.map(modal => (
        <CustomModal
          key={modal.id}
          factory={modal.factory}
          onClose={() => hideModal(modal.id)}
          options={modal.options}
        />
      ))}
      {/* <ToastContainer toasts={toasts} />
      {loaderVisible && <Loader />} */}
    </View>
  );
}
