import styles from './modal-overlay.module.css';

export default function ModalOverlay({ onClick }) {
  return <div className={styles.modal_overlay} onClick={onClick}></div>;
}
