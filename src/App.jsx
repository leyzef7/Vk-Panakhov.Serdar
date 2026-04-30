import styles from './App.module.css';

function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>MiniStore</h1>

      <div className={styles.apps}>
        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/20/400/200" alt="Календарь" />
          <h3>Календарь</h3>
          <div className={styles.category}>Продуктивность</div>
          <p className={styles.description}>Планируй встречи и события</p>
        </div>

        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/15/400/200" alt="Погода" />
          <h3>Погода</h3>
          <div className={styles.category}>Информация</div>
          <p className={styles.description}>Прогноз погоды на неделю</p>
        </div>

        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/1/400/200" alt="Заметки" />
          <h3>Заметки</h3>
          <div className={styles.category}>Работа</div>
          <p className={styles.description}>Быстрые записи и списки</p>
        </div>

        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/0/400/200" alt="Калькулятор" />
          <h3>Калькулятор</h3>
          <div className={styles.category}>Инструменты</div>
          <p className={styles.description}>Простые вычисления</p>
        </div>

        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/91/400/200" alt="Трекер привычек" />
          <h3>Трекер привычек</h3>
          <div className={styles.category}>Здоровье</div>
          <p className={styles.description}>Формируй полезные привычки</p>
        </div>

        <div className={styles.card}>
          <img className={styles.image} src="https://picsum.photos/id/96/400/200" alt="Фотогалерея" />
          <h3>Фотогалерея</h3>
          <div className={styles.category}>Медиа</div>
          <p className={styles.description}>Храни и смотри фото</p>
        </div>
      </div>
    </main>
  );
}

export default App;