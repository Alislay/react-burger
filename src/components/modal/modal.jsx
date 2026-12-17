import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import ModalOverlay from '../modal-overlay/modal-overlay';

import styles from './modal.module.css';

const modalRoot = document.getElementById('modalRoot');

export function Modal({ children, header, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyPressed = (ev) => {
      if (ev.code === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyPressed);
    return () => window.removeEventListener('keydown', onKeyPressed);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <>
      <ModalOverlay onClick={onClose} />
      <div className={clsx(styles.modal_container, 'pl-8', 'pr-8', 'pb-4', 'pt-4')}>
        <section className={styles.modal_header}>
          <h3 className="text_type_main-medium">{header}</h3>
          <CloseIcon type="primary" onClick={onClose} />
        </section>
        <section className={clsx(styles.modal_content, 'pl-8', 'pr-8', 'pb-8')}>
          {children}
        </section>
      </div>
    </>,
    modalRoot
  );
}
