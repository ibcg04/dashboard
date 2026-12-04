import ButtonBase from '@mui/material/ButtonBase';
import Skeleton from '@mui/material/Skeleton';
import { CITIES } from './cities';
import type { OpenMeteoResponse } from './types/DashboardTypes';

interface SelectorProps {
   cities: OpenMeteoResponse[] | undefined;
   isLoading: boolean;
   selected: string;
   onSelect: (city: string) => void;
}

export default function SelectorUI({ cities, isLoading, selected, onSelect }: SelectorProps) {
   return (
      <div className="city-list" role="group" aria-label="Ciudad">
         {CITIES.map((city, index) => {
            const current = cities?.[index]?.current;

            return (
               <ButtonBase
                  key={city.name}
                  className="city-button"
                  aria-pressed={selected === city.name}
                  onClick={() => onSelect(city.name)}
                  focusRipple
               >
                  <span className="city-name">{city.name}</span>
                  <span className="city-temp">
                     {isLoading ? <Skeleton width={44} /> : current ? `${Math.round(current.temperature_2m)}°` : '–'}
                  </span>
               </ButtonBase>
            );
         })}
      </div>
   );
}
