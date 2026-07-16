import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaUser } from 'react-icons/fa';
import PageTransition from '../../components/PageTransition/PageTransition';
import SectionDivider from '../../components/SectionDivider/SectionDivider';
import familyTreeData from '../../data/familyTree';
import styles from './FamilyTreePage.module.scss';

const PersonNode = ({ person, isCenter }) => {
  const [expanded, setExpanded] = useState(false);

  if (!person) return null;

  return (
    <motion.div
      className={`${styles.node} ${isCenter ? styles.centerNode : ''}`}
      whileHover={{ scale: 1.03 }}
      layout
    >
      <div className={styles.nodeCard}>
        <div className={styles.avatar}>
          {person.photo ? (
            <img src={person.photo} alt={person.name} loading="lazy" />
          ) : (
            <FaUser />
          )}
          <div className={styles.avatarRing} />
        </div>
        <h3 className={styles.personName}>{person.name}</h3>
        <p className={styles.personRole}>{person.role || person.relation}</p>
        {person.occupation && (
          <p className={styles.personOcc}>{person.occupation}</p>
        )}
        {person.spouse && (
          <p className={styles.personSpouse}>❤ {person.spouse}</p>
        )}
        {person.children?.length > 0 && (
          <button
            className={styles.expandBtn}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <FaChevronUp /> : <FaChevronDown />}
            {person.children.length} {person.children.length === 1 ? 'child' : 'children'}
          </button>
        )}
      </div>
      {/* Children */}
      <AnimatePresence>
        {expanded && person.children?.length > 0 && (
          <motion.div
            className={styles.children}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.childLine} />
            <div className={styles.childrenRow}>
              {person.children.map((child, i) => (
                <div key={i} className={styles.childNode}>
                  <div className={styles.childAvatar}><FaUser /></div>
                  <span>{child}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FamilySide = ({ data, side }) => (
  <div className={`${styles.side} ${side === 'bride' ? styles.brideSide : styles.groomSide}`}>
    <h2 className={styles.sideTitle}>
      {side === 'bride' ? "Bride's Family" : "Groom's Family"}
    </h2>

    {/* Grandparents */}
    <div className={styles.generation}>
      <span className={styles.genLabel}>Grandparents</span>
      <div className={styles.genRow}>
        {Object.values(data.grandparents?.paternal || {}).map((p, i) => p.name && (
          <PersonNode key={`p-${i}`} person={{ ...p, role: p.role }} />
        ))}
        {Object.values(data.grandparents?.maternal || {}).map((p, i) => p.name && (
          <PersonNode key={`m-${i}`} person={{ ...p, role: p.role }} />
        ))}
      </div>
    </div>

    {/* Connecting line */}
    <div className={styles.genConnector} />

    {/* Parents */}
    <div className={styles.generation}>
      <span className={styles.genLabel}>Parents</span>
      <div className={styles.genRow}>
        <PersonNode person={data.parents.father} />
        <PersonNode person={data.parents.mother} />
      </div>
    </div>

    {/* Connecting line */}
    <div className={styles.genConnector} />

    {/* Siblings */}
    {data.siblings?.length > 0 && (
      <div className={styles.generation}>
        <span className={styles.genLabel}>Siblings</span>
        <div className={styles.genRow}>
          {data.siblings.map((s, i) => (
            <PersonNode key={i} person={s} />
          ))}
        </div>
      </div>
    )}
  </div>
);

const FamilyTreePage = () => {
  return (
    <PageTransition>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.headerBg} />
        <motion.div
          className={styles.headerContent}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className={styles.eyebrow}>Roots & Wings</span>
          <h1 className={styles.title}>Family Tree</h1>
          <p className={styles.subtitle}>
            Two families, one heart — blessed by generations of love
          </p>
        </motion.div>
      </section>

      <SectionDivider variant="mandala" />

      {/* Center couple */}
      <section className={styles.coupleSection}>
        <div className={styles.centerCouple}>
          <PersonNode person={familyTreeData.groom} isCenter />
          <motion.div
            className={styles.heartCenter}
            animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            ❤
          </motion.div>
          <PersonNode person={familyTreeData.bride} isCenter />
        </div>
      </section>

      {/* Two family trees */}
      <section className={styles.treesSection}>
        <div className={styles.container}>
          <div className={styles.treesGrid}>
            <FamilySide data={familyTreeData.groom} side="groom" />
            <div className={styles.treeDivider}>
              <div className={styles.treeDividerLine} />
              <span className={styles.treeDividerSymbol}>ॐ</span>
              <div className={styles.treeDividerLine} />
            </div>
            <FamilySide data={familyTreeData.bride} side="bride" />
          </div>
        </div>
      </section>

      <SectionDivider variant="lotus" />
    </PageTransition>
  );
};

export default FamilyTreePage;
