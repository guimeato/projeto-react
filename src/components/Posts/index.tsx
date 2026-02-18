import { useState } from 'react';
import Button from '../Button';
import FormInput from '../FormInput';
import styles from './styles.module.css'
import {Comment} from '../Comment';

interface PostsProps{
  profilePicture: string;
  name: string;
  role: string;
  message: string;
}

export default function Posts({profilePicture, name, role, message}: PostsProps){

  const [comments,setComments] = useState<string[]>([]);

  const [newCommentText, setNewCommentText] = useState('');

  function handleCreateNewComment(e: React.FormEvent){
    e.preventDefault();

    if(newCommentText.trim() === ''){
      return;
    }
    setComments([...comments, newCommentText]); 
    setNewCommentText(''); 
  }


function deleteComment(commentToDelete: string) {
  const commentsWithoutDeletedOne = comments.filter(comment => {
    return comment !== commentToDelete;
  });

  setComments(commentsWithoutDeletedOne);
}

  return (
    <article className={styles.postContainer}>
      <div className={styles.profile}>
        <img className={styles.profilePicture} src={profilePicture}/>
        <div className={styles.profileInfo}>
          <p className={styles.profileName}>{name}</p>
          <p className={styles.profileRole}>{role}</p>
        </div>
        <p className={styles.time}>Publicado a 2h</p>
        
      </div>

      <div className={styles.containerMessage}><p className={styles.message}>{message}</p></div>
      
      <form onSubmit={handleCreateNewComment} className={styles.containerFeedback}>
        <strong className={styles.feedback}>Deixe seu feedback</strong>
        <FormInput
          placeholder='Escreva um comentário...'
          value={newCommentText}
          onChange={(e:any)=> setNewCommentText(e.target.value)}
          required
        />
        <Button
          title='Comentar'
          type='submit'
          disabled={newCommentText.length === 0}
        />
      </form>
          <div className={styles.commentList}>
      {comments.map(comment => {
        return (
          <Comment
            key={comment} 
            content={comment} 
            onDeleteComment={deleteComment} 
          />
        );
      })}
    </div>
    </article>
  );
}