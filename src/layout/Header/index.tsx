import logo from '../../assets/Logo1.svg';
import styles from './styles.module.css'

export default function Header(){
  return(
    <header className={styles.header}>
      <img src={logo} alt="Logo da IN Junior"/>
      <span className={styles.feedText}>Feed</span>
    </header>
  );
}