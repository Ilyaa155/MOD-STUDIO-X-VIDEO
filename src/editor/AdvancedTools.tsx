import React from 'react';

export type MotionKeyframe = { time:number; x:number; y:number; scale:number; opacity:number; ease?:'linear'|'easeIn'|'easeOut'|'easeInOut'|'bezier'; bezier?:{y1:number;y2:number} };
export type TimelineMarker = { id:string; time:number; label:string; note:string };
type SelectedClip = { id:string; name:string; start?:number; keyframes?:MotionKeyframe[]; lutPath?:string };
export type EditorHotkeys = { split:string; undo:string; redo:string; remove:string };
type Props = {
 clip:SelectedClip|null; current:number;
 onAddKeyframe:(frame:MotionKeyframe)=>void; onUpdateKeyframe:(oldTime:number,frame:MotionKeyframe)=>void; onRemoveKeyframe:(time:number)=>void;
 markers:TimelineMarker[]; onAddMarker:(label:string,note:string)=>void; onRemoveMarker:(id:string)=>void;
 onAddTemplate:(kind:'intro'|'shorts'|'cinematic')=>void; onTrackObject:()=>void;
 onImportLut:(file:File)=>void; hotkeys:EditorHotkeys; onHotkeyChange:(name:keyof EditorHotkeys,value:string)=>void;
};
export default function AdvancedTools({clip,current,onAddKeyframe,onUpdateKeyframe,onRemoveKeyframe,markers,onAddMarker,onRemoveMarker,onAddTemplate,onImportLut,hotkeys,onHotkeyChange,onTrackObject}:Props){
 const [markerLabel,setMarkerLabel]=React.useState('Маркер'); const [markerNote,setMarkerNote]=React.useState('');
 const [x,setX]=React.useState(0); const [y,setY]=React.useState(0); const [scale,setScale]=React.useState(1); const [opacity,setOpacity]=React.useState(1); const [ease,setEase]=React.useState<'linear'|'easeIn'|'easeOut'|'easeInOut'|'bezier'>('linear');
 const [editingTime,setEditingTime]=React.useState<number|null>(null); const [frameTime,setFrameTime]=React.useState(current); const [bezierY1,setBezierY1]=React.useState(0.25); const [bezierY2,setBezierY2]=React.useState(0.75);
 React.useEffect(()=>{setFrameTime(current);setEditingTime(null);setX(0);setY(0);setScale(1);setOpacity(1);setEase('linear');setBezierY1(0.25);setBezierY2(0.75);},[clip?.id]);
 const frames=(clip?.keyframes||[]).slice().sort((a,b)=>a.time-b.time);
 const loadFrame=(frame:MotionKeyframe)=>{setEditingTime(frame.time);setFrameTime(frame.time);setX(frame.x);setY(frame.y);setScale(frame.scale);setOpacity(frame.opacity);setEase(frame.ease||'linear');setBezierY1(frame.bezier?.y1??0.25);setBezierY2(frame.bezier?.y2??0.75);};
 const frameDraft=()=>({time:Math.max(0,frameTime),x,y,scale,opacity,ease,...(ease==='bezier'?{bezier:{y1:bezierY1,y2:bezierY2}}:{})});
 const saveFrame=()=>{const frame=frameDraft();if(editingTime===null)onAddKeyframe(frame);else onUpdateKeyframe(editingTime,frame);setEditingTime(frame.time);};
 return <div className="effectTools">
  <b>АНИМАЦИЯ И ПРОДВИНУТЫЕ ИНСТРУМЕНТЫ</b>
  <p>Теперь можно не только создавать, но и выбирать, редактировать, переносить по времени и удалять существующие ключевые кадры.</p>
  {clip?<><div className="advancedCard"><b>{clip.name}</b><small>Позиция курсора: {current.toFixed(2)} сек. · Ключевых кадров: {frames.length}</small>
   <div className="keyframeTimeline" aria-label="Шкала ключевых кадров">{frames.map((k,i)=><button key={k.time} className={editingTime!==null&&Math.abs(editingTime-k.time)<.01?'active':''} style={{left:(frames.length<2?50:i/(frames.length-1)*100)+'%'}} title={'Кадр '+k.time.toFixed(2)+' сек.'} onClick={()=>loadFrame(k)}>◆</button>)}</div>
   <label>Время кадра (сек.) <input type="number" min="0" step="0.01" value={frameTime} onChange={e=>setFrameTime(Number(e.target.value)||0)}/></label>
   <label>Положение X <input type="range" min="-1000" max="1000" step="1" value={x} onChange={e=>setX(Number(e.target.value))}/><small>{x}px</small></label>
   <label>Положение Y <input type="range" min="-1000" max="1000" step="1" value={y} onChange={e=>setY(Number(e.target.value))}/><small>{y}px</small></label>
   <label>Масштаб <input type="range" min="0.1" max="5" step="0.01" value={scale} onChange={e=>setScale(Number(e.target.value))}/><small>{scale.toFixed(2)}×</small></label>
   <label>Прозрачность <input type="range" min="0" max="1" step="0.01" value={opacity} onChange={e=>setOpacity(Number(e.target.value))}/><small>{Math.round(opacity*100)}%</small></label>
   <label>Кривая движения<select value={ease} onChange={e=>setEase(e.target.value as typeof ease)}><option value="linear">Линейная</option><option value="easeIn">Плавный разгон</option><option value="easeOut">Плавное торможение</option><option value="easeInOut">Плавный старт и стоп</option><option value="bezier">Пользовательская Bezier-кривая</option></select></label>{ease==='bezier'&&<div className="bezierControls"><label>Точка кривой 1 · Y <input type="range" min="0" max="1" step="0.01" value={bezierY1} onChange={e=>setBezierY1(Number(e.target.value))}/><small>{bezierY1.toFixed(2)}</small></label><label>Точка кривой 2 · Y <input type="range" min="0" max="1" step="0.01" value={bezierY2} onChange={e=>setBezierY2(Number(e.target.value))}/><small>{bezierY2.toFixed(2)}</small></label><small>Настраиваемая кубическая Bezier-кривая применяется к интерполяции движения.</small></div>}
   <div className="keyframeActions"><button onClick={saveFrame}>{editingTime===null?'＋ Создать ключевой кадр':'Сохранить изменения кадра'}</button>{editingTime!==null&&<button className="keyframeCancel" onClick={()=>{setEditingTime(null);setFrameTime(current);}}>Новый кадр</button>}</div>
   <div className="keyframeList">{frames.map(k=><div className={'textItem '+(editingTime!==null&&Math.abs(editingTime-k.time)<.01?'keyframeSelected':'')} key={k.time}><button className="keyframeSelect" onClick={()=>loadFrame(k)}>◆ {k.time.toFixed(2)}с</button><small>X {k.x} · Y {k.y} · {k.scale.toFixed(2)}× · {Math.round(k.opacity*100)}% · {k.ease||'linear'}</small><button onClick={()=>{onRemoveKeyframe(k.time);if(editingTime!==null&&Math.abs(editingTime-k.time)<.01)setEditingTime(null);}}>Удалить</button></div>)}</div>
  </div></>:<p>Выберите видеоклип на таймлайне, чтобы редактировать его ключевые кадры.</p>}
  <div className="advancedCard"><b>МАРКЕРЫ И ЗАМЕТКИ</b><input value={markerLabel} onChange={e=>setMarkerLabel(e.target.value)} placeholder="Название маркера"/><input value={markerNote} onChange={e=>setMarkerNote(e.target.value)} placeholder="Комментарий: что исправить..."/><button onClick={()=>{onAddMarker(markerLabel.trim()||'Маркер',markerNote.trim());setMarkerNote('');}}>＋ Маркер на позиции курсора</button>{markers.slice().sort((a,b)=>a.time-b.time).map(m=><div className="textItem" key={m.id}><span>{m.label}</span><small>{m.time.toFixed(2)}с {m.note?'· '+m.note:''}</small><button onClick={()=>onRemoveMarker(m.id)}>×</button></div>)}</div>
  <div className="advancedCard"><b>ШАБЛОНЫ ПРОЕКТА</b><p>Быстрый старт с готовой структурой титров и настроек проекта.</p><button onClick={()=>onAddTemplate('intro')}>Вступление · 5 секунд</button><button onClick={()=>onAddTemplate('shorts')}>Вертикальный Shorts · титр</button><button onClick={()=>onAddTemplate('cinematic')}>Кинематографичный титр</button></div>
  <div className="advancedCard"><b>LUT-КОРРЕКЦИЯ</b><p>Импортируйте файл .cube. LUT будет применён при экспорте, если путь к файлу доступен.</p><label className="filePick">＋ Импортировать LUT (.cube)<input type="file" accept=".cube" onChange={e=>{const f=e.target.files?.[0];if(f)onImportLut(f);e.currentTarget.value='';}}/></label>{clip?.lutPath&&<small>Для выбранного клипа назначен LUT-файл.</small>}</div>
  <div className="advancedCard"><b>ГОРЯЧИЕ КЛАВИШИ</b><p>Нажмите клавишу в поле, чтобы назначить своё сочетание. Ctrl используется для отмены и повтора.</p>{([['split','Разделить клип'],['undo','Отменить · Ctrl +'],['redo','Повторить · Ctrl +'],['remove','Удалить клип']] as [keyof EditorHotkeys,string][]).map(([name,label])=><label key={name}>{label}<input className="hotkeyInput" value={hotkeys[name]} readOnly onKeyDown={e=>{e.preventDefault();onHotkeyChange(name,e.key===' '?'Space':e.key);}} onFocus={e=>{e.currentTarget.select();}}/></label>)}</div>
  <div className="advancedCard"><b>MOTION TRACKING</b><p>Локальный трекинг по шаблону анализирует центральную область выбранного видео и создаёт ключевые кадры перемещения. Это не AI-распознавание; сложные сцены нужно проверить вручную.</p><button onClick={onTrackObject} disabled={!clip}>Отследить объект в выбранном клипе</button></div>
 </div>;
}
