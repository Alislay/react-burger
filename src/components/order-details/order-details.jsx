import { CheckMarkIcon } from '@krgaa/react-developer-burger-ui-components';
import clsx from 'clsx';

import styles from './order-details.module.css';

export default function OrderDetails({ order }) {
  return (
    <section className={styles.order_details_container}>
      <h3 className={clsx(styles.order_number, 'text', 'text_type_digits-large')}>
        {order._id}
      </h3>
      <p className="text text_type_main-medium p-4 pb-8">идентификатор заказа</p>
      <CheckMarkIcon className={clsx(styles.icon, 'p-4')} />
      <p className="text text_type_main-small pt-8">{order.statusText}</p>
      <p className="text text_type_main-small text_color_inactive p-4">
        {order.additionalText}
      </p>
    </section>
  );
}
