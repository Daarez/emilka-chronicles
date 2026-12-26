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
              <button key={n} style={{ ...miniBtn, borderColor: slots[n] ? '#2e7d32' : '#5a3d28'
