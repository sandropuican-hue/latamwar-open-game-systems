# Seguridad y límites
Estos ejemplos son educativos y no deben conectarse directamente a un juego publicado ni a pagos reales.

Antes de producción:
1. Verifica identidad y permisos en el servidor; no confíes en un `playerId` enviado por el cliente.
2. Impón unicidad de reclamaciones en la base de datos y ejecuta la operación en una transacción.
3. Usa escrituras atómicas con control de revisión para los guardados.
4. Mantén un ledger inmutable y una referencia de pago única para cada acreditación.
5. Acredita pagos solo después de verificar un webhook auténtico del proveedor: firma, estado, importe, moneda, pedido y destinatario.
6. Nunca publiques claves privadas, tokens, credenciales, `.env`, datos personales ni volcados de producción.
7. Usa cuentas y datos ficticios para pruebas.

Los ejemplos en memoria no garantizan atomicidad entre procesos ni persistencia tras reiniciar.
