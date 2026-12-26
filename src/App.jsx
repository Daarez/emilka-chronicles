import React, { useState, useEffect, useRef } from 'react';

const CH34_SCENES = {
  '3.1A': {
    file: '3.1A.mp4',
    title: 'Глава 3: Начало расследования',
    prompt: 'Как начнём осмотр?',
    choices: [
      { label: 'Пойти к летней кухне к Элвису', next: '3.1B' },
      { label: 'Сразу перейти к первой зацепке', next: '3.2' },
    ],
  },
  '3.1B': {
    file: '3.1B.mp4',
    title: 'Встреча с Элвисом',
    prompt: 'Элвис проснулся! Двигаемся дальше:',
    choices: [{ label: 'Обсудить план с командой', next: '3.2' }],
  },
  '3.2': {
    file: '3.2.mp4',
    title: 'Первая зацепка',
    prompt: 'Какой вариант проверим?',
    choices: [
      { label: 'Проверить двор вместе с Элвисом', next: '3.3A' },
      { label: 'Осмотреть окрестности сарая', next: '3.3B' },
    ],
  },
  '3.3A': {
    file: '3.3A.mp4',
    title: 'Осмотр двора с Элвисом',
    prompt: 'След ведёт к старому сараю:',
    choices: [
      { label: 'Идти к старому сараю', next: '3.4' },
      { label: 'Проверить второй след у сарая', next: '3.3B' },
    ],
  },
  '3.3B': {
    file: '3.3B.mp4',
    title: 'Осмотр у старого сарая',
    prompt: 'Внутри сарая кто-то есть!',
    choices: [{ label: 'Заглянуть в старый сарай', next: '3.4' }],
  },
  '3.4': {
    file: '3.4.mp4',
    title: 'Старый сарай',
    prompt: 'В сарае мелькнула рыжая тень:',
    choices: [{ label: 'Поговорить с котом Бароном', next: '3.5' }],
  },
  '3.5': {
    file: '3.5.mp4',
    title: 'Кот Барон',
    prompt: 'Эмильке нужна надёжная помощь — пора позвать союзника из прошлой истории:',
    dynamicChoice: 'ch2Ally',
  },
  '3.6A': {
    file: '3.6A.mp4',
    title: 'Помощь Элвиса',
    prompt: 'Элвис помнит справедливость Эмильки и готов помочь!',
    choices: [{ label: 'Перейти к общему плану', next: '3.7' }],
  },
  '3.6B': {
    file: '3.6B.mp4',
    title: 'Помощь Хани',
    prompt: 'Ханя ценит честность Эмильки и выходит на подмогу!',
    choices: [{ label: 'Перейти к общему плану', next: '3.7' }],
  },
  '3.6C': {
    file: '3.6C.mp4',
    title: 'Помощь Гриши',
    prompt: 'Гриша благодарен за доброту и спешит на выручку!',
    choices: [{ label: 'Перейти к общему плану', next: '3.7' }],
  },
  '3.7': {
    file: '3.7.mp4',
    title: 'Развилка перед финалом Главы 3',
    prompt: 'Какой ход выбираем?',
    choices: [
      { label: 'Действовать скрытно', next: '3.7A' },
      { label: 'Пойти на хитрость', next: '3.7B' },
      { label: 'Действовать решительно', next: '3.7C' },
    ],
  },
  '3.7A': {
    file: '3.7A.mp4',
    title: 'Скрытный манёвр',
    prompt: 'Все детали складываются вместе:',
    choices: [{ label: 'К финалу Главы 3', next: '3.8' }],
  },
  '3.7B': {
    file: '3.7B.mp4',
    title: 'Хитрый ход',
    prompt: 'Все детали складываются вместе:',
    choices: [{ label: 'К финалу Главы 3', next: '3.8' }],
  },
  '3.7C': {
    file: '3.7C.mp4',
    title: 'Решительный шаг',
    prompt: 'Все детали складываются вместе:',
    choices: [{ label: 'К финалу Главы 3', next: '3.8' }],
  },
  '3.8': {
    file: '3.8.mp4',
    title: 'Финал Главы 3',
    prompt: 'Команда выходит на след главного сундука:',
    choices: [{ label: 'Начать Главу 4', next: '4.1' }],
  },
  '4.1': {
    file: '4.1.mp4',
    title: 'Глава 4: Расследование в гасиенде',
    prompt: 'Выбери направление поиска улик:',
    choices: [
      { label: '🔑 Осмотреть двор и навес', next: '4.2A', clue: 'key' },
      { label: '📜 Пойти по следу Элвиса', next: '4.3A', clue: 'cipher' },
      { label: '🏅 Проверить волчаков и бандитов', next: '4.4A', clue: 'medallion' },
    ],
  },
  '4.2A': {
    file: '4.2A.mp4',
    title: 'Осмотр двора',
    prompt: 'Как проверим двор?',
    choices: [
      { label: 'Проверить навес', next: '4.2B' },
      { label: 'Пойти по следам у стены', next: '4.2C' },
    ],
  },
  '4.2B': {
    file: '4.2B.mp4',
    title: 'Проверка навеса',
    prompt: 'След ведёт дальше:',
    choices: [{ label: 'Обыскать тайник', next: '4.2D' }],
  },
  '4.2C': {
    file: '4.2C.mp4',
    title: 'Следы у стены',
    prompt: 'Зацепка найдена:',
    choices: [{ label: 'Подойти к тайнику', next: '4.2D' }],
  },
  '4.2D': {
    file: '4.2D.mp4',
    title: 'Препятствие у тайника',
    prompt: 'Осталось забрать находку:',
    choices: [{ label: 'Забрать старинный ключ', next: '4.2E', clue: 'key' }],
  },
  '4.2E': {
    file: '4.2E.mp4',
    title: 'Улика найдена: Старинный ключ',
    prompt: 'Куда дальше?',
    choices: [{ label: 'Вернуться к выбору направлений', next: '4.1', clue: 'key' }],
  },
  '4.3A': {
    file: '4.3A.mp4',
    title: 'Поиски с Элвисом',
    prompt: 'Куда пойдёт Элвис?',
    choices: [
      { label: 'Дальний угол участка', next: '4.3B' },
      { label: 'Старая кладка', next: '4.3C' },
    ],
  },
  '4.3B': {
    file: '4.3B.mp4',
    title: 'След Элвиса',
    prompt: 'Элвис что-то учуял:',
    choices: [{ label: 'Проверить находку', next: '4.3D' }],
  },
  '4.3C': {
    file: '4.3C.mp4',
    title: 'Осмотр тайника',
    prompt: 'Найдена подсказка:',
    choices: [{ label: 'Забрать свёрток', next: '4.3D' }],
  },
  '4.3D': {
    file: '4.3D.mp4',
    title: 'Разгадка следа',
    prompt: 'Осталось зафиксировать улику:',
    choices: [{ label: 'Забрать записку с шифром', next: '4.3E', clue: 'cipher' }],
  },
  '4.3E': {
    file: '4.3E.mp4',
    title: 'Улика найдена: Шифр',
    prompt: 'Куда дальше?',
    choices: [{ label: 'Вернуться к выбору направлений', next: '4.1', clue: 'cipher' }],
  },
  '4.4A': {
    file: '4.4A.mp4',
    title: 'Бандиты у стен гасиенды',
    prompt: 'С чего начнём?',
    choices: [
      { label: 'Осмотреть следы у ворот', next: '4.4D' },
      { label: 'Поговорить с Бароном', next: '4.4E' },
      { label: 'Перейти к выбору плана у тайника', next: '4.4F' },
    ],
  },
  '4.4D': {
    file: '4.4D.mp4',
    title: 'Следы и приманка',
    prompt: 'Двигаемся к плану:',
    choices: [{ label: 'Перейти к выбору плана', next: '4.4F' }],
  },
  '4.4E': {
    file: '4.4E.mp4',
    title: 'Разговор с Бароном',
    prompt: 'Двигаемся к плану:',
    choices: [{ label: 'Перейти к выбору плана', next: '4.4F' }],
  },
  '4.4F': {
    file: '4.4F.mp4',
    title: 'Выбор плана',
    prompt: 'Какой план выбираем?',
    choices: [
      { label: '🐺 «Волчий напор»', next: '4.4B' },
      { label: '🧠 «Ловушка Эмильки»', next: '4.4C' },
      { label: '🍖 Пустить Гришу вперёд', next: '4.4G' },
    ],
  },
  '4.4G': {
    file: '4.4G.mp4',
    title: 'Тупик: Гриша отвлёкся',
    prompt: 'Нужен другой план:',
    choices: [{ label: '↩ Вернуться к выбору плана', next: '4.4F' }],
  },
  '4.4B': {
    file: '4.4B.mp4',
    title: '«Волчий напор» сработал',
    prompt: 'Осталось осмотреть медальон:',
    choices: [{ label: 'Проверить метку на медальоне', next: '4.4K' }],
  },
  '4.4C': {
    file: '4.4C.mp4',
    title: '«Ловушка Эмильки» сработала',
    prompt: 'Осталось осмотреть медальон:',
    choices: [{ label: 'Проверить метку на медальоне', next: '4.4K' }],
  },
  '4.4K': {
    file: '4.4K.mp4',
    title: 'Улика найдена: Медальон',
    prompt: 'Медальон у нас!',
    choices: [{ label: 'К общему сбору команды', next: '4.5', clue: 'medallion' }],
  },
  '4.5': {
    file: '4.5.mp4',
    title: 'Победный сбор всей шестёрки',
    prompt: 'Все три улики собраны — открываем Доску улик:',
    choices: [{ label: '🧩 Открыть Доску улик', action: 'board' }],
  },
  '4.6A': {
    file: '4.6A.mp4',
    title: 'У главного сундука',
    prompt: 'Как будем открывать сундук?',
    choices: [
      { label: '🔑 Повернуть ключ сразу', next: '4.6B' },
      { label: '🔢 Ввести код 4-7-2 без медальона', next: '4.6B' },
      { label: '✅ Медальон → 4-7-2 → Ключ', next: '4.6C' },
    ],
  },
  '4.6B': {
    file: '4.6B.mp4',
    title: 'Ловушка сработала',
    prompt: 'Попробуем снова:',
    choices: [
      { label: '↩ Вернуться к замку', next: '4.6A' },
      { label: '🧩 На Доску улик', action: 'board' },
    ],
  },
  '4.6C': {
    file: '4.6C.mp4',
    title: 'Сундук открыт! Старая карта',
    prompt: 'Глава 4 пройдена — найдена Старая карта к Главе 5.',
    choices: [{ label: '↺ Начать с Главы 1', next: 'ch1_01_bedroom_prologue' }],
  },
};

export default function App() {
  const [currentNode, setCurrentNode] = useState('ch1_01_bedroom_prologue');
  const [showBoard, setShowBoard] = useState(false);
  const [selectedClue, setSelectedClue] = useState(null);
  const [slots, setSlots] = useState({ 1: false, 2: false, 3: false });
  const [dials, setDials] = useState([0, 0, 0]);
  const [videoError, setVideoError] = useState(false);

  const [flags, setFlags] = useState({
    hasCactusFur: false,
    hasKitchenFur: false,
    hasCookie: false,
    baronBetrayed: false,
    elvisOffended: false,
    ch2Choice: 'elvis', // 'hanya' | 'elvis' | 'grisha'
    clueKey: false,
    clueCipher: false,
    clueMedallion: false,
  });

  const videoRef = useRef(null);
  const isCh34 = Boolean(CH34_SCENES[currentNode]);
  const scene = CH34_SCENES[currentNode];

  useEffect(() => {
    setVideoError(false);
    if (!showBoard && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentNode, showBoard]);

  const goTo = (node, updates = {}) => {
    setShowBoard(false);
    setFlags((prev) => ({ ...prev, ...updates }));
    setCurrentNode(node);
  };

  const getVideoSrc = () => {
    if (isCh34) return `./videos/ch3_4/${scene.file}`;
    return `./videos/${currentNode}.mp4`;
  };

  const getSceneChoices = () => {
    if (!scene) return [];
    if (scene.dynamicChoice === 'ch2Ally') {
      if (flags.ch2Choice === 'hanya') {
        return [{ label: 'Позвать на помощь Ханю (за честность в деле о гриле)', next: '3.6B' }];
      }
      if (flags.ch2Choice === 'grisha') {
        return [{ label: 'Позвать на помощь Гришу (он благодарен за сохранённый секрет)', next: '3.6C' }];
      }
      return [{ label: 'Позвать на помощь Элвиса (он помнит справедливость в деле о гриле)', next: '3.6A' }];
    }
    return scene.choices || [];
  };

  const assignSlot = (slotNum, expected) => {
    if (slots[slotNum] || selectedClue !== expected) return;
    setSlots((prev) => ({ ...prev, [slotNum]: true }));
    setSelectedClue(null);
  };

  const spinDial = (idx, delta) => {
    setDials((prev) => {
      const next = [...prev];
      next[idx] = (next[idx] + delta + 10) % 10;
      return next;
    });
  };

  const boardReady =
    slots[1] && slots[2] && slots[3] && dials[0] === 4 && dials[1] === 7 && dials[2] === 2;

  return (
    <div style={{ maxWidth: '920px', margin: '20px auto', fontFamily: 'Arial, sans-serif', background: '#f4f1ea', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
        <div>
          <h1 style={{ color: '#5a3d28', margin: 0 }}>Хроники Принцессы Эмильки</h1>
          <p style={{ color: '#8c6d53', fontSize: '14px', margin: '4px 0 0 0' }}>
            {isCh34 ? scene.title : 'Главы 1–2'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button style={miniBtn} onClick={() => goTo('ch1_01_bedroom_prologue')}>Гл. 1–2</button>
          <button style={miniBtn} onClick={() => goTo('3.1A')}>Гл. 3</button>
          <button style={miniBtn} onClick={() => goTo('4.1')}>Гл. 4</button>
          <button style={miniBtn} onClick={() => setShowBoard(true)}>Доска улик</button>
        </div>
      </header>

      {showBoard ? (
        <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #dcd6cd' }}>
          <h3 style={{ marginTop: 0 }}>Доска улик</h3>
          <p>Выбери улику и нажми на этап замка: 1 — Медальон, 2 — Шифр, 3 — Ключ.</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {!slots[1] && <button style={miniBtn} onClick={() => setSelectedClue('medallion')}>🏅 Медальон</button>}
            {!slots[2] && <button style={miniBtn} onClick={() => setSelectedClue('cipher')}>📜 Шифр</button>}
            {!slots[3] && <button style={miniBtn} onClick={() => setSelectedClue('key')}>🔑 Ключ</button>}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '16px' }}>
            {[
              [1, 'medallion', 'Этап 1: Медальон'],
              [2, 'cipher', 'Этап 2: Шифр'],
              [3, 'key', 'Этап 3: Ключ'],
            ].map(([n, exp, label]) => (
              <button key={n} style={{ ...miniBtn, borderColor: slots[n] ? '#2e7d32' : '#5a3d28' }} onClick={() => assignSlot(n, exp)}>
                {slots[n] ? `✅ ${label}` : label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <span>Код (4-7-2):</span>
            {dials.map((val, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button style={miniBtn} onClick={() => spinDial(idx, -1)}>-</button>
                <strong>{val}</strong>
                <button style={miniBtn} onClick={() => spinDial(idx, 1)}>+</button>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ ...btnStyle, opacity: boardReady ? 1 : 0.5 }} disabled={!boardReady} onClick={() => goTo('4.6A')}>
              К главному сундуку →
            </button>
            <button style={miniBtn} onClick={() => setShowBoard(false)}>Назад к видео</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ background: '#000', borderRadius: '8px', overflow: 'hidden', marginBottom: '20px', textAlign: 'center', minHeight: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {videoError ? (
              <div style={{ color: '#fff', padding: '24px' }}>
                <p>Файл не найден: <code>{getVideoSrc()}</code></p>
                <button style={miniBtn} onClick={() => setVideoError(false)}>Повторить</button>
              </div>
            ) : (
              <video
                ref={videoRef}
                key={currentNode}
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                style={{ width: '100%', maxHeight: '480px', objectFit: 'contain' }}
              >
                <source src={getVideoSrc()} type="video/mp4" />
              </video>
            )}
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #dcd6cd' }}>
            {isCh34 ? (
              <div>
                <h3>{scene.title}</h3>
                <p>{scene.prompt}</p>
                {getSceneChoices().map((ch, i) => (
                  <button
                    key={i}
                    style={btnStyle}
                    onClick={() => {
                      if (ch.action === 'board') setShowBoard(true);
                      else goTo(ch.next, ch.clue ? { [`clue${ch.clue[0].toUpperCase()}${ch.clue.slice(1)}`]: true } : {});
                    }}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            ) : (
              <>
                {currentNode === 'ch1_01_bedroom_prologue' && (
                  <div>
                    <h3>Глава 1: Пропажа Золотой Косточки</h3>
                    <p>Ночью из спальни исчезла любимая золотая косточка! Эмилька выходит во двор и видит подозрительные заросли кактусов. Как их осмотреть?</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_03_cacti_search', { hasCactusFur: true })}>Аккуратно осмотреть пинцетом</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_03b_cacti_pain', { hasCactusFur: true })}>Полезть напролом сквозь колючки!</button>
                  </div>
                )}

                {currentNode === 'ch1_03_cacti_search' && (
                  <div>
                    <h3>Заросли кактусов</h3>
                    <p>Эмилька аккуратно сняла с колючки клок рыжей шерсти. Куда отправимся дальше?</p>
                    <button style={btnStyle} onClick={() => (flags.hasCookie ? goTo('ch1_05_pedro_with_cookie') : goTo('ch1_04_pedro_no_cookie'))}>Допросить попугая Педро</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_06_kitchen_search')}>Обыскать Летнюю кухню</button>
                  </div>
                )}

                {currentNode === 'ch1_03b_cacti_pain' && (
                  <div>
                    <h3>Заросли кактусов (Ой-ой-ой!)</h3>
                    <p>Колючки больно укололи нос, но улика (клок шерсти) всё равно добыта! Куда направимся теперь?</p>
                    <button style={btnStyle} onClick={() => (flags.hasCookie ? goTo('ch1_05_pedro_with_cookie') : goTo('ch1_04_pedro_no_cookie'))}>Допросить попугая Педро</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_06_kitchen_search')}>Обыскать Летнюю кухню</button>
                  </div>
                )}

                {currentNode === 'ch1_04_pedro_sleeping' && (
                  <div>
                    <h3>Веранда: Попугай Педро</h3>
                    <p>Педро крепко спит, спрятав голову под крыло. Сначала нужно найти улики во дворе!</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_03_cacti_search', { hasCactusFur: true })}>Аккуратно осмотреть кактусы</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_06_kitchen_search')}>Пойти на Летнюю кухню</button>
                  </div>
                )}

                {currentNode === 'ch1_04_pedro_no_cookie' && (
                  <div>
                    <h3>Веранда: Попугай Педро</h3>
                    <p>Педро всё видел, но бесплатно говорить отказывается: «Сначала принеси печеньку с летней кухни!»</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_06_kitchen_search')}>Отправиться на Летнюю кухню за печенькой</button>
                  </div>
                )}

                {currentNode === 'ch1_06_kitchen_search' && (
                  <div>
                    <h3>Летняя кухня</h3>
                    <p>Под столом найдена серая шерсть, а наверху на столе лежит заветная печенька для Педро. Как её достать?</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_07a_kitchen_tablecloth', { hasCookie: true, hasKitchenFur: true })}>Резко дёрнуть за край скатерти</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_07b_kitchen_ladder', { hasCookie: true, hasKitchenFur: true })}>Построить лесенку из подручных предметов</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_07c_kitchen_samoyed', { hasCookie: true, hasKitchenFur: true })}>Использовать спящего самоеда Элвиса как батут</button>
                  </div>
                )}

                {(currentNode === 'ch1_07a_kitchen_tablecloth' || currentNode === 'ch1_07b_kitchen_ladder' || currentNode === 'ch1_07c_kitchen_samoyed') && (
                  <div>
                    <h3>Печенька добыта!</h3>
                    <p>Отлично! Теперь у Эмильки есть угощение для несговорчивого свидетеля.</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_05_pedro_with_cookie')}>Отнести печеньку попугаю Педро</button>
                  </div>
                )}

                {currentNode === 'ch1_05_pedro_with_cookie' && (
                  <div>
                    <h3>Веранда: Взятка для свидетеля</h3>
                    <p>Эмилька передаёт печеньку Педро. Сейчас он расскажет всё, что видел ночью!</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_05_pedro_success')}>Выслушать показания Педро</button>
                  </div>
                )}

                {currentNode === 'ch1_05_pedro_success' && (
                  <div>
                    <h3>Веранда: Наводка получена</h3>
                    <p>Довольный Педро сдал похитителей: следы ведут прямо в Старый Сарай к волчице Хане и коту Барону!</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_08_barn_hanya')}>Идти в Старый Сарай</button>
                  </div>
                )}

                {currentNode === 'ch1_08_barn_hanya' && (
                  <div>
                    <h3>Старый Сарай</h3>
                    <p>Огромная Ханя держит лапу на золотой косточке, а рыжий кот Барон испуганно жмётся в углу. Как вернуть сокровище?</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_09a_barn_deal', { baronBetrayed: true })}>Заключить сделку: сдать Барона как организатора кражи</button>
                    <button style={btnStyle} onClick={() => goTo('ch1_09b_barn_bluff', { baronBetrayed: false })}>Применить хитрость: отвлечь Ханю блефом про дыру в заборе</button>
                  </div>
                )}

                {(currentNode === 'ch1_09a_barn_deal' || currentNode === 'ch1_09b_barn_bluff') && (
                  <div>
                    <h3>Старый Сарай: Косточка возвращена!</h3>
                    <p>План сработал блестяще — золотая косточка снова у Принцессы Эмильки!</p>
                    <button style={btnStyle} onClick={() => goTo('ch1_10_cliffhanger')}>Вернуться в дом (Финал Главы 1)</button>
                  </div>
                )}

                {currentNode === 'ch1_10_cliffhanger' && (
                  <div>
                    <h3>Конец Главы 1</h3>
                    <p>Казалось бы, дело раскрыто... Но утром со двора доносится страшный грохот перевёрнутого гриля!</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_01_living_room_start')}>Начать Главу 2: Дело о перевёрнутом гриле</button>
                  </div>
                )}

                {currentNode === 'ch2_01_living_room_start' && (
                  <div>
                    <h3>Глава 2: Запертая гостиная</h3>
                    <p>Во дворе произошло новое преступление, но дверь заперта! Как выбраться наружу?</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_02a_escape_window', { elvisOffended: false })}>Выпрыгнуть через открытую фрамугу окна</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_02b_escape_elvis', { elvisOffended: true })}>Громко залаять и разбудить спящего Элвиса</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_02c_escape_pedro', { elvisOffended: false })}>Попросить попугая Педро поднять тревогу</button>
                  </div>
                )}

                {(currentNode === 'ch2_02a_escape_window' || currentNode === 'ch2_02b_escape_elvis' || currentNode === 'ch2_02c_escape_pedro') && (
                  <div>
                    <h3>Свобода!</h3>
                    <p>Эмилька успешно выбралась из дома и спешит к месту происшествия у гриля.</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_03c_grill_yard_clues')}>Осмотреть место преступления у гриля</button>
                  </div>
                )}

                {currentNode === 'ch2_03c_grill_yard_clues' && (
                  <div>
                    <h3>Место преступления у гриля</h3>
                    <p>Улики собраны: резиновая пищалка и погрызенное берёзовое полено. Рядом сидит кот Барон — пора узнать, что он видел!</p>
                    {flags.baronBetrayed ? (
                      <button style={btnStyle} onClick={() => goTo('ch2_03a_baron_angry')}>Подойти к Барону (он помнит предательство в сарае!)</button>
                    ) : (
                      <button style={btnStyle} onClick={() => goTo('ch2_03b_baron_friendly')}>Подойти к Барону (он благодарен за спасение в сарае!)</button>
                    )}
                  </div>
                )}

                {(currentNode === 'ch2_03a_baron_angry' || currentNode === 'ch2_03b_baron_friendly') && (
                  <div>
                    <h3>Разговор с Бароном</h3>
                    <p>После встречи с котом нужно проверить второго свидетеля на крыльце — самоеда Элвиса.</p>
                    <button style={btnStyle} onClick={() => (flags.elvisOffended ? goTo('ch2_04a_elvis_offended') : goTo('ch2_04b_elvis_talkative'))}>Подойти к Элвису на крыльцо</button>
                  </div>
                )}

                {(currentNode === 'ch2_04a_elvis_offended' || currentNode === 'ch2_04b_elvis_talkative') && (
                  <div>
                    <h3>Терраса: Самоед Элвис</h3>
                    <p>Все следы ведут в густые кусты в глубине двора, где прячется огромный волчак Гриша!</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05a_grisha_entry')}>Направиться к кустам Гриши</button>
                  </div>
                )}

                {currentNode === 'ch2_05a_grisha_entry' && (
                  <div>
                    <h3>Заросли в саду: Подозреваемый найден</h3>
                    <p>Гриша виновато прячется в кустах, а на его усах застрял кусочек мяса с гриля!</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05_grisha_interrogation')}>Начать допрос Гриши</button>
                  </div>
                )}

                {currentNode === 'ch2_05_grisha_interrogation' && (
                  <div>
                    <h3>Допрос Гриши: Шаг 1</h3>
                    <p>Гриша делает вид, что ни при чём. С какой улики начнём допрос?</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05c_grisha_step2_log')}>Предъявить погрызенное полено со следами его зубов</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_05b_grisha_step1_wrong')}>Пискнуть резиновой игрушкой-пищалкой</button>
                  </div>
                )}

                {currentNode === 'ch2_05b_grisha_step1_wrong' && (
                  <div>
                    <h3>Допрос Гриши: Осечка!</h3>
                    <p>Пищалка только рассмешила и отвлекла Гришу. Нужно предъявить настоящую улику!</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05c_grisha_step2_log')}>Предъявить погрызенное полено</button>
                  </div>
                )}

                {currentNode === 'ch2_05c_grisha_step2_log' && (
                  <div>
                    <h3>Допрос Гриши: Шаг 2</h3>
                    <p>Увидев полено, Гриша занервничал! Как дожмём подозреваемого?</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05d_grisha_step3_shantar')}>Указать на мясо на усах и пригрозить позвать Ханю!</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_05c_grisha_step2_wrong')}>Попробовать надавить жалостью без улик</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_05d_grisha_step3_wrong')}>Начать громко ругаться на него</button>
                  </div>
                )}

                {(currentNode === 'ch2_05c_grisha_step2_wrong' || currentNode === 'ch2_05d_grisha_step3_wrong') && (
                  <div>
                    <h3>Допрос Гриши: Не сработало!</h3>
                    <p>Гриша упрямо отворачивается. Единственный способ расколоть его — шантаж строгой Ханей!</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_05d_grisha_step3_shantar')}>Пригрозить рассказать всё Хане!</button>
                  </div>
                )}

                {currentNode === 'ch2_05d_grisha_step3_shantar' && (
                  <div>
                    <h3>Чистосердечное признание!</h3>
                    <p>Услышав имя Хани, Гриша во всём сознался: он просто не удержался перед запахом сосисок! Как поступит детектив Эмилька?</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_06a_grisha_hanya', { ch2Choice: 'hanya' })}>Строго по закону: рассказать обо всём Хане</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_06b_grisha_elvis', { ch2Choice: 'elvis' })}>По справедливости: заставить извиниться перед Элвисом</button>
                    <button style={btnStyle} onClick={() => goTo('ch2_06c_grisha_secret', { ch2Choice: 'grisha' })}>По доброте: простить Гришу и сохранить секрет</button>
                  </div>
                )}

                {(currentNode === 'ch2_06a_grisha_hanya' || currentNode === 'ch2_06b_grisha_elvis' || currentNode === 'ch2_06c_grisha_secret') && (
                  <div>
                    <h3>Дело о перевёрнутом гриле закрыто!</h3>
                    <p>Справедливость восторжествовала, но у ворот гасиенды вдруг тормозит ретро-автомобиль...</p>
                    <button style={btnStyle} onClick={() => goTo('ch2_07_oscar_arrival')}>Посмотреть, кто приехал (Финал Главы 2)</button>
                  </div>
                )}

                {currentNode === 'ch2_07_oscar_arrival' && (
                  <div>
                    <h3>Клиффхэнгер: Прибытие Дона Оскара</h3>
                    <p>На территории гасиенды появляется опасный гость — гангстер Оскар. Переходим в Главу 3!</p>
                    <button style={btnStyle} onClick={() => goTo('3.1A')}>Перейти к Главе 3 →</button>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

const btnStyle = {
  display: 'block',
  width: '100%',
  padding: '12px 15px',
  margin: '8px 0',
  background: '#5a3d28',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '15px',
  textAlign: 'left',
};

const miniBtn = {
  padding: '6px 10px',
  background: '#fff',
  color: '#5a3d28',
  border: '1px solid #5a3d28',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
};
