export type Mode = 'money' | 'points';
export type Delivery = 'pickup' | 'delivery';
export type Section = 'carta' | 'coleccion';
export type Role = 'customer' | 'admin';
export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'ready' | 'out_for_delivery' | 'completed' | 'cancelled' | 'refunded' | 'review';
export interface Category { id: string; name: string; section: Section; position: number; active: boolean; version: number }
export interface Variant { id: string; product_id: string; sku: string; label: string; price_cents: number; points_cost: number; stock: number; active: boolean; version: number }
export interface Product { id: string; category_id: string; name: string; slug: string; description: string; image_url: string; image_alt: string; allergens: string; active: boolean; position: number; version: number; variants: Variant[] }
export interface Banner { image_only?: boolean; id: string; title: string; subtitle: string; image_url: string; cta_label: string; href: string; section: 'all' | Section | 'historia'; position: number; active: boolean; version: number }
export interface ContentBlock { title: string; text: string; image_url?: string }
export interface ContentPage { id: string; title: string; intro: string; blocks: ContentBlock[]; active: boolean; version: number }
export interface FAQ { id: string; question: string; answer: string; position: number; active: boolean; version: number }
export interface Zone { id: string; department: string; province: string; district: string; name: string; fee_cents: number; active: boolean; coverage: 'district' | 'radius'; lat: number | null; lng: number | null; radius_km: number | null; version: number }
export interface Settings { id: number; name: string; tagline: string; logo_url: string; address: string; contact_email: string; phone: string; whatsapp: string; points_per_sol: number; min_redeem_points: number; store_open: boolean; delivery_enabled: boolean; pickup_enabled: boolean; open_time: string; close_time: string; open_days: number[]; lead_minutes: number; slot_minutes: number; max_orders_per_slot: number; closed_dates: string[]; version: number }
export interface Address { updated_at?: string; id: string; user_id: string; zone_id: string; department: string; province: string; district: string; street: string; number: string; reference: string; lat: number | null; lng: number | null }
export interface Profile { id: string; full_name: string; phone: string; role: Role }
export interface Member { id: string; email: string; profile: Profile; address: Address | null; balance: number; phone_verified: boolean }
export interface CartLine { variant_id: string; quantity: number }
export interface CartItem extends CartLine { product: Product; variant: Variant }
export interface OrderItem { id: string; variant_id: string; name: string; sku: string; quantity: number; unit_cents: number; unit_points: number; image_url: string }
export interface Order { id: string; code: string; user_id: string; status: OrderStatus; mode: Mode; delivery: Delivery; subtotal_cents: number; delivery_cents: number; total_cents: number; points_used: number; points_earned: number; points_balance_after: number | null; address_snapshot: Record<string, string | number | null>; customer_name: string; customer_email: string; scheduled_at: string; created_at: string; paid_at: string | null; expires_at: string; payment_id: string | null; payment_environment: 'live' | 'sandbox'; payment_method: string | null; version: number; items: OrderItem[] }
export interface Bootstrap { settings: Settings; categories: Category[]; products: Product[]; banners: Banner[]; pages: ContentPage[]; faqs: FAQ[]; zones: Zone[]; member: Member | null; test_payments: boolean; sms_enabled: boolean }
export interface LedgerEntry { id: string; created_at: string; kind: string; amount: number; order_id: string | null; description: string }
