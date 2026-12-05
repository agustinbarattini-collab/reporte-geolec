# Geolec SA · Reporte de gestión y presupuesto

Página web (GitHub Pages) que lee en vivo la hoja **Base** de la planilla *GEOLEC GESTION 2026* y muestra:

1. **General**: ingresos y egresos por mes, abiertos por rubro (suma de *Total $ C/IVA*), con filtro por año (campaña) y por estado: realizado (R) / presupuestado (P).
2. **Detalle por rubro**: se elige un rubro y se abre por sub-rubro, mes a mes. Si el rubro tiene ingresos y egresos (por ejemplo Arrendamiento), se muestra el neto: los egresos restan, igual que el signo de la columna AE.
3. **Por proveedor**: desplegable de proveedores en orden alfabético y filtros de rubro, año y mes; ingresos y egresos por mes y cada movimiento con su fecha.
4. **Distribución gastos casa**: rubro Casa en tres períodos de cuatro meses (desde 2027: Dic del año anterior–Mar, Abr–Jul, Ago–Nov); 50% SVG y 50% en tercios entre los Coll.

## Acceso

La página pide contraseña. El ID de la planilla está cifrado con esa contraseña, así que el código publicado no revela qué planilla se lee.

Para cambiar la contraseña (requiere Node.js):

```
node scripts/cambiar-clave.mjs "NuevaClave"
git commit -am "Cambio de clave" && git push
```

## Datos

- Se leen al abrir la página y con el botón **Actualizar datos**: no hace falta volver a publicar nada cuando se carga la planilla.
- La planilla tiene que seguir compartida como *cualquier persona con el enlace puede ver*.
- Columnas usadas: Movimiento, Campaña, Fecha, Mes, Rubro, Sub-Rubro, Detalle, Proveedor, Total $ C/IVA, Real/ Presup, Factura. Se buscan por nombre de encabezado.
- Rubros y sub-rubros se agrupan sin distinguir mayúsculas ni espacios de más (por ejemplo "SOCIOS " y "Socios" son el mismo rubro).
