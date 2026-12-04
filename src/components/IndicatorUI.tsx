import Skeleton from '@mui/material/Skeleton';

interface IndicatorUIProps {
    title: string;
    value: string | undefined;
    unit: string;
    detail: string;
    isLoading: boolean;
}

export default function IndicatorUI({ title, value, unit, detail, isLoading }: IndicatorUIProps) {
    return (
        <div className="indicator">
            <p className="indicator-title">{title}</p>
            <p className="indicator-value">
                {isLoading ? <Skeleton width={80} /> : value ?? '–'}
                {value && <small> {unit}</small>}
            </p>
            <p className="indicator-detail">{detail}</p>
        </div>
    );
}
