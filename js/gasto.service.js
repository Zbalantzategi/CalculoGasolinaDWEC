import { GASTOS_DB } from "./gasto.data";
import { gastoCombustible } from "./gastoCombustible.model";

var gastoAnual = {
  2020 : 0,
  2019 : 0,
  2018 : 0,
  2017 : 0,
  2016 : 0,
  2015 : 0
};

function almacenarGastos(){
  GASTOS_DB.forEach(gasto => {
    localStorage.setItem(gasto.id, JSON.stringify(gastoCombustible));
    let anio = new Date(gasto.date).getFullYear();
    gastoAnual[anio] += gasto.precioViaje;

  });

  for (const anio in gastoAnual) {
    sessionStorage.setItem(anio, gastoAnual[anio]);
  }
}

export const GastoService = {almacenarGastos};

function procesarGasto(jsonNuevoGasto){
  const jsonParseado = JSON.parse(jsonNuevoGasto);
  let nuevoGasto = new gastoCombustible(jsonParseado.id, jsonParseado.vehicleType, jsonParseado.date, jsonParseado.kilometers, jsonParseado.precioViaje);

  const fechaGasto = new Date(nuevoGasto.date);
  const anioGasto = fechaGasto.getFullYear();

  let gasto = Number(sessionStorage.getItem(anioGasto));
  gasto += nuevoGasto.precioViaje;

  sessionStorage.setItem(anioGasto, gasto);

}
