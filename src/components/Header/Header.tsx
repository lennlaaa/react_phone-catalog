import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

export const Header = () => {
  return (
    <header className={styles.container}>
      <div className={styles.container_logo}>
        <Link to="/" className={styles.logo} aria-label="Nice Gadgets">
          <span className={styles.logo_text}>Nice Gadgets</span>
          <img
            src="/img/logo/logo.svg"
            alt=""
            aria-hidden="true"
            className={styles.logo_image}
          />
        </Link>
      </div>

      <div className={styles.container_navigation}>
        <NavLink
          to="/phones"
          className={({ isActive }) =>
            isActive
              ? `${styles.navigation_link} ${styles.active}`
              : styles.navigation_link
          }
        >
          Phones
        </NavLink>
        <NavLink
          to="/tablets"
          className={({ isActive }) =>
            isActive
              ? `${styles.navigation_link} ${styles.active}`
              : styles.navigation_link
          }
        >
          Tablets
        </NavLink>
        <NavLink
          to="/accessories"
          className={({ isActive }) =>
            isActive
              ? `${styles.navigation_link} ${styles.active}`
              : styles.navigation_link
          }
        >
          Accessories
        </NavLink>
      </div>

      <div className={styles.container_actions}>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive
              ? `${styles.actions_link} ${styles.active}`
              : styles.actions_link
          }
        >
          <img src="/img/Icons/heart.svg" alt="Favorites" />
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive
              ? `${styles.actions_link} ${styles.active}`
              : styles.actions_link
          }
        >
          <img src="/img/Icons/group.svg" alt="Cart" />
        </NavLink>
      </div>
    </header>
  );
};
