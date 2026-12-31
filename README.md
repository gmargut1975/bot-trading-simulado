# Bot de trading simulado

Página web que opera sola con **dinero ficticio** y precios reales de Bitstamp (BTC, ETH, SOL y XRP en euros). No envía órdenes reales ni necesita claves.

## Cómo usarlo

Descarga `index.html` y ábrelo en el navegador. Arranca solo con 10.000 € ficticios. No hay que instalar nada.

## Qué hace

- Clasifica cada mercado como tranquilo, lateral, nervioso o en caída libre, y cambia de estrategia según el caso.
- Cierra todo y deja de operar si la cuenta cae un 15 % desde su máximo.
- Prueba la estrategia por tramos con precios pasados y la compara con comprar y mantener.
- Repasa las operaciones una vez al día y propone ajustes, que decides tú si se aplican.

## Límites

- Son reglas fijas, no un modelo de IA decidiendo en directo.
- Necesita la pestaña abierta. Al volver, descarga las velas perdidas y las procesa en orden.
- La cuenta se guarda solo en el navegador donde lo abres.
- Por defecto opera aunque suspenda el examen histórico, porque el dinero es ficticio. Se puede cambiar en Controles.
- Ganar en la simulación no indica que se ganaría con dinero real. No es asesoramiento financiero.
