import { ChevronDown } from 'lucide-react';
import { type FC, type ReactNode, useId, useState } from 'react';

import { loadTexts, save } from '@/shared/lib/storage';

import styles from './CallCard.module.css';
import { Button } from './controls';

// the ids of the folded cards, kept on this device for every lesson
const FOLDED_KEY = 'call:folded';

type CallCardProps = {
  id: string;
  title: string;
  actions?: ReactNode;
  className?: string | undefined;
  children: ReactNode;
};

/** A card of lesson mode that folds: its title is a button, and a folded card stays folded on
    this device until it is opened again. Folding only hides the card, so a call or the board
    in it goes on. The actions next to the title show while the card is open. */
const CallCard: FC<CallCardProps> = ({ id, title, actions, className = '', children }) => {
  const [isFolded, setFolded] = useState(() => loadTexts(FOLDED_KEY).includes(id));
  const bodyId = useId();

  const toggle = () => {
    const folded = !isFolded;
    setFolded(folded);
    // read again: another card may have changed the list since this one was drawn
    const others = loadTexts(FOLDED_KEY).filter((saved) => saved !== id);
    save(FOLDED_KEY, folded ? [...others, id] : others);
  };

  return (
    <section
      className={`${styles['call-card']} ${className}${isFolded ? ` ${styles.folded}` : ''}`.trim()}
    >
      <div className={styles['call-card-head']}>
        <h2>
          <Button
            variant="unstyled"
            className={styles['fold-button']}
            aria-expanded={!isFolded}
            aria-controls={bodyId}
            onClick={toggle}
          >
            <ChevronDown size={16} className={styles['fold-mark']} aria-hidden="true" />
            {title}
          </Button>
        </h2>
        {!isFolded && actions}
      </div>
      <div id={bodyId} className={styles['call-card-body']} hidden={isFolded}>
        {children}
      </div>
    </section>
  );
};

export default CallCard;
