import styles from './style.module.scss';
import ThemeChanger from '../themeChanger';
import Meta from '../meta';
import { description as intro, siteTitle } from '../../utils';

export default function Layout({
  children,
  title = siteTitle,
  description = intro,
  canonical = 'https://isarubim.com',
  image = '/images/profile.jpg',
  locale = 'pt_BR',
}) {
  return (
    <div className={styles.container}>
      <ThemeChanger />
      <Meta
        title={title}
        description={description}
        canonical={canonical}
        image={image}
        locale={locale}
      />
      <section className={styles.wrapper}>
        <main>{children}</main>
        <footer className={styles.creator}>
          Built with <span>💜</span> {siteTitle}.
        </footer>
      </section>
    </div>
  );
}
