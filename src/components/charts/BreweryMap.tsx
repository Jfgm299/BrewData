// BreweryMap.tsx (Versión optimizada para centrado)
'use client';

import React, { useEffect, useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { scaleQuantile } from 'd3-scale';

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

const stateMapping: { [key: string]: string } = {
    "Alabama": "AL", "Alaska": "AK", "Arizona": "AZ", "Arkansas": "AR", "California": "CA",
    "Colorado": "CO", "Connecticut": "CT", "Delaware": "DE", "Florida": "FL", "Georgia": "GA",
    "Hawaii": "HI", "Idaho": "ID", "Illinois": "IL", "Indiana": "IN", "Iowa": "IA",
    "Kansas": "KS", "Kentucky": "KY", "Louisiana": "LA", "Maine": "ME", "Maryland": "MD",
    "Massachusetts": "MA", "Michigan": "MI", "Minnesota": "MN", "Mississippi": "MS", "Missouri": "MO",
    "Montana": "MT", "Nebraska": "NE", "Nevada": "NV", "New Hampshire": "NH", "New Jersey": "NJ",
    "New Mexico": "NM", "New York": "NY", "North Carolina": "NC", "North Dakota": "ND", "Ohio": "OH",
    "Oklahoma": "OK", "Oregon": "OR", "Pennsylvania": "PA", "Rhode Island": "RI", "South Carolina": "SC",
    "South Dakota": "SD", "Tennessee": "TN", "Texas": "TX", "Utah": "UT", "Vermont": "VT",
    "Virginia": "VA", "Washington": "WA", "West Virginia": "WV", "Wisconsin": "WI", "Wyoming": "WY"
};

export default function BreweryMap() {
    const [data, setData] = useState<{ id: string; value: number }[]>([]);
    const [tooltip, setTooltip] = useState("");

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/charts/breweries-by-state`)
            .then(res => res.json())
            .then(setData)
            .catch(console.error);
    }, []);

    const colorScale = scaleQuantile<string>()
        .domain(data.map(d => d.value))
        .range(["#fff9db", "#ffe066", "#fcc419", "#f59f00", "#e67e22", "#d35400", "#873600"]);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center relative">
            {/* Título interno minimalista */}
            <div className="absolute top-0 left-0">
            </div>

            {/* Tooltip centrado arriba */}
            {tooltip && (
                <div className="absolute top-8 bg-stone-900 text-white px-3 py-1.5 rounded-full text-xs font-bold z-10 shadow-lg">
                    {tooltip}
                </div>
            )}

            {/* Contenedor del Mapa Centrado */}
            <div className="w-full flex items-center justify-center max-h-[450px]">
                <ComposableMap 
                    projection="geoAlbersUsa" 
                    className="w-full h-auto max-w-[800px]"
                >
                    <Geographies geography={geoUrl}>
                        {({ geographies }) =>
                            geographies.map(geo => {
                                const abbr = stateMapping[geo.properties.name];
                                const stateData = data.find(d => d.id === abbr);
                                const val = stateData ? stateData.value : 0;

                                return (
                                    <Geography
                                        key={geo.rsmKey}
                                        geography={geo}
                                        fill={val > 0 ? colorScale(val) : "#f5f5f5"}
                                        stroke="#fff"
                                        strokeWidth={0.5}
                                        onMouseEnter={() => setTooltip(`${geo.properties.name}: ${val} Breweries`)}
                                        onMouseLeave={() => setTooltip("")}
                                        style={{
                                            default: { outline: "none" },
                                            hover: { fill: "#1a1a1a", outline: "none", cursor: 'pointer' },
                                            pressed: { outline: "none" },
                                        }}
                                    />
                                );
                            })
                        }
                    </Geographies>
                </ComposableMap>
            </div>
        </div>
    );
}