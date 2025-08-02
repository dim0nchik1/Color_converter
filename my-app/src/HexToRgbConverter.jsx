import React, { useState, useEffect } from 'react';

function HexToRgbConverter() {
    const [hexColor, setHexColor] = useState('#');
    const [rgbColor, setRgbColor] = useState('');
    const [isValidHex, setIsValidHex] = useState(true);

    useEffect(() => {
        if (hexColor.length === 7) {
            if (isValidHexColor(hexColor)) {
                setIsValidHex(true);
                const rgb = hexToRgb(hexColor);
                setRgbColor(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`);
            } else {
                setIsValidHex(false);
                setRgbColor('');
            }
        } else {
            setRgbColor(''); // Очищаем RGB, если HEX не полный
        }
    }, [hexColor]);

    const handleHexChange = (event) => {
        setHexColor(event.target.value);
    };

    const isValidHexColor = (hex) => {
        return /^#([0-9A-Fa-f]{3}){1,2}$/.test(hex);
    };

    const hexToRgb = (hex) => {
        const cleanHex = hex.substring(1); // Удаляем '#'
        const bigint = parseInt(cleanHex, 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return { r, g, b };
    };

    return (
        <div style={{
            backgroundColor: isValidHex && rgbColor ? rgbColor : 'white',
            minHeight: '200px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.3s ease'
        }}>
            <label htmlFor="hexColor">Введите HEX цвет:</label>
            <input
                type="text"
                id="hexColor"
                value={hexColor}
                onChange={handleHexChange}
                maxLength="7"
                style={{marginBottom: '10px'}}
            />

            {hexColor.length === 7 && !isValidHex && <p style={{ color: 'red' }}>Ошибка: Неправильный HEX код!</p>}

            {isValidHex && rgbColor && <p>RGB: {rgbColor}</p>}
        </div>
    );
}

export default HexToRgbConverter;
