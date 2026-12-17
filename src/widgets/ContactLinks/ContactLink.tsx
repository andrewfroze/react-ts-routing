import styles from './contactLinks.module.css';

interface ContactLinkProps {
  href: string;
  image: string;
  ariaLabel: string;
  alt: string;
  imageClassName?: string;
}

const ContactLink = ({ href, image, ariaLabel, alt, imageClassName }: ContactLinkProps) => {
  return (
    <div className={styles.contactLinkContainer}>
      <a href={href} className={styles.contactLink} target="_blank" rel="noopener noreferrer">
        <img
          className={`${styles.contactLinkImage} ${imageClassName ?? ''}`}
          src={image}
          alt={alt}
          aria-label={ariaLabel}
        />
      </a>
    </div>
  );
};

export default ContactLink;
