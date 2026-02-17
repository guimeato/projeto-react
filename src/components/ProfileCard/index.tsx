import styles from './styles.module.css'

interface ProfileCardProps{
  banner: string;
  profileImage: string;
  name: string;
  role:string;
}

export default function ProfileCard({banner, profileImage, name, role}: ProfileCardProps){
  return(
    <div className={styles.profileContainer}>

      <div  className={styles.bannerContainer}>
        <img className={styles.bannerImage} src={banner}/>
      </div>

      <img className={styles.profileImage} src={profileImage}/>

      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
        <p className={styles.role}>{role}</p>
      </div>

    </div>
  );
}