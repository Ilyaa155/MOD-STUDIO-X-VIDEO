import React from 'react';

export type MotionKeyframe = { time:number; x:number; y:number; scale:number; opacity:number };
export type TimelineMarker = { id:string; time:number; label:string; note:string };
type SelectedClip = { id:string; name:string; keyframes?:MotionKeyframe[]; lutPath?:string };
type Props = {
 clip:SelectedClip|null; current:number;
 onAddKeyframe:()=>void; onRemoveKeyframe:(time:number)=>void;
 markers:TimelineMarker[]; onAddMarker:(label:string,note:string)=>void; onRemoveMarker:(id:string)=>void;
 onAddTemplate:(kind:'intro'|'shorts'|'cinematic')=>void;
 onImportLut:(file:File)=>void;
};
export default function AdvancedTools({clip,current,onAddKeyframe,onRemoveKeyframe,markers,onAddMarker,onRemoveMarker,onAddTemplate,onImportLut}:Props){
 const [markerLabel,setMarkerLabel]=React.useState('Маркер'); const [markerNote,setMarkerNote]=React.useState('');
 return <div className="effectTools">
  <b>АНИМАЦИЯ И ПРОДВИНУТЫЕ ИНСТРУМЕНТЫ</b>
  <p>Ключевые кадры сохраняют положение, масштаб и прозрачность клипа в выбранный момент времени.</p>
  {clip?<><div className="advancedCard"><b>{clip.name}</b><small>Позиция курсора: {current.toFixed(2)} сек.</small><button onClick={onAddKeyframe}>＋ Создать ключевой кадр здесь</button><div className="keyframeList">{(clip.keyframes||[]).slice().sort((a,b)=>a.time-b.time).map(k=><div className="textItem" key={k.time}><span>{k.time.toFixed(2)}с</span><small>X {k.x} · Y {k.y} · {k.scale.toFixed(2)}× · {Math.round(k.opacity*100)}%</small><button onClick={()=>onRemoveKeyframe(k.time)}>Удалить</button></div>)}</div></div></>:<p>Выберите видеоклип на таймлайне, чтобы редактировать его ключевые кадры.</p>}
  <div className="advancedCard"><b>МАРКЕРЫ И ЗАМЕТКИ</b><input value={markerLabel} onChange={e=>setMarkerLabel(e.target.value)} placeholder="Название маркера"/><input value={markerNote} onChange={e=>setMarkerNote(e.target.value)} placeholder="Комментарий: что исправить..."/><button onClick={()=>{onAddMarker(markerLabel.trim()||'Маркер',markerNote.trim());setMarkerNote('');}}>＋ Маркер на позиции курсора</button>{markers.slice().sort((a,b)=>a.time-b.time).map(m=><div className="textItem" key={m.id}><span>{m.label}</span><small>{m.time.toFixed(2)}с {m.note?'· '+m.note:''}</small><button onClick={()=>onRemoveMarker(m.id)}>×</button></div>)}</div>
  <div className="advancedCard"><b>ШАБЛОНЫ ПРОЕКТА</b><p>Быстрый старт с готовой структурой титров и настроек проекта.</p><button onClick={()=>onAddTemplate('intro')}>Вступление · 5 секунд</button><button onClick={()=>onAddTemplate('shorts')}>Вертикальный Shorts · титр</button><button onClick={()=>onAddTemplate('cinematic')}>Кинематографичный титр</button></div>
  <div className="advancedCard"><b>LUT-КОРРЕКЦИЯ</b><p>Импортируйте файл .cube. LUT будет применён при экспорте, если путь к файлу доступен.</p><label className="filePick">＋ Импортировать LUT (.cube)<input type="file" accept=".cube" onChange={e=>{const f=e.target.files?.[0];if(f)onImportLut(f);e.currentTarget.value='';}}/></label>{clip?.lutPath&&<small>Для выбранного клипа назначен LUT-файл.</small>}</div>
  <div className="advancedCard"><b>MOTION TRACKING</b><p>Подготовлена покадровая ручная привязка движения через ключевые кадры X/Y. Автоматическое распознавание и отслеживание объекта требует отдельной CV-модели и пока не включено.</p></div>
 </div>;
}