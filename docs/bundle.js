window.__mods={};window.__cache={};
window.__mods["components/Account"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderPage = exports.OrdersPage = exports.PointsPage = void 0;
const react_1 = __importDefault(require("react"));
const money_mjs_1 = require("@/lib/domain/money.mjs");
const ui_1 = require("./ui");
class PointsPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { entries: [], error: '', loaded: false };
    }
    async load() { if (this.state.loaded)
        return; try {
        const r = await (0, ui_1.api)('points');
        this.setState({ entries: r.entries, loaded: true });
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    } }
    render() { const u = this.props.data.member; return react_1.default.createElement("div", { className: "container page-space" },
        react_1.default.createElement("section", { className: "points-panel" },
            react_1.default.createElement("span", { className: "eyebrow" }, "PUNTOS BONUS \u00B7 PANADER\u00CDA ANA"),
            react_1.default.createElement("h1", null, "Puntos acumulados"),
            react_1.default.createElement("div", { className: "points-balance" },
                react_1.default.createElement("span", null, u.balance.toLocaleString('es-PE')),
                " PUNTOS"),
            react_1.default.createElement("p", null, "Canjea tus puntos por productos de nuestra carta y de la colecci\u00F3n de la casa."),
            react_1.default.createElement("button", { className: "button", onClick: this.props.activate },
                "Activar modo canje",
                react_1.default.createElement(ui_1.Icon, { name: "arrow" })),
            react_1.default.createElement("span", { className: "points-decoration", "aria-hidden": "true" },
                react_1.default.createElement(ui_1.Icon, { name: "wheat", size: 130 }))),
        react_1.default.createElement("details", { className: "points-history", onToggle: e => { if (e.currentTarget.open)
                this.load(); } },
            react_1.default.createElement("summary", null,
                "Ver historial de puntos",
                react_1.default.createElement(ui_1.Icon, { name: "down" })),
            this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
            !this.state.loaded ? react_1.default.createElement(ui_1.Loading, null) : this.state.entries.length ? react_1.default.createElement("div", { className: "table-scroll" },
                react_1.default.createElement("table", null,
                    react_1.default.createElement("thead", null,
                        react_1.default.createElement("tr", null,
                            react_1.default.createElement("th", null, "Fecha"),
                            react_1.default.createElement("th", null, "Movimiento"),
                            react_1.default.createElement("th", null, "Puntos"))),
                    react_1.default.createElement("tbody", null, this.state.entries.map(x => react_1.default.createElement("tr", { key: x.id },
                        react_1.default.createElement("td", null, new Date(x.created_at).toLocaleDateString('es-PE')),
                        react_1.default.createElement("td", null, x.description),
                        react_1.default.createElement("td", { className: x.amount > 0 ? 'positive' : '' },
                            x.amount > 0 ? '+' : '',
                            x.amount)))))) : react_1.default.createElement("p", { className: "muted" }, "Aqu\u00ED ver\u00E1s los puntos que ganes y utilices."))); }
}
exports.PointsPage = PointsPage;
class OrdersPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { orders: [], loading: true, error: '' };
    }
    componentDidMount() { (0, ui_1.api)('orders').then(orders => this.setState({ orders, loading: false })).catch(e => this.setState({ error: (0, ui_1.errorText)(e), loading: false })); }
    render() { return react_1.default.createElement("div", { className: "container page-space" },
        react_1.default.createElement("div", { className: "page-heading" },
            react_1.default.createElement("span", { className: "eyebrow" }, "MI CUENTA"),
            react_1.default.createElement("h1", null, "Mis pedidos"),
            react_1.default.createElement("p", null, "Todos tus gustos, en un solo lugar.")),
        this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
        this.state.loading ? react_1.default.createElement(ui_1.Loading, null) : !this.state.orders.length ? react_1.default.createElement(ui_1.Empty, { title: "Tu primera compra te espera", text: "Aqu\u00ED aparecer\u00E1n tus pedidos y comprobantes." },
            react_1.default.createElement(ui_1.A, { href: "/carta", nav: this.props.nav, className: "button" }, "Ver carta")) : react_1.default.createElement("div", { className: "order-list" }, this.state.orders.map(o => react_1.default.createElement("article", { className: "order-list-row", key: o.id },
            react_1.default.createElement("div", null,
                react_1.default.createElement("strong", null, o.code),
                react_1.default.createElement("small", null, new Date(o.created_at).toLocaleDateString('es-PE'))),
            react_1.default.createElement("p", null, o.items.map(x => `${x.quantity} ${x.name}`).join(', ')),
            react_1.default.createElement(ui_1.Status, { status: o.status }),
            react_1.default.createElement("strong", null,
                (0, money_mjs_1.money)(o.total_cents),
                o.points_used ? ` + ${o.points_used} pts` : ''),
            react_1.default.createElement(ui_1.A, { nav: this.props.nav, href: `/pedido/${o.id}`, className: "button secondary" },
                "Ver comprobante",
                react_1.default.createElement(ui_1.Icon, { name: "arrow", size: 17 })))))); }
}
exports.OrdersPage = OrdersPage;
class OrderPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { order: null, error: '', busy: false };
        this.polls = 0;
    }
    componentDidMount() { this.load(); this.timer = setInterval(() => { if (this.state.order?.status === 'pending' && this.polls++ < 20)
        this.sync(); }, 8000); }
    componentWillUnmount() { clearInterval(this.timer); }
    async load() { try {
        const order = await (0, ui_1.api)(`orders/${this.props.id}`);
        this.setState({ order });
        if (order.status === 'pending')
            await this.sync();
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    } }
    async sync() { try {
        const order = await (0, ui_1.api)(`orders/${this.props.id}/sync`, {});
        const before = this.state.order?.status;
        this.setState({ order });
        if (order.status !== before)
            await this.props.refresh();
    }
    catch { /* La consulta manual permite reintentar sin interrumpir la vista. */ } }
    async cancel() { if (!window.confirm('¿Cancelar este pedido pendiente? Se devolverán las reservas de stock y puntos.'))
        return; this.setState({ busy: true, error: '' }); try {
        await (0, ui_1.api)(`orders/${this.props.id}/cancel`, {});
        await this.load();
        await this.props.refresh();
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    }
    finally {
        this.setState({ busy: false });
    } }
    async retry() { this.setState({ busy: true, error: '' }); try {
        const r = await (0, ui_1.api)(`orders/${this.props.id}/pay`, {});
        window.location.assign(r.url);
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e), busy: false });
    } }
    render() { const o = this.state.order; return react_1.default.createElement("div", { className: "container page-space receipt-page" },
        this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
        !o ? react_1.default.createElement(ui_1.Loading, null) : react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("div", { className: "order-status-header" },
                react_1.default.createElement(ui_1.Status, { status: o.status }),
                o.status === 'pending' && react_1.default.createElement("p", null, "Estamos esperando la confirmaci\u00F3n del pago. Solo se acreditan puntos cuando la pasarela lo confirma."),
                o.status === 'review' && react_1.default.createElement(ui_1.Notice, { type: "info" }, "Recibimos una actualizaci\u00F3n del pago que necesita revisi\u00F3n. Contacta al centro de ayuda con el c\u00F3digo de este pedido.")),
            react_1.default.createElement("article", { className: "receipt", id: "order-receipt" },
                react_1.default.createElement("div", { className: "receipt-brand" },
                    react_1.default.createElement("img", { src: (0, ui_1.asset)(this.props.data.settings.logo_url || '/brand/logo.png'), alt: this.props.data.settings.name })),
                react_1.default.createElement("div", { className: "receipt-section" },
                    react_1.default.createElement("h1", null, "Comprobante de pedido"),
                    react_1.default.createElement("dl", null,
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "C\u00F3digo de pedido"),
                            react_1.default.createElement("dd", null, o.code)),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "Cliente"),
                            react_1.default.createElement("dd", null, o.customer_name)),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "Fecha de compra"),
                            react_1.default.createElement("dd", null, new Date(o.created_at).toLocaleDateString('es-PE', { timeZone: 'America/Lima' }))),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "Hora"),
                            react_1.default.createElement("dd", null, new Date(o.created_at).toLocaleTimeString('es-PE', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit' }))),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "Modalidad de entrega"),
                            react_1.default.createElement("dd", null, o.delivery === 'pickup' ? 'Recojo en tienda' : 'Delivery a domicilio')),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, o.delivery === 'pickup' ? 'Fecha de recojo' : 'Fecha de entrega'),
                            react_1.default.createElement("dd", null, new Date(o.scheduled_at).toLocaleString('es-PE', { timeZone: 'America/Lima' }))),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", null, "Direcci\u00F3n"),
                            react_1.default.createElement("dd", null, [o.address_snapshot.street, o.address_snapshot.number, o.address_snapshot.district].filter(Boolean).join(' '))))),
                react_1.default.createElement("table", { className: "receipt-table" },
                    react_1.default.createElement("thead", null,
                        react_1.default.createElement("tr", null,
                            react_1.default.createElement("th", null, "Producto"),
                            react_1.default.createElement("th", null, "Cant."),
                            react_1.default.createElement("th", null, o.mode === 'points' ? 'Puntos' : 'Importe'))),
                    react_1.default.createElement("tbody", null, o.items.map(i => react_1.default.createElement("tr", { key: i.id },
                        react_1.default.createElement("td", null, i.name),
                        react_1.default.createElement("td", null, i.quantity),
                        react_1.default.createElement("td", null, o.mode === 'points' ? i.unit_points * i.quantity : (0, money_mjs_1.money)(i.unit_cents * i.quantity)))))),
                react_1.default.createElement("div", { className: "receipt-section" },
                    react_1.default.createElement("div", { className: "receipt-total" },
                        react_1.default.createElement("span", null, "Total en soles"),
                        react_1.default.createElement("strong", null, (0, money_mjs_1.money)(o.total_cents))),
                    o.delivery_cents > 0 && react_1.default.createElement("p", { className: "small" },
                        "Incluye delivery: ",
                        (0, money_mjs_1.money)(o.delivery_cents)),
                    o.points_used > 0 && react_1.default.createElement("p", null,
                        "Puntos utilizados: ",
                        o.points_used),
                    react_1.default.createElement("p", { className: "small" },
                        "Estado del pedido: ",
                        ui_1.statuses[o.status]),
                    react_1.default.createElement("p", { className: "small" },
                        "M\u00E9todo de pago: ",
                        o.payment_method === 'points' ? 'Puntos Bonus' : o.payment_method === 'test' ? 'Pago de prueba' : o.payment_method ?? 'Pendiente'),
                    react_1.default.createElement("p", { className: "small" }, "\u00A1Gracias por tu compra!")),
                react_1.default.createElement("div", { className: "receipt-points" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("span", null, "Puntos obtenidos"),
                        react_1.default.createElement("strong", null,
                            "+",
                            o.paid_at && !['review', 'refunded'].includes(o.status) ? o.points_earned : 0)),
                    o.points_balance_after !== null && react_1.default.createElement("div", null,
                        react_1.default.createElement("span", null, "Saldo al confirmar"),
                        react_1.default.createElement("strong", null,
                            o.points_balance_after,
                            " puntos"))),
                react_1.default.createElement("p", { className: "receipt-disclaimer" }, "Comprobante de pedido. No sustituye una boleta o factura tributaria.")),
            react_1.default.createElement("div", { className: "receipt-actions" },
                react_1.default.createElement("button", { className: "button secondary", onClick: () => (0, ui_1.downloadPdf)(o.id).catch(e => this.setState({ error: (0, ui_1.errorText)(e) })) },
                    react_1.default.createElement(ui_1.Icon, { name: "download", size: 17 }),
                    "Descargar PDF"),
                react_1.default.createElement("button", { className: "button secondary", onClick: () => window.print() }, "Imprimir"),
                react_1.default.createElement(ui_1.A, { className: "button", nav: this.props.nav, href: "/cuenta/pedidos" }, "Mis pedidos")),
            o.status === 'pending' && react_1.default.createElement("div", { className: "pending-actions" },
                react_1.default.createElement("button", { className: "text-button", onClick: () => this.sync() }, "Actualizar estado"),
                react_1.default.createElement("button", { className: "button", disabled: this.state.busy, onClick: () => this.retry() }, "Reintentar pago"),
                react_1.default.createElement("button", { className: "text-button danger", disabled: this.state.busy, onClick: () => this.cancel() }, "Cancelar pedido")))); }
}
exports.OrderPage = OrderPage;

};
window.__mods["components/AddressForm"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressForm = void 0;
const react_1 = __importDefault(require("react"));
const ui_1 = require("./ui");
class AddressForm extends react_1.default.Component {
    constructor(p) { super(p); this.state = { department: p.address?.department ?? '', province: p.address?.province ?? '', district: p.address?.district ?? '', zone: p.address?.zone_id ?? '', busy: false, error: '', success: '', lat: p.address?.lat ?? null, lng: p.address?.lng ?? null, locating: false }; }
    async locate() {
        this.setState({ locating: true, error: '' });
        if (!navigator.geolocation) {
            this.setState({ locating: false, error: 'Tu navegador no permite obtener la ubicación.' });
            return;
        }
        navigator.geolocation.getCurrentPosition(p => this.setState({ lat: p.coords.latitude, lng: p.coords.longitude, locating: false }), () => this.setState({ locating: false, error: 'No se obtuvo la ubicación. Puedes ingresar las coordenadas de entrega.' }), { enableHighAccuracy: true, timeout: 15000 });
    }
    async submit(e) {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        this.setState({ busy: true, error: '', success: '' });
        try {
            if (!this.state.zone)
                throw new Error('Selecciona una zona de entrega.');
            await this.props.onSave({ zone_id: this.state.zone, street: String(f.get('street')), number: String(f.get('number')), reference: String(f.get('reference') ?? ''), lat: this.state.lat, lng: this.state.lng });
            this.setState({ success: 'Tu dirección se ha guardado correctamente.' });
        }
        catch (err) {
            this.setState({ error: (0, ui_1.errorText)(err) });
        }
        finally {
            this.setState({ busy: false });
        }
    }
    render() {
        const { zones, address } = this.props;
        const dep = [...new Set(zones.map(x => x.department))];
        const prov = [...new Set(zones.filter(x => x.department === this.state.department).map(x => x.province))];
        const districts = [...new Set(zones.filter(x => x.department === this.state.department && x.province === this.state.province).map(x => x.district))];
        const local = zones.filter(x => x.department === this.state.department && x.province === this.state.province && x.district === this.state.district);
        const selected = zones.find(x => x.id === this.state.zone);
        return react_1.default.createElement("form", { className: "address-form", onSubmit: e => this.submit(e) },
            react_1.default.createElement("h2", null, this.props.title ?? 'Mi dirección'),
            react_1.default.createElement("p", { className: "form-caption" }, "Solo mostramos las zonas con cobertura de delivery."),
            this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
            this.state.success && react_1.default.createElement(ui_1.Notice, { type: "success" }, this.state.success),
            !zones.length && react_1.default.createElement(ui_1.Notice, { type: "info" }, "El delivery a\u00FAn no tiene zonas habilitadas. Puedes elegir recojo en tienda."),
            react_1.default.createElement(ui_1.Field, { label: "Departamento" },
                react_1.default.createElement("select", { value: this.state.department, required: true, onChange: e => this.setState({ department: e.target.value, province: '', district: '', zone: '' }) },
                    react_1.default.createElement("option", { value: "" }, "Seleccionar"),
                    dep.map(x => react_1.default.createElement("option", { key: x }, x)))),
            react_1.default.createElement(ui_1.Field, { label: "Provincia" },
                react_1.default.createElement("select", { value: this.state.province, required: true, disabled: !this.state.department, onChange: e => this.setState({ province: e.target.value, district: '', zone: '' }) },
                    react_1.default.createElement("option", { value: "" }, "Seleccionar"),
                    prov.map(x => react_1.default.createElement("option", { key: x }, x)))),
            react_1.default.createElement(ui_1.Field, { label: "Distrito" },
                react_1.default.createElement("select", { value: this.state.district, required: true, disabled: !this.state.province, onChange: e => { const options = zones.filter(x => x.department === this.state.department && x.province === this.state.province && x.district === e.target.value); this.setState({ district: e.target.value, zone: options.length === 1 ? options[0].id : '' }); } },
                    react_1.default.createElement("option", { value: "" }, "Seleccionar"),
                    districts.map(x => react_1.default.createElement("option", { key: x }, x)))),
            local.length > 1 && react_1.default.createElement(ui_1.Field, { label: "Zona" },
                react_1.default.createElement("select", { value: this.state.zone, required: true, onChange: e => this.setState({ zone: e.target.value }) },
                    react_1.default.createElement("option", { value: "" }, "Seleccionar zona"),
                    local.map(x => react_1.default.createElement("option", { key: x.id, value: x.id }, x.name)))),
            react_1.default.createElement(ui_1.Field, { label: "Calle o avenida" },
                react_1.default.createElement("input", { name: "street", autoComplete: "address-line1", required: true, minLength: 2, maxLength: 180, defaultValue: address?.street })),
            react_1.default.createElement(ui_1.Field, { label: "N\u00FAmero de domicilio / interior" },
                react_1.default.createElement("input", { name: "number", autoComplete: "address-line2", required: true, maxLength: 30, defaultValue: address?.number })),
            react_1.default.createElement(ui_1.Field, { label: "Referencia (opcional)" },
                react_1.default.createElement("input", { name: "reference", maxLength: 300, defaultValue: address?.reference })),
            selected?.coverage === 'radius' && react_1.default.createElement("div", { className: "location-box" },
                react_1.default.createElement("strong", null, "Ubicaci\u00F3n de entrega"),
                react_1.default.createElement("p", { className: "small" }, "Confirma la ubicaci\u00F3n del domicilio para comprobar el radio de cobertura. Usa tu ubicaci\u00F3n solo cuando est\u00E9s en esa direcci\u00F3n."),
                react_1.default.createElement("button", { type: "button", className: "button secondary", disabled: this.state.locating, onClick: () => this.locate() },
                    react_1.default.createElement(ui_1.Icon, { name: "pin" }),
                    this.state.locating ? 'Ubicando…' : 'Usar mi ubicación'),
                react_1.default.createElement("div", { className: "form-row" },
                    react_1.default.createElement(ui_1.Field, { label: "Latitud" },
                        react_1.default.createElement("input", { type: "number", step: "any", min: "-90", max: "90", required: true, value: this.state.lat ?? '', onChange: e => this.setState({ lat: e.target.value === '' ? null : Number(e.target.value) }) })),
                    react_1.default.createElement(ui_1.Field, { label: "Longitud" },
                        react_1.default.createElement("input", { type: "number", step: "any", min: "-180", max: "180", required: true, value: this.state.lng ?? '', onChange: e => this.setState({ lng: e.target.value === '' ? null : Number(e.target.value) }) })))),
            react_1.default.createElement("div", { className: "form-actions" },
                this.props.back && react_1.default.createElement("button", { className: "button secondary", type: "button", onClick: this.props.back }, "Atr\u00E1s"),
                react_1.default.createElement(ui_1.Button, { className: "button", busy: this.state.busy || this.props.externalBusy, disabled: !zones.length }, this.props.button ?? (address ? 'Actualizar dirección' : 'Guardar dirección'))),
            this.props.skip && react_1.default.createElement("button", { className: "text-button centered", type: "button", disabled: this.state.busy || this.props.externalBusy, onClick: this.props.skip }, "Omitir direcci\u00F3n por ahora"));
    }
}
exports.AddressForm = AddressForm;

};
window.__mods["components/Admin"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminApp = void 0;
const react_1 = __importDefault(require("react"));
const money_mjs_1 = require("@/lib/domain/money.mjs");
const ui_1 = require("./ui");
const menu = [['overview', 'Resumen', 'grid'], ['products', 'Productos', 'wheat'], ['categories', 'Categorías', 'grid'], ['banners', 'Banners', 'grid'], ['orders', 'Pedidos', 'bag'], ['pages', 'Textos e historia', 'edit'], ['faqs', 'Preguntas frecuentes', 'mail'], ['zones', 'Entregas', 'truck'], ['media', 'Biblioteca de imágenes', 'grid'], ['customers', 'Clientes', 'user'], ['messages', 'Mensajes', 'mail'], ['settings', 'Configuración', 'store'], ['audit', 'Actividad', 'clock']];
const simple = (values) => values.map(x => ({ value: x, label: x }));
const baseFields = {
    categories: [{ key: 'name', label: 'Nombre' }, { key: 'section', label: 'Catálogo', type: 'select', options: [{ value: 'carta', label: 'Carta' }, { value: 'coleccion', label: 'Colección de la casa' }] }, { key: 'position', label: 'Orden', type: 'number' }, { key: 'active', label: 'Visible', type: 'checkbox' }],
    variants: [{ key: 'sku', label: 'Código único (SKU)' }, { key: 'label', label: 'Presentación / talla' }, { key: 'price_cents', label: 'Precio en soles', type: 'money' }, { key: 'points_cost', label: 'Costo en puntos', type: 'number' }, { key: 'stock', label: 'Stock disponible para nuevas compras', type: 'number' }, { key: 'active', label: 'Disponible', type: 'checkbox' }],
    banners: [{ key: 'title', label: 'Título' }, { key: 'subtitle', label: 'Subtítulo', type: 'textarea', optional: true }, { key: 'image_url', label: 'Imagen del banner', type: 'image', optional: true }, { key: 'image_only', label: 'Mostrar solamente la imagen (banner con texto integrado)', type: 'checkbox' }, { key: 'cta_label', label: 'Texto del botón' }, { key: 'href', label: 'Destino interno', type: 'select', options: [{ value: '/carta', label: 'Carta' }, { value: '/coleccion', label: 'Colección de la casa' }, { value: '/historia', label: 'Nuestra historia' }, { value: '/cuenta/puntos', label: 'Puntos Bonus' }] }, { key: 'section', label: 'Dónde se muestra', type: 'select', options: simple(['all', 'carta', 'coleccion', 'historia']) }, { key: 'position', label: 'Orden', type: 'number' }, { key: 'active', label: 'Publicado', type: 'checkbox' }],
    faqs: [{ key: 'question', label: 'Pregunta' }, { key: 'answer', label: 'Respuesta', type: 'textarea' }, { key: 'position', label: 'Orden', type: 'number' }, { key: 'active', label: 'Publicado', type: 'checkbox' }],
    zones: [{ key: 'department', label: 'Departamento' }, { key: 'province', label: 'Provincia' }, { key: 'district', label: 'Distrito' }, { key: 'name', label: 'Nombre de la zona' }, { key: 'fee_cents', label: 'Tarifa de delivery', type: 'money' }, { key: 'coverage', label: 'Cobertura', type: 'select', options: [{ value: 'radius', label: 'Radio alrededor de un punto' }, { value: 'district', label: 'Todo el distrito' }] }, { key: 'lat', label: 'Latitud del centro', type: 'number', optional: true }, { key: 'lng', label: 'Longitud del centro', type: 'number', optional: true }, { key: 'radius_km', label: 'Radio en kilómetros', type: 'number', optional: true }, { key: 'active', label: 'Zona habilitada', type: 'checkbox' }],
    settings: [{ key: 'name', label: 'Nombre de la panadería' }, { key: 'tagline', label: 'Frase de la marca', optional: true }, { key: 'logo_url', label: 'Logo', type: 'image' }, { key: 'address', label: 'Dirección de la tienda', optional: true }, { key: 'contact_email', label: 'Correo de contacto', optional: true }, { key: 'phone', label: 'Teléfono', optional: true }, { key: 'whatsapp', label: 'WhatsApp con código de país', optional: true }, { key: 'points_per_sol', label: 'Puntos por cada sol entero en productos', type: 'number' }, { key: 'min_redeem_points', label: 'Saldo mínimo para canjear', type: 'number' }, { key: 'pickup_enabled', label: 'Permitir recojo', type: 'checkbox' }, { key: 'delivery_enabled', label: 'Permitir delivery', type: 'checkbox' }, { key: 'open_time', label: 'Apertura', type: 'time' }, { key: 'close_time', label: 'Cierre', type: 'time' }, { key: 'open_days', label: 'Días de atención', type: 'days' }, { key: 'closed_dates', label: 'Fechas de cierre (una por línea: AAAA-MM-DD)', type: 'dates' }, { key: 'lead_minutes', label: 'Anticipación mínima (minutos)', type: 'number' }, { key: 'slot_minutes', label: 'Intervalos de horario', type: 'select', options: [{ value: '15', label: '15 minutos' }, { value: '30', label: '30 minutos' }, { value: '60', label: '60 minutos' }] }, { key: 'max_orders_per_slot', label: 'Pedidos máximos por horario', type: 'number' }, { key: 'store_open', label: 'Abrir pedidos online', type: 'checkbox' }],
    messages: [{ key: 'status', label: 'Estado', type: 'select', options: [{ value: 'new', label: 'Nuevo' }, { value: 'resolved', label: 'Resuelto' }] }]
};
function defaults(kind) { const common = { active: true, position: 0, version: 1 }; switch (kind) {
    case 'products': return { ...common, name: '', slug: '', category_id: '', description: '', allergens: '', image_url: '', image_alt: '' };
    case 'variants': return { ...common, sku: '', label: 'Unidad', price_cents: 100, points_cost: 100, stock: 0 };
    case 'categories': return { ...common, name: '', section: 'carta' };
    case 'banners': return { ...common, title: '', subtitle: '', image_url: '', image_only: false, cta_label: 'Ver carta', href: '/carta', section: 'all' };
    case 'faqs': return { ...common, question: '', answer: '' };
    case 'zones': return { ...common, department: '', province: '', district: '', name: '', fee_cents: 0, coverage: 'radius', lat: null, lng: null, radius_km: 3, active: false };
    default: return common;
} }
class ImageField extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { busy: false, error: '' };
    }
    async upload(file) { this.setState({ busy: true, error: '' }); try {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 12000000)
            throw new Error('Selecciona una imagen PNG, JPG o WebP de hasta 12 MB.');
        const img = await createImageBitmap(file), canvas = document.createElement('canvas'), scale = Math.min(1, 1920 / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        img.close();
        const r = await (0, ui_1.api)('admin/upload', { data: canvas.toDataURL('image/webp', .85), name: file.name, width: canvas.width, height: canvas.height });
        this.props.onChange(r.url);
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    }
    finally {
        this.setState({ busy: false });
    } }
    render() { return react_1.default.createElement("div", { className: "image-field" },
        this.props.value && react_1.default.createElement("img", { src: (0, ui_1.asset)(this.props.value), alt: "Vista previa" }),
        react_1.default.createElement("input", { type: "text", "aria-label": "Ruta de la imagen local", value: this.props.value, placeholder: "Sube una imagen o usa su ruta local", onChange: e => this.props.onChange(e.target.value) }),
        react_1.default.createElement("input", { type: "file", accept: "image/jpeg,image/png,image/webp", "aria-label": "Subir imagen", disabled: this.state.busy, onChange: e => { const f = e.target.files?.[0]; if (f)
                this.upload(f); } }),
        this.props.value && react_1.default.createElement("button", { type: "button", className: "text-button", onClick: () => this.props.onChange('') }, "Quitar imagen"),
        this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error)); }
}
class AdminApp extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { verified: true, loading: true, rows: [], overview: null, editing: null, kind: 'products', product: null, error: '', success: '', saving: false, search: '', order: null };
    }
    componentDidMount() { this.load(); }
    get tab() { return this.props.path.split('/')[2] || 'overview'; }
    componentDidUpdate(prev) { if (prev.path !== this.props.path && this.state.verified) {
        this.setState({ editing: null, product: null, search: '', error: '', success: '', order: null });
        this.load();
    } }
    async load(kind, product) { this.setState({ loading: true, error: '' }); try {
        const tab = this.tab;
        if (tab === 'overview') {
            const overview = await (0, ui_1.api)('admin/overview');
            this.setState({ overview, rows: [] });
        }
        else {
            const resolved = kind ?? tab;
            const content = ['products', 'variants', 'categories', 'banners', 'pages', 'faqs', 'zones', 'settings', 'messages'].includes(resolved);
            let rows = await (0, ui_1.api)(content ? `admin/content/${resolved}` : `admin/${resolved}`);
            if (resolved === 'variants' && product)
                rows = rows.filter(x => x.product_id === product.id);
            this.setState({ rows, kind: resolved });
            if (resolved === 'settings')
                this.setState({ editing: rows[0] ?? null });
        }
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    }
    finally {
        this.setState({ loading: false });
    } }
    edit(row) { const kind = this.state.kind; const editing = row ? structuredClone(row) : { ...defaults(kind), ...(kind === 'variants' ? { product_id: this.state.product?.id } : {}), ...(kind === 'products' ? { category_id: this.props.data.categories[0]?.id ?? '' } : {}) }; if (kind === 'products') {
        const v = editing.variants?.find((x) => x.active !== false) ?? editing.variants?.[0];
        editing.primary_variant = v ? structuredClone(v) : { ...defaults('variants'), sku: 'ANA-' + crypto.randomUUID().slice(0, 8).toUpperCase() };
    } this.setState({ editing, error: '', success: '' }); }
    set(key, value) { this.setState(s => ({ editing: key.startsWith('primary_variant.') ? { ...s.editing, primary_variant: { ...s.editing?.primary_variant, [key.split('.')[1]]: value } } : { ...s.editing, [key]: value } })); }
    async save(e) { e.preventDefault(); this.setState({ saving: true, error: '', success: '' }); try {
        await (0, ui_1.api)(`admin/content/${this.state.kind}`, this.state.editing);
        this.setState({ editing: null, success: 'Cambios guardados.' });
        await this.props.refresh();
        await this.load(this.state.kind, this.state.product);
    }
    catch (err) {
        this.setState({ error: (0, ui_1.errorText)(err) });
    }
    finally {
        this.setState({ saving: false });
    } }
    async remove(row) { const kind = this.state.kind; if (!window.confirm(['products', 'variants'].includes(kind) ? '¿Archivar este producto? Se conservará su historial.' : '¿Eliminar este registro?'))
        return; try {
        await (0, ui_1.api)(`admin/content/${kind}/${row.id}`, undefined, 'DELETE');
        await this.props.refresh();
        await this.load(kind, this.state.product);
        this.setState({ success: 'Contenido actualizado.' });
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    } }
    async orderAction(order, action, status) { if (action === 'refund' && !window.confirm('¿Reembolsar el importe completo y revertir los puntos? Se actualizará el registro local; no se moverá dinero real.'))
        return; if (action === 'cancel' && !window.confirm('¿Cancelar la reserva de este pedido?'))
        return; this.setState({ saving: true, error: '' }); try {
        await (0, ui_1.api)(`admin/orders/${order.id}/${action}`, action === 'refund' ? { restock: window.confirm('¿Las unidades pueden volver a venderse? Aceptar repone stock; Cancelar no lo repone.') } : { status });
        await this.load();
        this.setState({ order: null, success: 'Pedido actualizado.' });
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    }
    finally {
        this.setState({ saving: false });
    } }
    async variants(product) { this.setState({ product, editing: null, kind: 'variants' }); await this.load('variants', product); }
    fields() { if (this.state.kind === 'products')
        return [{ key: 'name', label: 'Nombre' }, { key: 'slug', label: 'Identificador (sin espacios ni tildes)' }, { key: 'category_id', label: 'Categoría', type: 'select', options: this.props.data.categories.map(c => ({ value: c.id, label: `${c.section === 'carta' ? 'Carta' : 'Colección'} · ${c.name}` })) }, { key: 'description', label: 'Descripción', type: 'textarea', optional: true }, { key: 'allergens', label: 'Ingredientes y alérgenos', type: 'textarea', optional: true }, { key: 'image_url', label: 'Fotografía del producto', type: 'image', optional: true }, { key: 'image_alt', label: 'Descripción accesible de la imagen', optional: true }, { key: 'position', label: 'Orden', type: 'number' }, { key: 'active', label: 'Publicado', type: 'checkbox' }]; if (this.state.kind === 'pages')
        return [{ key: 'title', label: 'Título' }, { key: 'intro', label: 'Introducción', type: 'textarea', optional: true }, { key: 'active', label: 'Publicado', type: 'checkbox' }]; return baseFields[this.state.kind] ?? []; }
    field(f) {
        const v = f.key.startsWith('primary_variant.') ? this.state.editing?.primary_variant?.[f.key.split('.')[1]] : this.state.editing?.[f.key];
        if (f.type === 'checkbox')
            return react_1.default.createElement("label", { className: "checkbox", key: f.key },
                react_1.default.createElement("input", { type: "checkbox", checked: Boolean(v), onChange: e => this.set(f.key, e.target.checked) }),
                react_1.default.createElement("span", null, f.label));
        let input;
        if (f.type === 'image')
            input = react_1.default.createElement(ImageField, { value: v ?? '', onChange: s => this.set(f.key, s) });
        else if (f.type === 'textarea')
            input = react_1.default.createElement("textarea", { rows: 4, required: !f.optional, value: v ?? '', onChange: e => this.set(f.key, e.target.value) });
        else if (f.type === 'select')
            input = react_1.default.createElement("select", { value: v ?? '', required: true, onChange: e => this.set(f.key, f.key === 'slot_minutes' ? Number(e.target.value) : e.target.value) },
                react_1.default.createElement("option", { value: "" }, "Seleccionar"),
                f.options?.map(x => react_1.default.createElement("option", { key: x.value, value: x.value }, x.label)));
        else if (f.type === 'days')
            input = react_1.default.createElement("span", { className: "day-picker" }, ['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((day, i) => react_1.default.createElement("label", { key: i },
                react_1.default.createElement("input", { type: "checkbox", checked: (v ?? []).includes(i), onChange: e => this.set(f.key, e.target.checked ? [...(v ?? []), i] : (v ?? []).filter((d) => d !== i)) }),
                react_1.default.createElement("span", null, day))));
        else if (f.type === 'dates')
            input = react_1.default.createElement("textarea", { rows: 3, value: (v ?? []).join('\n'), onChange: e => this.set(f.key, e.target.value.split('\n').map(s => s.trim()).filter(Boolean)) });
        else if (f.type === 'money')
            input = react_1.default.createElement("input", { type: "number", step: "0.01", min: "0", required: true, value: v === undefined ? '' : v / 100, onChange: e => { try {
                    this.set(f.key, (0, money_mjs_1.cents)(e.target.value));
                }
                catch { /* Se conserva el último importe válido. */ } } });
        else
            input = react_1.default.createElement("input", { type: f.type === 'number' ? 'number' : f.type === 'time' ? 'time' : 'text', step: ['lat', 'lng', 'radius_km'].includes(f.key) ? 'any' : undefined, required: !f.optional, value: v ?? '', onChange: e => this.set(f.key, f.type === 'number' ? (e.target.value === '' ? null : Number(e.target.value)) : e.target.value) });
        return react_1.default.createElement(ui_1.Field, { label: f.label, key: f.key }, input);
    }
    blocks() { const blocks = this.state.editing?.blocks ?? []; return react_1.default.createElement("section", { className: "cms-blocks" },
        react_1.default.createElement("h3", null, "Bloques de contenido"),
        react_1.default.createElement("p", { className: "small muted" }, "En Nuestra historia: dos bloques iniciales, tres tarjetas de valores y los bloques finales. Mant\u00E9n ese orden para conservar el wireframe."),
        blocks.map((b, i) => react_1.default.createElement("div", { className: "cms-block", key: i },
            react_1.default.createElement("div", { className: "section-heading" },
                react_1.default.createElement("strong", null,
                    "Bloque ",
                    i + 1),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("button", { type: "button", className: "text-button", disabled: i === 0, onClick: () => { const a = [...blocks]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; this.set('blocks', a); } }, "Subir"),
                    react_1.default.createElement("button", { type: "button", className: "text-button danger", onClick: () => this.set('blocks', blocks.filter((_, j) => j !== i)) }, "Quitar"))),
            react_1.default.createElement(ui_1.Field, { label: "T\u00EDtulo" },
                react_1.default.createElement("input", { value: b.title, onChange: e => this.set('blocks', blocks.map((x, j) => j === i ? { ...x, title: e.target.value } : x)) })),
            react_1.default.createElement(ui_1.Field, { label: "Texto" },
                react_1.default.createElement("textarea", { rows: 5, value: b.text, onChange: e => this.set('blocks', blocks.map((x, j) => j === i ? { ...x, text: e.target.value } : x)) })),
            react_1.default.createElement(ui_1.Field, { label: "Imagen (opcional)" },
                react_1.default.createElement(ImageField, { value: b.image_url ?? '', onChange: s => this.set('blocks', blocks.map((x, j) => j === i ? { ...x, image_url: s } : x)) })))),
        react_1.default.createElement("button", { className: "button secondary", type: "button", disabled: blocks.length >= 10, onClick: () => this.set('blocks', [...blocks, { title: '', text: '', image_url: '' }]) },
            "A\u00F1adir bloque",
            react_1.default.createElement(ui_1.Icon, { name: "plus" }))); }
    overview() { const o = this.state.overview; if (!o)
        return null; const completed = o.orders.filter((x) => ['paid', 'preparing', 'ready', 'out_for_delivery', 'completed'].includes(x.status)); return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("div", { className: "admin-kpis" }, [['Ventas confirmadas', (0, money_mjs_1.money)(completed.reduce((s, x) => s + x.total_cents, 0))], ['Pedidos recibidos', o.orders.length], ['Clientes', o.customers], ['Productos con stock bajo', o.low_stock.length]].map(([k, v]) => react_1.default.createElement("div", { key: k },
            react_1.default.createElement("span", null, k),
            react_1.default.createElement("strong", null, v)))),
        react_1.default.createElement("p", { className: "small muted" },
            "Ventas calculadas sobre los \u00FAltimos ",
            o.orders.length,
            " pedidos cargados. No incluyen pagos pendientes ni reembolsos."),
        react_1.default.createElement("section", { className: "panel" },
            react_1.default.createElement("h2", null, "Atenci\u00F3n del negocio"),
            o.issues.length === 0 && react_1.default.createElement("p", null, "No hay pagos pendientes de conciliaci\u00F3n."),
            o.issues.map((x) => react_1.default.createElement("div", { className: "admin-alert", key: x.id },
                react_1.default.createElement("strong", null, "Revisi\u00F3n de pago"),
                react_1.default.createElement("p", null, x.reason),
                react_1.default.createElement("small", null,
                    "Pedido: ",
                    x.order_id,
                    " \u00B7 Pago: ",
                    x.payment_id),
                react_1.default.createElement("button", { className: "text-button", onClick: async () => { const note = window.prompt('Explica qué verificaste y cómo se resolvió:'); if (!note)
                        return; try {
                        await (0, ui_1.api)(`admin/issues/${x.id}`, { note });
                        await this.load();
                    }
                    catch (e) {
                        this.setState({ error: (0, ui_1.errorText)(e) });
                    } } }, "Registrar resoluci\u00F3n"))),
            o.low_stock.map((x) => react_1.default.createElement("p", { key: x.id },
                x.products?.name,
                " \u00B7 ",
                x.label,
                ": ",
                react_1.default.createElement("strong", null,
                    x.stock,
                    " disponibles"))),
            o.failed_emails.length > 0 && react_1.default.createElement(ui_1.Notice, null,
                "Hay ",
                o.failed_emails.length,
                " correos que no pudieron enviarse. Revisa el proveedor y la cola de notificaciones."))); }
    table() {
        const tab = this.tab, kind = this.state.kind;
        const rows = this.state.rows.filter(r => JSON.stringify(r).toLocaleLowerCase('es').includes(this.state.search.toLocaleLowerCase('es')));
        if (tab === 'orders')
            return react_1.default.createElement("div", { className: "table-scroll" },
                react_1.default.createElement("table", null,
                    react_1.default.createElement("thead", null,
                        react_1.default.createElement("tr", null,
                            react_1.default.createElement("th", null, "Pedido"),
                            react_1.default.createElement("th", null, "Cliente"),
                            react_1.default.createElement("th", null, "Entrega"),
                            react_1.default.createElement("th", null, "Total"),
                            react_1.default.createElement("th", null, "Estado"),
                            react_1.default.createElement("th", null, "Acci\u00F3n"))),
                    react_1.default.createElement("tbody", null, rows.map((o) => react_1.default.createElement("tr", { key: o.id },
                        react_1.default.createElement("td", null,
                            o.code,
                            react_1.default.createElement("small", null, new Date(o.created_at).toLocaleString('es-PE'))),
                        react_1.default.createElement("td", null, o.customer_name),
                        react_1.default.createElement("td", null, o.delivery === 'pickup' ? 'Recojo' : 'Delivery'),
                        react_1.default.createElement("td", null,
                            (0, money_mjs_1.money)(o.total_cents),
                            o.points_used ? ` + ${o.points_used} pts` : ''),
                        react_1.default.createElement("td", null,
                            react_1.default.createElement(ui_1.Status, { status: o.status })),
                        react_1.default.createElement("td", null,
                            react_1.default.createElement("button", { className: "button secondary small-button", onClick: () => this.setState({ order: o }) }, "Gestionar")))))));
        if (tab === 'customers')
            return react_1.default.createElement("div", { className: "table-scroll" },
                react_1.default.createElement("table", null,
                    react_1.default.createElement("thead", null,
                        react_1.default.createElement("tr", null,
                            react_1.default.createElement("th", null, "Nombre"),
                            react_1.default.createElement("th", null, "Tel\u00E9fono"),
                            react_1.default.createElement("th", null, "Puntos"),
                            react_1.default.createElement("th", null, "Rol"))),
                    react_1.default.createElement("tbody", null, rows.map(r => react_1.default.createElement("tr", { key: r.id },
                        react_1.default.createElement("td", null, r.full_name),
                        react_1.default.createElement("td", null, r.phone),
                        react_1.default.createElement("td", null, r.wallets?.balance ?? 0),
                        react_1.default.createElement("td", null, r.role === 'admin' ? 'Administrador' : 'Cliente'))))));
        if (tab === 'audit')
            return react_1.default.createElement("div", { className: "table-scroll" },
                react_1.default.createElement("table", null,
                    react_1.default.createElement("thead", null,
                        react_1.default.createElement("tr", null,
                            react_1.default.createElement("th", null, "Fecha"),
                            react_1.default.createElement("th", null, "Acci\u00F3n"),
                            react_1.default.createElement("th", null, "Recurso"),
                            react_1.default.createElement("th", null, "Identificador"))),
                    react_1.default.createElement("tbody", null, rows.map(r => react_1.default.createElement("tr", { key: r.id },
                        react_1.default.createElement("td", null, new Date(r.created_at).toLocaleString('es-PE')),
                        react_1.default.createElement("td", null, r.action),
                        react_1.default.createElement("td", null, r.resource),
                        react_1.default.createElement("td", null,
                            react_1.default.createElement("code", null, r.resource_id)))))));
        if (tab === 'products' && kind === 'products')
            return react_1.default.createElement("div", { className: "admin-product-grid" },
                rows.map(r => { const v = r.variants?.find((x) => x.active !== false) ?? r.variants?.[0]; return react_1.default.createElement("article", { className: "admin-product-card", key: r.id },
                    react_1.default.createElement("div", { className: "admin-product-photo" },
                        react_1.default.createElement(ui_1.ProductImage, { src: r.image_url ?? '', alt: r.name })),
                    react_1.default.createElement("div", { className: "admin-product-body" },
                        react_1.default.createElement("div", { className: "product-title-row" },
                            react_1.default.createElement("h3", null, r.name),
                            v && react_1.default.createElement("strong", null, (0, money_mjs_1.money)(v.price_cents))),
                        react_1.default.createElement("p", null, r.description),
                        react_1.default.createElement("div", { className: "admin-product-meta" },
                            react_1.default.createElement("span", null, this.props.data.categories.find(c => c.id === r.category_id)?.name ?? 'Sin categoría'),
                            react_1.default.createElement("span", null, r.active ? 'Publicado' : 'Oculto')),
                        v && react_1.default.createElement("div", { className: "small muted" },
                            v.stock,
                            " unidades \u00B7 ",
                            v.points_cost,
                            " pts"),
                        react_1.default.createElement("div", { className: "admin-product-actions" },
                            react_1.default.createElement("button", { className: "button secondary small-button", onClick: () => this.edit(r) }, "Editar"),
                            react_1.default.createElement("button", { className: "text-button", onClick: () => this.variants(r) }, "Presentaciones"),
                            r.active && react_1.default.createElement("button", { className: "text-button danger", onClick: () => this.remove(r) }, "Archivar")))); }),
                !rows.length && react_1.default.createElement("p", null, "No hay productos."));
        if (tab === 'media')
            return react_1.default.createElement("div", { className: "media-grid" }, rows.map(r => react_1.default.createElement("article", { key: r.id },
                react_1.default.createElement("img", { src: (0, ui_1.asset)(r.url), alt: r.alt }),
                react_1.default.createElement("small", null,
                    r.width,
                    " \u00D7 ",
                    r.height,
                    " \u00B7 ",
                    Math.round(r.bytes / 1024),
                    " KB"),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("button", { className: "text-button", onClick: async () => { try {
                            await navigator.clipboard.writeText(r.url);
                            this.setState({ success: 'URL copiada.' });
                        }
                        catch {
                            this.setState({ error: 'No se pudo copiar. Abre la imagen para obtener su URL.' });
                        } } }, "Copiar URL"),
                    react_1.default.createElement("a", { href: (0, ui_1.asset)(r.url), target: "_blank", rel: "noopener noreferrer" }, "Abrir"),
                    react_1.default.createElement("button", { className: "text-button danger", onClick: async () => { if (!window.confirm('¿Eliminar esta imagen si no está en uso?'))
                            return; try {
                            await (0, ui_1.api)(`admin/media/${r.id}`, undefined, 'DELETE');
                            await this.load();
                        }
                        catch (e) {
                            this.setState({ error: (0, ui_1.errorText)(e) });
                        } } }, "Eliminar")))));
        return react_1.default.createElement("div", { className: "table-scroll" },
            react_1.default.createElement("table", null,
                react_1.default.createElement("thead", null,
                    react_1.default.createElement("tr", null,
                        react_1.default.createElement("th", null, kind === 'variants' ? 'Presentación' : 'Contenido'),
                        react_1.default.createElement("th", null, kind === 'variants' ? 'Precio / puntos' : 'Información'),
                        react_1.default.createElement("th", null, kind === 'variants' ? 'Stock disponible' : 'Estado'),
                        react_1.default.createElement("th", null, "Acciones"))),
                react_1.default.createElement("tbody", null, rows.map(r => react_1.default.createElement("tr", { key: r.id },
                    react_1.default.createElement("td", null,
                        r.image_url && react_1.default.createElement("img", { className: "admin-thumb", src: (0, ui_1.asset)(r.image_url), alt: "" }),
                        react_1.default.createElement("strong", null, r.name ?? r.title ?? r.question ?? r.label ?? r.subject),
                        r.sku && react_1.default.createElement("small", null, r.sku)),
                    react_1.default.createElement("td", null, kind === 'variants' ? `${(0, money_mjs_1.money)(r.price_cents)} · ${r.points_cost} pts` : kind === 'messages' ? `${r.name} · ${r.email}` : kind === 'zones' ? `${r.district} · ${(0, money_mjs_1.money)(r.fee_cents)}` : r.section ?? r.slug ?? r.id),
                    react_1.default.createElement("td", null, kind === 'variants' ? r.stock : kind === 'messages' ? (r.status === 'new' ? 'Nuevo' : 'Resuelto') : (r.active ? 'Publicado' : 'Oculto')),
                    react_1.default.createElement("td", null,
                        react_1.default.createElement("div", { className: "table-actions" },
                            react_1.default.createElement("button", { className: "text-button", onClick: () => this.edit(r) }, "Editar"),
                            kind === 'products' && react_1.default.createElement("button", { className: "text-button", onClick: () => this.variants(r) }, "Presentaciones y stock"),
                            !['pages', 'settings', 'messages'].includes(kind) && react_1.default.createElement("button", { className: "text-button danger", onClick: () => this.remove(r) }, ['products', 'variants'].includes(kind) ? 'Archivar' : 'Eliminar'))))))),
            !rows.length && react_1.default.createElement("p", { className: "empty-row" }, "No hay registros en esta secci\u00F3n."));
    }
    render() {
        const { editing, kind, order } = this.state;
        const title = this.state.product ? `Presentaciones · ${this.state.product.name}` : menu.find(x => x[0] === this.tab)?.[1] ?? 'Administración';
        const editable = ['products', 'variants', 'categories', 'banners', 'faqs', 'zones'].includes(kind) && ['products', 'categories', 'banners', 'faqs', 'zones'].includes(this.tab);
        return react_1.default.createElement("div", { className: "admin-shell" },
            react_1.default.createElement("aside", { className: "admin-sidebar" },
                react_1.default.createElement("span", { className: "eyebrow" }, "ADMINISTRACI\u00D3N"),
                react_1.default.createElement("h2", null, "El taller de Ana"),
                react_1.default.createElement("nav", null, menu.map(([key, label, icon]) => react_1.default.createElement(ui_1.A, { key: key, nav: this.props.nav, href: `/admin/${key}`, className: this.tab === key ? 'active' : '' },
                    react_1.default.createElement(ui_1.Icon, { name: icon, size: 18 }),
                    label))),
                react_1.default.createElement(ui_1.A, { nav: this.props.nav, href: "/carta", className: "back-store" },
                    react_1.default.createElement(ui_1.Icon, { name: "back" }),
                    "Volver a la tienda")),
            react_1.default.createElement("section", { className: "admin-main" },
                react_1.default.createElement("div", { className: "section-heading" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("span", { className: "eyebrow" }, "PANADER\u00CDA ANA"),
                        react_1.default.createElement("h1", null, title)),
                    editable && !editing && react_1.default.createElement("button", { className: "button", onClick: () => this.edit() },
                        "Agregar",
                        react_1.default.createElement(ui_1.Icon, { name: "plus", size: 17 }))),
                this.state.product && react_1.default.createElement("button", { className: "text-button", onClick: () => { this.setState({ product: null, kind: 'products', editing: null }); this.load('products'); } }, "\u2190 Volver a productos"),
                this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
                this.state.success && react_1.default.createElement(ui_1.Notice, { type: "success" }, this.state.success),
                this.state.loading ? react_1.default.createElement(ui_1.Loading, null) : editing ? react_1.default.createElement("form", { className: "panel cms-form", onSubmit: e => this.save(e) },
                    react_1.default.createElement("h2", null, editing.id ? 'Editar contenido' : 'Nuevo registro'),
                    kind === 'messages' && react_1.default.createElement("div", { className: "message-original" },
                        react_1.default.createElement("strong", null, editing.subject),
                        react_1.default.createElement("p", null, editing.message),
                        react_1.default.createElement("a", { href: `mailto:${editing.email}` },
                            "Responder a ",
                            editing.email)),
                    react_1.default.createElement("div", { className: "cms-fields" }, this.fields().map(f => this.field(f))),
                    kind === 'products' && react_1.default.createElement("section", { className: "cms-primary-variant" },
                        react_1.default.createElement("h3", null, "Precio, puntos e inventario"),
                        react_1.default.createElement("p", { className: "small muted" }, "Gestiona la presentaci\u00F3n principal desde este formulario. Para tallas y otras presentaciones utiliza Presentaciones y stock."),
                        react_1.default.createElement("div", { className: "cms-fields" }, (baseFields.variants ?? []).map(f => this.field({ ...f, key: 'primary_variant.' + f.key })))),
                    kind === 'pages' && this.blocks(),
                    kind === 'variants' && react_1.default.createElement(ui_1.Notice, { type: "info" }, "El stock representa unidades disponibles, sin contar reservas pendientes. Cada presentaci\u00F3n tiene un SKU \u00FAnico."),
                    react_1.default.createElement("div", { className: "form-actions" },
                        kind !== 'settings' && react_1.default.createElement("button", { className: "button secondary", type: "button", onClick: () => this.setState({ editing: null }) }, "Cancelar"),
                        react_1.default.createElement(ui_1.Button, { className: "button", busy: this.state.saving },
                            "Guardar cambios",
                            react_1.default.createElement(ui_1.Icon, { name: "check", size: 17 })))) : this.tab === 'overview' ? this.overview() : react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement("label", { className: "search-field admin-search" },
                        react_1.default.createElement(ui_1.Icon, { name: "search" }),
                        react_1.default.createElement("input", { placeholder: "Buscar en esta secci\u00F3n", "aria-label": "Buscar", value: this.state.search, onChange: e => this.setState({ search: e.target.value }) })),
                    this.tab === 'media' && react_1.default.createElement("div", { className: "media-upload" },
                        react_1.default.createElement(ImageField, { value: "", onChange: () => { this.load(); this.setState({ success: 'Imagen guardada en la biblioteca.' }); } })),
                    this.table()),
                order && react_1.default.createElement(ui_1.Modal, { title: order.code, close: () => this.setState({ order: null }) },
                    react_1.default.createElement("div", { className: "admin-order" },
                        react_1.default.createElement(ui_1.Status, { status: order.status }),
                        react_1.default.createElement("h3", null, order.customer_name),
                        react_1.default.createElement("p", null, order.customer_email),
                        react_1.default.createElement("p", null, new Date(order.scheduled_at).toLocaleString('es-PE', { timeZone: 'America/Lima' })),
                        react_1.default.createElement("p", null, [order.address_snapshot.street, order.address_snapshot.number, order.address_snapshot.district].filter(Boolean).join(' ')),
                        react_1.default.createElement("ul", null, order.items.map(x => react_1.default.createElement("li", { key: x.id },
                            x.quantity,
                            " \u00D7 ",
                            x.name))),
                        react_1.default.createElement("strong", null,
                            (0, money_mjs_1.money)(order.total_cents),
                            order.points_used ? ` + ${order.points_used} puntos` : ''),
                        react_1.default.createElement("div", { className: "form-actions" },
                            order.status === 'paid' && react_1.default.createElement("button", { disabled: this.state.saving, className: "button", onClick: () => this.orderAction(order, 'status', 'preparing') }, "Preparar pedido"),
                            order.status === 'preparing' && react_1.default.createElement("button", { disabled: this.state.saving, className: "button", onClick: () => this.orderAction(order, 'status', order.delivery === 'pickup' ? 'ready' : 'out_for_delivery') }, order.delivery === 'pickup' ? 'Listo para recojo' : 'Enviar pedido'),
                            ['ready', 'out_for_delivery'].includes(order.status) && react_1.default.createElement("button", { disabled: this.state.saving, className: "button", onClick: () => this.orderAction(order, 'status', 'completed') }, "Marcar entregado"),
                            order.status === 'pending' && react_1.default.createElement("button", { disabled: this.state.saving, className: "button secondary", onClick: () => this.orderAction(order, 'cancel') }, "Cancelar reserva"),
                            ['paid', 'preparing', 'ready', 'out_for_delivery', 'completed', 'review'].includes(order.status) && react_1.default.createElement("button", { disabled: this.state.saving, className: "button secondary danger", onClick: () => this.orderAction(order, 'refund') }, "Reembolsar pedido"))))));
    }
}
exports.AdminApp = AdminApp;

};
window.__mods["components/AuthForm"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthForm = void 0;
exports.Captcha = Captcha;
const react_1 = __importDefault(require("react"));
const rules_mjs_1 = require("@/lib/domain/rules.mjs");
const AddressForm_1 = require("./AddressForm");
const ui_1 = require("./ui");
// El formulario de contacto conserva esta interfaz; no utiliza CAPTCHA externo.
function Captcha(_) { return null; }
class AuthForm extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { step: 1, busy: false, error: '', success: '', details: null, key: '', target: '', recovery: '' };
    }
    async work(fn) { this.setState({ busy: true, error: '', success: '' }); try {
        await fn();
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    }
    finally {
        this.setState({ busy: false });
    } }
    async register(address) { const d = this.state.details; if (!d)
        throw new Error('Completa tus datos.'); const r = await (0, ui_1.api)('auth/register', { ...d, address }); this.setState({ key: r.recovery_key, details: null, step: 3 }); await this.props.refresh(); }
    async submit(e) { e.preventDefault(); const f = new FormData(e.currentTarget); await this.work(async () => { const v = this.props.view, s = this.state; if (v === 'login') {
        await (0, ui_1.api)('auth/login', { email: f.get('email'), password: f.get('password') });
        await this.props.refresh();
        (0, ui_1.notify)('Has iniciado sesión correctamente.');
        this.props.nav((0, rules_mjs_1.safePath)(this.props.next));
    }
    else if (v === 'register') {
        const password = String(f.get('password'));
        if (password !== String(f.get('confirm')))
            throw new Error('Las contraseñas deben coincidir.');
        this.setState({ details: { name: String(f.get('name')), phone: String(f.get('phone')), email: String(f.get('email')), password }, step: 2 });
    }
    else if (v === 'recover') {
        if (s.step === 1)
            this.setState({ target: String(f.get('email')), step: 2 });
        else if (s.step === 2)
            this.setState({ recovery: String(f.get('key')), step: 3 });
        else {
            if (f.get('password') !== f.get('confirm'))
                throw new Error('Las contraseñas deben coincidir.');
            await (0, ui_1.api)('auth/recover', { email: s.target, key: s.recovery, password: f.get('password') });
            await this.props.refresh();
            this.setState({ step: 4, recovery: '', success: 'Tu contraseña se ha actualizado.' });
        }
    } }); }
    render() {
        const { view, nav, data } = this.props, s = this.state, reg = view === 'register', recover = view === 'recover', portfolio = Boolean(window.__ANA_PORTFOLIO);
        if (view === 'phone')
            return react_1.default.createElement("div", { className: "auth-area" },
                react_1.default.createElement(ui_1.Notice, { type: "info" }, "La recuperaci\u00F3n local no utiliza SMS."));
        if (reg && s.step === 2)
            return react_1.default.createElement("div", { className: "auth-area" },
                react_1.default.createElement("div", { className: "form-panel wide" },
                    react_1.default.createElement("div", { className: "stepper" },
                        react_1.default.createElement("span", null, "1"),
                        react_1.default.createElement("span", { className: "current" }, "2")),
                    s.error && react_1.default.createElement(ui_1.Notice, null, s.error),
                    react_1.default.createElement(AddressForm_1.AddressForm, { externalBusy: s.busy, zones: data.zones, title: "Registrar cuenta", button: "Crear cuenta", back: () => this.setState({ step: 1 }), onSave: a => this.register(a), skip: () => this.work(() => this.register(null)) })));
        return react_1.default.createElement("div", { className: "auth-area" },
            react_1.default.createElement("div", { className: "form-panel" },
                react_1.default.createElement("div", { className: "auth-brand" },
                    react_1.default.createElement("img", { src: (0, ui_1.asset)('/brand/mark.png'), alt: "Panader\u00EDa Ana" })),
                (reg || recover) && react_1.default.createElement("div", { className: "stepper" }, Array.from({ length: reg ? 2 : 3 }, (_, i) => react_1.default.createElement("span", { key: i, className: i + 1 === s.step ? 'current' : '' }, i + 1))),
                react_1.default.createElement("h1", null, reg ? 'Registrar cuenta' : recover ? 'Recupera tu contraseña' : 'Iniciar sesión'),
                s.error && react_1.default.createElement(ui_1.Notice, null, s.error),
                s.success && react_1.default.createElement(ui_1.Notice, { type: "success" }, s.success),
                reg && s.step === 3 ? react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement(ui_1.Notice, { type: "success" }, "Tu cuenta est\u00E1 creada. Guarda esta clave de recuperaci\u00F3n en un lugar privado; no se enviar\u00E1 por correo."),
                    react_1.default.createElement("p", { style: { overflowWrap: 'anywhere', fontFamily: 'monospace' } }, s.key),
                    react_1.default.createElement("button", { className: "button full", onClick: () => nav((0, rules_mjs_1.safePath)(this.props.next)) }, "Continuar a la tienda")) : recover && s.step === 4 ? react_1.default.createElement(ui_1.A, { nav: nav, href: "/iniciar-sesion", className: "button full" }, "Volver a iniciar sesi\u00F3n") : react_1.default.createElement("form", { onSubmit: e => this.submit(e) },
                    reg && react_1.default.createElement(react_1.default.Fragment, null,
                        react_1.default.createElement(ui_1.Field, { label: "Nombres y apellidos" },
                            react_1.default.createElement("input", { name: "name", required: true, minLength: 2, maxLength: 120, defaultValue: s.details?.name })),
                        react_1.default.createElement(ui_1.Field, { label: "N\u00FAmero telef\u00F3nico (opcional)" },
                            react_1.default.createElement("input", { name: "phone", type: "tel", maxLength: 25, defaultValue: s.details?.phone }))),
                    (!recover || s.step === 1) && react_1.default.createElement(ui_1.Field, { label: "Correo electr\u00F3nico" },
                        react_1.default.createElement("input", { name: "email", type: "email", required: true, maxLength: 200, defaultValue: s.details?.email, placeholder: portfolio ? 'nombre@example.com' : undefined })),
                    (!recover || s.step === 3) && react_1.default.createElement(ui_1.Field, { label: recover ? 'Nueva contraseña' : 'Contraseña', hint: reg || recover ? `${rules_mjs_1.PASSWORD_MIN} caracteres como mínimo.` : undefined },
                        react_1.default.createElement("input", { name: "password", type: "password", required: true, minLength: reg || recover ? rules_mjs_1.PASSWORD_MIN : 1, maxLength: rules_mjs_1.PASSWORD_MAX, autoComplete: reg || recover ? 'new-password' : 'current-password' })),
                    (reg || recover && s.step === 3) && react_1.default.createElement(ui_1.Field, { label: "Confirmar contrase\u00F1a" },
                        react_1.default.createElement("input", { name: "confirm", type: "password", required: true, minLength: rules_mjs_1.PASSWORD_MIN, maxLength: rules_mjs_1.PASSWORD_MAX })),
                    reg && react_1.default.createElement("label", { className: "checkbox" },
                        react_1.default.createElement("input", { type: "checkbox", required: true }),
                        react_1.default.createElement("span", null,
                            "He le\u00EDdo los ",
                            react_1.default.createElement(ui_1.A, { nav: nav, href: "/terminos" }, "t\u00E9rminos"),
                            " y la ",
                            react_1.default.createElement(ui_1.A, { nav: nav, href: "/privacidad" }, "privacidad"),
                            ".")),
                    recover && s.step === 2 && react_1.default.createElement(ui_1.Field, { label: "Clave de recuperaci\u00F3n", hint: "Usa la clave que guardaste al crear tu cuenta. No se env\u00EDan correos ni SMS." },
                        react_1.default.createElement("input", { name: "key", required: true, maxLength: 64 })),
                    portfolio && react_1.default.createElement("p", { className: "small muted" }, "Usa datos de ejemplo, no informaci\u00F3n personal ni contrase\u00F1as reales."),
                    react_1.default.createElement(ui_1.Button, { className: "button full", busy: s.busy },
                        view === 'login' ? 'Iniciar sesión' : recover && s.step === 3 ? 'Actualizar contraseña' : 'Continuar',
                        react_1.default.createElement(ui_1.Icon, { name: "arrow" }))),
                view === 'login' && react_1.default.createElement(react_1.default.Fragment, null,
                    react_1.default.createElement("div", { className: "auth-links" },
                        react_1.default.createElement(ui_1.A, { nav: nav, href: "/recuperar" }, "\u00BFOlvidaste tu contrase\u00F1a?"),
                        react_1.default.createElement(ui_1.A, { nav: nav, href: "/registrar" }, "Crear cuenta")),
                    portfolio && react_1.default.createElement("button", { className: "button secondary full", disabled: s.busy, onClick: () => this.work(async () => { await (0, ui_1.api)('auth/portfolio', {}); await this.props.refresh(); (0, ui_1.notify)('Bienvenido a Panadería Ana.'); nav((0, rules_mjs_1.safePath)(this.props.next)); }) }, "Explorar tienda y administraci\u00F3n"))));
    }
}
exports.AuthForm = AuthForm;

};
window.__mods["components/Catalog"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Catalog = exports.Carousel = void 0;
const react_1 = __importDefault(require("react"));
const money_mjs_1 = require("@/lib/domain/money.mjs");
const ui_1 = require("./ui");
class Carousel extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { index: 0, paused: false };
        this.hovered = false;
        this.motionChanged = (e) => this.setState({ paused: e.matches }, this.restart);
        this.restart = () => { clearInterval(this.timer); if (!this.state.paused)
            this.timer = setInterval(() => { if (!this.hovered && !document.hidden && this.banners.length > 1)
                this.setState(s => ({ index: (s.index + 1) % this.banners.length })); }, 7000); };
        this.select = (index) => this.setState({ index }, this.restart);
        this.toggle = () => this.setState(s => ({ paused: !s.paused }), this.restart);
    }
    get banners() { return this.props.data.banners.filter(b => b.section === 'all' || b.section === this.props.section); }
    componentDidMount() { this.motion = window.matchMedia('(prefers-reduced-motion: reduce)'); this.setState({ paused: this.motion.matches }, this.restart); this.motion.addEventListener('change', this.motionChanged); }
    componentWillUnmount() { clearInterval(this.timer); this.motion?.removeEventListener('change', this.motionChanged); }
    render() {
        const b = this.banners[this.state.index % Math.max(1, this.banners.length)];
        const history = this.props.section === 'historia', imageOnly = Boolean(b?.image_only && b?.image_url && !history);
        return react_1.default.createElement("section", { className: `hero ${history ? 'history-hero' : ''} ${b?.image_url ? 'hero-with-photo' : ''} ${imageOnly ? 'hero-image-only' : ''}`, "aria-roledescription": "carrusel", "aria-label": "Novedades de la panader\u00EDa", onMouseEnter: () => { this.hovered = true; }, onMouseLeave: () => { this.hovered = false; this.restart(); } },
            b?.image_url && (imageOnly ? react_1.default.createElement(ui_1.A, { className: "hero-art-link", nav: this.props.nav, href: b.href },
                react_1.default.createElement("img", { key: b.id, className: "hero-photo", src: (0, ui_1.asset)(b.image_url), alt: b.title, fetchPriority: "high" })) : react_1.default.createElement("img", { key: b.id, className: "hero-photo", src: (0, ui_1.asset)(b.image_url), alt: "", fetchPriority: "high" })),
            !imageOnly && react_1.default.createElement("div", { className: "hero-shade" }),
            !imageOnly && react_1.default.createElement("div", { key: b?.id ?? this.props.section, className: "hero-content" },
                react_1.default.createElement("span", { className: "eyebrow" }, "PANADER\u00CDA ANA \u00B7 HECHO PARA COMPARTIR"),
                react_1.default.createElement("h1", null, history ? 'Nuestra historia' : b?.title ?? (this.props.section === 'coleccion' ? 'Un poquito de Ana, contigo.' : 'El gusto de volver a casa.')),
                react_1.default.createElement("p", null, history ? 'Un nombre que nos inspira. Una mesa que nos reúne.' : b?.subtitle ?? this.props.data.settings.tagline),
                !history && react_1.default.createElement(ui_1.A, { className: "hero-link", nav: this.props.nav, href: b?.href ?? '/carta' },
                    b?.cta_label ?? 'Explorar la carta',
                    react_1.default.createElement(ui_1.Icon, { name: "arrow" }))),
            !b?.image_url && react_1.default.createElement("div", { className: "hero-mark" },
                react_1.default.createElement("img", { src: (0, ui_1.asset)('/brand/mark.png'), alt: "" })),
            this.banners.length > 1 && react_1.default.createElement("div", { className: "carousel-controls" },
                react_1.default.createElement("button", { type: "button", className: "carousel-step", "aria-label": "Anuncio anterior", onClick: () => this.select((this.state.index + this.banners.length - 1) % this.banners.length) }, "\u2039"),
                react_1.default.createElement("div", null, this.banners.map((x, i) => react_1.default.createElement("button", { key: x.id, className: i === this.state.index ? 'dot selected' : 'dot', onClick: () => this.select(i), "aria-label": `Ver anuncio ${i + 1}`, "aria-current": i === this.state.index ? true : undefined }))),
                react_1.default.createElement("button", { type: "button", className: "carousel-step", "aria-label": "Siguiente anuncio", onClick: () => this.select((this.state.index + 1) % this.banners.length) }, "\u203A"),
                react_1.default.createElement("button", { type: "button", className: "carousel-step carousel-playback", "aria-label": this.state.paused ? 'Reanudar carrusel' : 'Detener carrusel', onClick: this.toggle },
                    react_1.default.createElement(ui_1.Icon, { name: this.state.paused ? 'play' : 'pause', size: 14 }))));
    }
}
exports.Carousel = Carousel;
class Catalog extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { open: false, category: '', search: '', selected: null, variant: '' };
        this.categoryPanel = react_1.default.createRef();
        this.categoryToggle = react_1.default.createRef();
        this.closeOutside = (e) => { if (this.state.open && this.categoryPanel.current && !this.categoryPanel.current.contains(e.target))
            this.setState({ open: false }); };
        this.closeOnEscape = (e) => { if (e.key === 'Escape' && this.state.open) {
            this.setState({ open: false });
            this.categoryToggle.current?.focus();
        } };
        this.selectCategory = (category) => { this.setState({ category, open: false }, () => this.categoryToggle.current?.focus({ preventScroll: true })); };
    }
    componentDidMount() { document.addEventListener('pointerdown', this.closeOutside); document.addEventListener('keydown', this.closeOnEscape); }
    componentWillUnmount() { document.removeEventListener('pointerdown', this.closeOutside); document.removeEventListener('keydown', this.closeOnEscape); }
    render() {
        const { data, section, mode, nav, exitMode, add } = this.props;
        const cats = data.categories.filter(x => x.section === section);
        const ids = new Set(cats.map(x => x.id));
        const products = data.products.filter(x => ids.has(x.category_id) && (!this.state.category || x.category_id === this.state.category) && x.name.toLocaleLowerCase('es').includes(this.state.search.toLocaleLowerCase('es')));
        const balance = data.member?.balance ?? 0;
        return react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement(Carousel, { data: data, section: section, nav: nav }),
            react_1.default.createElement("div", { className: "catalog-wrap container" },
                mode === 'points' && react_1.default.createElement("div", { className: "redemption-bar" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement(ui_1.Icon, { name: "gift" }),
                        react_1.default.createElement("span", null,
                            react_1.default.createElement("strong", null, "Modo canje"),
                            react_1.default.createElement("small", null,
                                balance.toLocaleString('es-PE'),
                                " puntos disponibles"))),
                    react_1.default.createElement("button", { className: "button secondary", onClick: exitMode },
                        "Volver al modo compra",
                        react_1.default.createElement(ui_1.Icon, { name: "arrow" }))),
                react_1.default.createElement("div", { className: "catalog-heading" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("span", { className: "eyebrow" }, section === 'carta' ? 'PARA TU MESA' : 'LLEVA ANA CONTIGO'),
                        react_1.default.createElement("h2", null, section === 'carta' ? 'Nuestra carta' : 'Colección de la casa')),
                    react_1.default.createElement("label", { className: "search-field" },
                        react_1.default.createElement(ui_1.Icon, { name: "search" }),
                        react_1.default.createElement("input", { "aria-label": "Buscar productos", placeholder: "\u00BFQu\u00E9 se te antoja?", value: this.state.search, onChange: e => this.setState({ search: e.target.value }) }))),
                react_1.default.createElement("div", { className: `catalog-layout ${this.state.open ? 'has-sidebar' : ''}` },
                    react_1.default.createElement("aside", { ref: this.categoryPanel, className: "category-panel" },
                        react_1.default.createElement("button", { ref: this.categoryToggle, className: "category-toggle", onClick: () => this.setState({ open: !this.state.open }), "aria-expanded": this.state.open, "aria-controls": "category-list" },
                            react_1.default.createElement(ui_1.Icon, { name: "grid" }),
                            this.state.category ? cats.find(c => c.id === this.state.category)?.name ?? 'Todas las categorías' : 'Todas las categorías',
                            react_1.default.createElement(ui_1.Icon, { name: this.state.open ? 'down' : 'chevron' })),
                        this.state.open && react_1.default.createElement("nav", { id: "category-list", "aria-label": "Categor\u00EDas" },
                            react_1.default.createElement("button", { className: !this.state.category ? 'active' : '', onClick: () => this.selectCategory('') },
                                "Ver todo",
                                react_1.default.createElement(ui_1.Icon, { name: "chevron", size: 16 })),
                            cats.map(c => react_1.default.createElement("button", { key: c.id, className: this.state.category === c.id ? 'active' : '', onClick: () => this.selectCategory(c.id) },
                                c.name,
                                react_1.default.createElement(ui_1.Icon, { name: "chevron", size: 16 }))))),
                    react_1.default.createElement("div", { className: "catalog-results" },
                        react_1.default.createElement("p", { className: "result-count" },
                            products.length,
                            " productos",
                            this.state.category ? ` · ${cats.find(c => c.id === this.state.category)?.name}` : ''),
                        react_1.default.createElement("div", { className: "product-grid" }, products.map(p => {
                            const variants = p.variants.filter(x => x.active), v = variants[0], available = variants.some(x => x.stock > 0), affordable = mode !== 'points' || variants.some(x => x.points_cost <= balance && x.stock > 0);
                            const choose = () => { if (variants.length === 1 && v)
                                add(v);
                            else
                                this.setState({ selected: p, variant: variants.find(x => x.stock > 0)?.id ?? v?.id ?? '' }); };
                            return react_1.default.createElement("article", { className: "product-card", key: p.id },
                                react_1.default.createElement("button", { className: "product-photo", onClick: () => this.setState({ selected: p, variant: v?.id ?? '' }), "aria-label": `Ver ${p.name}` },
                                    react_1.default.createElement(ui_1.ProductImage, { src: p.image_url, alt: p.image_alt || p.name }),
                                    !available && react_1.default.createElement("span", { className: "product-tag" }, "Agotado")),
                                react_1.default.createElement("div", { className: "product-info" },
                                    react_1.default.createElement("div", { className: "product-title-row" },
                                        react_1.default.createElement("h3", null, p.name),
                                        react_1.default.createElement("span", { className: "product-price" }, v ? (mode === 'points' ? `${v.points_cost} pts` : (0, money_mjs_1.money)(v.price_cents)) : '—')),
                                    react_1.default.createElement("p", { className: "product-description" }, p.description),
                                    react_1.default.createElement("button", { className: "add-button", onClick: choose, disabled: !available || !affordable },
                                        !available ? 'Agotado' : !affordable ? 'Puntos insuficientes' : mode === 'points' ? 'Canjear' : 'Agregar',
                                        available && affordable && react_1.default.createElement(ui_1.Icon, { name: "plus", size: 17 }))));
                        })),
                        !products.length && react_1.default.createElement(ui_1.Empty, { title: "No encontramos productos", text: this.state.search ? 'Prueba con otro nombre o categoría.' : 'Consulta más adelante las novedades de nuestra carta.' })))),
            this.state.selected && react_1.default.createElement(ui_1.Modal, { title: this.state.selected.name, close: () => this.setState({ selected: null }) },
                react_1.default.createElement("div", { className: "product-detail" },
                    react_1.default.createElement("div", { className: "product-photo" },
                        react_1.default.createElement(ui_1.ProductImage, { src: this.state.selected.image_url, alt: this.state.selected.name })),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("p", null, this.state.selected.description),
                        this.state.selected.allergens && react_1.default.createElement("p", { className: "small muted" },
                            react_1.default.createElement("strong", null, "Ingredientes y al\u00E9rgenos:"),
                            " ",
                            this.state.selected.allergens),
                        react_1.default.createElement("label", { className: "field" },
                            react_1.default.createElement("span", null, "Presentaci\u00F3n"),
                            react_1.default.createElement("select", { value: this.state.variant, onChange: e => this.setState({ variant: e.target.value }) }, this.state.selected.variants.map(v => react_1.default.createElement("option", { key: v.id, value: v.id, disabled: !v.stock },
                                v.label,
                                " \u00B7 ",
                                mode === 'points' ? `${v.points_cost} puntos` : (0, money_mjs_1.money)(v.price_cents),
                                !v.stock ? ' · Agotado' : '')))),
                        react_1.default.createElement("button", { className: "button", disabled: !this.state.selected.variants.some(v => v.id === this.state.variant && v.stock > 0 && (mode === 'money' || v.points_cost <= balance)), onClick: () => { const v = this.state.selected?.variants.find(x => x.id === this.state.variant); if (v) {
                                add(v);
                                this.setState({ selected: null });
                            } } },
                            mode === 'points' ? 'Añadir al canje' : 'Agregar al carrito',
                            react_1.default.createElement(ui_1.Icon, { name: "plus" }))))));
    }
}
exports.Catalog = Catalog;

};
window.__mods["components/Information"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelpPage = void 0;
exports.Story = Story;
exports.LegalPage = LegalPage;
const react_1 = __importDefault(require("react"));
const Catalog_1 = require("./Catalog");
const ui_1 = require("./ui");
const AuthForm_1 = require("./AuthForm");
function Story({ data, nav }) {
    const page = data.pages.find(x => x.id === 'historia'), blocks = page?.blocks ?? [];
    const row = (b, i) => react_1.default.createElement("section", { className: `story-row ${i % 2 ? 'reverse' : ''}`, key: i },
        react_1.default.createElement("div", null,
            react_1.default.createElement("span", { className: "eyebrow" }, "PANADER\u00CDA ANA"),
            react_1.default.createElement("h2", null, b.title),
            react_1.default.createElement("p", null, b.text)),
        react_1.default.createElement("div", { className: "story-photo" },
            react_1.default.createElement(ui_1.ProductImage, { className: "story-image", src: b.image_url ?? '', alt: b.title })));
    return react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement(Catalog_1.Carousel, { data: data, section: "historia", nav: nav }),
        react_1.default.createElement("div", { className: "container story-content" },
            page?.intro && react_1.default.createElement("p", { className: "story-intro" }, page.intro),
            blocks.slice(0, 2).map(row),
            blocks.length > 2 && react_1.default.createElement("div", { className: "values-grid" }, blocks.slice(2, 5).map((b, i) => react_1.default.createElement("article", { key: i },
                react_1.default.createElement(ui_1.Icon, { name: ['wheat', 'heart', 'store'][i], size: 30 }),
                react_1.default.createElement("h3", null, b.title),
                react_1.default.createElement("p", null, b.text)))),
            blocks.slice(5).map(row)));
}
function LegalPage({ data, id }) { const page = data.pages.find(x => x.id === id); return react_1.default.createElement("div", { className: "container page-space legal-content" },
    react_1.default.createElement("span", { className: "eyebrow" }, "PANADER\u00CDA ANA"),
    react_1.default.createElement("h1", null, page?.title ?? 'Información'),
    page?.intro && react_1.default.createElement("p", null, page.intro),
    page?.blocks.map((b, i) => react_1.default.createElement("section", { key: i },
        react_1.default.createElement("h2", null, b.title),
        react_1.default.createElement("p", { className: "preserve-lines" }, b.text))),
    !page?.blocks.length && react_1.default.createElement("p", null, "Consulta esta informaci\u00F3n con la panader\u00EDa a trav\u00E9s de nuestro centro de ayuda.")); }
class HelpPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { busy: false, error: '', success: '', captcha: '' };
    }
    async submit(e) { e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); this.setState({ busy: true, error: '', success: '' }); try {
        await (0, ui_1.api)('contact', { name: f.get('name'), email: f.get('email'), subject: f.get('subject'), message: f.get('message'), captcha: this.state.captcha });
        form.reset();
        this.setState({ success: 'Tu mensaje se guardó en el panel administrativo.' });
    }
    catch (err) {
        this.setState({ error: (0, ui_1.errorText)(err) });
    }
    finally {
        this.setState({ busy: false });
    } }
    render() { const { data } = this.props, s = data.settings; return react_1.default.createElement("div", { className: "container page-space" },
        react_1.default.createElement("div", { className: "page-heading" },
            react_1.default.createElement("span", { className: "eyebrow" }, "ESTAMOS PARA AYUDARTE"),
            react_1.default.createElement("h1", null, "Centro de ayuda"),
            react_1.default.createElement("p", null, "Resolvemos tus dudas para que disfrutes cada pedido.")),
        react_1.default.createElement("div", { className: "help-layout" },
            react_1.default.createElement("section", null,
                react_1.default.createElement("h2", null, "Preguntas frecuentes"),
                data.faqs.map(f => react_1.default.createElement("details", { className: "faq", key: f.id },
                    react_1.default.createElement("summary", null,
                        f.question,
                        react_1.default.createElement(ui_1.Icon, { name: "plus", size: 18 })),
                    react_1.default.createElement("p", null, f.answer))),
                react_1.default.createElement("div", { className: "contact-details" },
                    s.address && react_1.default.createElement("p", null,
                        react_1.default.createElement(ui_1.Icon, { name: "pin" }),
                        s.address),
                    s.phone && react_1.default.createElement("p", null,
                        react_1.default.createElement(ui_1.Icon, { name: "user" }),
                        react_1.default.createElement("a", { href: `tel:${s.phone.replace(/[^+\d]/g, '')}` }, s.phone)),
                    s.contact_email && react_1.default.createElement("p", null,
                        react_1.default.createElement(ui_1.Icon, { name: "mail" }),
                        react_1.default.createElement("a", { href: `mailto:${s.contact_email}` }, s.contact_email)),
                    s.whatsapp && react_1.default.createElement("a", { className: "button secondary", href: `https://wa.me/${s.whatsapp.replace(/\D/g, '')}`, target: "_blank", rel: "noopener noreferrer" },
                        "Escribir por WhatsApp",
                        react_1.default.createElement(ui_1.Icon, { name: "arrow" })))),
            react_1.default.createElement("form", { className: "panel contact-form", onSubmit: e => this.submit(e) },
                react_1.default.createElement("h2", null, "Escr\u00EDbenos"),
                this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
                this.state.success && react_1.default.createElement(ui_1.Notice, { type: "success" }, this.state.success),
                react_1.default.createElement(ui_1.Field, { label: "Nombre" },
                    react_1.default.createElement("input", { name: "name", autoComplete: "name", required: true, minLength: 2, maxLength: 120, defaultValue: data.member?.profile.full_name })),
                react_1.default.createElement(ui_1.Field, { label: "Correo electr\u00F3nico" },
                    react_1.default.createElement("input", { name: "email", type: "email", autoComplete: "email", required: true, defaultValue: data.member?.email })),
                react_1.default.createElement(ui_1.Field, { label: "Asunto" },
                    react_1.default.createElement("input", { name: "subject", required: true, minLength: 2, maxLength: 160 })),
                react_1.default.createElement(ui_1.Field, { label: "Mensaje" },
                    react_1.default.createElement("textarea", { name: "message", rows: 4, required: true, minLength: 10, maxLength: 4000 })),
                react_1.default.createElement(AuthForm_1.Captcha, { onToken: captcha => this.setState({ captcha }) }),
                react_1.default.createElement(ui_1.Button, { className: "button", busy: this.state.busy },
                    "Enviar mensaje",
                    react_1.default.createElement(ui_1.Icon, { name: "arrow" }))))); }
}
exports.HelpPage = HelpPage;

};
window.__mods["components/Purchase"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentPage = exports.CartPage = exports.DeliveryOptions = void 0;
exports.purchaseError = purchaseError;
exports.Summary = Summary;
const react_1 = __importDefault(require("react"));
const money_mjs_1 = require("@/lib/domain/money.mjs");
const rules_mjs_1 = require("@/lib/domain/rules.mjs");
const ui_1 = require("./ui");
function fee(p) { if (p.delivery === 'pickup')
    return 0; const zone = p.data.zones.find(x => x.id === p.data.member?.address?.zone_id); return zone?.fee_cents ?? 0; }
function purchaseError(p) {
    if (!p.data.settings.store_open)
        return 'Los pedidos online no están disponibles en este momento.';
    if (!p.items.length)
        return 'Agrega productos antes de continuar.';
    if (p.items.some(x => x.quantity > x.variant.stock))
        return 'La cantidad disponible cambió. Ajusta las cantidades del carrito.';
    if (p.delivery === 'delivery' && !p.data.settings.delivery_enabled || p.delivery === 'pickup' && !p.data.settings.pickup_enabled)
        return 'Esta modalidad de entrega ya no está disponible.';
    if (p.unavailable)
        return 'Hay productos que ya no están disponibles. Actualiza el carrito.';
    if (!p.data.member)
        return 'Inicia sesión para continuar con tu pedido.';
    if (p.delivery === 'delivery') {
        const a = p.data.member.address, z = p.data.zones.find(x => x.id === a?.zone_id);
        if (!a)
            return 'Agrega tu dirección de entrega.';
        if (!(0, rules_mjs_1.inCoverage)(z, a))
            return 'Tu dirección está fuera de cobertura o necesita una ubicación precisa.';
    }
    if (!p.scheduledAt)
        return 'Selecciona la fecha y hora de entrega o recojo.';
    if (!(0, rules_mjs_1.validateSlot)(p.data.settings, p.scheduledAt))
        return 'El horario seleccionado ya no está disponible. Elige otra fecha u hora.';
    const summary = (0, money_mjs_1.summarize)(p.items, p.mode, fee(p), p.data.settings.points_per_sol);
    if (p.mode === 'points' && (summary.points > p.data.member.balance || p.data.member.balance < p.data.settings.min_redeem_points))
        return 'No tienes suficientes puntos disponibles para este canje.';
    return '';
}
function Summary(p) {
    const s = (0, money_mjs_1.summarize)(p.items, p.mode, fee(p), p.data.settings.points_per_sol);
    return react_1.default.createElement("aside", { className: "panel order-summary" },
        react_1.default.createElement("h2", null, p.heading ?? 'Resumen de tu pedido'),
        react_1.default.createElement("div", { className: "summary-items" }, p.items.map(({ variant, product, quantity }) => react_1.default.createElement("div", { className: "summary-row", key: variant.id },
            react_1.default.createElement("span", null,
                product.name,
                react_1.default.createElement("small", null,
                    variant.label,
                    " \u00B7 Cantidad: ",
                    quantity)),
            react_1.default.createElement("strong", null, p.mode === 'points' ? `${quantity * variant.points_cost} pts` : (0, money_mjs_1.money)(quantity * variant.price_cents))))),
        react_1.default.createElement("div", { className: "summary-totals" },
            react_1.default.createElement("div", null,
                react_1.default.createElement("span", null, "Subtotal productos"),
                react_1.default.createElement("span", null, p.mode === 'points' ? `${s.points} puntos` : (0, money_mjs_1.money)(s.subtotal))),
            react_1.default.createElement("div", null,
                react_1.default.createElement("span", null, p.delivery === 'pickup' ? 'Recojo en tienda' : 'Costo de delivery'),
                react_1.default.createElement("span", null, p.delivery === 'delivery' && !p.data.member?.address ? 'Por calcular' : s.delivery ? (0, money_mjs_1.money)(s.delivery) : 'Sin costo')),
            react_1.default.createElement("div", { className: "grand-total" },
                react_1.default.createElement("strong", null, "Total"),
                react_1.default.createElement("strong", null, p.mode === 'points' ? `${s.points} pts${s.total ? ' + ' + (0, money_mjs_1.money)(s.total) : ''}` : (0, money_mjs_1.money)(s.total)))),
        p.mode === 'money' ? react_1.default.createElement("div", { className: "points-hint" },
            react_1.default.createElement(ui_1.Icon, { name: "gift" }),
            react_1.default.createElement("span", null,
                "Con esta compra ganas ",
                react_1.default.createElement("strong", null,
                    "+",
                    s.earned,
                    " puntos"))) : react_1.default.createElement("div", { className: "points-hint" },
            react_1.default.createElement(ui_1.Icon, { name: "gift" }),
            react_1.default.createElement("span", null,
                "Saldo despu\u00E9s del canje: ",
                react_1.default.createElement("strong", null,
                    (p.data.member?.balance ?? 0) - s.points,
                    " puntos"))),
        p.children);
}
class DeliveryOptions extends react_1.default.Component {
    constructor(p) { super(p); const now = new Date(); const saved = p.scheduledAt && (0, rules_mjs_1.validateSlot)(p.data.settings, p.scheduledAt, now); this.state = { date: saved ? (0, rules_mjs_1.limaDateKey)(new Date(p.scheduledAt)) : (0, rules_mjs_1.nextAvailableDate)(p.data.settings, now) || (0, rules_mjs_1.limaDateKey)(now) }; }
    componentDidMount() { if (this.props.scheduledAt && !(0, rules_mjs_1.validateSlot)(this.props.data.settings, this.props.scheduledAt))
        this.props.setSchedule(''); }
    render() {
        const p = this.props, a = p.data.member?.address, now = new Date();
        const options = (0, rules_mjs_1.slotOptions)(p.data.settings, this.state.date, now);
        const today = (0, rules_mjs_1.limaDateKey)(now);
        const max = (0, rules_mjs_1.limaDateKey)(new Date(now.getTime() + 14 * 86400000));
        const selected = options.some(x => x.value === p.scheduledAt) ? p.scheduledAt : '';
        const next = !options.length ? (0, rules_mjs_1.nextAvailableDate)(p.data.settings, now, this.state.date || today) : '';
        return react_1.default.createElement("section", { className: "delivery-options" },
            react_1.default.createElement("h3", null, "Modalidad de entrega"),
            react_1.default.createElement("div", { className: "delivery-choices" },
                p.data.settings.delivery_enabled && react_1.default.createElement("label", { className: p.delivery === 'delivery' ? 'selected' : '' },
                    react_1.default.createElement("input", { type: "radio", name: "delivery", checked: p.delivery === 'delivery', onChange: () => p.setDelivery('delivery') }),
                    react_1.default.createElement(ui_1.Icon, { name: "truck" }),
                    react_1.default.createElement("span", null, "Delivery a domicilio")),
                p.data.settings.pickup_enabled && react_1.default.createElement("label", { className: p.delivery === 'pickup' ? 'selected' : '' },
                    react_1.default.createElement("input", { type: "radio", name: "delivery", checked: p.delivery === 'pickup', onChange: () => p.setDelivery('pickup') }),
                    react_1.default.createElement(ui_1.Icon, { name: "store" }),
                    react_1.default.createElement("span", null, "Recojo en tienda"))),
            p.delivery === 'delivery' ? react_1.default.createElement("div", { className: "delivery-address" },
                react_1.default.createElement(ui_1.Icon, { name: "pin" }),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("p", null, a ? `${a.street} ${a.number}, ${a.district}` : 'Agrega una dirección para calcular la entrega.'),
                    react_1.default.createElement(ui_1.A, { nav: p.nav, href: p.data.member ? '/cuenta/direccion?next=/carrito' : '/iniciar-sesion?next=/carrito' }, a ? 'Modificar dirección' : 'Agregar dirección'))) : react_1.default.createElement("p", { className: "delivery-address" },
                react_1.default.createElement(ui_1.Icon, { name: "pin" }),
                p.data.settings.address || 'La dirección de recojo se mostrará cuando esté habilitada.'),
            react_1.default.createElement("div", { className: "form-row delivery-schedule" },
                react_1.default.createElement(ui_1.Field, { label: p.delivery === 'delivery' ? 'Fecha de entrega' : 'Fecha de recojo' },
                    react_1.default.createElement("input", { type: "date", value: this.state.date, min: today, max: max, onChange: e => { this.setState({ date: e.target.value }); p.setSchedule(''); } })),
                react_1.default.createElement(ui_1.Field, { label: "Horario" },
                    react_1.default.createElement("select", { value: selected, disabled: !options.length, onChange: e => p.setSchedule(e.target.value) },
                        react_1.default.createElement("option", { value: "" }, options.length ? 'Selecciona una hora' : 'Sin horarios disponibles'),
                        options.map(x => react_1.default.createElement("option", { key: x.value, value: x.value }, x.label))))),
            !options.length && react_1.default.createElement("div", { className: "schedule-message", role: "status" },
                react_1.default.createElement("p", { className: "small muted" }, this.state.date ? 'No hay horarios disponibles para esta fecha.' : 'Selecciona una fecha para consultar los horarios.'),
                next && react_1.default.createElement("button", { type: "button", className: "text-button", onClick: () => { this.setState({ date: next }); p.setSchedule(''); } },
                    "Ver pr\u00F3xima fecha disponible",
                    react_1.default.createElement(ui_1.Icon, { name: "arrow", size: 16 }))));
    }
}
exports.DeliveryOptions = DeliveryOptions;
class CartPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { error: '' };
    }
    continue() { if (!this.props.data.member) {
        this.props.nav('/iniciar-sesion?next=/carrito');
        return;
    } const error = purchaseError(this.props); if (error)
        this.setState({ error });
    else
        this.props.nav('/pago'); }
    render() {
        const p = this.props;
        if (!p.items.length && !p.unavailable)
            return react_1.default.createElement("div", { className: "container page-space" },
                react_1.default.createElement(ui_1.Empty, { title: p.mode === 'points' ? 'Tu canje está esperando' : 'Tu carrito está esperando', text: "Encuentra algo delicioso en nuestra carta o descubre la colecci\u00F3n de la casa." },
                    react_1.default.createElement(ui_1.A, { href: "/carta", nav: p.nav, className: "button" },
                        "Explorar la carta",
                        react_1.default.createElement(ui_1.Icon, { name: "arrow" }))));
        return react_1.default.createElement("div", { className: "container page-space" },
            react_1.default.createElement("div", { className: "page-heading" },
                react_1.default.createElement("span", { className: "eyebrow" }, "UN PASO M\u00C1S CERCA"),
                react_1.default.createElement("h1", null, p.mode === 'points' ? 'Tu carrito de canje' : 'Carrito de compras')),
            this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
            p.unavailable && react_1.default.createElement(ui_1.Notice, null,
                "Alg\u00FAn producto dej\u00F3 de estar disponible. ",
                react_1.default.createElement("button", { className: "text-button", onClick: p.clear }, "Vaciar carrito")),
            react_1.default.createElement("div", { className: "two-columns" },
                react_1.default.createElement("section", { className: "panel" },
                    react_1.default.createElement("div", { className: "section-heading" },
                        react_1.default.createElement("h2", null, "Productos seleccionados"),
                        react_1.default.createElement("button", { className: "text-button", onClick: () => { if (window.confirm('¿Quieres vaciar este carrito?'))
                                p.clear(); } }, "Vaciar carrito")),
                    react_1.default.createElement("div", { className: "cart-lines" }, p.items.map(({ product, variant, quantity }) => react_1.default.createElement("div", { className: "cart-line", key: variant.id },
                        react_1.default.createElement("div", { className: "cart-item-title" },
                            react_1.default.createElement("strong", null, product.name),
                            react_1.default.createElement("small", null,
                                variant.label,
                                " \u00B7 ",
                                p.mode === 'points' ? `${variant.points_cost} pts` : (0, money_mjs_1.money)(variant.price_cents))),
                        react_1.default.createElement("div", { className: "quantity-control" },
                            react_1.default.createElement("button", { "aria-label": `Disminuir ${product.name}`, disabled: quantity <= 1, onClick: () => p.quantity(variant.id, quantity - 1) },
                                react_1.default.createElement(ui_1.Icon, { name: "minus", size: 14 })),
                            react_1.default.createElement("span", { "aria-live": "polite" }, quantity),
                            react_1.default.createElement("button", { "aria-label": `Aumentar ${product.name}`, disabled: quantity >= Math.min(99, variant.stock), onClick: () => p.quantity(variant.id, quantity + 1) },
                                react_1.default.createElement(ui_1.Icon, { name: "plus", size: 14 }))),
                        react_1.default.createElement("button", { className: "icon-button remove", "aria-label": `Eliminar ${product.name}`, onClick: () => p.quantity(variant.id, 0) },
                            react_1.default.createElement(ui_1.Icon, { name: "close", size: 18 }))))),
                    react_1.default.createElement(DeliveryOptions, { ...p })),
                react_1.default.createElement(Summary, { ...p },
                    react_1.default.createElement("div", { className: "checkout-actions" },
                        react_1.default.createElement(ui_1.A, { nav: p.nav, href: "/carta", className: "button secondary" }, "A\u00F1adir otro producto"),
                        react_1.default.createElement("button", { className: "button", onClick: () => this.continue() },
                            "Continuar al pago",
                            react_1.default.createElement(ui_1.Icon, { name: "arrow" }))),
                    react_1.default.createElement("p", { className: "secure-note" },
                        react_1.default.createElement(ui_1.Icon, { name: "lock", size: 15 }),
                        "Tu pedido se valida antes de confirmar."))));
    }
}
exports.CartPage = CartPage;
class PaymentPage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { busy: false, error: '', provider: 'test' };
    }
    async pay() {
        const p = this.props;
        const validation = purchaseError(p);
        if (validation) {
            this.setState({ error: validation });
            return;
        }
        this.setState({ busy: true, error: '' });
        try {
            const signature = JSON.stringify({ items: p.items.map(x => ({ variant_id: x.variant.id, quantity: x.quantity })), mode: p.mode, delivery: p.delivery, address: p.data.member?.address?.id, addressVersion: p.data.member?.address?.updated_at, at: p.scheduledAt });
            let key;
            try {
                const prev = JSON.parse(sessionStorage.getItem('ana-checkout') ?? 'null');
                key = prev?.signature === signature ? prev.key : crypto.randomUUID();
                sessionStorage.setItem('ana-checkout', JSON.stringify({ key, signature }));
            }
            catch {
                key = crypto.randomUUID();
            }
            const totals = (0, money_mjs_1.summarize)(p.items, p.mode, fee(p), p.data.settings.points_per_sol);
            const result = await (0, ui_1.api)('checkout', { items: p.items.map(x => ({ variant_id: x.variant.id, quantity: x.quantity })), mode: p.mode, delivery: p.delivery, address_id: p.data.member?.address?.id ?? null, scheduled_at: p.scheduledAt, idempotency_key: key, provider: this.state.provider, expected_total: totals.total, expected_points: totals.points });
            p.placed();
            sessionStorage.removeItem('ana-checkout');
            if (result.url.startsWith('/'))
                p.nav(result.url);
            else
                window.location.assign(result.url);
        }
        catch (e) {
            if (e && typeof e === 'object' && 'code' in e && e.code === 'ORDER_CLOSED')
                sessionStorage.removeItem('ana-checkout');
            this.setState({ error: (0, ui_1.errorText)(e) });
            await p.refresh().catch(() => { });
        }
        finally {
            this.setState({ busy: false });
        }
    }
    render() {
        const p = this.props;
        const totals = (0, money_mjs_1.summarize)(p.items, p.mode, fee(p), p.data.settings.points_per_sol);
        if (!p.items.length)
            return react_1.default.createElement("div", { className: "container page-space" },
                react_1.default.createElement(ui_1.Empty, { title: "Tu carrito est\u00E1 vac\u00EDo", text: "Agrega productos antes de continuar." },
                    react_1.default.createElement(ui_1.A, { nav: p.nav, href: "/carta", className: "button" }, "Ver carta")));
        return react_1.default.createElement("div", { className: "container page-space" },
            react_1.default.createElement("div", { className: "page-heading" },
                react_1.default.createElement("span", { className: "eyebrow" }, "CASI EN TU MESA"),
                react_1.default.createElement("h1", null, "Finalizar compra")),
            react_1.default.createElement("div", { className: "two-columns" },
                react_1.default.createElement("section", { className: "panel payment-panel" },
                    react_1.default.createElement("h2", null, totals.total === 0 ? 'Confirmar canje' : 'Pago seguro'),
                    this.state.error && react_1.default.createElement(ui_1.Notice, null, this.state.error),
                    totals.total > 0 ? react_1.default.createElement("div", { className: "secure-payment" },
                        react_1.default.createElement("span", { className: "payment-icon" },
                            react_1.default.createElement(ui_1.Icon, { name: "lock", size: 29 })),
                        react_1.default.createElement("h3", null, "Pago de prueba local"),
                        react_1.default.createElement("p", null, "Confirma el pedido sin realizar un cobro. Se registrar\u00E1n el pedido, los cambios de stock y los puntos Bonus."),
                        react_1.default.createElement("p", { className: "small muted" }, "No ingreses datos de tarjeta. Los pagos comerciales se encuentran deshabilitados.")) : react_1.default.createElement("div", { className: "secure-payment" },
                        react_1.default.createElement("span", { className: "payment-icon" },
                            react_1.default.createElement(ui_1.Icon, { name: "gift", size: 32 })),
                        react_1.default.createElement("h3", null, "Un gusto que te ganaste"),
                        react_1.default.createElement("p", null,
                            "Utilizar\u00E1s ",
                            react_1.default.createElement("strong", null,
                                totals.points,
                                " puntos"),
                            " de tu saldo. Este pedido no necesita pago en soles.")),
                    react_1.default.createElement("div", { className: "payment-delivery" },
                        react_1.default.createElement(ui_1.Icon, { name: p.delivery === 'pickup' ? 'store' : 'truck' }),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("strong", null, p.delivery === 'pickup' ? 'Recojo en tienda' : 'Delivery a domicilio'),
                            react_1.default.createElement("p", null, p.scheduledAt ? new Date(p.scheduledAt).toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'medium', timeStyle: 'short' }) : 'Selecciona el horario en el carrito.'))),
                    react_1.default.createElement("div", { className: "payment-actions" },
                        react_1.default.createElement(ui_1.A, { nav: p.nav, href: "/carta", className: "text-button" }, "A\u00F1adir producto"),
                        react_1.default.createElement(ui_1.A, { nav: p.nav, href: "/carrito", className: "text-button" }, "Modificar pedido"),
                        react_1.default.createElement(ui_1.Button, { className: "button", busy: this.state.busy, onClick: () => this.pay() },
                            totals.total === 0 ? 'Confirmar canje' : 'Confirmar pedido',
                            react_1.default.createElement(ui_1.Icon, { name: "arrow" })))),
                react_1.default.createElement(Summary, { ...p, heading: "Tu compra" })));
    }
}
exports.PaymentPage = PaymentPage;

};
window.__mods["components/ShopApp"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopApp = void 0;
const react_1 = __importDefault(require("react"));
const money_mjs_1 = require("@/lib/domain/money.mjs");
const rules_mjs_1 = require("@/lib/domain/rules.mjs");
const Catalog_1 = require("./Catalog");
const Purchase_1 = require("./Purchase");
const AuthForm_1 = require("./AuthForm");
const AddressForm_1 = require("./AddressForm");
const Account_1 = require("./Account");
const Information_1 = require("./Information");
const Admin_1 = require("./Admin");
const ui_1 = require("./ui");
const titles = { '/carta': 'Carta', '/coleccion': 'Colección de la casa', '/historia': 'Nuestra historia', '/ayuda': 'Centro de ayuda', '/carrito': 'Carrito', '/pago': 'Pago', '/iniciar-sesion': 'Iniciar sesión', '/registrar': 'Registrar cuenta', '/recuperar': 'Recuperar contraseña', '/cuenta/pedidos': 'Mis pedidos', '/cuenta/puntos': 'Puntos Bonus', '/cuenta/direccion': 'Mi dirección', '/cuenta/telefono': 'Verificar teléfono', '/privacidad': 'Privacidad', '/terminos': 'Términos y condiciones', '/reclamos': 'Libro de reclamaciones' };
class ShopApp extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { data: this.props.initial, path: this.props.path === '/' ? '/carta' : this.props.path, mode: 'money', moneyCart: [], pointsCart: [], delivery: this.props.initial.settings.pickup_enabled ? 'pickup' : 'delivery', scheduledAt: '', theme: 'light', accountOpen: false, mobileOpen: false, toast: '', toastKind: 'success', toastId: 0, toastClosing: false, error: '', hydrated: false };
        this.invalidPending = false;
        this.account = react_1.default.createRef();
        this.mobileToggle = react_1.default.createRef();
        this.pop = () => this.setState({ path: location.hash.startsWith('#/') ? location.hash.slice(1) : '/carta', accountOpen: false, mobileOpen: false });
        this.outside = (e) => { if (this.state.accountOpen && this.account.current && !this.account.current.contains(e.target))
            this.setState({ accountOpen: false }); if (this.state.mobileOpen && !e.target?.closest?.('.site-header'))
            this.setState({ mobileOpen: false }); };
        this.escape = (e) => { if (e.key === 'Escape') {
            const wasMobile = this.state.mobileOpen;
            this.setState({ accountOpen: false, mobileOpen: false }, () => { if (wasMobile)
                this.mobileToggle.current?.focus({ preventScroll: true }); });
        } };
        this.nav = (path) => { const target = (0, rules_mjs_1.safePath)(path); history.pushState({}, '', '#' + target); this.setState({ path: target, accountOpen: false, mobileOpen: false, error: '' }, () => { window.scrollTo({ top: 0, behavior: 'instant' }); document.getElementById('main')?.focus({ preventScroll: true }); }); document.title = `${titles[target.split('?')[0]] ?? (target.startsWith('/admin') ? 'Administración' : 'Pedido')} | Panadería Ana`; };
        this.refresh = async () => { const data = await (0, ui_1.api)('bootstrap'); this.setState(prev => ({ data, mode: data.member ? prev.mode : 'money', pointsCart: data.member ? prev.pointsCart : [] })); };
        this.onNotice = (e) => { const { message, type } = e.detail ?? {}; if (typeof message === 'string')
            this.toast(message, type); };
        this.onInvalid = (e) => { const field = e.target; if (!field?.validity)
            return; e.preventDefault(); if (this.invalidPending)
            return; this.invalidPending = true; let message = field.validationMessage; const label = field.closest('.field')?.querySelector('span')?.textContent; if (field.validity.valueMissing)
            message = label ? `Completa el campo «${label}».` : 'Completa los campos obligatorios.';
        else if (field.validity.tooShort)
            message = `${label ?? 'Este campo'} debe tener al menos ${field.minLength} caracteres.`;
        else if (field.validity.typeMismatch && field.type === 'email')
            message = 'Ingresa un correo electrónico válido.'; this.toast(message, 'error'); queueMicrotask(() => { field.focus(); this.invalidPending = false; }); };
        this.closeToast = () => { clearTimeout(this.toastTimer); clearTimeout(this.toastCloseTimer); this.setState({ toastClosing: true }); this.toastCloseTimer = setTimeout(() => this.setState({ toast: '', toastClosing: false }), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220); };
        this.toast = (toast, toastKind = 'success') => { clearTimeout(this.toastTimer); clearTimeout(this.toastCloseTimer); this.setState(prev => ({ toast, toastKind, toastId: prev.toastId + 1, toastClosing: false })); this.toastTimer = setTimeout(this.closeToast, toastKind === 'error' ? 6500 : 4200); };
        this.toggleTheme = () => { const theme = this.state.theme === 'light' ? 'dark' : 'light'; this.setState({ theme }); document.documentElement.dataset.theme = theme; localStorage.setItem('ana-local-v2-theme:' + location.pathname, theme); };
        this.quantity = (id, quantity) => { const variants = this.state.data.products.flatMap(p => p.variants); const v = variants.find(x => x.id === id); if (quantity > 0 && (!v || quantity > v.stock || quantity > 99)) {
            this.toast('No hay más unidades disponibles.', 'error');
            return false;
        } const lines = this.lines.filter(x => x.variant_id !== id); if (quantity > 0)
            lines.push({ variant_id: id, quantity }); if (this.state.mode === 'points' && lines.reduce((sum, l) => sum + (variants.find(x => x.id === l.variant_id)?.points_cost ?? 0) * l.quantity, 0) > (this.state.data.member?.balance ?? 0)) {
            this.toast('No tienes suficientes puntos para esta cantidad.', 'error');
            return false;
        } this.setState(prev => ({ moneyCart: prev.mode === 'money' ? lines : prev.moneyCart, pointsCart: prev.mode === 'points' ? lines : prev.pointsCart })); if (quantity === 0)
            this.toast('Producto retirado del carrito.', 'info'); return true; };
        this.add = (v) => { if (this.state.mode === 'points' && !this.state.data.member) {
            this.nav('/iniciar-sesion?next=/cuenta/puntos');
            return;
        } const existing = this.lines.find(x => x.variant_id === v.id)?.quantity ?? 0; if (existing >= v.stock) {
            this.toast('Has alcanzado las unidades disponibles.', 'error');
            return;
        } if (this.state.mode === 'points') {
            const total = this.items.reduce((s, x) => s + x.quantity * x.variant.points_cost, 0) + v.points_cost;
            if (total > (this.state.data.member?.balance ?? 0)) {
                this.toast('No tienes suficientes puntos para añadir este producto.', 'error');
                return;
            }
        } if (!this.quantity(v.id, existing + 1))
            return; this.toast(this.state.mode === 'points' ? 'Producto añadido a tu canje.' : 'Producto añadido a tu carrito.'); };
        this.clear = () => this.setState(prev => ({ moneyCart: prev.mode === 'money' ? [] : prev.moneyCart, pointsCart: prev.mode === 'points' ? [] : prev.pointsCart }));
        this.activate = () => { this.setState({ mode: 'points' }); this.nav('/carta'); this.toast('Modo canje activado.', 'info'); };
        this.exitMode = () => { this.setState({ mode: 'money' }); this.toast('Volviste al modo compra. Tu selección de canje se conserva.', 'info'); };
    }
    componentDidMount() {
        try {
            const saved = JSON.parse(localStorage.getItem('ana-local-v2-cart:' + location.pathname) ?? '{}');
            const moneyCart = (0, money_mjs_1.mergeLines)(saved.money ?? []), pointsCart = (0, money_mjs_1.mergeLines)(saved.points ?? []);
            this.setState({ moneyCart, pointsCart, mode: this.state.data.member && saved.mode === 'points' ? 'points' : 'money', scheduledAt: typeof saved.at === 'string' && new Date(saved.at) > new Date() ? saved.at : '', delivery: saved.delivery === 'delivery' && this.state.data.settings.delivery_enabled ? 'delivery' : this.state.delivery });
        }
        catch {
            localStorage.removeItem('ana-local-v2-cart:' + location.pathname);
        }
        const theme = localStorage.getItem('ana-local-v2-theme:' + location.pathname) ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.setState({ theme: theme === 'dark' ? 'dark' : 'light', path: location.hash.startsWith('#/') ? location.hash.slice(1) : '/carta', hydrated: true });
        document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
        window.addEventListener('hashchange', this.pop);
        document.addEventListener('pointerdown', this.outside);
        document.addEventListener('keydown', this.escape);
        window.addEventListener('ana:notice', this.onNotice);
        document.addEventListener('invalid', this.onInvalid, true);
    }
    componentWillUnmount() { window.removeEventListener('hashchange', this.pop); document.removeEventListener('pointerdown', this.outside); document.removeEventListener('keydown', this.escape); this.subscription?.unsubscribe(); clearTimeout(this.toastTimer); clearTimeout(this.toastCloseTimer); window.removeEventListener('ana:notice', this.onNotice); document.removeEventListener('invalid', this.onInvalid, true); }
    componentDidUpdate(_, prev) {
        if (this.state.hydrated && (prev.moneyCart !== this.state.moneyCart || prev.pointsCart !== this.state.pointsCart || prev.mode !== this.state.mode || prev.delivery !== this.state.delivery || prev.scheduledAt !== this.state.scheduledAt)) {
            try {
                localStorage.setItem('ana-local-v2-cart:' + location.pathname, JSON.stringify({ money: this.state.moneyCart, points: this.state.pointsCart, mode: this.state.mode, delivery: this.state.delivery, at: this.state.scheduledAt }));
            }
            catch { }
        }
    }
    async logout() { try {
        await (0, ui_1.api)('auth/logout', {});
        this.setState({ mode: 'money', pointsCart: [], accountOpen: false });
        await this.refresh();
        this.nav('/carta');
        this.toast('Has cerrado sesión.', 'info');
    }
    catch (e) {
        this.setState({ error: (0, ui_1.errorText)(e) });
    } }
    get lines() { return this.state.mode === 'money' ? this.state.moneyCart : this.state.pointsCart; }
    get items() { return this.lines.flatMap(line => { for (const product of this.state.data.products) {
        const variant = product.variants.find(v => v.id === line.variant_id);
        if (variant)
            return [{ ...line, product, variant }];
    } return []; }); }
    get purchase() { return { data: this.state.data, items: this.items, unavailable: this.items.length !== this.lines.length, mode: this.state.mode, delivery: this.state.delivery, scheduledAt: this.state.scheduledAt, nav: this.nav, setDelivery: delivery => this.setState({ delivery }), setSchedule: scheduledAt => this.setState({ scheduledAt }), quantity: this.quantity, clear: () => { this.clear(); this.toast('Carrito vaciado.', 'info'); }, refresh: this.refresh, placed: () => { this.clear(); this.refresh().catch(() => { }); this.toast('Tu pedido se ha registrado correctamente.'); } }; }
    body() {
        const path = this.state.path.split('?')[0];
        const data = this.state.data;
        const query = new URLSearchParams(this.state.path.split('?')[1] ?? '');
        const protectedPage = path.startsWith('/cuenta/') || path === '/pago' || path.startsWith('/pedido/') || path.startsWith('/admin');
        if (protectedPage && !data.member)
            return react_1.default.createElement("div", { className: "container page-space" },
                react_1.default.createElement(ui_1.Empty, { title: "Bienvenido a Ana", text: "Inicia sesi\u00F3n para acceder a tu cuenta y continuar con tu pedido." },
                    react_1.default.createElement(ui_1.A, { nav: this.nav, href: `/iniciar-sesion?next=${encodeURIComponent(path)}`, className: "button" }, "Iniciar sesi\u00F3n")));
        if (path.startsWith('/admin'))
            return data.member?.profile.role === 'admin' ? react_1.default.createElement(Admin_1.AdminApp, { data: data, path: path, nav: this.nav, refresh: this.refresh }) : react_1.default.createElement("div", { className: "container page-space" },
                react_1.default.createElement(ui_1.Notice, null, "No tienes acceso a la administraci\u00F3n."));
        if (path === '/' || path === '/carta' || path === '/coleccion')
            return react_1.default.createElement(Catalog_1.Catalog, { key: path, data: data, section: path === '/coleccion' ? 'coleccion' : 'carta', mode: this.state.mode, nav: this.nav, exitMode: this.exitMode, add: this.add });
        if (path === '/historia')
            return react_1.default.createElement(Information_1.Story, { data: data, nav: this.nav });
        if (path === '/ayuda')
            return react_1.default.createElement(Information_1.HelpPage, { data: data, nav: this.nav });
        if (['/privacidad', '/terminos', '/reclamos'].includes(path))
            return react_1.default.createElement(Information_1.LegalPage, { data: data, id: path.slice(1) });
        if (path === '/carrito')
            return react_1.default.createElement(Purchase_1.CartPage, { ...this.purchase });
        if (path === '/pago')
            return react_1.default.createElement(Purchase_1.PaymentPage, { ...this.purchase });
        if (path === '/cuenta/puntos')
            return react_1.default.createElement(Account_1.PointsPage, { data: data, activate: this.activate });
        if (path === '/cuenta/pedidos')
            return react_1.default.createElement(Account_1.OrdersPage, { nav: this.nav });
        if (path.startsWith('/pedido/'))
            return react_1.default.createElement(Account_1.OrderPage, { key: path, id: path.split('/')[2], data: data, nav: this.nav, refresh: this.refresh });
        if (path === '/cuenta/direccion')
            return react_1.default.createElement("div", { className: "auth-area" },
                react_1.default.createElement("div", { className: "form-panel wide" },
                    react_1.default.createElement(AddressForm_1.AddressForm, { key: data.member.address?.id ?? 'new', zones: data.zones, address: data.member.address, title: "Actualizar direcci\u00F3n", back: () => this.nav((0, rules_mjs_1.safePath)(query.get('next'), '/carta')), onSave: async (d) => { await (0, ui_1.api)('address', d); await this.refresh(); if (query.get('next')) {
                            this.toast('Tu dirección se ha actualizado.');
                            this.nav((0, rules_mjs_1.safePath)(query.get('next')));
                        } } }),
                    data.sms_enabled && !data.member?.phone_verified && react_1.default.createElement("p", { className: "small center" },
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/telefono" }, "Verificar mi tel\u00E9fono para recuperar la cuenta por SMS"))));
        const views = { '/iniciar-sesion': 'login', '/registrar': 'register', '/recuperar': 'recover', '/cuenta/telefono': 'phone' };
        if (views[path])
            return react_1.default.createElement(AuthForm_1.AuthForm, { key: path, view: views[path], data: data, nav: this.nav, refresh: this.refresh, next: (0, rules_mjs_1.safePath)(query.get('next')) });
        return react_1.default.createElement("div", { className: "container page-space" },
            react_1.default.createElement(ui_1.Empty, { title: "Esta p\u00E1gina no est\u00E1 disponible", text: "Vuelve a nuestra carta para seguir explorando." },
                react_1.default.createElement(ui_1.A, { href: "/carta", nav: this.nav, className: "button" }, "Volver a la carta")));
    }
    render() {
        const s = this.state, data = s.data, u = data.member, path = s.path.split('?')[0];
        const count = this.lines.reduce((a, x) => a + x.quantity, 0);
        const links = [['/carta', 'Carta'], ['/coleccion', 'Colección de la casa'], ['/historia', 'Nuestra historia'], ['/ayuda', 'Centro de ayuda']];
        return react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("a", { className: "skip-link", href: "#main", onClick: e => { e.preventDefault(); document.getElementById('main')?.focus(); } }, "Saltar al contenido"),
            react_1.default.createElement("header", { className: "site-header" },
                react_1.default.createElement("div", { className: "header-inner" },
                    react_1.default.createElement(ui_1.A, { className: "brand", nav: this.nav, href: "/carta", "aria-label": "Panader\u00EDa Ana, inicio" },
                        react_1.default.createElement("img", { className: "logo-light", src: (0, ui_1.asset)(data.settings.logo_url || '/brand/logo.png'), alt: "Panader\u00EDa Ana" }),
                        react_1.default.createElement("img", { className: "logo-dark", src: (0, ui_1.asset)(data.settings.logo_url === '/brand/logo.png' ? '/brand/logo-dark.png' : data.settings.logo_url), alt: "" })),
                    react_1.default.createElement("nav", { className: "main-nav", "aria-label": "Navegaci\u00F3n principal" }, links.map(([url, label]) => react_1.default.createElement(ui_1.A, { key: url, href: url, nav: this.nav, className: path === url ? 'active' : '', "aria-current": path === url ? 'page' : undefined }, label))),
                    react_1.default.createElement("div", { className: "header-actions" },
                        react_1.default.createElement("button", { className: "icon-button theme-switch", onClick: this.toggleTheme, "aria-label": s.theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro', title: "Cambiar tema" },
                            react_1.default.createElement(ui_1.Icon, { name: s.theme === 'light' ? 'moon' : 'sun' })),
                        react_1.default.createElement(ui_1.A, { className: "icon-button cart-button", nav: this.nav, href: "/carrito", "aria-label": `Carrito, ${count} productos` },
                            react_1.default.createElement(ui_1.Icon, { name: "bag", size: 22 }),
                            count > 0 && react_1.default.createElement("span", { className: "cart-count" }, count)),
                        u ? react_1.default.createElement("div", { className: "account-menu", ref: this.account },
                            react_1.default.createElement("button", { className: "account-button", onClick: () => this.setState({ accountOpen: !s.accountOpen, mobileOpen: false }), "aria-expanded": s.accountOpen, "aria-controls": "account-dropdown" },
                                react_1.default.createElement(ui_1.Icon, { name: "user", size: 17 }),
                                react_1.default.createElement("span", null, "Mi cuenta"),
                                react_1.default.createElement(ui_1.Icon, { name: "down", size: 15 })),
                            s.accountOpen && react_1.default.createElement("nav", { className: "account-dropdown", id: "account-dropdown", "aria-label": "Mi cuenta" },
                                react_1.default.createElement("span", { className: "account-greeting" },
                                    "Hola, ",
                                    u.profile.full_name.split(' ')[0] || 'bienvenido'),
                                react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/pedidos" }, "Mis pedidos"),
                                react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/puntos" },
                                    "Puntos Bonus",
                                    react_1.default.createElement("span", null, u.balance)),
                                react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/direccion" }, "Mi direcci\u00F3n"),
                                u.profile.role === 'admin' && react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/admin/overview" }, "Administraci\u00F3n"),
                                react_1.default.createElement("button", { onClick: () => this.logout() }, "Cerrar sesi\u00F3n"))) : react_1.default.createElement(ui_1.A, { className: "account-button", href: "/iniciar-sesion", nav: this.nav }, "Iniciar sesi\u00F3n"),
                        react_1.default.createElement("button", { ref: this.mobileToggle, className: "icon-button mobile-toggle", onClick: () => this.setState({ mobileOpen: !s.mobileOpen, accountOpen: false }), "aria-expanded": s.mobileOpen, "aria-controls": "mobile-navigation", "aria-label": s.mobileOpen ? "Cerrar navegación" : "Abrir navegación" },
                            react_1.default.createElement(ui_1.Icon, { name: s.mobileOpen ? 'close' : 'menu' })))),
                s.mobileOpen && react_1.default.createElement("nav", { className: "mobile-nav", id: "mobile-navigation", "aria-label": "Navegaci\u00F3n m\u00F3vil" }, links.map(([url, label]) => react_1.default.createElement(ui_1.A, { key: url, nav: this.nav, href: url, className: path === url ? 'active' : '', "aria-current": path === url ? 'page' : undefined },
                    label,
                    react_1.default.createElement(ui_1.Icon, { name: "chevron", size: 16 }))))),
            react_1.default.createElement("main", { id: "main", tabIndex: -1 },
                s.error && react_1.default.createElement("div", { className: "container" },
                    react_1.default.createElement(ui_1.Notice, null, s.error)),
                react_1.default.createElement("div", { key: path, className: "page-view" }, this.body())),
            !path.startsWith('/admin') && react_1.default.createElement("footer", { className: "site-footer" },
                react_1.default.createElement("div", { className: "container footer-grid" },
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h2", null, "Mi experiencia"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/pedidos" }, "Mis pedidos"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/cuenta/puntos" }, "Puntos Bonus")),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h2", null, "Explorar"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/carta" }, "Carta"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/coleccion" }, "Colecci\u00F3n de la casa"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/historia" }, "Nuestra historia")),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h2", null, "Te ayudamos"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/ayuda" }, "Centro de ayuda"),
                        data.settings.address && react_1.default.createElement("span", null, data.settings.address),
                        data.settings.phone && react_1.default.createElement("a", { href: `tel:${data.settings.phone.replace(/[^+\d]/g, '')}` }, data.settings.phone)),
                    react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/carta", className: "footer-brand" },
                        react_1.default.createElement("img", { className: "logo-light", src: (0, ui_1.asset)(data.settings.logo_url || '/brand/logo.png'), alt: "Panader\u00EDa Ana" }),
                        react_1.default.createElement("img", { className: "logo-dark", src: (0, ui_1.asset)(data.settings.logo_url === '/brand/logo.png' ? '/brand/logo-dark.png' : data.settings.logo_url), alt: "" }))),
                react_1.default.createElement("div", { className: "container footer-bottom" },
                    react_1.default.createElement("span", null,
                        "\u00A9 ",
                        new Date().getFullYear(),
                        " ",
                        data.settings.name,
                        window.__ANA_PORTFOLIO && react_1.default.createElement("small", { className: "portfolio-note" }, "Portafolio \u00B7 Datos locales del navegador \u00B7 Sin cobros reales.")),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/privacidad" }, "Privacidad"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/terminos" }, "T\u00E9rminos"),
                        react_1.default.createElement(ui_1.A, { nav: this.nav, href: "/reclamos" }, "Reclamaciones")))),
            s.toast && react_1.default.createElement("div", { key: s.toastId, className: `toast toast-${s.toastKind}${s.toastClosing ? ' toast-leaving' : ''}`, role: s.toastKind === 'error' ? 'alert' : 'status', style: { '--toast-duration': s.toastKind === 'error' ? '6500ms' : '4200ms' } },
                react_1.default.createElement("span", { className: "toast-symbol" }, s.toastKind === 'success' ? react_1.default.createElement(ui_1.Icon, { name: "check", size: 21 }) : react_1.default.createElement("span", { "aria-hidden": "true" }, s.toastKind === 'error' ? '!' : 'i')),
                react_1.default.createElement("div", { className: "toast-copy" },
                    react_1.default.createElement("strong", null, s.toastKind === 'success' ? '¡Listo!' : s.toastKind === 'error' ? 'Revisa este detalle' : 'Información'),
                    react_1.default.createElement("span", null, s.toast)),
                react_1.default.createElement("button", { "aria-label": "Cerrar aviso", onClick: this.closeToast },
                    react_1.default.createElement(ui_1.Icon, { name: "close", size: 16 })),
                react_1.default.createElement("span", { className: "toast-progress", "aria-hidden": "true" })));
    }
}
exports.ShopApp = ShopApp;

};
window.__mods["components/ui"]=function(require,module,exports){
'use client';
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductImage = exports.Modal = exports.statuses = exports.Notice = exports.errorText = void 0;
exports.api = api;
exports.asset = asset;
exports.downloadPdf = downloadPdf;
exports.Icon = Icon;
exports.notify = notify;
exports.Loading = Loading;
exports.Empty = Empty;
exports.Status = Status;
exports.A = A;
exports.Field = Field;
exports.Button = Button;
const react_1 = __importDefault(require("react"));
async function api(path, body, method) { return window.__anaApi(path, body, method); }
function asset(url) { return window.__anaAsset(url); }
async function downloadPdf(id) { await window.__anaPdf(id); }
const errorText = (e) => e instanceof Error ? e.message : 'Ocurrió un problema. Vuelve a intentarlo.';
exports.errorText = errorText;
function Icon({ name, size = 20 }) {
    const paths = {
        bag: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M6 7h12l2 14H4L6 7Z" }),
            react_1.default.createElement("path", { d: "M9 7V5a3 3 0 0 1 6 0v2" })),
        sun: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("circle", { cx: "12", cy: "12", r: "4" }),
            react_1.default.createElement("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" })),
        moon: react_1.default.createElement("path", { d: "M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z" }),
        user: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("circle", { cx: "12", cy: "8", r: "4" }),
            react_1.default.createElement("path", { d: "M4 22v-3a8 8 0 0 1 16 0v3" })),
        chevron: react_1.default.createElement("path", { d: "m8 5 7 7-7 7" }), down: react_1.default.createElement("path", { d: "m5 9 7 7 7-7" }),
        arrow: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M4 12h16m-6-6 6 6-6 6" })), back: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M20 12H4m6-6-6 6 6 6" })),
        plus: react_1.default.createElement("path", { d: "M12 5v14M5 12h14" }), minus: react_1.default.createElement("path", { d: "M5 12h14" }), close: react_1.default.createElement("path", { d: "m6 6 12 12M6 18 18 6" }),
        check: react_1.default.createElement("path", { d: "m4 12 5 5L20 6" }), grid: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1" }),
            react_1.default.createElement("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1" }),
            react_1.default.createElement("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }),
            react_1.default.createElement("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1" })),
        pin: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" }),
            react_1.default.createElement("circle", { cx: "12", cy: "10", r: "3" })),
        gift: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("rect", { x: "3", y: "8", width: "18", height: "4", rx: "1" }),
            react_1.default.createElement("path", { d: "M5 12v9h14v-9M12 8v13" }),
            react_1.default.createElement("path", { d: "M12 8S5 8 5 4c0-3 7-3 7 4Zm0 0s7 0 7-4c0-3-7-3-7 4Z" })),
        lock: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("rect", { x: "5", y: "10", width: "14", height: "11", rx: "2" }),
            react_1.default.createElement("path", { d: "M8 10V6a4 4 0 0 1 8 0v4" }),
            react_1.default.createElement("path", { d: "M12 14v3" })),
        truck: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M2 5h12v12H2zM14 9h4l4 4v4h-8" }),
            react_1.default.createElement("circle", { cx: "6", cy: "18", r: "2" }),
            react_1.default.createElement("circle", { cx: "18", cy: "18", r: "2" })),
        store: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M3 10h18L19 3H5l-2 7Zm1 0v11h16V10M9 21v-8h6v8" })),
        play: react_1.default.createElement("path", { d: "m8 5 12 7-12 7Z" }), pause: react_1.default.createElement("path", { d: "M9 5v14M15 5v14" }),
        menu: react_1.default.createElement("path", { d: "M4 6h16M4 12h16M4 18h16" }), trash: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" })),
        download: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" })),
        wheat: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "m5 21 14-18M8 17C3 15 4 11 4 11c6 0 6 3 4 6Zm4-5c-5-2-4-6-4-6 6 0 6 3 4 6Zm1 0c0-5 5-6 5-6 2 5-1 7-5 6Zm-4 5c0-5 5-6 5-6 2 5-1 7-5 6Z" })),
        heart: react_1.default.createElement("path", { d: "M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-4 4 2 11 8 15 6-4 12-11 8-15Z" }),
        clock: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("circle", { cx: "12", cy: "12", r: "9" }),
            react_1.default.createElement("path", { d: "M12 7v5l4 2" })), edit: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("path", { d: "m16 3 5 5L9 20l-6 1 1-6L16 3ZM13 6l5 5" })),
        search: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("circle", { cx: "10", cy: "10", r: "7" }),
            react_1.default.createElement("path", { d: "m15 15 6 6" })),
        mail: react_1.default.createElement(react_1.default.Fragment, null,
            react_1.default.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
            react_1.default.createElement("path", { d: "m3 6 9 7 9-7" }))
    };
    return react_1.default.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, paths[name] ?? paths.grid);
}
function notify(message, type = 'success') { window.dispatchEvent(new CustomEvent('ana:notice', { detail: { message, type } })); }
class Notice extends react_1.default.Component {
    announce() { const { children, type = 'error' } = this.props; if (typeof children === 'string' && children.trim() && type !== 'info')
        notify(children, type); }
    componentDidMount() { this.announce(); }
    componentDidUpdate(prev) { if (prev.children !== this.props.children || prev.type !== this.props.type)
        this.announce(); }
    render() { const { children, type = 'error' } = this.props; return react_1.default.createElement("div", { className: `notice ${type}`, role: type === 'error' ? 'alert' : 'status' }, children); }
}
exports.Notice = Notice;
function Loading() { return react_1.default.createElement("div", { className: "loading", role: "status" },
    react_1.default.createElement("span", { className: "spinner" }),
    " Cargando\u2026"); }
function Empty({ title, text, children }) { return react_1.default.createElement("div", { className: "empty" },
    react_1.default.createElement(Icon, { name: "bag", size: 40 }),
    react_1.default.createElement("h2", null, title),
    react_1.default.createElement("p", null, text),
    children); }
exports.statuses = { pending: 'Pendiente de pago', paid: 'Pago confirmado', preparing: 'En preparación', ready: 'Listo para recoger', out_for_delivery: 'En camino', completed: 'Entregado', cancelled: 'Cancelado', refunded: 'Reembolsado', review: 'En revisión' };
function Status({ status }) { return react_1.default.createElement("span", { className: `status ${status}` }, exports.statuses[status] ?? status); }
function A({ href, nav, children, ...props }) { return react_1.default.createElement("a", { href: "#" + href, ...props, onClick: e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0 && !props.target) {
        e.preventDefault();
        nav(href);
    } } }, children); }
function Field({ label, children, hint }) { const simple = react_1.default.isValidElement(children) && typeof children.type === 'string' && ['input', 'select', 'textarea'].includes(children.type); return simple ? react_1.default.createElement("label", { className: "field" },
    react_1.default.createElement("span", null, label),
    children,
    hint && react_1.default.createElement("small", null, hint)) : react_1.default.createElement("div", { className: "field", role: "group", "aria-label": label },
    react_1.default.createElement("span", null, label),
    children,
    hint && react_1.default.createElement("small", null, hint)); }
function Button({ busy, children, ...props }) { return react_1.default.createElement("button", { ...props, disabled: busy || props.disabled, "aria-busy": busy || undefined }, busy ? react_1.default.createElement(react_1.default.Fragment, null,
    react_1.default.createElement("span", { className: "spinner" }),
    " Procesando\u2026") : children); }
class Modal extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.ref = react_1.default.createRef();
    }
    componentDidMount() { this.ref.current?.showModal(); }
    componentWillUnmount() { this.ref.current?.close(); }
    render() { return react_1.default.createElement("dialog", { ref: this.ref, className: "modal", onCancel: e => { e.preventDefault(); this.props.close(); }, onClick: e => { if (e.target === e.currentTarget)
            this.props.close(); } },
        react_1.default.createElement("div", { className: "modal-inner" },
            react_1.default.createElement("div", { className: "section-heading" },
                react_1.default.createElement("h2", null, this.props.title),
                react_1.default.createElement("button", { className: "icon-button", onClick: this.props.close, "aria-label": "Cerrar" },
                    react_1.default.createElement(Icon, { name: "close" }))),
            this.props.children)); }
}
exports.Modal = Modal;
class ProductImage extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { failed: false };
    }
    componentDidUpdate(p) { if (p.src !== this.props.src && this.state.failed)
        this.setState({ failed: false }); }
    render() { return this.props.src && !this.state.failed ? react_1.default.createElement("img", { className: this.props.className ?? 'product-image', src: asset(this.props.src), alt: this.props.alt, loading: "lazy", decoding: "async", onError: () => this.setState({ failed: true }) }) : react_1.default.createElement("div", { className: "image-missing" },
        react_1.default.createElement(Icon, { name: "wheat", size: 40 }),
        react_1.default.createElement("span", null, "Imagen por a\u00F1adir")); }
}
exports.ProductImage = ProductImage;

};
window.__mods["lib/domain/money"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.money = money;
exports.cents = cents;
exports.mergeLines = mergeLines;
exports.summarize = summarize;
/** Todas las operaciones monetarias usan céntimos enteros. */
function money(cents) {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(cents / 100);
}
function cents(value) {
    const raw = String(value).trim();
    if (!/^\d+(\.\d{1,2})?$/.test(raw))
        throw new Error('Ingresa un importe válido con hasta dos decimales.');
    const [a, b = ''] = raw.split('.');
    const total = Number(a) * 100 + Number(b.padEnd(2, '0'));
    if (!Number.isSafeInteger(total) || total > 100000000)
        throw new Error('Importe fuera del rango permitido.');
    return total;
}
function mergeLines(lines) {
    if (!Array.isArray(lines) || lines.length > 100)
        throw new Error('Carrito no válido.');
    const map = new Map();
    for (const line of lines) {
        if (!line || typeof line.variant_id !== 'string' || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 99)
            throw new Error('Cantidad no válida.');
        const quantity = (map.get(line.variant_id) ?? 0) + line.quantity;
        if (quantity > 99)
            throw new Error('El máximo por presentación es 99 unidades.');
        map.set(line.variant_id, quantity);
    }
    return [...map].map(([variant_id, quantity]) => ({ variant_id, quantity })).sort((a, b) => a.variant_id.localeCompare(b.variant_id));
}
function summarize(items, mode, deliveryCents, rate) {
    if (!['money', 'points'].includes(mode))
        throw new Error('Modo no válido.');
    if (!Number.isInteger(deliveryCents) || deliveryCents < 0 || !Number.isInteger(rate) || rate < 0)
        throw new Error('Configuración no válida.');
    let subtotal = 0, points = 0;
    for (const { quantity, variant } of items) {
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !Number.isInteger(variant.price_cents) || variant.price_cents < 0 || !Number.isInteger(variant.points_cost) || variant.points_cost < 1)
            throw new Error('Producto no válido.');
        subtotal += quantity * variant.price_cents;
        points += quantity * variant.points_cost;
    }
    return { subtotal, delivery: deliveryCents, total: (mode === 'money' ? subtotal : 0) + deliveryCents, points: mode === 'points' ? points : 0, earned: mode === 'money' ? Math.floor(subtotal / 100) * rate : 0 };
}

};
window.__mods["lib/domain/rules"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PASSWORD_MAX = exports.PASSWORD_MIN = void 0;
exports.safePath = safePath;
exports.distanceKm = distanceKm;
exports.inCoverage = inCoverage;
exports.slotOptions = slotOptions;
exports.limaDateKey = limaDateKey;
exports.nextAvailableDate = nextAvailableDate;
exports.validateSlot = validateSlot;
exports.canTransition = canTransition;
exports.paymentEnvironmentAllowed = paymentEnvironmentAllowed;
exports.PASSWORD_MIN = 8;
exports.PASSWORD_MAX = 128;
function safePath(path, fallback = '/carta') {
    if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//') || /[\\\r\n]/.test(path))
        return fallback;
    try {
        const u = new URL(path, 'https://ana.invalid');
        return u.origin === 'https://ana.invalid' ? u.pathname + u.search : fallback;
    }
    catch {
        return fallback;
    }
}
function distanceKm(aLat, aLng, bLat, bLng) {
    const r = Math.PI / 180;
    const a = Math.sin((bLat - aLat) * r / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin((bLng - aLng) * r / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function inCoverage(zone, address) {
    if (!zone?.active || zone.id !== address.zone_id)
        return false;
    if (zone.coverage === 'district')
        return true;
    const coords = [zone.lat, zone.lng, address.lat, address.lng];
    if (coords.some(x => typeof x !== 'number' || !Number.isFinite(x)))
        return false;
    return distanceKm(zone.lat, zone.lng, address.lat, address.lng) <= zone.radius_km;
}
function slotOptions(settings, date, now = new Date()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || settings.closed_dates.includes(date))
        return [];
    const day = new Date(date + 'T12:00:00-05:00').getUTCDay();
    if (!settings.open_days.includes(day))
        return [];
    const [oh, om] = settings.open_time.split(':').map(Number);
    const [ch, cm] = settings.close_time.split(':').map(Number);
    const first = oh * 60 + om, last = ch * 60 + cm;
    if (!Number.isInteger(settings.slot_minutes) || settings.slot_minutes < 5)
        return [];
    const result = [];
    for (let t = first; t < last; t += settings.slot_minutes) {
        const time = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
        const iso = new Date(date + 'T' + time + ':00-05:00');
        if (iso.getTime() >= now.getTime() + settings.lead_minutes * 60000 && iso.getTime() <= now.getTime() + 14 * 86400000)
            result.push({ label: time, value: iso.toISOString() });
    }
    return result;
}
// Fecha ISO de calendario en Lima, sin depender del formato regional del navegador.
function limaDateKey(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
    const part = type => parts.find(p => p.type === type)?.value;
    return `${part('year')}-${part('month')}-${part('day')}`;
}
function nextAvailableDate(settings, now = new Date(), startDate = limaDateKey(now)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate))
        return '';
    const start = new Date(startDate + 'T12:00:00-05:00');
    if (!Number.isFinite(start.getTime()))
        return '';
    const min = limaDateKey(now), max = limaDateKey(new Date(now.getTime() + 14 * 86400000));
    for (let i = 0; i <= 14; i++) {
        const date = limaDateKey(new Date(start.getTime() + i * 86400000));
        if (date > max)
            break;
        if (date >= min && slotOptions(settings, date, now).length)
            return date;
    }
    return '';
}
function validateSlot(settings, iso, now = new Date()) {
    const d = new Date(iso);
    if (!Number.isFinite(d.getTime()))
        return false;
    const day = limaDateKey(d);
    return slotOptions(settings, day, now).some(x => x.value === d.toISOString());
}
function canTransition(from, to, delivery) {
    const next = { paid: ['preparing'], preparing: [delivery === 'pickup' ? 'ready' : 'out_for_delivery'], ready: ['completed'], out_for_delivery: ['completed'] };
    return (next[from] ?? []).includes(to);
}
function paymentEnvironmentAllowed(appEnv, paymentEnv, dbEnv) {
    if (!['development', 'staging', 'production'].includes(appEnv) || !['live', 'sandbox'].includes(paymentEnv))
        return false;
    return paymentEnv === dbEnv && (appEnv === 'production' ? paymentEnv === 'live' : paymentEnv === 'sandbox');
}

};
window.__mods["lib/local/catalog-upgrade"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upgradeCatalog = upgradeCatalog;
const seed_mjs_1 = require("./seed.mjs");
const oldNames = { p1: 'Croissant de mantequilla', p2: 'Pan artesanal', p3: 'Baguette', p4: 'Pan integral', p5: 'Brownie', p6: 'Cheesecake', p7: 'Café latte', p8: 'Chocolate caliente', p9: 'Taza Ana', p10: 'Vaso Ana', p11: 'Termo Ana', p12: 'Gorra Ana', p13: 'Polo Ana', p14: 'Bolsa de tela Ana' };
/** One-time migration: keep existing users, orders, ledger, stock, prices and manually edited content. */
function upgradeCatalog(s) {
    const fresh = (0, seed_mjs_1.seed)();
    const oldIds = new Set(Object.keys(oldNames));
    for (const c of fresh.categories)
        if (!s.categories.some(x => x.id === c.id || x.name.toLowerCase() === c.name.toLowerCase() && x.section === c.section))
            s.categories.push(c);
    for (const prod of fresh.products) {
        const old = s.products.find(x => x.id === prod.id);
        const variant = fresh.variants.find(x => x.product_id === prod.id);
        if (old) {
            if (oldNames[old.id] === old.name && old.version === 1 && old.active !== false && ['', '/images/croissant.jpg', '/images/pan.jpg'].includes(old.image_url ?? '')) {
                old.image_url = prod.image_url;
                old.image_alt = prod.image_alt;
                if (old.id === 'p14' && s.categories.some(c => c.id === 'bolsa'))
                    old.category_id = 'bolsa';
                old.version++;
            }
            continue;
        }
        if (oldIds.has(prod.id))
            continue; // never recreate an old product that was removed
        if (s.products.some(x => x.slug === prod.slug) || s.variants.some(x => x.id === variant.id || x.sku === variant.sku) || !s.categories.some(c => c.id === prod.category_id && c.active !== false))
            continue;
        s.products.push(prod);
        s.variants.push(variant);
    }
    for (const old of s.products)
        if (['p6', 'p7', 'p8'].includes(old.id) && old.version === 1 && old.name === oldNames[old.id] && !old.image_url && old.active !== false) {
            old.active = false;
            old.version++;
        }
    for (const banner of fresh.banners) {
        const old = s.banners.find(x => x.id === banner.id);
        if (old) {
            if (old.version === 1 && !old.image_url && old.active !== false) {
                Object.assign(old, banner, { version: 2 });
            }
        }
        else if (!['b0', 'b1', 'b2'].includes(banner.id))
            s.banners.push(banner);
    }
    const page = s.pages.find(x => x.id === 'historia');
    if (page?.version === 1) {
        const next = fresh.pages.find(x => x.id === 'historia');
        for (const b of page.blocks) {
            const n = next.blocks.find(x => x.title === b.title);
            if (!b.image_url && n?.image_url)
                b.image_url = n.image_url;
        }
        page.version++;
    }
    return s;
}

};
window.__mods["lib/local/engine"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handle = handle;
const money_mjs_1 = require("../domain/money.mjs");
const rules_mjs_1 = require("../domain/rules.mjs");
const uuid = () => crypto.randomUUID(), now = () => new Date().toISOString();
const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const check = (condition, message, status) => { if (!condition)
    fail(message, status); };
const clean = (x, max = 200) => String(x ?? '').trim().slice(0, max);
const integer = (n, min = 0, max = 100000000) => Number.isSafeInteger(n) && n >= min && n <= max;
const emailOf = x => clean(x).toLowerCase();
const active = x => x.active !== false;
const ordered = x => x.filter(active).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
const hex = x => Array.from(new Uint8Array(x), b => b.toString(16).padStart(2, '0')).join('');
async function hash(text, salt = uuid()) { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveBits']); return { salt, hash: hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 210000, hash: 'SHA-256' }, k, 256)) }; }
async function matches(text, stored) { if (!stored?.salt)
    return false; const h = (await hash(text, stored.salt)).hash; let diff = 0; for (let i = 0; i < h.length; i++)
    diff |= h.charCodeAt(i) ^ stored.hash.charCodeAt(i); return diff === 0; }
const getUser = (s, token) => { const t = s.sessions.find(x => x.id === token && x.expires > Date.now()); return t ? s.users.find(x => x.id === t.user_id) : null; };
const balance = (s, id) => s.ledger.filter(x => x.user_id === id).reduce((a, x) => a + x.amount, 0);
const profile = u => ({ id: u.id, full_name: u.full_name, phone: u.phone, role: u.role });
const member = (s, u) => u ? { id: u.id, email: u.email, profile: profile(u), address: s.addresses.find(a => a.user_id === u.id) ?? null, balance: balance(s, u.id), phone_verified: false } : null;
function login(s, u) { s.sessions = s.sessions.filter(x => x.expires > Date.now()); const t = { id: uuid() + uuid(), user_id: u.id, expires: Date.now() + 7 * 86400000 }; s.sessions.push(t); return { token: t.id }; }
function address(s, u, d) { const z = s.zones.find(x => x.id === d.zone_id); check(z && (0, rules_mjs_1.inCoverage)(z, d), 'Dirección fuera de cobertura.'); const street = clean(d.street, 180), number = clean(d.number, 30); check(street.length >= 2 && number, 'Completa tu dirección.'); const old = s.addresses.find(x => x.user_id === u.id); const a = { id: old?.id ?? uuid(), user_id: u.id, zone_id: z.id, department: z.department, province: z.province, district: z.district, street, number, reference: clean(d.reference, 300), lat: d.lat ?? null, lng: d.lng ?? null, updated_at: now() }; s.addresses = s.addresses.filter(x => x.user_id !== u.id); s.addresses.push(a); return a; }
function record(s, u, amount, order_id, kind, description) { if (!amount)
    return; s.ledger.push({ id: uuid(), user_id: u.id, amount, order_id, kind, description, created_at: now() }); }
const audit = (s, u, action, entity) => s.audit.push({ id: uuid(), actor_id: u.id, action, resource: entity.split('/')[0], resource_id: entity.split('/').slice(1).join('/'), created_at: now() });
const kinds = ['products', 'variants', 'categories', 'banners', 'pages', 'faqs', 'zones', 'settings', 'messages'];
const fields = { products: 'category_id name slug description image_url image_alt allergens active position', variants: 'product_id sku label price_cents points_cost stock active', categories: 'name section position active', banners: 'title subtitle image_url image_only cta_label href section position active', pages: 'title intro blocks active', faqs: 'question answer position active', zones: 'department province district name fee_cents active coverage lat lng radius_km', settings: 'name tagline logo_url address contact_email phone whatsapp points_per_sol min_redeem_points store_open delivery_enabled pickup_enabled open_time close_time open_days lead_minutes slot_minutes max_orders_per_slot closed_dates', messages: 'status' };
const imageOK = v => v === '' || typeof v === 'string' && (/^\/(?:brand|images|media)\/[a-zA-Z0-9_.-]+$/.test(v) || /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v));
function saveContent(s, u, k, b) {
    check(kinds.includes(k), 'Sección no válida.');
    const rows = s[k], existing = rows.find(x => String(x.id) === String(b.id));
    if (['settings', 'pages', 'messages'].includes(k))
        check(existing, 'Registro no encontrado.', 404);
    if (existing)
        check(b.version === existing.version, 'El registro cambió. Vuelve a abrirlo.', 409);
    const r = { ...existing };
    for (const f of fields[k].split(' '))
        if (Object.hasOwn(b, f))
            r[f] = b[f];
    r.id = existing?.id ?? uuid();
    r.version = (existing?.version ?? 0) + 1;
    const unique = (f, scope = () => true) => { check(!rows.some(x => x.id !== r.id && scope(x) && String(x[f]).trim().toLowerCase() === String(r[f]).trim().toLowerCase()), 'Ya existe un registro con ese identificador.', 409); };
    const refOK = v => imageOK(v) && !v.startsWith('data:') && (!v.startsWith('/media/') || s.media.some(m => m.url === v));
    for (const f of ['image_url', 'logo_url'])
        if (f in r)
            check(refOK(r[f]), 'Sube una imagen local PNG, JPEG o WebP.');
    if (k === 'products') {
        check(clean(r.name) && /^[a-z0-9-]+$/.test(r.slug) && s.categories.some(x => x.id === r.category_id && active(x)), 'Completa nombre, identificador y categoría.');
        unique('slug');
    }
    if (k === 'variants') {
        check(clean(r.sku) && clean(r.label) && s.products.some(x => x.id === r.product_id) && integer(r.price_cents) && integer(r.points_cost, 1) && integer(r.stock, 0, 1000000), 'Revisa SKU, precios y stock.');
        unique('sku');
    }
    if (k === 'categories') {
        check(clean(r.name) && ['carta', 'coleccion'].includes(r.section), 'Categoría no válida.');
        unique('name', x => x.section === r.section);
    }
    if (k === 'banners')
        check((r.image_only === undefined || typeof r.image_only === 'boolean') && (!r.image_only || Boolean(r.image_url)) && clean(r.title) && ['all', 'carta', 'coleccion', 'historia'].includes(r.section) && ['/carta', '/coleccion', '/historia', '/cuenta/puntos'].includes(r.href), 'Banner no válido.');
    if (k === 'zones') {
        check(clean(r.department) && clean(r.province) && clean(r.district) && clean(r.name) && integer(r.fee_cents) && ['district', 'radius'].includes(r.coverage), 'Zona no válida.');
        if (r.coverage === 'radius')
            check([r.lat, r.lng, r.radius_km].every(Number.isFinite) && Math.abs(r.lat) <= 90 && Math.abs(r.lng) <= 180 && r.radius_km > 0, 'Coordenadas o radio no válidos.');
    }
    if (k === 'settings') {
        check(clean(r.name) && integer(r.points_per_sol, 0, 1000) && integer(r.min_redeem_points) && integer(r.lead_minutes, 0, 1440) && [15, 30, 60].includes(r.slot_minutes) && integer(r.max_orders_per_slot, 1, 1000) && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.open_time) && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.close_time) && r.open_time < r.close_time && Array.isArray(r.open_days) && r.open_days.every(x => integer(x, 0, 6)) && Array.isArray(r.closed_dates), 'Configuración no válida.');
    }
    if (k === 'pages')
        check(Array.isArray(r.blocks) && r.blocks.length <= 10 && r.blocks.every(x => typeof x.title === 'string' && typeof x.text === 'string' && refOK(x.image_url ?? '')), 'Bloques no válidos.');
    if (k === 'faqs')
        check(clean(r.question) && clean(r.answer, 4000), 'Completa pregunta y respuesta.');
    if (k === 'messages')
        check(['new', 'resolved'].includes(r.status), 'Estado no válido.');
    if (existing)
        rows[rows.indexOf(existing)] = r;
    else
        rows.push(r);
    if (k === 'products' && b.primary_variant) {
        const v = b.primary_variant;
        const existingVariant = s.variants.find(x => x.id === v.id);
        check(!v.id || existingVariant?.product_id === r.id, 'Presentación no válida.');
        saveContent(s, u, 'variants', { ...v, product_id: r.id });
    }
    audit(s, u, existing ? 'actualizar' : 'crear', `${k}/${r.id}`);
    return r;
}
function checkout(s, u, b) {
    check(b.provider === 'test', 'Solo está habilitado el pago de prueba local.');
    check(typeof b.idempotency_key === 'string' && b.idempotency_key.length >= 16 && b.idempotency_key.length <= 100, 'Identificador de pedido no válido.');
    const existing = s.orders.find(x => x.user_id === u.id && x.idempotency_key === b.idempotency_key);
    if (existing)
        return { url: '/pedido/' + existing.id, order_id: existing.id };
    const st = s.settings[0];
    check(st.store_open, 'Los pedidos están cerrados.');
    check(['money', 'points'].includes(b.mode) && ['delivery', 'pickup'].includes(b.delivery), 'Modalidad no válida.');
    check(st[b.delivery + '_enabled'], 'Modalidad no disponible.');
    check((0, rules_mjs_1.validateSlot)(st, b.scheduled_at), 'Selecciona un horario disponible.');
    check(s.orders.filter(x => x.scheduled_at === b.scheduled_at && !['cancelled', 'refunded'].includes(x.status)).length < st.max_orders_per_slot, 'Horario completo.');
    let a = null, deliveryFee = 0;
    if (b.delivery === 'delivery') {
        a = s.addresses.find(x => x.user_id === u.id && x.id === b.address_id);
        const z = s.zones.find(x => x.id === a?.zone_id);
        check(a && (0, rules_mjs_1.inCoverage)(z, a), 'Dirección fuera de cobertura.');
        deliveryFee = z.fee_cents;
    }
    const items = (0, money_mjs_1.mergeLines)(b.items);
    check(items.length, 'Carrito vacío.');
    const priced = items.map(line => { const v = s.variants.find(x => x.id === line.variant_id && active(x)); const p = s.products.find(x => x.id === v?.product_id && active(x)); check(v && p && s.categories.some(c => c.id === p.category_id && active(c)) && v.stock >= line.quantity, 'Producto no disponible o stock insuficiente.'); return { ...line, variant: v, product: p }; });
    const total = (0, money_mjs_1.summarize)(priced, b.mode, deliveryFee, st.points_per_sol);
    check(b.expected_total === total.total && b.expected_points === total.points, 'El precio cambió. Actualiza el carrito.', 409);
    if (b.mode === 'points')
        check(balance(s, u.id) >= Math.max(total.points, st.min_redeem_points), 'Saldo de puntos insuficiente.');
    const id = uuid();
    const o = { id, code: 'ANA-' + id.slice(0, 8).toUpperCase(), idempotency_key: b.idempotency_key, user_id: u.id, status: 'paid', mode: b.mode, delivery: b.delivery, subtotal_cents: total.subtotal, delivery_cents: total.delivery, total_cents: total.total, points_used: total.points, points_earned: total.earned, address_snapshot: a ? { street: a.street, number: a.number, district: a.district, reference: a.reference } : { street: st.address || 'Recojo en tienda' }, customer_name: u.full_name, customer_email: u.email, scheduled_at: b.scheduled_at, created_at: now(), paid_at: now(), expires_at: now(), payment_id: 'local-' + id, payment_environment: 'sandbox', payment_method: total.total === 0 ? 'points' : 'test', version: 1, items: priced.map(({ variant: v, product: p, quantity }) => ({ id: uuid(), variant_id: v.id, name: p.name + (v.label === 'Unidad' ? '' : ' · ' + v.label), sku: v.sku, quantity, unit_cents: v.price_cents, unit_points: v.points_cost, image_url: p.image_url })) };
    for (const { variant, quantity } of priced) {
        variant.stock -= quantity;
        variant.version++;
    }
    record(s, u, -total.points, id, 'redeem', 'Canje ' + o.code);
    record(s, u, total.earned, id, 'earn', 'Compra ' + o.code);
    o.points_balance_after = balance(s, u.id);
    s.orders.push(o);
    return { url: '/pedido/' + id, order_id: id };
}
async function handle(s, token, path, method = 'GET', b = {}, options = {}) {
    let u = getUser(s, token);
    b = b ?? {};
    const p = path.split('/');
    const auth = () => { check(u, 'Inicia sesión para continuar.', 401); return u; };
    const admin = () => { auth(); check(u.role === 'admin', 'No tienes permiso.', 403); };
    if (path === 'bootstrap')
        return { settings: s.settings[0], categories: ordered(s.categories), products: ordered(s.products).filter(x => s.categories.some(c => c.id === x.category_id && active(c))).map(x => ({ ...x, variants: ordered(s.variants.filter(v => v.product_id === x.id)) })), banners: ordered(s.banners), pages: ordered(s.pages), faqs: ordered(s.faqs), zones: ordered(s.zones), member: member(s, u), test_payments: true, sms_enabled: false };
    if (path === 'auth/register' && method === 'POST') {
        const email = emailOf(b.email), name = clean(b.name, 120), phone = clean(b.phone, 25), password = String(b.password ?? '');
        check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && name.length >= 2 && password.length >= rules_mjs_1.PASSWORD_MIN && password.length <= rules_mjs_1.PASSWORD_MAX, `Completa tus datos y usa una contraseña de ${rules_mjs_1.PASSWORD_MIN} caracteres como mínimo.`);
        check(!s.users.some(x => x.email === email), 'El correo ya está registrado.', 409);
        const key = uuid().replaceAll('-', '').toUpperCase();
        u = { id: uuid(), email, full_name: name, phone, role: 'customer', password: await hash(password), recovery: await hash(key), created_at: now() };
        if (b.address)
            address(s, u, b.address);
        s.users.push(u);
        return { ...login(s, u), recovery_key: key };
    }
    if (path === 'auth/login' && method === 'POST') {
        u = s.users.find(x => x.email === emailOf(b.email));
        check(u && await matches(String(b.password ?? ''), u.password), 'Correo o contraseña incorrectos.', 401);
        return login(s, u);
    }
    if (path === 'auth/portfolio' && method === 'POST') {
        check(options.portfolio, 'Opción no disponible.', 403);
        u = s.users.find(x => x.email === 'visitante@ana.example');
        if (!u) {
            u = { id: uuid(), email: 'visitante@ana.example', full_name: 'Visitante', phone: '', role: 'admin', password: null, recovery: null, created_at: now() };
            s.users.push(u);
        }
        return login(s, u);
    }
    if (path === 'auth/logout' && method === 'POST') {
        s.sessions = s.sessions.filter(x => x.id !== token);
        return { token: null };
    }
    if (path === 'auth/recover' && method === 'POST') {
        const a = s.users.find(x => x.email === emailOf(b.email));
        check(a && await matches(clean(b.key, 64).replace(/\s|-/g, '').toUpperCase(), a.recovery), 'Correo o clave de recuperación incorrectos.', 401);
        const pass = String(b.password ?? '');
        check(pass.length >= rules_mjs_1.PASSWORD_MIN && pass.length <= rules_mjs_1.PASSWORD_MAX, `Utiliza entre ${rules_mjs_1.PASSWORD_MIN} y ${rules_mjs_1.PASSWORD_MAX} caracteres.`);
        a.password = await hash(pass);
        s.sessions = s.sessions.filter(x => x.user_id !== a.id);
        return { token: null };
    }
    if (path === 'address' && method === 'POST')
        return address(s, auth(), b);
    if (path === 'points') {
        auth();
        return { entries: s.ledger.filter(x => x.user_id === u.id).reverse(), balance: balance(s, u.id) };
    }
    if (path === 'orders') {
        auth();
        return s.orders.filter(x => x.user_id === u.id).reverse();
    }
    if (path === 'checkout' && method === 'POST')
        return checkout(s, auth(), b);
    if (p[0] === 'orders' && p[1]) {
        auth();
        const o = s.orders.find(x => x.id === p[1] && x.user_id === u.id);
        check(o, 'Pedido no encontrado.', 404);
        if (p.length === 2 || p[2] === 'sync')
            return o;
        fail('Operación no disponible.', 409);
    }
    if (path === 'contact' && method === 'POST') {
        check(clean(b.name) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOf(b.email)) && clean(b.subject) && clean(b.message, 4000).length >= 10, 'Completa los datos del mensaje.');
        s.messages.push({ id: uuid(), name: clean(b.name), email: emailOf(b.email), subject: clean(b.subject), message: clean(b.message, 4000), status: 'new', version: 1, created_at: now() });
        return { ok: true };
    }
    if (p[0] === 'admin') {
        admin();
        if (path === 'admin/overview')
            return { orders: s.orders, customers: s.users.filter(x => x.role === 'customer').length, low_stock: s.variants.filter(x => active(x) && x.stock < 5).map(x => ({ ...x, products: { name: s.products.find(y => y.id === x.product_id)?.name } })), issues: [], failed_emails: [], environment: 'sandbox' };
        if (p[1] === 'content' && kinds.includes(p[2])) {
            const k = p[2];
            if (method === 'GET')
                return k === 'products' ? s[k].map(x => ({ ...x, variants: s.variants.filter(v => v.product_id === x.id) })) : s[k];
            if (method === 'POST')
                return saveContent(s, u, k, b);
            if (method === 'DELETE') {
                const r = s[k].find(x => String(x.id) === p[3]);
                check(r && !['settings', 'pages', 'messages'].includes(k), 'No se puede eliminar.');
                if (['products', 'variants', 'categories', 'zones'].includes(k)) {
                    r.active = false;
                    r.version++;
                }
                else
                    s[k] = s[k].filter(x => x !== r);
                audit(s, u, 'archivar', `${k}/${p[3]}`);
                return { ok: true };
            }
        }
        if (path === 'admin/customers')
            return s.users.map(x => ({ ...profile(x), email: x.email, created_at: x.created_at, balance: balance(s, x.id), wallets: { balance: balance(s, x.id) }, profiles: profile(x) }));
        if (path === 'admin/orders')
            return s.orders.slice().reverse();
        if (path === 'admin/audit')
            return s.audit.slice().reverse();
        if (path === 'admin/media')
            return s.media.map(({ data, ...m }) => m);
        if (path === 'admin/upload' && method === 'POST') {
            check(imageOK(b.data) && b.data.startsWith('data:') && b.data.length < 3e6, 'Imagen inválida o demasiado grande.');
            let m = s.media.find(x => x.data === b.data);
            if (!m) {
                const id = uuid();
                m = { id, url: '/media/' + id, data: b.data, alt: clean(b.name), width: b.width ?? 0, height: b.height ?? 0, bytes: Math.round(b.data.length * .75), created_at: now() };
                s.media.push(m);
            }
            return { url: m.url };
        }
        if (p[1] === 'media' && p[2] && method === 'DELETE') {
            const m = s.media.find(x => x.id === p[2]);
            check(m, 'Imagen no encontrada.');
            check(!JSON.stringify([s.products, s.banners, s.pages, s.settings, s.orders]).includes(m.url), 'La imagen está en uso.');
            s.media = s.media.filter(x => x !== m);
            return { ok: true };
        }
        if (p[1] === 'orders' && p[2] && method === 'POST') {
            const o = s.orders.find(x => x.id === p[2]);
            check(o, 'Pedido no encontrado.', 404);
            if (p[3] === 'status') {
                check((0, rules_mjs_1.canTransition)(o.status, b.status, o.delivery), 'Transición no permitida.');
                o.status = b.status;
            }
            else if (p[3] === 'refund') {
                check(['paid', 'preparing', 'ready', 'out_for_delivery', 'completed'].includes(o.status), 'No se puede devolver este pedido.');
                const customer = s.users.find(x => x.id === o.user_id);
                check(balance(s, customer.id) >= o.points_earned, 'Los puntos de esta compra ya fueron utilizados.');
                record(s, customer, o.points_used, o.id, 'refund', 'Devolución ' + o.code);
                record(s, customer, -o.points_earned, o.id, 'refund', 'Reversión ' + o.code);
                if (b.restock)
                    for (const i of o.items) {
                        const v = s.variants.find(x => x.id === i.variant_id);
                        if (v) {
                            v.stock += i.quantity;
                            v.version++;
                        }
                    }
                o.status = 'refunded';
            }
            else
                fail('Operación no disponible.');
            o.version++;
            audit(s, u, p[3], o.code);
            return o;
        }
    }
    fail('Ruta no encontrada.', 404);
}

};
window.__mods["lib/local/pdf"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.receiptPdf = receiptPdf;
// PDF vectorial simple, con fuente estándar WinAnsi y paginación.
function receiptPdf(o) {
    const money = n => 'S/ ' + (n / 100).toFixed(2), date = x => new Date(x).toLocaleString('es-PE', { timeZone: 'America/Lima' });
    const lines = ['PANADERÍA ANA', 'Comprobante de pedido', o.code, 'Cliente: ' + o.customer_name, 'Fecha: ' + date(o.created_at), 'Modalidad: ' + (o.delivery === 'pickup' ? 'Recojo en tienda' : 'Delivery a domicilio'), 'Horario: ' + date(o.scheduled_at), 'Dirección: ' + [o.address_snapshot.street, o.address_snapshot.number, o.address_snapshot.district].filter(Boolean).join(' '), '', 'Detalle del pedido', ...o.items.map(i => `${i.quantity} x ${i.name}   ${o.mode === 'points' ? i.unit_points * i.quantity + ' puntos' : money(i.unit_cents * i.quantity)}`), '', 'Delivery: ' + money(o.delivery_cents), 'Total: ' + money(o.total_cents), 'Puntos utilizados: ' + o.points_used, 'Puntos obtenidos: ' + o.points_earned, 'Saldo al confirmar: ' + o.points_balance_after, 'Estado: ' + o.status, 'Método: ' + (o.payment_method === 'points' ? 'Puntos Bonus' : 'Pago de prueba (sin cobro real)'), '', 'No sustituye una boleta o factura tributaria.'];
    const safe = s => Array.from(String(s).normalize('NFC')).map(c => c.charCodeAt(0) <= 255 ? c : '?').join('').replace(/[\\()]/g, '\\$&');
    const wrapped = lines.flatMap(l => { if (l.length <= 80)
        return [l]; return l.match(/.{1,80}/g) ?? ['']; });
    const pages = [];
    for (let i = 0; i < wrapped.length; i += 40)
        pages.push(wrapped.slice(i, i + 40));
    const objects = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}] >>`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'];
    for (const [i, ls] of pages.entries()) {
        const content = 'BT /F1 11 Tf 45 800 Td 17 TL ' + ls.map((l, j) => (j ? 'T* ' : '') + `(${safe(l)}) Tj`).join('\n') + '\nET';
        objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    }
    let pdf = '%PDF-1.4\n', offsets = [0];
    objects.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const start = pdf.length;
    pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n` + offsets.slice(1).map(x => `${String(x).padStart(10, '0')} 00000 n \n`).join('') + `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
    return Uint8Array.from(pdf, c => c.charCodeAt(0));
}

};
window.__mods["lib/local/seed"]=function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = seed;
// Datos de ejemplo editables, no corresponden a existencias de un negocio real.
function seed() {
    const categories = [['pan', 'Panes', 'carta'], ['post', 'Postres', 'carta'], ['beb', 'Bebidas', 'carta'], ['taza', 'Vasos y tazas', 'coleccion'], ['termo', 'Termos', 'coleccion'], ['gorra', 'Gorras', 'coleccion'], ['polo', 'Polos', 'coleccion'], ['bolsa', 'Bolsas de tela', 'coleccion']].map(([id, name, section], position) => ({ id, name, section, position, active: true, version: 1 }));
    const products = [], variants = [];
    const list = [
        ['1', 'Croissant de mantequilla', 'pan', 5, 'Hojaldre dorado y crujiente.', 'croissant-hd'],
        ['2', 'Pan artesanal', 'pan', 8, 'Corteza crujiente y miga suave.', 'masa-madre'],
        ['3', 'Baguette', 'pan', 6, 'Pan de corteza dorada.', 'baguette'],
        ['4', 'Pan integral', 'pan', 9, 'Pan de miga firme y corteza tostada.', 'centeno'],
        ['5', 'Brownie', 'post', 8, 'Porción de chocolate.', 'brownie'],
        ['9', 'Taza Ana', 'taza', 25, 'Cerámica color crema con motivo de trigo.', 'taza-ana'],
        ['10', 'Vaso Ana', 'taza', 22, 'Vaso de colección con ilustración artesanal.', 'vaso-ana'],
        ['11', 'Termo Ana', 'termo', 45, 'Termo para bebidas.', 'termo-ana'],
        ['12', 'Gorra Ana', 'gorra', 35, 'Gorra beige con bordado de trigo.', 'gorra-ana'],
        ['13', 'Polo Ana', 'polo', 49, 'Polo crema con motivo de croissant.', 'polo-ana'],
        ['14', 'Bolsa de tela Ana', 'bolsa', 18, 'Bolsa reutilizable con ilustración de trigo.', 'bolsa-ana'],
        ['15', 'Pan de molde', 'pan', 9.5, 'Pan suave y esponjoso para el desayuno.', 'pan-molde'],
        ['16', 'Bagel de sésamo', 'pan', 4.5, 'Pan circular cubierto de semillas.', 'bagel'],
        ['17', 'Brioche trenzado', 'pan', 12, 'Miga suave y acabado dorado.', 'brioche-trenzado'],
        ['18', 'Ciabatta', 'pan', 7, 'Pan de miga aireada y corteza delicada.', 'ciabatta'],
        ['19', 'Focaccia', 'pan', 8.5, 'Pan italiano con hierbas aromáticas.', 'focaccia'],
        ['20', 'Pretzel', 'pan', 5.5, 'Lazo de pan tostado con sal.', 'pretzel'],
        ['21', 'Pan con aceitunas', 'pan', 11, 'Miga aireada con aceitunas.', 'pan-aceitunas'],
        ['22', 'Focaccia de romero', 'pan', 10, 'Con tomates y romero.', 'focaccia-romero'],
        ['23', 'Pan de ajo y queso', 'pan', 7.5, 'Pan horneado con ajo y queso.', 'pan-ajo'],
        ['24', 'Croissant de almendra', 'post', 8, 'Hojaldre con almendras laminadas.', 'croissant-almendra'],
        ['25', 'Croissant de chocolate', 'post', 8.5, 'Hojaldre con chocolate.', 'croissant-chocolate'],
        ['26', 'Croissant de pistacho', 'post', 9.5, 'Hojaldre con pistacho triturado.', 'croissant-pistacho'],
        ['27', 'Croissant de jamón y queso', 'pan', 10, 'Hojaldre relleno de jamón y queso.', 'croissant-jamon'],
        ['28', 'Croissant de huevo', 'pan', 9, 'Hojaldre con huevo cremoso.', 'croissant-huevo'],
        ['29', 'Roll de canela y limón', 'post', 7, 'Roll con glaseado cítrico.', 'roll-limon'],
        ['30', 'Roll de coco y almendra', 'post', 8, 'Roll con coco y almendras.', 'roll-coco'],
        ['31', 'Roll de caramelo', 'post', 8, 'Roll con caramelo y nueces.', 'roll-caramelo'],
        ['32', 'Roll de canela chai', 'post', 7.5, 'Roll con especias y glaseado.', 'roll-chai'],
        ['33', 'Roll de chocolate', 'post', 8.5, 'Roll con chocolate y trocitos de cacao.', 'roll-chocolate'],
        ['34', 'Roll de fresa', 'post', 8, 'Roll con glaseado y fresa.', 'roll-fresa'],
        ['35', 'Roll clásico de canela', 'post', 6.5, 'Espiral de canela horneada.', 'roll-clasico'],
        ['36', 'Muffin de arándanos', 'post', 6.5, 'Muffin suave con arándanos.', 'muffin'],
        ['37', 'Palmera de hojaldre', 'post', 4.5, 'Hojaldre crujiente caramelizado.', 'palmera'],
        ['38', 'Galleta con chispas', 'post', 5, 'Galleta con trozos de chocolate.', 'galleta'],
        ['39', 'Danish de frambuesa', 'post', 8.5, 'Hojaldre con frambuesas.', 'danish-frambuesa'],
        ['40', 'Danish de crema', 'post', 7.5, 'Hojaldre con crema pastelera.', 'danish-crema'],
        ['41', 'Milhojas', 'post', 9, 'Capas de hojaldre y crema.', 'milhojas'],
        ['42', 'Tartaleta de chocolate', 'post', 9.5, 'Tartaleta con cobertura de chocolate.', 'tarta-chocolate'],
        ['43', 'Pain au chocolat', 'post', 7.5, 'Hojaldre relleno de chocolate.', 'pain-chocolat'],
        ['44', 'Danish de pera', 'post', 8.5, 'Hojaldre con pera caramelizada.', 'danish-pera'],
        ['45', 'Brioche dulce', 'pan', 5, 'Pan esponjoso ligeramente dulce.', 'brioche'],
        ['46', 'Frappé de chocolate', 'beb', 13, 'Bebida fría con chocolate.', 'frappe-chocolate'],
        ['47', 'Frappé de leche condensada', 'beb', 12, 'Bebida fría cremosa.', 'frappe-leche'],
        ['48', 'Frappé de caramelo', 'beb', 13, 'Bebida fría con salsa de caramelo.', 'frappe-caramelo'],
        ['49', 'Frappé de avellana', 'beb', 14, 'Bebida fría con avellana.', 'frappe-avellana'],
        ['50', 'Frappé de fresa', 'beb', 13, 'Bebida fría de fresa con crema.', 'frappe-fresa'],
        ['51', 'Frappé de capuchino', 'beb', 14, 'Café frío con crema.', 'frappe-capuchino'],
        ['52', 'Frappé de galleta', 'beb', 14, 'Bebida fría con galleta de chocolate.', 'frappe-oreo'],
        ['53', 'Frappé de matcha', 'beb', 15, 'Bebida fría de té matcha.', 'frappe-matcha']
    ];
    // Prices and inventory are portfolio examples and fully editable.
    list.forEach(([n, name, category_id, price, description, photo], position) => { const id = `p${n}`; products.push({ id, category_id, name, slug: name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'), description, image_url: `/images/${photo}.webp`, image_alt: name, allergens: '', active: true, position, version: 1 }); variants.push({ id: `v${n}`, product_id: id, sku: `ANA-${String(n).padStart(3, '0')}`, label: 'Unidad', price_cents: Math.round(price * 100), points_cost: Math.round(price * 10), stock: 40, active: true, version: 1 }); });
    const settings = { id: 1, name: 'Panadería Ana', tagline: 'El gusto de compartir.', logo_url: '/brand/logo.png', address: '', contact_email: '', phone: '', whatsapp: '', points_per_sol: 1, min_redeem_points: 1, store_open: true, delivery_enabled: true, pickup_enabled: true, open_time: '08:00', close_time: '20:00', open_days: [0, 1, 2, 3, 4, 5, 6], lead_minutes: 30, slot_minutes: 30, max_orders_per_slot: 20, closed_dates: [], version: 1 };
    const banners = [
        ['b0', 'carta', 'El gusto de volver a casa.', 'Panes, postres y bebidas para disfrutar juntos.', 'Explorar la carta', '/carta', 'banner-panes', false],
        ['b1', 'coleccion', 'Un poquito de Ana, contigo.', 'Descubre la colección de la casa.', 'Ver colección', '/coleccion', 'banner-coleccion', false],
        ['b2', 'carta', 'Galletas de miel', 'Suaves, doradas y dulces.', 'Ver carta', '/carta', 'banner-publicidad-1', true],
        ['b3', 'carta', 'Croissant de mantequilla', 'Bollería para acompañar el día.', 'Ver carta', '/carta', 'banner-publicidad-2', true],
        ['b4', 'carta', 'Pan rústico', 'Descubre nuestra selección de panes.', 'Ver carta', '/carta', 'banner-publicidad-3', true],
        ['b5', 'carta', 'Bollería de vainilla', 'Un momento dulce.', 'Ver carta', '/carta', 'banner-publicidad-4', true],
        ['b6', 'historia', 'Nuestra historia', 'Un nombre que nos inspira.', 'Ver carta', '/carta', 'banner-panes', false]
    ].map(([id, section, title, subtitle, cta_label, href, photo, image_only], position) => ({ id, section, title, subtitle, cta_label, href, image_url: `/images/${photo}.webp`, image_only, position, active: true, version: 1 }));
    const pages = [{ id: 'historia', title: 'Nuestra historia', intro: 'Ana, un nombre elegido en honor a mamá.', blocks: [{ title: 'Nuestros comienzos', text: 'Panadería Ana nace como un proyecto de diseño y desarrollo de una tienda artesanal.', image_url: '/images/historia-pan.webp' }, { title: 'Nuestra esencia', text: 'Una experiencia sencilla para descubrir, pedir y compartir.', image_url: '/images/historia-mesa.webp' }, { title: 'Tradición', text: 'Inspirada en el pan de cada día.' }, { title: 'Cercanía', text: 'Pensada para la comunidad.' }, { title: 'Cuidado', text: 'Atención a cada detalle.' }, { title: 'Nuestra carta', text: 'Panes, postres y bebidas en un solo lugar.', image_url: '/images/masa-madre.webp' }, { title: 'Colección de la casa', text: 'Objetos para llevar Ana contigo.', image_url: '/images/historia-coleccion.webp' }], active: true, version: 1 }, ...['privacidad', 'terminos', 'reclamos'].map((id, i) => ({ id, title: ['Privacidad', 'Términos', 'Reclamaciones'][i], intro: 'Proyecto de portafolio. No ingreses información personal real ni datos de tarjetas.', blocks: [], active: true, version: 1 }))];
    const zones = ['San Isidro', 'Lince', 'Miraflores', 'Surquillo'].map((district, i) => ({ id: 'z' + i, department: 'Lima', province: 'Lima', district, name: district, fee_cents: 500, active: true, coverage: 'district', lat: null, lng: null, radius_km: null, version: 1 }));
    const faqs = [['¿Cómo realizo un pedido?', 'Añade productos, selecciona entrega y confirma el pago de prueba.'], ['¿Cómo gano puntos?', 'Cada sol entero en productos suma un punto, según la configuración.'], ['¿Puedo recoger mi pedido?', 'Sí, selecciona recojo en tienda en el carrito.']].map(([question, answer], position) => ({ id: 'f' + position, question, answer, position, active: true, version: 1 }));
    return { settings: [settings], categories, products, variants, banners, pages, zones, faqs, users: [], addresses: [], sessions: [], orders: [], ledger: [], media: [], messages: [], audit: [] };
}

};
window.__require=function(id,parent=''){if(id==='react')return window.React;let key=id;if(key.startsWith('@/'))key=key.slice(2);else if(key.startsWith('.')){let parts=(parent.split('/').slice(0,-1).join('/')+'/'+key).split('/'),result=[];for(const x of parts){if(x==='..')result.pop();else if(x!=='.'&&x!=='')result.push(x);}key=result.join('/');}key=key.replace(/\.(mjs|tsx|ts|js)$/,'');if(window.__cache[key])return window.__cache[key].exports;if(!window.__mods[key])throw new Error('No module '+key);let module={exports:{}};window.__cache[key]=module;window.__mods[key]((x)=>window.__require(x,key),module,module.exports);return module.exports;};
