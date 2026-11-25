import { useTheme } from 'next-themes';

import styles from './style.module.scss';

const ThemeChanger = () => {
  const { theme, setTheme } = useTheme('light');

  return (
    <div className={styles.toggle}>
      <input
        type='checkbox'
        id='checktoggle'
        checked={theme === 'dark' ? true : false}
        onChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />
      <label htmlFor='checktoggle'></label>
    </div>
  );
};

export default ThemeChanger;
