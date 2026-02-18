import styles from './styles.module.css';
import type { ComponentProps } from 'react';

interface ButtonProps extends ComponentProps<'button'>{
  title:string;
}

export default function Button({title,...props}: ButtonProps){
  return(
    <button className={styles.buttonContainer} {...props}>
      {title}
    </button>
  );
}