import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { clsx } from 'clsx';

import styles from './constructor-element-wrap.module.css';

export default function ConstructorElementWrap({ ingredient, type, handleDelete }) {
  return (
    <div className={clsx(styles.wrapper, 'p-2')}>
      {!type && <DragIcon type="primary" className="p-2" />}
      {type && <DragIcon className={clsx(styles.invisible, 'p-2')} />}
      <ConstructorElement
        isLocked={ingredient.isLocked}
        price={ingredient.price}
        text={ingredient.name}
        thumbnail={ingredient.image_mobile}
        type={type}
        handleClose={handleDelete}
      />
    </div>
  );
}
