# store-components

App de componentes React para la capacitación VTEX IO de Sirena. Expone bloques que el theme (`training-theme`) usa en sus páginas.

- **Builders:** `react`, `store`, `messages`
- **Vendor:** `experimentality`. Cámbialo por el nombre de la cuenta donde vas a linkear.

```
store-components/
├── manifest.json
├── store/
│   ├── interfaces.json      Bloques que expone la app
│   └── contentSchemas.json  Schema del Site Editor de training-banner
├── messages/                Textos del Site Editor (es, en, pt y context)
└── react/
    ├── TrainingBanner.tsx   Banner con CSS handles
    ├── CityList.tsx         Lista de ciudades editable en el Site Editor (CityList.schema)
    └── ProductShortName.tsx Nombre corto del producto con useProduct
```

| Bloque | Componente |
| --- | --- |
| `training-banner` | `TrainingBanner` |
| `city-list` | `CityList` |
| `product-short-name` | `ProductShortName` |

## Cómo linkear

Siempre en un workspace de desarrollo, nunca en `master`. Linkea esta app antes que el theme, porque el theme depende de ella.

```powershell
vtex use tunombre
```

```powershell
vtex link
```
