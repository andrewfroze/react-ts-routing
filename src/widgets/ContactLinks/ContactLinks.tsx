import ContactLink from './ContactLink';
import styles from './contactLinks.module.css';

const ContactLinks = () => {
  return (
    <footer className={styles.contactLinks}>
      <ContactLink
        href="https://github.com/andrewfroze"
        image="https://cdn.simpleicons.org/github"
        ariaLabel="Author's github"
        alt="GitHub"
        imageClassName={styles.githubImage}
      />
      <ContactLink
        href="https://rs.school/ru/courses/reactjs"
        image="https://cdn.simpleicons.org/react"
        ariaLabel="React course"
        alt="React"
      />
    </footer>
  );
};

export default ContactLinks;
