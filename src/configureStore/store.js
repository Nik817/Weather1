import {applyMiddleware, createStore as createStore} from "redux";
import {logger} from "redux-logger/src";
import {thunk} from "redux-thunk";
import {weatherReducer} from "../reducers/weatherReducer.js";


export const store = createStore(weatherReducer,
    applyMiddleware(thunk, logger))