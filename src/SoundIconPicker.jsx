import React,{useId} from 'react';
import {AudioLines,Bird,Building2,Car,Clock,CloudLightning,CloudRain,Coffee,Flame,House,Keyboard,Leaf,Music2,TrainFront,Trees,Waves,Wind} from 'lucide-react';
import {useLocale} from './LocaleContext.jsx';

const icons={
  music:['默认音符',Music2], waves:['海浪',Waves], flame:['篝火',Flame], rain:['雨声',CloudRain],
  trees:['树林',Trees], wind:['风声',Wind], leaf:['自然',Leaf], bird:['鸟鸣',Bird],
  house:['室内',House], coffee:['咖啡',Coffee], car:['汽车',Car], train:['火车',TrainFront],
  keyboard:['键盘',Keyboard], clock:['时钟',Clock], noise:['噪音',AudioLines], city:['城市',Building2],
  thunder:['雷声',CloudLightning]
};

export function importedSoundIcon(icon) {
  return (Object.hasOwn(icons,icon)?icons[icon]:icons.music)[1];
}

export function SoundIconPicker({value,onChange,disabled=false}) {
  const {t}=useLocale();
  const group=useId();
  const selected=Object.hasOwn(icons,value)?value:'music';
  return <fieldset className="sound-icon-picker" disabled={disabled}>
    <legend>{t('音频图标')} · {t(icons[selected][0])}</legend>
    <div className="sound-icon-options">
      {Object.entries(icons).map(([id,[label,Icon]])=><label key={id} title={t(label)}>
        <input type="radio" name={group} value={id} aria-label={t(label)} checked={id===selected} onChange={()=>onChange(id)}/>
        <span><Icon size={20} aria-hidden="true"/></span>
      </label>)}
    </div>
  </fieldset>;
}
