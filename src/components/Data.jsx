import React from 'react';

import Form from "./Form.jsx";
import Weather from "./Weather.jsx";

const Data = () => {

    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather weather={weatherInfo}/>
        </div>
    );
};


export default Data;