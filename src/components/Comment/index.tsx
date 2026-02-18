import { useState } from 'react';
import { ThumbsUpIcon, TrashIcon } from '@phosphor-icons/react';
import styles from './styles.module.css';
import photo from '../../assets/WhatsApp Image 2026-01-25 at 22.47.14 (1).jpeg';

interface CommentProps {
  content: string;
  onDeleteComment: (comment: string) => void;
}

export function Comment({ content, onDeleteComment }: CommentProps) {

  const [likeCount, setLikeCount] = useState(0);


  function handleLikeComment() {
    setLikeCount(likeCount + 1);
  }


  function handleDeleteComment() {
    onDeleteComment(content);
  }

  return (
    <div className={styles.commentBox}>
      <img src={photo} alt="Perfil" />

      <div className={styles.commentArea}>
        <div className={styles.commentContent}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>Guilherme Meato</strong>
              <time title="11 de Maio às 08:13h" dateTime="2022-05-11 08:13:30">Cerca de 2h atrás</time>
            </div>

            <button onClick={handleDeleteComment} title="Deletar comentário">
              <TrashIcon size={24} />
            </button>
          </header>

          <p>{content}</p>
        </div>

        <footer>
          <button onClick={handleLikeComment}>
            <ThumbsUpIcon size={20} />
            Like <span>{likeCount}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}