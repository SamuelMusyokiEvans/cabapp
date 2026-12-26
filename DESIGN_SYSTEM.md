# GoCab Kenya — Design System & Engineering Reference

## 1. Brand Identity
- **App Name:** GoCab
- **Market:** Kenya (Mwingi, Nairobi, Mombasa, Kisumu, Nakuru)
- **Platforms:** Android & iOS (Single unified mobile app for Customer & Driver) + Responsive Web Admin
- **Currency:** Kenyan Shillings (`KSh`)
- **Phone Format:** `+254 7XX XXX XXX`

## 2. Color Tokens (`styles/tokens.css`)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--gc-navy` | `#0F213A` | Primary headings, dark headers, driver earnings card |
| `--gc-emerald` | `#0E956B` | Primary CTA buttons, route polylines, active nav tab |
| `--gc-white` | `#FFFFFF` | App background, cards, modal sheets |
| `--gc-surface-muted` | `#F1F4F9` | Pickup/destination pills, secondary buttons |
| `--gc-danger` | `#E5484D` | Destination pin, cancel/reject actions |
| `--gc-warning` | `#D97706` | Star ratings, pending verification badges |

## 3. Typography & Layout
- **Font Family:** `Plus Jakarta Sans` (headings & display), `Inter` (body & tables)
- **Border Radii:** `8px` (`sm`), `12px` (`md`), `16px` (`lg`), `22px` (`xl`), `9999px` (`pill`)
- **MVP Constraints:**
  - Manual pickup and destination selection (no continuous live GPS tracking).
  - Ride statuses: `Requested`, `Accepted`, `In Progress`, `Completed`, `Cancelled`.
  - Payment options: `M-Pesa` (STK Push / Paybill) and `Cash`.
