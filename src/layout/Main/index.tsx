import ProfileCard from '../../components/ProfileCard';
import styles from './styles.module.css';
import photo from '../../assets/WhatsApp Image 2026-01-25 at 22.47.14 (1).jpeg';
import Posts from '../../components/Posts';

export default function Main(){

  const posts = [
  { 
    id: 1,
    profilePicture: "https://i.pravatar.cc/150?img=12",
    name: "Carlos Mendes",
    role: "Designer UX",
    message: "Acabei de finalizar o design do novo dashboard da aplicação. Foi um processo intenso de pesquisa com usuários, criação de wireframes e vários testes de usabilidade. A ideia foi deixar a navegação mais intuitiva e reduzir o tempo de execução das tarefas principais. Também revisei a hierarquia visual para melhorar a leitura dos dados. O que vocês acharam das novas cores e da disposição das informações?"
  },
  {
    id: 2,
    profilePicture: "https://i.pravatar.cc/150?img=5",
    name: "Thais Gomes",
    role: "Product Manager",
    message: "Estamos preparando novidades incríveis para a próxima sprint. Nosso foco está em melhorar a experiência do usuário final, simplificando fluxos que antes estavam complexos e adicionando funcionalidades solicitadas pelo time de suporte. Também estamos analisando métricas recentes para entender onde estão os maiores pontos de fricção na jornada do usuário. Se tudo correr bem, em breve teremos um beta interno para testes."
  },
  {
    id: 3,
    profilePicture: photo,
    name: "Guilherme Meato",
    role: "Desenvolvedor Frontend",
    message: "Hoje implementei o sistema de comentários com React e estou bem satisfeito com o resultado. Consegui organizar melhor os componentes, melhorar a performance das renderizações e deixar o código mais escalável. Aproveitei também para aplicar boas práticas de tipagem com TypeScript e separar melhor as responsabilidades entre layout e lógica. Ainda pretendo adicionar suporte a respostas aninhadas e talvez um sistema de likes."
  }
];

  return(
    <main className={styles.main}>
      <ProfileCard
        banner='https://i7host.com.br/blog/wp-content/webp-express/webp-images/uploads/2022/04/capa-o-que-e-Front-end.jpg.webp'
        profileImage={photo}
        name='Guilherme Meato'
        role='Dev Front-end'
      />
      <div className={styles.postsContainer}>
        {posts.map((post)=> (
          <Posts
          profilePicture = {post.profilePicture}
          name = {post.name}
          role = {post.role}
          message = {post.message}
          key={post.id}
          />
        ))}
      </div>
    </main>
  );
}