interface HeaderUIProps {
    cityName: string;
    updatedAt: string | undefined;
}

export default function HeaderUI({ cityName, updatedAt }: HeaderUIProps) {
    return (
        <header className="app-header">
            <img src={`${import.meta.env.BASE_URL}dash.png`} alt="" width={48} height={48} />
            <div>
                <h1>Clima en {cityName}</h1>
                <p>
                    {updatedAt ? `Actualizado a las ${updatedAt.slice(11, 16)}` : 'Consultando Open-Meteo'}
                </p>
            </div>
        </header>
    );
}
