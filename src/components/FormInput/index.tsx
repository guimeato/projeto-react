import styles from './styles.module.css';
import type { ComponentProps } from 'react';

interface InputProps extends ComponentProps<'textarea'>{}



export default function FormInput(props: InputProps){
  return(
    <textarea className={styles.inputContainer}
    {...props}
    />
  );
}