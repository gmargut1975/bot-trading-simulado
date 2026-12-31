# Bot de trading simulado

Página web que opera sola con **dinero ficticio** y precios reales de Bitstamp (BTC, ETH, SOL y XRP en euros). No envía órdenes reales ni necesita claves.

## Cómo usarlo

Abre https://gmargut1975.github.io/bot-trading-simulado/

- **Cuenta 24/7 en GitHub:** la lleva GitHub Actions (`robot.mjs`), con la página cerrada. Se guarda en la rama `datos` y es pública.
- **Cuenta de este navegador:** solo avanza con la pestaña abierta.

Para dar órdenes a la cuenta 24/7: pestaña Actions > Bot simulado 24/7 > Run workflow. Para detenerla: en ese mismo sitio, menú ··· > Disable workflow.

## Qué hace

- Clasifica cada mercado como tranquilo, lateral, nervioso o en caída libre, y cambia de estrategia según el caso.
- Cierra todo y deja de operar si la cuenta cae un 15 % desde su máximo.
- Prueba la estrategia por tramos con precios pasados y la compara con comprar y mantener.
- Repasa las operaciones una vez al día y propone ajustes, que decides tú si se aplican.

## Límites

- Son reglas fijas, no un modelo de IA decidiendo en directo.
- GitHub puede retrasar u omitir alguna ronda. La siguiente procesa en orden las velas pendientes, al precio de cierre de cada una.
- Por defecto opera aunque suspenda el examen histórico, porque el dinero es ficticio. Se puede cambiar en Controles.
- Ganar en la simulación no indica que se ganaría con dinero real. No es asesoramiento financiero.
