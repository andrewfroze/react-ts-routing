import styles from './CharacterStatus.module.css';

interface CharacterStatusProps {
  species: string;
  status: string;
  gender: string;
  className?: string;
}

const CharacterStatus = ({ species, status, gender, className }: CharacterStatusProps) => {
  const statusClass =
    status === 'Alive' ? styles.alive : status === 'Dead' ? styles.dead : styles.unknown;
  const genderSymbol = gender === 'Male' ? '♂' : gender === 'Female' ? '♀' : null;

  return (
    <>
      <p className={`${styles.status} ${className ?? ''}`}>
        <span className={`${styles.statusIndicator} ${statusClass}`} aria-hidden="true" />
        <span>
          {species} - {status}
        </span>
      </p>
      <p className={`${styles.status} ${className ?? ''}`}>
        <span>
          {genderSymbol && <span aria-hidden="true">{genderSymbol} </span>}
          {gender}
        </span>
      </p>
    </>
  );
};

export default CharacterStatus;
