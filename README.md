# Premium Dental — MVP

Sitio web de Premium Dental construido con Next.js 15 + Tailwind CSS.

## 🚀 Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura

```
premium-dental/
├── app/
│   ├── layout.tsx      # Layout raíz con fuentes y metadata SEO
│   ├── page.tsx        # Landing page completa (MVP)
│   └── globals.css     # Estilos globales + animaciones
├── public/
│   └── logo.jpg        # Logo de Premium Dental
├── tailwind.config.js  # Colores de la marca
└── next.config.js
```

## 🎨 Colores de marca

| Color    | Hex       | Uso                        |
|----------|-----------|----------------------------|
| Púrpura  | `#5B2D8E` | Textos, botones, acentos   |
| Teal     | `#4BAF9A` | Acentos secundarios, pills |
| Dorado   | `#C9A227` | Botón CTA principal        |

## 🔗 Links configurados

- **WhatsApp:** `https://api.whatsapp.com/send?phone=56920505996`
- **Dentalink:** `https://ff.healthatom.io/9Oxo1z`

Para cambiarlos, editar las constantes al inicio de `app/page.tsx`:

```ts
const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=56920505996'
const DENTALINK_URL = 'https://ff.healthatom.io/9Oxo1z'
```

## ▲ Deploy en Vercel (5 minutos)

1. Sube el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "MVP Premium Dental"
   git remote add origin https://github.com/TU_USUARIO/premium-dental.git
   git push -u origin main
   ```

2. Ve a [vercel.com](https://vercel.com) → "Add New Project"
3. Importa el repositorio de GitHub
4. Vercel detecta Next.js automáticamente → click en **Deploy**
5. En ~2 minutos tienes el sitio en `premium-dental.vercel.app`

## 🌐 Conectar dominio .cl (NIC Chile)

Una vez desplegado en Vercel:

1. En Vercel → Settings → Domains → agrega tu dominio .cl
2. Vercel te entrega dos registros DNS (Type A y CNAME)
3. Ve al panel de NIC Chile → Gestión DNS → agrega esos registros
4. En ~15-30 minutos el dominio apunta al sitio ✅

## 📋 Próximos sprints

- [ ] Sprint 1: Secciones completas (equipo, galería, financiamiento)
- [ ] Sprint 2: Blog con CMS (Sanity)
- [ ] Sprint 3: SEO avanzado (schema markup, páginas por servicio)
