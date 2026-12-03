Handoff Técnico del Proyecto: ORE Joyería (ore-joyeria)
1. Resumen del Proyecto y Contexto
• Marca: ORE Joyería (ore.joyeria / orejoyeria23@gmail.com / WhatsApp +54 9 261 373-7159).
• Ubicación: Mendoza, Argentina.
• Propósito: E-commerce de joyería fina (Plata 925, Plata con Oro, Oro 18k, entre otros materiales/categorías), con sección Compramos Oro (tasaciones), Carrito deslizante, Checkout con cálculo de envío y Panel de Administración (AdminDashboard) conectado a Supabase.
• Repositorio y Despliegue: GitHub + Vercel (ore-joyeria), con sincronización mediante rutas hash (#/).
2. Stack Tecnológico y Arquitectura
• Frontend: React, Tailwind CSS, Lucide React.
• Backend / BaaS: Supabase (./supabase para base de datos y storage; se utiliza bucket product-images para imágenes como fondoPC.jpg, fondoCEL.jpg, mp-isotipo.svg y fotos de productos).
• Componentes principales:
o src/App.jsx (vista principal, navegación por hash, catálogo en pasos / colección completa, detalle de producto, carrito, modal de talles/largos, modal de checkout/envío, sección Compramos Oro, Nosotros, Contacto, tema/overlay navideño y acceso admin).
o src/AdminDashboard.jsx (gestión CRUD de productos, categorías, materiales, stock, precios, imágenes, cierres/medidas y solicitudes de tasación de oro).
o src/supabase.js (cliente configurado de Supabase).
3. Tablas y Datos Esperados en Supabase
• products: id, title (o name), description, price, stock, image_url, category_id, material_id, created_at, y campos de medida/talle o tipo de cierre (measure / size / closure_type / closure).
• categories: id, name (incluyendo Aros y Abridores como categorías diferenciadas).
• materials: id, name (ej. Plata 925, Plata con Oro, Oro 18k).
• gold_quotes: name, phone, email, piece_type, karat, weight, description, status (ej. 'Pendiente').
4. Reglas de Negocio y Funcionalidades Implementadas / Requeridas
A. Catálogo, Navegación y URLs
• Rutas por hash: #/, #/tienda, #/compramos-oro, #/nosotros, #/contacto, #/admin y #/producto/<id>-<slug>.
• Dos modos en Tienda:
o Modo por pasos (Paso 1: Categoría -> Paso 2: Material -> Piezas ordenadas de menor a mayor precio).
o Modo Colección completa (filtro por categoría, ordenado de menor a mayor precio).
• Stock: Solo se muestran como disponibles en tienda/destacados/sugeridos los productos con stock > 0. Etiqueta de "Última unidad" cuando stock === 1.
B. Categoría "Abridores" separada de "Aros"
• Aros y Abridores deben tratarse como categorías separadas, pero ambas deben mostrar Tipo de cierre en lugar de Medida / Talle en:
o Detalle del producto (product-detail)
o Carrito (cartOpen)
o Resumen y WhatsApp de Checkout
o Formularios de creación/edición en AdminDashboard.jsx (asegurando que Abridores tenga su propio bloque/control de tipo de cierre independiente de Aros).
C. Imagen Predeterminada del Logo ORE y Descripción Vacía al Crear Producto
• Identidad visual del logo: Emblema circular negro con doble filete dorado y tipografía serif dorada "ORE" y "JOYERIA" debajo (como se ve en el logo adjunto de ORE Joyería).
• Al crear un producto nuevo sin imagen:
o Si no se sube/indica image_url, debe usarse el logo predeterminado de ORE Joyería (evitando fotos externas de stock como Unsplash).
o La descripción debe quedar vacía ('') por defecto si el usuario no escribe una descripción (no rellenar con textos automáticos/genéricos).
D. Carrito, Descuentos y Envíos
• Descuento: 15% de descuento abonando por transferencia o efectivo (Math.round(subtotal * 0.85)).
• Cálculo de envío (calcularEnvioAndreani):
o Valida código postal (4+ dígitos).
o Gran Mendoza (5500–5549): envío a domicilio $7.000 (gratis si subtotal >= $50.000) o retiro/sucursal $0.
o Otras zonas del país (CABA/BA, Centro/Litoral/Paraná, Patagonia/Ushuaia, Resto del país): tarifas diferenciadas para domicilio y sucursal.
• Arma mensaje de pedido por WhatsApp con ítems, código ORE-XXXX, cierre o medida, subtotal, envío y totales (regular y con -15%).
E. Compramos Oro y Panel Admin
• Compramos Oro: Formulario con validación de campos, guardado en gold_quotes (status: 'Pendiente') y generación de enlace a WhatsApp con el resumen de la tasación.
• Admin: Protegido con clave/PIN y persistencia en sessionStorage (ore_admin_auth), delegando en <AdminDashboard/>.
5. Pendientes / Puntos a Verificar en la Próxima Sesión
1. Completar y revisar AdminDashboard.jsx: Separar explícitamente el bloque de Tipo de cierre para Abridores del bloque de Aros, y verificar que al crear un producto sin imagen/descripción guarde description: '' y use el logo predeterminado de ORE.
2. Revisar App.jsx completo sin truncamientos: Asegurar que no falte ninguna línea de App.jsx (especialmente en AdminDashboard y helpers de cierre/imagen/descripción) y pedir siempre los archivos en bloques completos o archivo por archivo para evitar cortes o saturación del chat.
6. Instrucción Sugerida para el Próximo Modelo
"Tomá este handoff del proyecto ORE Joyería (ore-joyeria). Necesito que revisemos y entreguemos el código completo (sin recortar ni omitir bloques) de App.jsx y AdminDashboard.jsx, asegurando: 1) 'Abridores' separado de 'Aros' pero ambos usando 'Tipo de cierre' en vez de 'Medida/Talle' en tienda, detalle, carrito, checkout y admin; 2) imagen predeterminada con el logo de ORE Joyería y descripción vacía ('') al crear un producto nuevo sin imagen/descripción. Entregame un archivo completo por mensaje para que no se trabe el chat."


